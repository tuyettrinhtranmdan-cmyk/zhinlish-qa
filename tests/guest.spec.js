const { test, expect } = require('@playwright/test');
const { optionsUnder, startAsGuest, savedTarget, waitForSaved, knownBug } = require('./helpers');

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

  test('TC-20 target below the current band is not changed silently', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-06' } }, async ({ page }) => {
    await startAsGuest(page, { current: '6.0', target: '5.5' });
    const target = await savedTarget(page);
    await knownBug('BUG-06', {
      expected: async () => expect(target).toBe('5.5'),
      actual: async () => expect(target).toBe('6.5'),
    });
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
