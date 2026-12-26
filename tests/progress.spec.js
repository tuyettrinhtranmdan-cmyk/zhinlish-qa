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
  await expect(page.getByRole('link', { name: 'Ôn 10 từ đến hạn', exact: true })).toBeVisible();
  await expect(page.getByText('Luyện bổ sung')).toBeVisible();
  await expect(page.getByText('Luyện từ khó')).toHaveCount(0);
});

test('TC-100 a set with no due words does not start extra practice by itself', async ({ page }) => {
  await learnWords(page, [{ set: 'pv', count: 3 }, { set: 'ngsl', count: 4, isDue: true }]);
  await page.goto('/session?src=pv&mode=due&n=10');
  await expect(page.getByText('Bộ này không còn từ đến hạn')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ôn 4 từ đến hạn', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Luyện thêm, không đổi lịch ôn' }).click();
  await expect(page.locator('.step')).toBeVisible();
});

for (const [lang, start, version] of [['vi', 'Ôn 6 từ đến hạn', /^Phiên bản /], ['en', 'Review 6 due words', /^Version /], ['ko', '복습할 단어 6개', /^버전 /]]) {
  test(`TC-109 the review button is short and on one line on phones (${lang})`, async ({ page }) => {
    await learnWords(page, [{ set: 'w', count: 6, isDue: true }, { set: 'pv', count: 1, isDue: true }, { set: 'ngsl', count: 4, isDue: true }]);
    await page.evaluate((l) => localStorage.setItem('zhin-lang', l), lang);
    for (const width of [320, 390, 430]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/revise');
      const button = page.getByRole('link', { name: start, exact: true });
      await expect(button).toHaveAttribute('href', '/session?src=w&mode=due&n=10');
      expect(await button.evaluate((el) => { const r = document.createRange(); r.selectNodeContents(el); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; })).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.goto('/settings');
    await expect(page.getByText(version)).toBeVisible();
  });
}

/** Answers every question of the open session (right or wrong) until the result page. */
async function finishSession(page) {
  await expect(page.locator('.step')).toBeVisible();
  while (!(await page.getByText('Hoàn thành!').isVisible())) {
    const options = page.locator('button.opt');
    if (await options.count()) await options.first().click(); else await page.getByRole('button', { name: 'Không nhớ' }).click();
    await page.locator('.fbpop button.primary').click();
    await expect(page.locator('.fbpop')).toHaveCount(0);
  }
}

test('TC-111 one finished due review completes the daily review task', async ({ page }) => {
  test.setTimeout(120_000);
  await learnWords(page, [{ set: 'ngsl', count: 12, isDue: true }]);
  const task = page.locator('a.task', { hasText: 'Ôn từ đã học' });
  const done = page.locator('a.task.done');

  await page.goto('/session?src=ngsl&mode=due&n=5'); // leave in the middle
  await page.locator('button.opt').first().click();
  await page.goto('/');
  await expect(task).toContainText('12 từ đến hạn');
  await expect(done).toHaveCount(0);

  await page.goto('/session?src=ngsl&mode=extra&n=5'); // extra practice does not count
  await finishSession(page);
  await page.goto('/');
  await expect(task).toContainText('12 từ đến hạn');
  await expect(done).toHaveCount(0);

  await page.goto('/session?src=ngsl&mode=due&n=5');
  await finishSession(page);
  await page.getByRole('button', { name: 'Nghỉ ở đây' }).click();
  await page.getByRole('link', { name: 'Hôm nay' }).first().click(); // no reload: the page changes at once
  await expect(task).toContainText('Đã ôn 5 từ · Còn 7 từ đến hạn');
  await expect(done).toHaveCount(1);
  await expect(page.locator('.ring')).toHaveText('33%');
  await page.reload();
  await expect(done).toHaveCount(1);
});
