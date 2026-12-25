const { test, expect } = require('@playwright/test');
const { startAsGuest } = require('./helpers');

const PAGES = [
  ['/', 'Hôm nay học gì?'], ['/lessons', 'Bài học'], ['/practice', 'Bài luyện'], ['/revise', 'Ôn tập'],
  ['/more', 'Thêm'], ['/tests', 'Thi thử'], ['/ai', 'AI Studio'], ['/notebook', 'Sổ tay'],
  ['/garden', 'Nông trại'], ['/settings', 'Cài đặt'], ['/sources', 'Nguồn dữ liệu & bản quyền'],
  ['/listening', 'Listening'], ['/reading', 'Reading'], ['/writing', 'Writing'], ['/speaking', 'Speaking'],
  ['/grammar', 'Ngữ pháp'], ['/cloze', 'Điền từ theo ngữ cảnh'], ['/paraphrase', 'Paraphrase'],
];

test('TC-72 every main page opens with its own heading', async ({ page }) => {
  await startAsGuest(page);
  for (const [path, heading] of PAGES) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1, name: heading, exact: true }), path).toBeVisible();
  }
});

test('TC-71 side menu links open the right pages', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await startAsGuest(page);
  const menu = page.getByRole('navigation', { name: 'Điều hướng', exact: true });
  for (const [name, path] of [['Bài học', '/lessons'], ['Bài luyện', '/practice'], ['Ôn tập', '/revise'], ['Thi thử', '/tests'],
    ['AI Studio', '/ai'], ['Sổ tay', '/notebook'], ['Nông trại', '/garden'], ['Cài đặt', '/settings']]) {
    await menu.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  }
});

test('TC-83 links on the Practice and More pages open the right pages', async ({ page }) => {
  await startAsGuest(page);
  const lists = {
    '/practice': ['/listening', '/reading', '/lessons', '/writing', '/speaking', '/grammar', '/cloze', '/paraphrase'],
    '/more': ['/tests', '/ai', '/notebook', '/garden', '/settings', '/sources'],
  };
  for (const [from, targets] of Object.entries(lists)) {
    for (const to of targets) {
      await page.goto(from);
      await page.getByRole('main').locator(`a[href="${to}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${to}$`));
    }
  }
});
