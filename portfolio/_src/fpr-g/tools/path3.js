// G 03 "one buyer's path": desktop captures of the dealer site, 1440x900 @2.
// p-card-off: the range with the 12Cilindri card in view, no hover; p-card-on: pointer on the card;
// p-form: the test drive pop-up opened from that card's button. Prints the click points in viewport px.
const { chromium } = require('playwright');
const OUT = process.argv[2];
(async () => { const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('http://127.0.0.1:8797/index.html', { waitUntil: 'load' }); await p.evaluate(() => { try { localStorage.setItem('fpr-popup-seen', '1'); } catch (e) {} }); await p.reload({ waitUntil: 'load' });
  await p.evaluate(async () => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.decode ? i.decode().catch(() => {}) : 0)); });
  const top = await p.evaluate(() => document.querySelector('.pr-lineup').getBoundingClientRect().top + scrollY);
  await p.evaluate(y => scrollTo(0, y - 60), top); await p.waitForTimeout(900);
  await p.mouse.move(720, 60);
  for (let i = 0; i < 2; i++) { await p.click('.pr-lineup [aria-label="Next models"]'); await p.waitForTimeout(1500); }
  await p.mouse.move(1400, 880); await p.waitForTimeout(1200);
  const pts = await p.evaluate(() => { const a = [...document.querySelectorAll('.pr-model')].find(e => /12Cilindri$/.test(e.querySelector('.pr-model__name').textContent.trim()));
    const n = a.querySelector('.pr-model__name').getBoundingClientRect(), r = a.getBoundingClientRect(), td = a.parentElement.querySelector('.pr-model__td').getBoundingClientRect();
    return { card: [r.left, r.top, r.width, r.height], name: [n.left + n.width / 2, n.top + n.height / 2], td: [td.left + td.width * .4, td.top + td.height / 2] }; });
  console.log(JSON.stringify(pts));
  await p.screenshot({ path: OUT + '/p-card-off.png' });
  await p.mouse.move(pts.name[0], pts.name[1] - 120, { steps: 8 }); await p.waitForTimeout(1000);
  await p.screenshot({ path: OUT + '/p-card-on.png' });
  await p.mouse.move(pts.td[0], pts.td[1], { steps: 6 }); await p.waitForTimeout(700);
  await p.screenshot({ path: OUT + '/p-card-td.png' });
  await p.click('button[data-car="Ferrari 12Cilindri"]'); await p.waitForTimeout(1800);
  await p.mouse.move(1430, 890);
  await p.waitForTimeout(400);
  await p.screenshot({ path: OUT + '/p-form.png' });
  const f = await p.evaluate(() => { const d = [...document.querySelectorAll('dialog,[role=dialog],.pr-pop,.pr-lead')].filter(e => e.getBoundingClientRect().width > 0).map(e => { const r = e.getBoundingClientRect(); return e.className + ' ' + [r.left, r.top, r.width, r.height].map(Math.round); }); return d; });
  console.log(JSON.stringify(f));
  await b.close(); })();
