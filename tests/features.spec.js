const { test, expect } = require('@playwright/test');
const { startAsGuest, waitForSaved } = require('./helpers');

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

test('TC-50 writing draft is kept after a reload', async ({ page }) => {
  await page.goto('/writing/wp0');
  await essay(page).fill(TEXT);
  // BUG-08: the draft was lost. Reload at once, because the app also saves when the page closes
  await page.reload();
  await expect(essay(page)).toHaveValue(TEXT);
});

test('TC-45 listening cannot be submitted with no answers', async ({ page }) => {
  await page.goto('/listening/0');
  const submit = page.getByRole('button', { name: 'Nộp bài' });
  await expect(submit).toBeDisabled(); // BUG-09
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

test('TC-53 notebook finds its own Vietnamese example', async ({ page }) => {
  await page.goto('/notebook');
  await search(page).fill('cái muôi');
  await expect(page.getByText('muôi, vá múc canh')).toBeVisible(); // BUG-11
});

async function saveOwnWord(page) {
  await search(page).fill('qtestword');
  await page.getByRole('textbox', { name: 'Nghĩa' }).fill('từ kiểm thử');
  await page.getByRole('button', { name: 'Lưu vào Sổ của tôi' }).click();
}

const myWords = (page, count) => page.getByRole('tab', { name: `Sổ của tôi (${count})` });

test('TC-57 the same word cannot be saved twice', async ({ page }) => {
  await page.goto('/notebook');
  await saveOwnWord(page);
  await expect(myWords(page, 1)).toBeVisible();
  await expect(page.getByText('Từ bạn tự thêm')).toBeVisible();

  await page.getByText('Tự thêm từ của bạn').click();
  await saveOwnWord(page);
  await expect(page.getByText('đã có trong Sổ của tôi')).toBeVisible(); // BUG-12
  await waitForSaved(page);
  await expect(myWords(page, 1)).toBeVisible();
});

test('TC-87 a new user can add their own first word', async ({ page }) => {
  await page.goto('/notebook');
  await expect(myWords(page, 0)).toBeVisible();
  await saveOwnWord(page);
  await expect(myWords(page, 1)).toBeVisible(); // BUG-24: the whole app crashed here
});

test('TC-56 the search is cleared when the notebook tab changes', async ({ page }) => {
  await page.goto('/notebook');
  await saveOwnWord(page);
  await search(page).fill('zzz');
  await myWords(page, 1).click();
  await expect(search(page)).toHaveValue('');
  await expect(page.getByText('qtestword', { exact: true })).toBeVisible();
});

test('TC-85 a part of the mock test shows its right answers after submitting', async ({ page }) => {
  await page.goto('/tests/mock');
  await page.getByRole('button', { name: /^Listening/ }).click();
  await page.getByRole('textbox').first().fill('zzz'); // one wrong answer
  await expect(page.getByRole('tab', { name: 'Part 1 · 1/10' })).toBeVisible();
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Nộp bài' }).click();
  await expect(page.getByRole('heading', { name: 'Kết quả: 0/40' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Part 1 · 0/10' })).toBeVisible();
});

test('TC-86 mock writing explains when it can be submitted', async ({ page }) => {
  await page.goto('/tests/mock');
  await page.getByRole('button', { name: /^Writing/ }).click();
  const submit = page.getByRole('button', { name: 'Nộp bài Writing' });
  const hint = page.getByText('Viết ít nhất 20 từ');
  const task1 = page.getByRole('textbox', { name: 'Bài viết Task 1' });
  await task1.fill(Array(19).fill('word').join(' '));
  await expect(submit).toBeDisabled();
  await expect(hint).toBeVisible();
  await task1.fill(Array(20).fill('word').join(' '));
  await expect(submit).toBeEnabled();
  await expect(hint).toBeHidden();
});
