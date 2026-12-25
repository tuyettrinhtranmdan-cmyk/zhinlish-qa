const { test, expect } = require('@playwright/test');
const { startAsGuest, waitForSaved, knownBug } = require('./helpers');

test.beforeEach(async ({ page }) => { await startAsGuest(page); });

const essay = (page) => page.getByRole('textbox', { name: 'Bài viết' });
const TEXT = 'I think students should choose their subjects.';

test('TC-49 writing draft is kept after the back button', async ({ page }) => {
  await page.goto('/writing/wp0');
  await essay(page).fill(TEXT);
  await page.getByRole('button', { name: 'Quay lại' }).click();
  await expect(page).not.toHaveURL(/wp0/);
  await waitForSaved(page);
  await page.goto('/writing/wp0');
  await expect(essay(page)).toHaveValue(TEXT);
});

test('TC-50 writing draft is kept after a reload', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-08' } }, async ({ page }) => {
  await page.goto('/writing/wp0');
  await essay(page).fill(TEXT);
  // Typing starts the 40-minute timer: give the draft 10 seconds to save itself
  await expect(page.getByText(/^39:(50|[0-4]\d)$/)).toBeVisible({ timeout: 20_000 });
  await page.reload();
  await knownBug('BUG-08', {
    expected: () => expect(essay(page)).toHaveValue(TEXT),
    actual: () => expect(essay(page)).toHaveValue(''),
  });
});

test('TC-45 listening cannot be submitted with no answers', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-09' } }, async ({ page }) => {
  await page.goto('/listening/0');
  const submit = page.getByRole('button', { name: 'Nộp bài' });
  await knownBug('BUG-09', {
    expected: () => expect(submit).toBeDisabled(),
    actual: () => expect(submit).toBeEnabled(),
  });
});

test('TC-46 grammar mistake is explained and saved', async ({ page }) => {
  await page.goto('/grammar/conj');
  await page.getByRole('button', { name: 'Làm 5 câu luyện tập' }).click();
  await page.getByRole('button', { name: 'despite', exact: true }).click();
  await expect(page.getByText('Đáp án đúng: because')).toBeVisible();
  await waitForSaved(page);
  await page.goto('/notebook');
  await page.getByRole('tab', { name: 'Lỗi cần nhớ' }).click();
  await expect(page.getByText('We stayed at home because it was raining.')).toBeVisible();
});

const search = (page) => page.getByRole('textbox', { name: 'Tra từ' });

test('TC-52 notebook finds an English word', async ({ page }) => {
  await page.goto('/notebook');
  await search(page).fill('ladle');
  await expect(page.getByText('muôi, vá múc canh')).toBeVisible();
});

test('TC-53 notebook finds its own Vietnamese example', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-11' } }, async ({ page }) => {
  await page.goto('/notebook');
  await search(page).fill('cái muôi');
  await knownBug('BUG-11', {
    expected: () => expect(page.getByText('muôi, vá múc canh')).toBeVisible(),
    actual: () => expect(page.getByText(/Chưa có .cái muôi./)).toBeVisible(),
  });
});

async function saveOwnWord(page) {
  await search(page).fill('qtestword');
  await page.getByRole('textbox', { name: 'Nghĩa' }).fill('từ kiểm thử');
  await page.getByRole('button', { name: 'Lưu vào Sổ của tôi' }).click();
}

const myWords = (page, count) => page.getByRole('tab', { name: `Sổ của tôi (${count})` });

test('TC-57 the same word cannot be saved twice', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-12' } }, async ({ page }) => {
  await page.goto('/notebook');
  // Start with a dictionary word, because an own word crashes an empty notebook (BUG-24)
  await search(page).fill('ladle');
  await page.getByRole('button', { name: 'Lưu', exact: true }).click();
  await expect(myWords(page, 1)).toBeVisible();

  await saveOwnWord(page);
  await expect(myWords(page, 2)).toBeVisible();
  await saveOwnWord(page);
  await waitForSaved(page);
  await knownBug('BUG-12', {
    expected: () => expect(myWords(page, 2)).toBeVisible(),
    actual: () => expect(myWords(page, 3)).toBeVisible(),
  });
});

test('TC-87 a new user can add their own first word', { tag: '@known-bug', annotation: { type: 'bug', description: 'BUG-24' } }, async ({ page }) => {
  await page.goto('/notebook');
  await expect(myWords(page, 0)).toBeVisible();
  await saveOwnWord(page);
  await knownBug('BUG-24', {
    expected: () => expect(myWords(page, 1)).toBeVisible(),
    actual: () => expect(page.getByText('Application error')).toBeVisible(),
  });
});
