const { test, expect } = require('@playwright/test');
const { API } = require('./helpers');

// These tests use a real test account. They do not change its learning progress.
// The password is never typed with fill() and nothing is traced, so it cannot appear in the HTML report.
test.use({ trace: 'off', screenshot: 'off', video: 'off' });
const { TEST_USERNAME, TEST_PASSWORD } = process.env;

async function call(path, options = {}) {
  const res = await fetch(API + path, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  expect(res.ok, `${path} answered ${res.status}`).toBe(true);
  return res.json();
}

const count = (state) => ({
  target: state.profile?.target,
  onboarded: state.profile?.onboarded,
  words: Object.keys(state.cards || {}).length + Object.values(state.decks || {}).reduce((n, d) => n + Object.keys(d).length, 0),
  scores: Object.keys(state.best || {}).length,
  history: (state.history || []).length,
});

// Set without fill(): fill() would write the value in the HTML report
async function logIn(page) {
  for (const [box, value] of [[page.locator('#username'), TEST_USERNAME], [page.locator('#password'), TEST_PASSWORD]]) {
    await box.evaluate((el, v) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, value);
  }
  await page.locator('form button.primary').click();
  await expect(page).not.toHaveURL(/\/login/, { timeout: 80_000 });
}

test('TC-10 real login with a test account', async ({ page }) => {
  test.skip(!TEST_USERNAME || !TEST_PASSWORD, 'Set TEST_USERNAME and TEST_PASSWORD to run this test');
  await page.goto('/login');
  await logIn(page);
});

test.describe('Real account: errors (BUG-32) and first login in another language (BUG-29)', () => {
  test.skip(!TEST_USERNAME || !TEST_PASSWORD, 'Set TEST_USERNAME and TEST_PASSWORD to run these tests');
  let token;
  let before;
  const readState = async () => count((await call('/state', { headers: { Authorization: `Bearer ${token}` } })).data);

  test.beforeAll(async () => {
    test.setTimeout(150_000); // the server may need to wake up
    ({ token } = await call('/auth/login', { method: 'POST', body: JSON.stringify({ email: TEST_USERNAME, password: TEST_PASSWORD }) }));
    before = await readState();
    expect(before.onboarded, 'the test account must have a goal').toBe(true);
    expect(before.words, 'the test account must have learned words').toBeGreaterThan(0);
  });

  const failures = {
    'no connection': (route) => route.abort(),
    'HTTP 500': (route) => route.fulfill({ status: 500, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, json: {} }),
  };
  for (const [endpoint, message] of [['/state', 'Chưa tải được tiến độ của bạn'], ['/auth/me', 'Chưa kết nối được máy chủ']]) {
    for (const [kind, fail] of Object.entries(failures)) {
      test(`TC-106 ${endpoint} fails with ${kind}, then retry`, async ({ page }) => {
        await page.goto('/login');
        await page.evaluate((t) => localStorage.setItem('bloom-token', t), token);
        await page.route(`**${endpoint}`, fail);
        await page.goto('/');
        await expect(page.getByText(message)).toBeVisible();
        await expect(page).not.toHaveURL(/\/(login|onboarding)/);

        await page.unroute(`**${endpoint}`, fail);
        await page.getByRole('button', { name: 'Thử lại' }).click();
        await expect(page.getByText(/^Kho từ đã phủ \([1-9]/)).toBeVisible();
        await page.goto('/settings');
        await expect(page.getByRole('button', { name: /^Band mục tiêu/ })).toContainText(Number(before.target).toFixed(1));
        expect(await readState()).toEqual(before);
      });
    }
  }

  // Every Playwright test starts in a new, empty browser context
  for (const [lang, name, target] of [['en', 'English', /^Target band/], ['ko', '한국어', /^목표 밴드/]]) {
    test(`TC-107 first login in a new browser with ${name} keeps the goal`, async ({ page }) => {
      await page.goto('/login');
      expect(await page.evaluate(() => localStorage.getItem('bloom-state'))).toBeNull();
      await page.getByRole('button', { name }).click();
      await expect(page.locator('html')).toHaveAttribute('lang', lang);

      await logIn(page);
      await expect(page).not.toHaveURL(/\/onboarding/);
      await page.waitForResponse((r) => r.url().endsWith('/state') && r.request().method() === 'PUT', { timeout: 15_000 }).catch(() => {}); // the language is saved if it changed
      await page.goto('/settings');
      await expect(page.getByRole('button', { name: target })).toContainText(Number(before.target).toFixed(1));
      await expect(page).toHaveURL(/\/settings/);
      expect(await readState()).toEqual(before);
    });
  }
});
