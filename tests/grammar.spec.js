const { test, expect } = require('@playwright/test');
const { startAsGuest } = require('./helpers');

test('TC-96 the rule for a and an is about sounds', async ({ page }) => {
  await startAsGuest(page);
  await page.goto('/grammar/art');
  await expect(page.getByText('a + âm phụ âm · an + âm nguyên âm')).toBeVisible();
  for (const example of ['a university', 'an hour', 'a useful idea', 'an honest person']) {
    await expect(page.locator('main')).toContainText(example);
  }
});

test('TC-97 grammar topics are in four groups with a next topic', async ({ page }) => {
  await startAsGuest(page);
  await page.goto('/grammar');
  const groups = page.locator('details.gramgroup');
  await expect(groups.locator('summary h2')).toHaveText(['Nền tảng', 'Thì & dạng động từ', 'Cấu trúc câu', 'Cách dùng']);
  const links = await groups.locator('a').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
  expect(links).toHaveLength(25);
  expect(new Set(links).size).toBe(25);

  // After one topic is done, the card moves on and the score is shown
  await expect(page.locator('.nextcard')).toHaveAttribute('href', '/grammar/art');
  await page.locator('.nextcard').click();
  await page.getByRole('button', { name: /câu luyện tập/ }).click();
  for (let i = 0; i < 8; i++) {
    await page.locator('button.opt').first().click();
    await page.locator('.fbpop button').last().click();
  }
  await page.getByRole('button', { name: 'Chủ điểm khác' }).click();
  await expect(page.locator('.nextcard')).toHaveAttribute('href', '/grammar/noun');
  await expect(groups.first().locator('summary')).toContainText('1/7 đã luyện');
});
