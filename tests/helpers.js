const { expect } = require('@playwright/test');

const API = process.env.API_URL || 'https://bloom-api-ypld.onrender.com';
const cors = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': '*',
};

// Fakes one auth endpoint, so tests never create accounts on the live server.
// Returns the list of request bodies the app tried to send.
async function mockAuth(page, name, { status = 200, body = {}, delay = 0 } = {}) {
  const sent = [];
  await page.route(`**/auth/${name}`, async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    sent.push(req.postDataJSON());
    if (delay) await new Promise((r) => setTimeout(r, delay));
    await route.fulfill({ status, headers: cors, json: body }).catch(() => {});
  });
  return sent;
}

const username = (page) => page.getByLabel('Tên đăng nhập');
const password = (page) => page.locator('input[type="password"]');
const alert = (page) => page.locator('form [role="alert"]');

const optionsUnder = (page, heading) =>
  page.locator(`xpath=//h3[normalize-space()="${heading}"]/following-sibling::*[1]//button`);

// Waits until the app has stopped writing to the browser storage.
async function waitForSaved(page) {
  let last;
  let same = 0;
  await expect.poll(async () => {
    const now = await page.evaluate(() => JSON.stringify(localStorage));
    same = now === last ? same + 1 : 0;
    last = now;
    return same;
  }, { intervals: [250], message: 'browser storage should stop changing' }).toBeGreaterThanOrEqual(4);
}

// Starts guest mode and fills in the goal page.
async function startAsGuest(page, { current = '4.5', target = '7.5' } = {}) {
  await page.goto('/login');
  await page.getByRole('button', { name: 'Dùng thử ngay' }).click();
  await expect(page.getByRole('heading', { name: 'Mục tiêu của bạn' })).toBeVisible();
  await optionsUnder(page, 'Band hiện tại (ước lượng)').filter({ hasText: current }).click();
  await optionsUnder(page, 'Band mục tiêu').filter({ hasText: target }).click();
  await page.getByRole('button', { name: 'Bắt đầu học' }).click();
  await expect(page.getByRole('heading', { name: 'Hôm nay học gì?' })).toBeVisible();
  await waitForSaved(page);
}

// The selected button has no accessible state (BUG-07), so find it by its color.
async function savedTarget(page) {
  await page.goto('/settings');
  const buttons = optionsUnder(page, 'Mục tiêu');
  await expect(buttons).toHaveCount(6);
  const read = () => buttons.evaluateAll((all) => {
    const color = (b) => getComputedStyle(b).backgroundColor;
    const odd = all.filter((b) => all.filter((x) => color(x) === color(b)).length === 1);
    return odd.map((b) => b.textContent.trim()).join();
  });
  // The page fades in, so read until two results in a row are the same
  let last;
  await expect(async () => {
    const before = last;
    last = await read();
    expect(last).not.toBe('');
    expect(last).toBe(before);
  }).toPass({ intervals: [300], timeout: 15_000 });
  return last;
}

// Checks a bug that is still open. The test passes only while the app shows exactly
// that bug. It fails if the bug is gone, or if something else is wrong.
async function knownBug(id, { expected, actual }) {
  const fixed = await expected().then(() => true, () => false);
  if (fixed) throw new Error(`${id} is fixed: replace knownBug() with a normal check and close the bug`);
  await actual();
}

module.exports = { API, mockAuth, username, password, alert, optionsUnder, startAsGuest, savedTarget, waitForSaved, knownBug };
