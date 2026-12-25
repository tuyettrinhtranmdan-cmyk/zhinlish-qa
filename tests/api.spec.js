const { test, expect } = require('@playwright/test');
const { API } = require('./helpers');

for (const path of ['/auth/me', '/state', '/admin/stats', '/ai/status']) {
  test(`TC-35 GET ${path} without a token returns 401`, async ({ request }) => {
    const res = await request.get(API + path, { timeout: 80_000 });
    expect(res.status()).toBe(401);
  });
}

test('TC-36 health check returns ok', async ({ request }) => {
  const res = await request.get(`${API}/health`, { timeout: 80_000 });
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ ok: true });
});
