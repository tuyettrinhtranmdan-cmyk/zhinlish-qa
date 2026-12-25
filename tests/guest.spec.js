const { test, expect } = require('@playwright/test');
const { optionsUnder, startAsGuest, savedTarget, waitForSaved } = require('./helpers');

// Guest data lives only in this browser, so these tests leave nothing on the server.
test.describe('Guest mode', () => {
  test('TC-18 starts without an account', async ({ page }) => {
    await startAsGuest(page);
    await expect(page.getByText('tiến độ chỉ lưu trên máy này').first()).toBeVisible();
  });

  test('TC-19 saves the chosen target band', async ({ page }) => {
    await startAsGuest(page, { current: '4.5', target: '6.0' });
    expect(await savedTarget(page)).toBe('6.0');
  });

  test('TC-20 a target that is not above the current band cannot be chosen', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Dùng thử ngay' }).click();
    const current = optionsUnder(page, 'Band hiện tại (ước lượng)');
    const target = optionsUnder(page, 'Band mục tiêu');
    await target.filter({ hasText: '5.5' }).click();
    await current.filter({ hasText: '6.0' }).click();
    // BUG-06: the target was raised with no message
    await expect(page.getByText('Đã chuyển mục tiêu lên 6.5')).toBeVisible();
    await expect(target.filter({ hasText: '6.5' })).toHaveAttribute('aria-pressed', 'true');
    for (const band of ['5.5', '6.0']) await expect(target.filter({ hasText: band })).toBeDisabled();
    await page.getByRole('button', { name: 'Bắt đầu học' }).click();
    await waitForSaved(page);
    expect(await savedTarget(page)).toBe('6.5');
    await expect(optionsUnder(page, 'Mục tiêu').filter({ hasText: '6.0' })).toBeDisabled();
  });

  test('TC-37 the chosen band is marked for screen readers', async ({ page }) => {
    await startAsGuest(page);
    await page.goto('/settings');
    await expect(optionsUnder(page, 'Mục tiêu').filter({ hasText: '7.5' })).toHaveAttribute('aria-pressed', 'true');
    await expect(optionsUnder(page, 'Mục tiêu').filter({ hasText: '7.0' })).toHaveAttribute('aria-pressed', 'false');
  });

  test('TC-21 keeps a target changed in settings', async ({ page }) => {
    await startAsGuest(page);
    await savedTarget(page);
    await optionsUnder(page, 'Mục tiêu').filter({ hasText: '6.5' }).click();
    await waitForSaved(page);
    expect(await savedTarget(page)).toBe('6.5');
  });

  test('TC-22, TC-23, TC-24 reading: feedback, score and saved progress', async ({ page }) => {
    await startAsGuest(page);
    await page.goto('/reading/0');
    await expect(page.getByRole('button', { name: 'Nộp bài (0/5)' })).toBeDisabled();

    // Question 2 is wrong on purpose
    const answers = ['False', 'False', 'Not Given', 'True', 'Not Given'];
    for (const [i, answer] of answers.entries()) {
      await page.getByRole('button', { name: answer, exact: true }).nth(i).click();
      if (i === 1) {
        await expect(page.getByText('Chưa đúng')).toBeVisible();
        await expect(page.getByText('Đáp án đúng: True')).toBeVisible();
      }
      await page.getByRole('button', { name: 'Tiếp tục' }).click();
    }
    await page.getByRole('button', { name: 'Nộp bài (5/5)' }).click();
    await expect(page.getByRole('heading', { name: 'Kết quả: 4/5' })).toBeVisible();

    await waitForSaved(page);
    await page.goto('/');
    await expect(page.getByText('1/2 hoạt động hoàn thành')).toBeVisible();
  });

  test('TC-25 leaving guest mode clears its data', async ({ page }) => {
    await startAsGuest(page);
    await page.goto('/settings');
    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Thoát dùng thử' }).click();
    await expect(page).toHaveURL(/\/login/);
    await page.getByRole('button', { name: 'Dùng thử ngay' }).click();
    await expect(page.getByRole('heading', { name: 'Mục tiêu của bạn' })).toBeVisible();
  });

  test('TC-26 guest cannot use the admin page', async ({ page }) => {
    await startAsGuest(page);
    await page.goto('/admin');
    await expect(page.getByText('Chỉ tài khoản quản trị mới vào được trang này')).toBeVisible();
  });

  for (const path of ['/reading/999', '/lessons/999']) {
    test(`TC-27 ${path} shows "not found"`, async ({ page }) => {
      await startAsGuest(page);
      await page.goto(path);
      await expect(page.getByRole('heading', { name: 'Không tìm thấy' })).toBeVisible();
    });
  }
});
