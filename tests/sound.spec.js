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
