/* Shot list (PLAN.md section 6). Each go() is the clip from its first recorded frame. */
const nx = '[data-hero] [data-next]';
const HDR = 'header.site-header';
const hdrH = a => a.run(() => { const h = document.querySelector('.site-header'); return h ? Math.round(h.getBoundingClientRect().bottom) : 0; });
const to = async (a, sel, s = 1.3, extra = 0) => { const o = await hdrH(a); await a.scroll(sel, s, o + extra); };
const park = async a => { if (!a.phone) await a.p.mouse.move(a.W * .62, a.H * .42); };
const heroLoop = (n, hold) => async a => {
  await park(a); await a.hold(hold);
  for (let i = 0; i < n; i++) { await a.click(nx); await park(a); await a.hold(hold); }
};
const prepY = sel => async a => { await a.p.evaluate(async s => { const e = document.querySelector(s); const h = document.querySelector('.site-header'); const y = e.getBoundingClientRect().top + scrollY; window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }, sel); await a.p.waitForTimeout(2500); };
const pinStop = async (a, n) => a.run(n => { const pin = document.querySelector('[data-showcase-pin]'); const top = pin.getBoundingClientRect().top + scrollY; const dist = pin.offsetHeight - innerHeight; return n === 0 ? top : top + dist / 6 * (n + .5); }, n);
const range = async a => {
  await a.hold(1.8);
  for (let n = 1; n < 6; n++) { await a.scroll(await pinStop(a, n), 1.3); await a.hold(1.8); }
};
const tour = (stops, hold = 2, sp = 1.4) => async a => {
  await a.hold(hold);
  for (const s of stops) { if (typeof s === 'function') await s(a); else { await to(a, s, sp); await a.hold(hold); } }
};
// slide 10 (data-go 9) chosen before the clock stops, its lines in; at the first recorded frame its film goes back to 0
const unveil = async a => { await a.p.click('[data-hero] [data-go="9"]'); await a.p.waitForTimeout(3000); if (!a.phone) await a.p.mouse.move(a.W * .62, a.H * .42); };
const restart = a => a.run(() => { const v = document.querySelector('#hero-slide-10 video'); if (v) v.currentTime = 0; });
export const clips = {
  home:  { url: 'index_v5.html', settle: 3500, prep: unveil, go: async a => { await park(a); await restart(a); await a.hold(8.4); for (const n of [1, 2, 7]) { await a.click(`[data-hero] [data-go="${n}"]`); await park(a); await a.hold(3.6); } } },   // opens on slide 10, the Revuelto unveiled at Lamborghini Miami, from the first frame of its film (the case hero cuts into it), then Lamborghini Miami, Temerario Spyder, Revuelto SV
  range: { url: 'index_v5.html', settle: 1000, prep: async a => { const y = await pinStop(a, 0); await a.p.evaluate(y => window.__lenis.scrollTo(y, { immediate: true, force: true }), y); await a.p.waitForTimeout(3000); }, go: range },
  model: { url: 'model-temerario.html', settle: 3000, go: tour(['.mnum', '#exterior', '#in-stock'], 1.8, 1.2) },   // ends on the cars in stock; images eager (rec.mjs) so nothing lands mid-scroll
  vdp:   { url: 'vdp.html', settle: 3500, go: async a => { await park(a); await a.hold(2); await a.click('.vdp-gallery__nav--next'); await park(a); await a.hold(1.4); await a.click('.vdp-gallery__nav--next'); await park(a); await a.hold(1.4); await to(a, '.vdp-sections', 1.4, 24); await a.hold(2); } },
  adp:   { url: 'ad-personam.html', settle: 3500, go: async a => { const end = await a.run(() => document.querySelector('#steps').getBoundingClientRect().top + scrollY - innerHeight);
           await a.hold(2); await to(a, '#programme', 1.4); await a.hold(2); await a.scroll(end, 1.4); await a.hold(2); } },
  story: { url: 'our-story.html', settle: 3500, go: tour(['.chap', '.quote', async a => { await to(a, '#pictures', 1.5, -700); await a.hold(2); }], 1.6, 1.3) },   // ends on the picture film's first full spread
  rest:  { url: 'index_v5.html', settle: 1000, prep: async a => { await a.p.evaluate(() => { const y = document.querySelector('#service').getBoundingClientRect().top + scrollY - document.querySelector('.site-header').getBoundingClientRect().bottom; window.__lenis.scrollTo(y, { immediate: true, force: true }); }); await a.p.waitForTimeout(3000); },
           go: tour(['#house', '#visit'], 2) },   // Service, Since 1988, Visit (ends on the visit, the footer's first line under it)
  'home-m':  { url: 'index_v5.html', phone: true, settle: 3500, prep: unveil, go: async a => { await restart(a); await a.hold(8.4); for (const n of [1, 2, 7]) { await a.click(`[data-hero] [data-go="${n}"]`); await a.hold(3.4); } } },
  'range-m': { url: 'index_v5.html', phone: true, settle: 1000, prep: async a => { const y = await pinStop(a, 0); await a.p.evaluate(y => window.__lenis.scrollTo(y, { immediate: true, force: true }), y); await a.p.waitForTimeout(3000); }, go: range },
  'model-m': { url: 'model-temerario.html', phone: true, settle: 3000, go: tour(['.mnum', '#exterior'], 2) },
  'srp-m':   { url: 'srp.html', phone: true, settle: 3500, go: async a => { await a.hold(1.8); for (let i = 0; i < 3; i++) { const top = 351; await a.scroll(`.srp-results article@${i + 1}`, 1.2, top + 12); await a.hold(1.6); } } },
  'vdp-m':   { url: 'vdp.html', phone: true, settle: 3500, go: async a => { await a.hold(2); await a.click('.vdp-gallery__nav--next'); await a.hold(1.3); await a.click('.vdp-gallery__nav--next'); await a.hold(1.3); await to(a, '.vdp-panel__price', 1.4, 16); await a.hold(2); } },
  'adp-m':   { url: 'ad-personam.html', phone: true, settle: 3500, go: async a => { const end = await a.run(() => document.querySelector('#steps').getBoundingClientRect().top + scrollY - innerHeight);
           await a.hold(2); await to(a, '#programme', 1.4); await a.hold(2); await to(a, '#process', 1.4); await a.hold(2); } },
  'story-m': { url: 'our-story.html', phone: true, settle: 3500, go: tour(['.chap', '.quote'], 2) },
  'rest-m':  { url: 'index_v5.html', phone: true, settle: 1000, prep: async a => { await a.p.evaluate(() => { const y = document.querySelector('#service').getBoundingClientRect().top + scrollY - document.querySelector('.site-header').getBoundingClientRect().bottom; window.__lenis.scrollTo(y, { immediate: true, force: true }); }); await a.p.waitForTimeout(3000); },
           go: tour(['#house', '#visit'], 1.8) },
};
