const { test, expect } = require('@playwright/test');

// The API is mocked, so these tests make no real account and change no real data.
const token = (id) => `h.${Buffer.from(JSON.stringify({ sub: String(id) })).toString('base64url')}.s`;
const user = (id) => ({ id, email: `user_${id}`, name: 'QA', is_admin: false, tz: 'Asia/Ho_Chi_Minh', notify_enabled: false, quiet_start: '22:00', quiet_end: '07:00', streak_hour: 20 });
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };

/** A small server in memory: progress per account, and tokens that can expire. */
async function mockApi(page, states) {
  const db = { states, expired: new Set(), puts: [], versions: {} };
  const answer = (route, status, json) => route.fulfill({ status, headers: cors, json });
  const idOf = (route) => JSON.parse(Buffer.from((route.request().headers().authorization || '').split('.')[1] || 'e30', 'base64url')).sub;
  const known = (route) => { const id = idOf(route); return id && !db.expired.has(id) ? id : null; };
  await page.route('**/auth/me', (r) => (r.request().method() === 'OPTIONS' ? answer(r, 200, {}) : known(r) ? answer(r, 200, user(Number(known(r)))) : answer(r, 401, { detail: 'expired' })));
  await page.route(/\/auth\/(login|register)$/, (r) => {
    if (r.request().resourceType() === 'document') return r.continue();
    if (r.request().method() === 'OPTIONS') return answer(r, 200, {});
    const id = Number(r.request().postDataJSON().email.replace('user_', ''));
    return answer(r, 200, { token: token(id), user: user(id) });
  });
  await page.route('**/state', (r) => {
    if (r.request().method() === 'OPTIONS') return answer(r, 200, {});
    const id = known(r);
    if (!id) return answer(r, 401, { detail: 'expired' });
    const version = db.versions[id] || 1;
    if (r.request().method() !== 'PUT') return answer(r, 200, { data: db.states[id] || {}, version, merged: false });
    // Same rule as the real server: replace the data if the version matches, merge it if not
    const { data, base_version } = r.request().postDataJSON();
    const merged = base_version !== version && !!db.states[id];
    const old = db.states[id] || {};
    db.puts.push({ id, data });
    db.states[id] = merged ? { ...data, cards: { ...old.cards, ...data.cards }, profile: { ...old.profile, ...data.profile } } : data;
    db.versions[id] = version + 1;
    return answer(r, 200, { data: db.states[id], version: version + 1, merged });
  });
  return db;
}
const word = { state: 'review', due: 1, s: 2, d: 5, last: 1 };
const progress = () => ({ profile: { onboarded: true, bandNow: 5, target: 8 }, cards: { knowledge: word, essential: word } });

async function signIn(page, path, id) {
  if (path) await page.goto(path);
  await page.locator('#username').fill(`user_${id}`);
  await page.locator('#password').fill('mocked-password');
  if (await page.locator('#password2').count()) await page.locator('#password2').fill('mocked-password');
  await page.locator('form button.primary').click();
  await expect(page).not.toHaveURL(/\/(login|register)/);
}

test.describe('Two accounts in one browser', () => {
  test('TC-88 new account starts empty after another session expired', async ({ page }) => {
    const db = await mockApi(page, { 1: progress() });
    await signIn(page, '/login', 1);
    db.expired.add('1');
    await page.goto('/');
    await expect(page).toHaveURL(/\/login/);

    await signIn(page, '/register', 2);
    await expect(page).toHaveURL(/\/onboarding/);
    await expect.poll(() => db.puts.filter((p) => p.id === '2').length).toBeGreaterThan(0);
    for (const p of db.puts.filter((x) => x.id === '2')) expect(Object.keys(p.data.cards)).toEqual([]);
  });

  test('TC-89 new account starts empty when another account is still signed in', async ({ page }) => {
    const db = await mockApi(page, { 1: progress() });
    await signIn(page, '/login', 1);
    await signIn(page, '/register', 2);
    await expect.poll(() => db.puts.filter((p) => p.id === '2').length).toBeGreaterThan(0);
    for (const p of db.puts.filter((x) => x.id === '2')) expect(Object.keys(p.data.cards)).toEqual([]);
    expect(Object.keys(db.states[1].cards)).toHaveLength(2);
  });

  test('TC-90 AI chat is removed at log out', async ({ page }) => {
    await mockApi(page, { 1: progress() });
    await signIn(page, '/login', 1);
    await page.evaluate(() => localStorage.setItem('zhin-ai-tutor', '[{"role":"user","content":"private"}]'));
    await page.goto('/settings');
    await page.getByRole('button', { name: 'Đăng xuất' }).click();
    await expect(page).toHaveURL(/\/login/);
    expect(await page.evaluate(() => localStorage.getItem('zhin-ai-tutor'))).toBeNull();
  });

  test('TC-91 goals are kept at a first login in English', async ({ page }) => {
    const db = await mockApi(page, { 1: progress() });
    await page.addInitScript(() => localStorage.setItem('zhin-lang', 'en'));
    await signIn(page, '/login', 1);
    await expect.poll(() => db.states[1].profile.lang).toBe('en');
    expect(db.states[1].profile).toMatchObject({ onboarded: true, target: 8 });
  });
});

test('TC-95 an old tab does not undo progress from a newer tab', async ({ page, context }) => {
  const db = await mockApi(context, { 1: progress() });
  await signIn(page, '/login', 1);
  const oldTab = await context.newPage();
  await oldTab.goto('/revise');
  await expect(oldTab.getByRole('radio', { name: '20 từ' })).toBeVisible();

  // Newer tab: finish a grammar topic and change the target band
  await page.goto('/grammar/conj');
  await page.getByRole('button', { name: /câu luyện tập/ }).click();
  for (let i = 0; i < 5; i++) {
    await page.locator('button.opt').first().click();
    await page.locator('.fbpop button').last().click();
  }
  await expect(page.getByText(/Kết quả/).first()).toBeVisible();
  await page.goto('/settings');
  await page.getByRole('button', { name: /^Band mục tiêu/ }).click();
  await page.getByRole('radio', { name: '6.5' }).click();
  await expect.poll(() => db.states[1].profile.target).toBe(6.5);

  // Old tab: change one setting only
  await oldTab.getByRole('radio', { name: '20 từ' }).click();
  await expect.poll(() => db.states[1].profile.reviewN).toBe(20);
  expect(db.states[1].profile.target).toBe(6.5);
  expect(db.states[1].best['g:conj'].n).toBe(1);
  expect(Object.keys(db.states[1].cards)).toHaveLength(2);
});

for (const [name, url] of [['account', '**/auth/me'], ['progress', '**/state']]) {
  test(`TC-104 a failed ${name} request offers a retry and keeps the goals (BUG-32)`, async ({ page }) => {
    const db = await mockApi(page, { 1: progress() });
    await page.goto('/login');
    await page.evaluate((t) => localStorage.setItem('bloom-token', t), token(1));
    const fail = (r) => answerError(r);
    await page.route(url, fail);
    await page.goto('/');
    const retry = page.getByRole('button', { name: 'Thử lại' });
    await expect(retry).toBeVisible();
    await expect(page).not.toHaveURL(/\/(login|onboarding)/);

    await page.unroute(url, fail);
    await retry.click();
    await expect(page.getByText(/^Kho từ đã phủ \(2\//)).toBeVisible();
    expect(db.states[1].profile).toMatchObject({ onboarded: true, target: 8 });
  });
}
function answerError(route) {
  return route.fulfill({ status: 500, headers: cors, json: route.request().method() === 'OPTIONS' ? {} : { detail: 'mocked' } });
}
