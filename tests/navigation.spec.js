const { test, expect } = require('@playwright/test');
const { knownBug } = require('./helpers');

const PRIVATE = ['/', '/lessons', '/practice', '/revise', '/tests', '/ai', '/notebook', '/garden', '/settings', '/admin'];

for (const path of PRIVATE) {
  test(`TC-28 signed-out visitor is sent from ${path} to login`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: 'Chào mừng trở lại' })).toBeVisible();
  });
}

test('TC-30 unknown address shows a "not found" page', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-02' } }, async ({ page }) => {
  const res = await page.goto('/khong-ton-tai');
  expect(res.status()).toBe(404);
  const redirected = await page.waitForURL(/\/login/, { timeout: 5000 }).then(() => true, () => false);
  await knownBug('BUG-02', {
    expected: async () => expect(redirected).toBe(false),
    actual: () => expect(page.getByRole('heading', { name: 'Chào mừng trở lại' })).toBeVisible(),
  });
});

test('TC-31 login and register have different page titles', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-04' } }, async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Chào mừng trở lại' })).toBeVisible();
  const login = await page.title();
  await page.goto('/register');
  await expect(page.getByRole('heading', { name: 'Tạo tài khoản' })).toBeVisible();
  const register = await page.title();
  await knownBug('BUG-04', {
    expected: async () => expect(register).not.toBe(login),
    actual: async () => expect(register).toBe(login),
  });
});

for (const [id, width, height] of [['TC-33', 375, 812], ['TC-34', 320, 568]]) {
  test(`${id} no sideways scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of ['/login', '/register']) {
      await page.goto(path);
      await expect(page.locator('form')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}
