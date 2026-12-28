const { chromium } = require('playwright');
const vw = +process.argv[2] || 1440, vh = +process.argv[3] || 900, rm = process.argv[4] === 'rm';
(async () => { const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const m = vw < 600; const p = await (await b.newContext({ viewport: { width: vw, height: vh }, isMobile: m, hasTouch: m, reducedMotion: rm ? 'reduce' : 'no-preference' })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto('http://127.0.0.1:8791/portfolio/ferrari-of-puerto-rico-g.html', { waitUntil: 'load' }); await p.waitForTimeout(800);
  const live = await p.evaluate(() => document.querySelector('.g3').classList.contains('g3-live'));
  const sel = live ? '.g3-run' : '.g3-flat';
  const g = await p.evaluate(s => { const r = document.querySelector(s); return { top: r.getBoundingClientRect().top + scrollY, h: r.offsetHeight }; }, sel);
  await p.evaluate(y => scrollTo(0, y), Math.round(g.top - vh)); await p.waitForTimeout(3000);
  const tag = `${vw}${rm ? '-rm' : ''}`;
  const fr = live ? [.0, .1, .16, .19, .24, .42, .58, .66, .72, .76, .82, .9, 1] : [0, .3, .6, .9]; let k = 0;
  for (const f of fr) { await p.evaluate(y => scrollTo(0, y), Math.round(live ? g.top + (g.h - vh) * f : g.top - 40 + (g.h - vh) * f)); await p.waitForTimeout(1300); await p.screenshot({ path: `pt/${tag}-${String(k++).padStart(2, '0')}.jpg`, quality: 72 }); }
  const geo = live ? await p.evaluate(() => { const r = e => { const b = document.querySelector(e).getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); }; return { col: r('.g3-col'), fr: r('.g3-fr'), top: r('.g3-top'), caps: r('.g3-caps'), ph: r('.g3-ph') }; }) : {};
  console.log(tag, live ? 'live' : 'flat', JSON.stringify(geo), 'overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'errors', errs.length, errs.slice(0, 3)); await b.close(); })();
