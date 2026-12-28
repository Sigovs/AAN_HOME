// the whole home page in one long capture: pinned sections unpinned, everything revealed and loaded first
const { chromium } = require('playwright');
const mode = process.argv[2] || 'd';
(async () => { const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
  const D = mode === 'd' ? { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
  const p = await (await b.newContext(D)).newPage();
  await p.goto('http://127.0.0.1:8797/index.html', { waitUntil: 'load' });
  await p.evaluate(() => { try { localStorage.setItem('fpr-popup-seen', '1'); } catch (e) {} });
  await p.reload({ waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(async () => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 140)); } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 600));
    await Promise.all([...document.images].map(i => i.decode ? i.decode().catch(() => {}) : 0)); });
  await p.addStyleTag({ content: `html,body{scroll-behavior:auto!important}
    .pr-pinned{position:relative!important;top:auto!important}
    .header{position:absolute!important}
    *,*::before,*::after{transition:none!important;animation-play-state:paused!important}
    .pr-pop,.pr-sms,.pr-drawer{display:none!important}
    [class*="genesys"],[id*="genesys"]{display:none!important}` });
  await p.waitForTimeout(800);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  // in parts: one capture taller than 16384 device px wraps round to the top of the page (Chromium texture limit)
  const W = D.viewport.width; let k = 0;
  for (let y = 0; y < H; y += 4000, k++) await p.screenshot({ path: `long/home-${mode}-${k}.png`, fullPage: true, clip: { x: 0, y, width: W, height: Math.min(4000, H - y) } });
  console.log(mode, 'height', H); await b.close(); })();
