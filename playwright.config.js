const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 90_000, // the free API server can take about a minute to wake up
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }], ['./reporters/summary.js']],
  use: {
    baseURL: process.env.BASE_URL || 'https://bloomenglish.vercel.app',
    serviceWorkers: 'block', // so mocked requests are not bypassed
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
