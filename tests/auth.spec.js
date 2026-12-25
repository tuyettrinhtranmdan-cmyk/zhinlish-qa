const { test, expect } = require('@playwright/test');
const { mockAuth, username, password, password2, alert } = require('./helpers');

const loginBtn = (page) => page.getByRole('button', { name: 'Đăng nhập' });
const registerBtn = (page) => page.getByRole('button', { name: 'Tạo tài khoản' });

async function fillLogin(page) {
  await username(page).fill('test_user');
  await password(page).fill('any-password');
}

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/login'); });

  test('TC-01 shows the login form', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Chào mừng trở lại' })).toBeVisible();
    await expect(username(page)).toBeVisible();
    await expect(password(page)).toBeVisible();
    await expect(loginBtn(page)).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Dùng thử ngay' })).toBeVisible();
  });

  test('TC-02 empty form is blocked', async ({ page }) => {
    const sent = await mockAuth(page, 'login');
    await loginBtn(page).click();
    await expect(username(page)).toBeFocused();
    await username(page).fill('test_user');
    await loginBtn(page).click();
    await expect(password(page)).toBeFocused();
    expect(sent).toHaveLength(0);
  });

  test('TC-03 rejected login shows the server message', async ({ page }) => {
    await mockAuth(page, 'login', { status: 401, body: { detail: 'mocked message' } });
    await fillLogin(page);
    await loginBtn(page).click();
    await expect(alert(page)).toHaveText('mocked message');
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginBtn(page)).toBeEnabled();
  });

  test('TC-04 server error shows a general message', async ({ page }) => {
    await mockAuth(page, 'login', { status: 500 });
    await fillLogin(page);
    await loginBtn(page).click();
    await expect(alert(page)).toHaveText('Có lỗi xảy ra');
  });

  test('TC-05 lost connection shows a network message', async ({ page }) => {
    await page.route('**/auth/login', (route) => route.abort());
    await fillLogin(page);
    await loginBtn(page).click();
    await expect(alert(page)).toContainText('Không kết nối được máy chủ');
  });

  test('TC-06 button is locked while a request is running', async ({ page }) => {
    const sent = await mockAuth(page, 'login', { status: 401, body: { detail: 'x' }, delay: 1500 });
    await fillLogin(page);
    await loginBtn(page).click();
    const busy = page.getByRole('button', { name: 'Đang xử lý' });
    await expect(busy).toBeDisabled();
    await busy.click({ force: true });
    await expect(alert(page)).toBeVisible();
    expect(sent).toHaveLength(1);
  });

  test('TC-07 slow server shows a waiting message', async ({ page }) => {
    await mockAuth(page, 'login', { status: 401, body: { detail: 'x' }, delay: 7000 });
    await fillLogin(page);
    await loginBtn(page).click();
    await expect(page.getByText('Máy chủ đang thức dậy')).toBeVisible({ timeout: 6500 });
  });

  test('TC-08 links switch between login and register', async ({ page }) => {
    await page.getByRole('link', { name: 'Đăng ký' }).click();
    await expect(page).toHaveURL(/\/register$/);
    await page.getByRole('link', { name: 'Đăng nhập' }).click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-09 form works with the keyboard only', async ({ page }) => {
    const sent = await mockAuth(page, 'login', { status: 401, body: { detail: 'x' } });
    await username(page).focus();
    await page.keyboard.type('test_user');
    await page.keyboard.press('Tab');
    await expect(password(page)).toBeFocused();
    await page.keyboard.type('any-password');
    await page.keyboard.press('Enter');
    await expect(alert(page)).toBeVisible();
    expect(sent).toHaveLength(1);
  });

  test('TC-10 real login with a test account', async ({ page }) => {
    const { TEST_USERNAME, TEST_PASSWORD } = process.env;
    test.skip(!TEST_USERNAME || !TEST_PASSWORD, 'Set TEST_USERNAME and TEST_PASSWORD to run this test');
    await username(page).fill(TEST_USERNAME);
    await password(page).fill(TEST_PASSWORD);
    await loginBtn(page).click();
    await expect(page).not.toHaveURL(/\/login/, { timeout: 80_000 });
  });
});

test.describe('Register', () => {
  test.beforeEach(async ({ page }) => { await page.goto('/register'); });

  test('TC-11 shows the form and the username rule, with no email box', async ({ page }) => {
    await expect(page.getByLabel('Tên gọi')).toBeVisible();
    await expect(username(page)).toBeVisible();
    await expect(page.getByText('3–30 ký tự').first()).toBeVisible();
    await expect(page.locator('input[type="email"]')).toHaveCount(0);
  });

  // Boundary values around the 8-character minimum
  for (const [id, length, requests] of [['TC-16', 7, 0], ['TC-17', 8, 1]]) {
    test(`${id} password with ${length} characters sends ${requests} request(s)`, async ({ page }) => {
      const sent = await mockAuth(page, 'register', { status: 409, body: { detail: 'mocked' } });
      await page.getByLabel('Tên gọi').fill('Test');
      await username(page).fill('test_user');
      await password(page).pressSequentially('a'.repeat(length));
      await password2(page).fill('a'.repeat(length));
      await registerBtn(page).click();
      if (requests) await expect(alert(page)).toHaveText('mocked');
      else await expect(password(page)).toBeFocused();
      expect(sent).toHaveLength(requests);
    });
  }

  test('TC-93 the two passwords must be the same', async ({ page }) => {
    const sent = await mockAuth(page, 'register', { status: 409, body: { detail: 'mocked' } });
    await username(page).fill('test_user');
    await password(page).fill('password-1');
    await registerBtn(page).click();
    await expect(alert(page)).toHaveText('Bạn chưa nhập lại mật khẩu.');
    await password2(page).fill('password-2');
    await registerBtn(page).click();
    await expect(alert(page)).toHaveText('Hai mật khẩu chưa giống nhau.');
    await expect(password2(page)).toBeFocused();
    expect(sent).toHaveLength(0);

    await password2(page).fill('password-1');
    await registerBtn(page).click();
    await expect(alert(page)).toHaveText('mocked');
    expect(sent).toHaveLength(1);
  });
});
