/* Ferrari Genuine Store case: the recordings, one at a time.  node clips.js <name> [base]
   base defaults to the recording server http://127.0.0.1:8804. Frames go to $FGS_FRAMES/<name>/ (scratch), the lossless
   still of the first frame to $FGS_FRAMES/<name>-still.png. Encode with enc.py. */
const rec = require('./rec');
const path = require('path');
const name = process.argv[2], BASE = (process.argv[3] || 'http://127.0.0.1:8804') + '/portfolio/media/case/ferrari-genuine-store/site/v3/';
const FR = process.env.FGS_FRAMES || '/private/tmp/claude-501/s/021571233529/scratchpad/fgs/frames';
const D = { vw: 1440, vh: 900 }, M = { vw: 390, vh: 844 };
// the bag the checkout recordings start with: the jacket and the cap (the store keeps its bag in sessionStorage)
const BAG = { 'fgs-bag': JSON.stringify([{ slug: 'quilted-hooded-down-jacket', qty: 1 }, { slug: 'baseball-cap-with-metal-prancing-horse', qty: 1 }]) };   // key cauleyGenuineBag

async function rects(R, file, sels) {   // the object areas in the still, in viewport px (for the page's signature layers)
  const r = await R.page.evaluate(ss => { const o = {}; Object.keys(ss).forEach(k => { o[k] = [...document.querySelectorAll(ss[k])].map(e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(v => Math.round(v * 10) / 10); }).filter(b => b[1] < innerHeight && b[1] + b[3] > 0); }); return o; }, sels);
  require('fs').writeFileSync(file, JSON.stringify({ vw: R.vw, vh: R.vh, rects: r }));
}
const S = {
  // 00: the home. Hero held, departments, New in, then the end dissolves into the start.
  async home(R, m) {
    await R.prep(); await R.still(FR + '/home' + (m ? '-m' : '') + '-still.png');
    await rects(R, FR + '/home' + (m ? '-m' : '') + '-rects.json', { hero: '.slide--1 .slide__img', img: '.slide--1 .slide__img img' });
    await R.hold(3.2);
    await R.scrollToEl(m ? '#h-index, .index' : '.index', m ? 120 : 260, 1.3); await R.hold(2.4);
    await R.scrollToEl('#rail, .rail', m ? 220 : 330, 1.3); await R.hold(2.4);
  },
  // 02: the shop, scrolled to its grid; Collectibles, the grid reflows; All again (ends where it began: a seamless loop)
  async shop(R, m) {
    await R.prep();
    await R.page.evaluate(y => scrollTo(0, y), await R.page.evaluate(mm => { const e = document.querySelector('.plp__head') || document.querySelector('h1'); const hd = document.querySelector('.shead, .store-head, [class*="shead"]'); const sticky = [...document.querySelectorAll('body *')].find(x => { const c = getComputedStyle(x); return (c.position === 'sticky' || c.position === 'fixed') && x.getBoundingClientRect().height > 30 && x.getBoundingClientRect().height < 140 && x.offsetParent !== null; }); const sh = sticky ? sticky.getBoundingClientRect().height : 64; return Math.round(e.getBoundingClientRect().top + scrollY - sh - (mm ? 16 : 28)); }, m));
    await R.page.waitForTimeout(300);
    await R.still(FR + '/shop' + (m ? '-m' : '') + '-still.png');
    await rects(R, FR + '/shop' + (m ? '-m' : '') + '-rects.json', { shot: '.pgrid .tile .shot', img: '.pgrid .tile .shot img' });
    await R.hold(2.4);
    const chips = await R.page.evaluate(() => [...document.querySelectorAll('.plp a, .plp button')].filter(e => /collectibles|^\s*all/i.test(e.textContent)).map(e => { e.dataset.rec = /collectibles/i.test(e.textContent) ? 'col' : 'all'; return e.dataset.rec; }));
    if (chips.length < 2) throw new Error('chips not found');
    await R.click('[data-rec="col"]', { from: [R.vw * .55, R.vh * .8] }); await R.hold(2.6);
    await R.click('[data-rec="all"]'); await R.hold(2.4);
  },
  // 03: the jacket's page; Add to bag, the store's drawer; closed again (the loop's start)
  async pdp(R, m, slug) {
    await R.prep(); await R.still(FR + '/' + R.name + '-still.png');
    await rects(R, FR + '/' + R.name + '-rects.json', { shot: '.pdp__shot', img: '.pdp__shot img' });
    await R.hold(2.4);
    if (m) { await R.scrollToEl('.pbuy', R.vh * .55, 1.2); await R.hold(.6); }
    await R.click('[data-add]', { from: [R.vw * .5, R.vh * .9] }); await R.hold(3.2);
    await R.click('.bagd__close'); await R.hold(1.4);
    if (m) { await R.scrollTo(0, 1.2); await R.hold(1.2); }
  },
  // 04: the parts department (every part names the car it fits), one on-car part's page, and the request for a part not listed
  async parts(R, m) {
    await R.prep();
    await R.page.evaluate(y => scrollTo(0, y), await R.page.evaluate(mm => { const e = document.querySelector('.plp__head'); return Math.round(e.getBoundingClientRect().top + scrollY - (mm ? 12 : 24)); }, m));
    await R.page.waitForTimeout(300); await R.hold(2.2);
    await R.scrollToEl('.pgrid .tile:nth-child(' + (m ? 3 : 5) + ')', m ? 70 : 120, 1.4); await R.hold(1.8);
    const sel = '.tile a[href*="front-aerodynamic"] .tile__name';
    await R.scrollToEl(sel, R.vh * .55, 1.0);
    await R.click(sel, { nav: true });
    await R.hold(2.2);
    if (m) { await R.scrollToEl('.pbuy__ask', R.vh * .6, 1.2); }
    await R.click('.pbuy__ask', { from: [R.vw * .5, R.vh * .85] }); await R.hold(.9);
    await R.type('#r-fn', 'Jordan', 16); await R.fill({ '#r-ln': 'Hale', '#r-em': 'jordan.hale@example.com', '#r-ph': '(248) 555-0142' }); await R.hold(.3);
    await R.type('#r-msg', 'A second set for the 296 GTB, please.', 22); await R.hold(2.2);
  },
  // 05: bag, delivery (FedEx / UPS), payment (Stripe card form), order confirmed
  async checkout(R, m) {
    await R.prep(); await R.hold(2.4);
    await R.click('.sum a.btn--primary, a.btn--primary[href="checkout.html"]', { from: [R.vw * .5, R.vh * .8], nav: true });
    await R.fill({ '#ck-em': 'jordan.hale@example.com', '#ck-ph': '(248) 555-0142', '#ck-fn': 'Jordan', '#ck-ln': 'Hale', '#ck-a1': '1 Example Avenue', '#ck-ci': 'West Bloomfield', '#ck-st': 'Michigan', '#ck-zi': '48322' });
    await R.hold(2.0);
    await R.scrollToEl('input[name="ship"]', m ? R.vh * .45 : R.vh * .5, 1.3); await R.hold(.6);
    await R.click('input[value="ups-nda"]', { from: [R.vw * .6, R.vh * .8] }); await R.hold(1.6);
    await R.scrollToEl('#to-payment', R.vh * .6, .9);
    await R.click('#to-payment', { then: pg => pg.evaluate(o => { const e = document.querySelector('#cks-payment'); scrollTo(0, Math.round(e.getBoundingClientRect().top + scrollY - o)); }, m ? 80 : 130) });
    await R.hold(1.0);
    await R.type('#ck-cn', '4242 4242 4242 4242', 24); await R.fill({ '#ck-ce': '12 / 29', '#ck-cv': '123', '#ck-cname': 'Jordan Hale' }); await R.hold(1.2);
    await R.scrollToEl('input[name="terms"]', R.vh * .55, 1.0);
    await R.click('input[name="terms"]', { out: false }); await R.hold(.5);
    await R.click('#ckform button[type="submit"]', { nav: true }); await R.hold(3.4);
  },
  // 06: the phone, one hand: the cap's page, Add to bag, the drawer
  async journey(R) {
    await R.prep(); await R.still(FR + '/journey-still.png');
    await rects(R, FR + '/journey-rects.json', { shot: '.pdp__shot', img: '.pdp__shot img' });
    await R.hold(2.2);
    await R.scrollToEl('.pbuy', R.vh * .55, 1.3); await R.hold(.5);
    await R.click('[data-add]', { from: [R.vw * .5, R.vh * .9] }); await R.hold(3.0);
    await R.click('.bagd__close'); await R.hold(.6);
    await R.scrollTo(0, 1.3); await R.hold(1.2);
  }
};

(async () => {
  const m = /-m$/.test(name), key = name.replace(/-m$/, '');
  const urls = { home: 'index.html', shop: 'shop.html', pdp: 'product-quilted-hooded-down-jacket.html', parts: 'shop.html?dept=parts',
    checkout: 'bag.html', journey: 'product-baseball-cap-with-metal-prancing-horse.html' };
  const o = Object.assign({ url: BASE + urls[key], out: path.join(FR, name) }, m || key === 'journey' ? M : D);
  // the checkout's demo values are filled by script: the store's floating labels are set to their filled state outright, so a
  // label never lies on a value (2026-12-28 review: Email* over the address, First name* over the value)
  if (key === 'checkout') o.css = '.fld input:not(:placeholder-shown)+label,.fld textarea:not(:placeholder-shown)+label{transform:translateY(-20px) scale(.8)!important}.fld label{transition:none!important}';
  if (key === 'checkout' || key === 'pdp' || key === 'journey') o.session = { cauleyGenuineBag: key === 'checkout' ? BAG['fgs-bag'] : '[]' };
  const R = await rec.open(o); R.name = name;
  const t = Date.now();
  await S[key](R, m);
  console.log(name, R.count(), 'frames', ((Date.now() - t) / 1000).toFixed(0) + 's');
  await R.close();
})().catch(e => { console.error(e); process.exit(1); });
