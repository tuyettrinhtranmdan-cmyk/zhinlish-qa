const { test, expect } = require('@playwright/test');
const { mockAuth } = require('./helpers');

const PRIVATE = ['/', '/lessons', '/practice', '/revise', '/tests', '/ai', '/notebook', '/garden', '/settings', '/admin'];

for (const path of PRIVATE) {
  test(`TC-28 signed-out visitor is sent from ${path} to login`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: 'Chào mừng trở lại' })).toBeVisible();
  });
}

test('TC-30 unknown address shows a "not found" page', async ({ page }) => {
  const res = await page.goto('/khong-ton-tai');
  expect(res.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeVisible(); // BUG-02
  await expect(page).toHaveURL(/khong-ton-tai$/);
  await page.getByRole('link', { name: 'Về trang chủ' }).click();
  await expect(page).toHaveURL(/\/login$/);
});

test('TC-31 login and register have different page titles', async ({ page }) => {
  await page.goto('/login');
  await expect(page).toHaveTitle('Đăng nhập · Zhinlish'); // BUG-04
  await page.getByRole('link', { name: 'Đăng ký' }).click();
  await expect(page).toHaveTitle('Tạo tài khoản · Zhinlish');
});

test('TC-29 the requested page opens after login', async ({ page }) => {
  await page.goto('/lessons');
  await expect(page).toHaveURL(/\/login\?next=%2Flessons$/); // BUG-03
  await page.getByRole('button', { name: 'Dùng thử ngay' }).click();
  await page.getByRole('button', { name: 'Bắt đầu học' }).click();
  await expect(page).toHaveURL(/\/lessons$/);
});

test('TC-29 an outside address in the login link is ignored', async ({ page }) => {
  await page.goto('/login?next=//example.com');
  await page.getByRole('button', { name: 'Dùng thử ngay' }).click();
  await page.getByRole('button', { name: 'Bắt đầu học' }).click();
  await expect(page.getByRole('heading', { name: 'Hôm nay học gì?' })).toBeVisible();
});

test('TC-32 empty boxes show a message in Vietnamese', async ({ page }) => {
  const sent = await mockAuth(page, 'login');
  await page.goto('/login');
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.locator('form [role="alert"]')).toHaveText('Bạn chưa nhập tên đăng nhập.'); // BUG-05
  expect(sent).toHaveLength(0);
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
