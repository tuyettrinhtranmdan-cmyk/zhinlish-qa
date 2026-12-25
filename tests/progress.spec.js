const { test, expect } = require('@playwright/test');
const { startAsGuest } = require('./helpers');

const card = (due) => ({ state: 'review', d: 5.1618, s: 3.7, reps: 1, lapses: 0, last: 1, due });

/** Puts learned words in the guest's browser. The word ids come from the content the site itself loads. */
async function learnWords(page, sets) {
  await startAsGuest(page);
  await page.goto('/lessons');
  await expect(page.locator('main h1')).toBeVisible();
  await page.evaluate((list) => {
    const content = JSON.parse(localStorage.getItem('bloom-content'));
    const state = JSON.parse(localStorage.getItem('bloom-state'));
    for (const { set, count, due } of list) {
      const ids = (set === 'w' ? content.words : content.decks[set].items).slice(0, count).map((x) => x.id);
      const cards = Object.fromEntries(ids.map((id) => [id, { ...due }]));
      if (set === 'w') state.cards = cards; else state.decks[set] = cards;
    }
    localStorage.setItem('bloom-state', JSON.stringify(state));
  }, sets.map((s) => ({ ...s, due: card(s.isDue ? Date.now() - 1000 : Date.now() + 5 * 864e5) })));
}

test('TC-98 Today and Practice show the same share of words', async ({ page }) => {
  await learnWords(page, [{ set: 'ngsl', count: 35 }]);
  await page.goto('/');
  const today = await page.getByText(/^Kho từ đã phủ/).textContent();
  const [, learned, total] = today.match(/\((\d+)\/(\d+)\)/);
  expect(learned).toBe('35');
  await page.goto('/practice');
  const vocabulary = page.locator('a.card', { hasText: 'Vocabulary' });
  await expect(vocabulary).toContainText(`Đã học 35/${total} từ trong toàn kho`);
  await expect(vocabulary).toContainText(`${Math.round((35 / Number(total)) * 100)}%`);
});

test('TC-99 due words: total, sets, and words that were never wrong', async ({ page }) => {
  await learnWords(page, [{ set: 'ngsl', count: 12, isDue: true }, { set: 'w', count: 6, isDue: true }, { set: 'pv', count: 3, isDue: true }]);
  await page.goto('/revise');
  await expect(page.getByText('21 từ đang chờ')).toBeVisible();
  for (const label of ['Common Words · 12', 'Từ vựng theo chủ đề · 6', 'Phrasal Verbs · 3']) await expect(page.getByText(label, { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ôn 10 từ đến hạn · Common Words' })).toBeVisible();
  await expect(page.getByText('Luyện bổ sung')).toBeVisible();
  await expect(page.getByText('Luyện từ khó')).toHaveCount(0);
});

test('TC-100 a set with no due words does not start extra practice by itself', async ({ page }) => {
  await learnWords(page, [{ set: 'pv', count: 3 }, { set: 'ngsl', count: 4, isDue: true }]);
  await page.goto('/session?src=pv&mode=due&n=10');
  await expect(page.getByText('Bộ này không còn từ đến hạn')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ôn 4 từ đến hạn · Common Words' })).toBeVisible();
  await page.getByRole('link', { name: 'Luyện thêm, không đổi lịch ôn' }).click();
  await expect(page.locator('.step')).toBeVisible();
});
