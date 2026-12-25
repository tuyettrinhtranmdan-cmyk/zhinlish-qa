const { chromium } = require('@playwright/test');
const B = 'https://bloomenglish.vercel.app';
(async () => {
  require('fs').mkdirSync('out', { recursive: true });
  const b = await chromium.launch();
  const open = async (w, h) => { const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }); const g = await c.newPage(); g.setDefaultTimeout(80000); return g; };
  const shot = async (g, n, full = false) => { await g.waitForTimeout(1200); await g.screenshot({ path: `out/${n}.png`, fullPage: full }); console.log(n); };
  const run = async (n, f) => { try { await f(); } catch (e) { console.log('FAIL', n, String(e).slice(0, 300)); } };
  const go = async (g, p) => { await g.goto(B + p); await g.locator('main').first().waitFor(); };
  const guest = async (g) => { await g.getByRole('button', { name: 'Dùng thử ngay' }).click(); await g.getByRole('button', { name: 'Bắt đầu học' }).click(); await g.getByRole('heading', { name: 'Hôm nay học gì?' }).waitFor(); };
  const p = await open(500, 900), d = await open(1366, 768);
  await go(p, '/login'); await p.getByRole('button', { name: 'Đăng nhập' }).click(); await shot(p, 'UI-02'); await guest(p);
  await go(d, '/login'); await guest(d);
  await run('UI-45', async () => {
    await go(d, '/ai'); await d.getByText(/còn \d\/\d lượt/).waitFor(); await d.getByRole('button', { name: 'Phân biệt affect và effect' }).click(); await d.getByRole('button', { name: 'Đang trả lời' }).waitFor();
    await d.getByRole('button', { name: 'Gửi', exact: true }).waitFor({ timeout: 90000 }); const s = await d.locator('.bubble.bot').last().innerText(); console.log('RAW SYMBOLS', JSON.stringify(s.match(/.{0,20}(\*|~~|__).{0,20}/g)), s.length); await shot(d, 'UI-46');
    await d.setViewportSize({ width: 500, height: 900 }); await shot(d, 'UI-45'); await d.setViewportSize({ width: 1366, height: 768 });
  });
  await b.close();
})();
