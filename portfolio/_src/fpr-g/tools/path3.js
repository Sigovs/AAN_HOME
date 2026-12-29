// G 03 "one car, from the card to the test drive" (new 03, 2026-12-28): desktop captures of the dealer site, 1600x900 @2 (16:9, the frame's own aspect: a 1440x900 capture would have to lose the
// drawer's foot to a crop).
// (a) p-card-off: the range with the 12Cilindri card a little left of centre, no hover, no pointer;
// (b) p-form: the test drive drawer opened from that card's button, fully open, the pointer parked off the page.
// Prints the card PHOTO rect and the drawer PHOTO rect in viewport px (1600 x 900); stored as % in g3.html.
// Serve the site copy first:  cd portfolio/media/case/ferrari-of-puerto-rico/site && python3 -m http.server 8797
// Run:  NODE_PATH=<a node_modules with playwright> node path3.js <out dir>
const { chromium } = require('playwright');
const path = require('path');
const OUT = path.resolve(process.argv[2] || '.');
(async () => {
  const b = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined, args: ['--hide-scrollbars'] });
  const p = await (await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await p.goto('http://127.0.0.1:8797/index.html', { waitUntil: 'load' });
  await p.evaluate(() => { try { localStorage.setItem('fpr-popup-seen', '1'); } catch (e) {} });
  await p.reload({ waitUntil: 'load' });
  await p.evaluate(async () => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.decode ? i.decode().catch(() => {}) : 0)); });
  const top = await p.evaluate(() => document.querySelector('.pr-lineup').getBoundingClientRect().top + scrollY);
  await p.evaluate(y => scrollTo(0, y - 60), top); await p.waitForTimeout(900);
  await p.mouse.move(1439, 899);
  // the 12Cilindri card: its left edge at 36 % of the screen (a little left of centre), by the track's own scroll
  await p.evaluate(() => {
    const tr = document.querySelector('.pr-lineup__track'); tr.style.scrollSnapType = 'none'; tr.style.scrollBehavior = 'auto';
    const a = [...document.querySelectorAll('.pr-model')].find(e => /12Cilindri$/.test(e.querySelector('.pr-model__name').textContent.trim()));
    const r = a.getBoundingClientRect(); tr.scrollLeft += r.left - innerWidth * .36;
  });
  await p.waitForTimeout(1200);
  const card = await p.evaluate(() => { const a = [...document.querySelectorAll('.pr-model')].find(e => /12Cilindri$/.test(e.querySelector('.pr-model__name').textContent.trim()));
    const r = a.querySelector('.pr-model__img').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
  console.log('card photo', JSON.stringify(card));
  await p.screenshot({ path: OUT + '/p-card-off.png' });
  await p.click('button[data-car="Ferrari 12Cilindri"]'); await p.waitForTimeout(2000);
  await p.mouse.move(2, 899); await p.waitForTimeout(500);
  const form = await p.evaluate(() => { const i = document.querySelector('.pr-lead__img img'); const r = i.getBoundingClientRect(); const cs = getComputedStyle(i);
    return { rect: [r.left, r.top, r.width, r.height], fit: cs.objectFit, pos: cs.objectPosition, src: i.getAttribute('src') }; });
  console.log('form photo', JSON.stringify(form));
  await p.screenshot({ path: OUT + '/p-form.png' });
  await b.close();
})();
