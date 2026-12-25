const { test, expect } = require('@playwright/test');
const { startAsGuest } = require('./helpers');

/** Five learned words of one topic, not due yet. Ids come from the content the site itself loads. */
async function studyTopic(page, topic, dueInCommonWords = 0) {
  await startAsGuest(page);
  await page.goto('/lessons');
  await expect(page.locator('main h1')).toBeVisible();
  await page.evaluate(([name, due]) => {
    const content = JSON.parse(localStorage.getItem('bloom-content'));
    const state = JSON.parse(localStorage.getItem('bloom-state'));
    const card = (at) => ({ state: 'review', d: 5.1618, s: 3.7, reps: 1, lapses: 0, last: Date.now() - 864e5, due: at });
    for (const w of content.words.filter((x) => x.topic === name).slice(0, 5)) state.cards[w.id] = card(Date.now() + 5 * 864e5);
    state.decks.ngsl = Object.fromEntries(content.decks.ngsl.items.slice(0, due).map((x) => [x.id, { ...card(Date.now() - 1000), last: 1 }]));
    localStorage.setItem('bloom-state', JSON.stringify(state));
  }, [topic, dueInCommonWords]);
  await page.goto('/');
}
const plan = (page) => page.getByRole('region', { name: 'Mục tiêu hôm nay' });

test('TC-101 a new learner gets one clear next step and no topic label', async ({ page }) => {
  await startAsGuest(page);
  await page.goto('/');
  await expect(plan(page).locator('.nextstep a')).toHaveText(/Học 5 từ mới/);
  await expect(plan(page).getByText('Cùng chủ đề', { exact: true })).toHaveCount(0);
});

test('TC-102 Education learners get words and an exercise on the same topic, after due words', async ({ page }) => {
  await studyTopic(page, 'Education', 4);
  await expect(plan(page).locator('.nextstep')).toContainText('Bước tiếp theo · Common Words');
  await expect(plan(page).locator('.nextstep a')).toHaveText(/Ôn 4 từ đến hạn/);
  await expect(plan(page).getByText('Cùng chủ đề', { exact: true })).toHaveCount(2);
  const reading = await plan(page).locator('a[href^="/reading/"]').getAttribute('href');
  const topic = await page.evaluate((i) => JSON.parse(localStorage.getItem('bloom-content')).reads[i].topic, Number(reading.split('/')[2]));
  expect(topic).toBe('Education');
});

test('TC-103 other topics are not moved to Education', async ({ page }) => {
  await studyTopic(page, 'Work');
  await expect(plan(page)).toContainText('Work & Careers');
  await expect(plan(page).getByText('Cùng chủ đề', { exact: true })).toHaveCount(0);
});

test('TC-105 the reason matches the day when the exercise was on another topic (BUG-33)', async ({ page }) => {
  await studyTopic(page, 'Education');
  await expect(plan(page)).toContainText('nên bài luyện hôm nay cũng cùng chủ đề');
  await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem('bloom-state'));
    state.history.push({ ts: Date.now(), type: 'reading', title: 'Reading · Smartphones and sleep', detail: '', status: 'done' });
    localStorage.setItem('bloom-state', JSON.stringify(state));
  });
  await page.reload();
  await expect(plan(page)).toContainText('Đã làm: Smartphones and sleep');
  await expect(plan(page)).toContainText('nên từ mới hôm nay thuộc chủ đề này');
  await expect(plan(page)).not.toContainText('nên bài luyện hôm nay cũng cùng chủ đề');
});
