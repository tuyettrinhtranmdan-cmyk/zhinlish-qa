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
  for (const [id, path] of [['UI-15', '/tests'], ['UI-17', '/tests/mini/1'], ['UI-19', '/tests/mock'], ['UI-24', '/writing'], ['UI-25', '/writing/wp0'], ['UI-32', '/cloze'], ['UI-41', '/notebook'], ['UI-54', '/sources'], ['UI-62', '/khong-ton-tai']]) await run(id, async () => { await go(p, path); await shot(p, id); });
  await run('UI-55', async () => { await go(p, '/settings'); await p.getByText('Màu nền').scrollIntoViewIfNeeded(); await p.mouse.move(250, 400); await p.mouse.wheel(0, 260); await shot(p, 'UI-55'); });
  await run('UI-16', async () => { await go(d, '/tests'); await shot(d, 'UI-16'); });
  await run('UI-21', async () => {
    await go(p, '/listening/0'); await p.getByRole('button', { name: /^Nộp bài/ }).waitFor(); await shot(p, 'BUG-09');
    const f = p.locator('main input.field'); for (let i = 0; i < 5; i++) await f.nth(i).fill('x');
    await p.getByRole('button', { name: 'Nộp bài (5/5)' }).click(); await shot(p, 'UI-21', true);
  });
  await run('UI-65', async () => {
    await go(p, '/tests/mock'); await p.getByRole('button', { name: /^Listening/ }).click();
    const a = ['Trent', '6148', 'Wednesday', '6:15', '12'], f = p.getByRole('textbox'); const n = await f.count(); console.log('boxes', n);
    for (let i = 0; i < n; i++) await f.nth(i).fill(a[i] || 'zzz');
    p.once('dialog', (x) => x.accept()); await p.getByRole('button', { name: 'Nộp bài' }).click(); await shot(p, 'UI-65');
  });
  await run('UI-67', async () => {
    await go(p, '/tests/mock'); await p.getByRole('button', { name: /^Writing/ }).click(); const t = p.getByRole('textbox');
    await t.nth(0).fill(Array(18).fill('word').join(' ')); await t.nth(1).fill(Array(12).fill('word').join(' '));
    await p.getByRole('button', { name: 'Nộp bài Writing' }).scrollIntoViewIfNeeded(); await p.mouse.move(250, 300); await p.mouse.wheel(0, 5000); await shot(p, 'UI-67');
  });
  await run('UI-45', async () => {
    await go(d, '/ai'); await d.getByRole('button', { name: 'Phân biệt affect và effect' }).click(); await d.getByText('Còn', { exact: false }).first().waitFor().catch(() => {});
    await d.getByRole('button', { name: 'Gửi', exact: true }).waitFor({ timeout: 90000 }); const s = await d.locator('.bubble.bot').last().innerText(); console.log('RAW SYMBOLS', JSON.stringify(s.match(/.{0,20}(\*|~~|__).{0,20}/g)), s.length); await shot(d, 'UI-46');
    await d.setViewportSize({ width: 500, height: 900 }); await shot(d, 'UI-45'); await d.setViewportSize({ width: 1366, height: 768 });
  });
  for (const [g, id] of [[p, 'UI-63'], [d, 'UI-64']]) await run(id, async () => { await go(g, '/settings'); await g.getByRole('button', { name: 'Tối' }).click(); await g.waitForTimeout(800); await go(g, '/khong-ton-tai'); await shot(g, id); });
  await b.close();
})();
