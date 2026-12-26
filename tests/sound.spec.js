const { test, expect } = require('@playwright/test');
const { startAsGuest } = require('./helpers');

test('TC-108 every answer in Reading plays one sound, even with the last result still open', async ({ page }) => {
  await page.addInitScript(() => {
    window.sounds = 0;
    const { play } = HTMLMediaElement.prototype;
    HTMLMediaElement.prototype.play = function (...args) { window.sounds += 1; return play.apply(this, args); };
  });
  await startAsGuest(page);
  await page.goto('/reading/0');
  const answers = page.getByRole('button', { name: 'True', exact: true });
  await expect(answers.first()).toBeVisible();
  const total = await answers.count();
  for (let i = 0; i < total; i++) {
    await answers.nth(i).dispatchEvent('click'); // the result of the last answer stays open
    await expect.poll(() => page.evaluate(() => window.sounds)).toBe(i + 1);
  }
});

test('TC-110 a stuck answer sound is played again once and written in the sound log', async ({ page }) => {
  // The first player says that it plays, but its time never moves, like a broken player on a phone
  await page.addInitScript(() => {
    window.plays = 0;
    const { play } = HTMLMediaElement.prototype;
    HTMLMediaElement.prototype.play = function (...args) { window.plays += 1; return window.plays === 1 ? Promise.resolve() : play.apply(this, args); };
  });
  await startAsGuest(page);
  await page.goto('/reading/0');
  await page.getByRole('button', { name: 'True', exact: true }).first().click();
  await expect.poll(() => page.evaluate(() => window.plays)).toBe(2);
  await page.waitForTimeout(1_500);
  expect(await page.evaluate(() => window.plays)).toBe(2);
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Nhật ký âm thanh' }).click();
  await expect(page.getByRole('textbox', { name: 'Nhật ký âm thanh' })).toHaveValue(/started .*2nd try[\s\S]*FAILED stuck/);
});
