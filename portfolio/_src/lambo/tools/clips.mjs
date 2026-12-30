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
const prepInv = async a => { await a.p.evaluate(ph => { const y = document.querySelector('#inventory').getBoundingClientRect().top + scrollY - document.querySelector('.site-header').getBoundingClientRect().bottom + (ph ? 80 : 56); window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }, a.phone); await a.p.waitForTimeout(3000); };
const bySections = (sels) => async a => { await a.hold(2.6);
  for (const q of sels) { await a.scroll(q, 1.4, 72); await a.hold(1.9);
    const extra = await a.run(([q, H]) => { const e = document.querySelector(q); return e.offsetHeight - (H - 72); }, [q, a.H]);
    if (extra > a.H * .2) { const y = await a.run(() => scrollY); await a.scroll(y + extra, 1.4); await a.hold(1.6); } }
  await a.scroll('bottom', 1.4); await a.hold(2.4); };
const innerHeightStep = a => Math.round(a.H * .72);
export const clips = {
  /* Service and parts (2026-12-30): each page top to foot at a reading pace */
  'svc': { url: 'service.html', settle: 2500, go: bySections(['#why', '#workshop', '#difference', '#pickup', '#roadside', '#request']) },
  'svc-m': { url: 'service.html', phone: true, settle: 2500, prep: async a => { await a.run(() => { const h = document.querySelector('.subhero__title'); if (!h) return; const box = h.parentElement.getBoundingClientRect().width; let f = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > box + 1 && f > 32) { f -= 2; h.style.fontSize = f + 'px'; } }); }, go: async a => { await a.hold(2.4); const H = await a.run(() => document.documentElement.scrollHeight - innerHeight);
      for (let y = innerHeightStep(a); y < Math.min(H, innerHeightStep(a) * 5); y += innerHeightStep(a)) { await a.scroll(y, 1.3); await a.hold(1.8); } await a.hold(.6); } },
  'parts': { url: 'order-parts.html', settle: 2500, go: bySections(['#about', '#how', '#steps', '#workshop', '#request']) },
  // 12 finale: the real service form fills itself (only the car's fields: no invented customer), Send, then the site's own done state
  'form': { url: 'service.html', H: 1200, settle: 2500,
    prep: async a => { await a.run(() => { const f = document.querySelector('.request__form-wrap'); document.body.style.paddingBottom = '1400px'; f.style.minHeight = f.offsetHeight + 'px'; if (window.__lenis) window.__lenis.resize(); const y = f.getBoundingClientRect().top + scrollY - 150; (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y));
      document.addEventListener('submit', e => { e.preventDefault(); e.stopImmediatePropagation(); }, true); }); },
    go: async a => {
      const type = async (sel, txt) => { await a.click(sel, { lead: .22, after: .1 }); for (const ch of txt) { await a.p.keyboard.type(ch); await a.step(); } await a.hold(.12); };
      const pick = async (sel, v) => { await a.click(sel, { lead: .22, after: .08 }); await a.p.selectOption(sel, v); await a.run(s => document.querySelector(s).blur(), sel); await a.hold(.18); };
      await a.hold(.5);
      await pick('#svc-model', 'Revuelto');
      await type('#svc-year', '2024');
      await type('#svc-zip', '33181');
      await pick('#svc-type', 'Scheduled maintenance');
      await type('#svc-message', 'Annual service.');
      await a.click('#svc-pickup + .check__box', { lead: .25, after: .15 }); await a.hold(.15);
      await a.click('.form__submit', { lead: .3, after: .15 });
      // the site's own done state; the page shifts so it lands in the same band the card shows (Model to Send)
      await a.run(() => { document.querySelector('#service-form').hidden = true; document.querySelector('[data-form-done]').hidden = false; const y = scrollY - 322; (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y)); });
      await a.hold(2.6);
    } },
  'tecnomar': { url: 'tecnomar63.html', settle: 3000, go: bySections(['.tec-num', '#exterior', '#interior', '.tec-versions', '.mgal', '#film', '#inquire']) },
  'tecnomar-m': { url: 'tecnomar63.html', phone: true, settle: 3000, prep: async a => { await a.run(() => { const h = document.querySelector('.subhero__title, .lhero h1, .tec-hero h1'); if (!h) return; const box = h.parentElement.getBoundingClientRect().width; let f = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > box + 1 && f > 32) { f -= 2; h.style.fontSize = f + 'px'; } }); }, go: async a => { await a.hold(2.4); const H = await a.run(() => document.documentElement.scrollHeight - innerHeight); for (let y = innerHeightStep(a); y < Math.min(H, innerHeightStep(a) * 6); y += innerHeightStep(a)) { await a.scroll(y, 1.3); await a.hold(1.8); } await a.hold(.6); } },
  'collision': { url: 'collision-center.html', settle: 2500, go: bySections(['#about', '#how', '#steps', '#workshop', '#request']) },
  'collision-m': { url: 'collision-center.html', phone: true, settle: 2500, prep: async a => { await a.run(() => { const h = document.querySelector('.subhero__title, .lhero h1, .tec-hero h1'); if (!h) return; const box = h.parentElement.getBoundingClientRect().width; let f = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > box + 1 && f > 32) { f -= 2; h.style.fontSize = f + 'px'; } }); }, go: async a => { await a.hold(2.4); const H = await a.run(() => document.documentElement.scrollHeight - innerHeight); for (let y = innerHeightStep(a); y < Math.min(H, innerHeightStep(a) * 6); y += innerHeightStep(a)) { await a.scroll(y, 1.3); await a.hold(1.8); } await a.hold(.6); } },
  'lifestyle': { url: 'lifestyle.html', settle: 2500, go: bySections(['#events', '#newsletter']) },
  'lifestyle-m': { url: 'lifestyle.html', phone: true, settle: 2500, prep: async a => { await a.run(() => { const h = document.querySelector('.subhero__title, .lhero h1, .tec-hero h1'); if (!h) return; const box = h.parentElement.getBoundingClientRect().width; let f = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > box + 1 && f > 32) { f -= 2; h.style.fontSize = f + 'px'; } }); }, go: async a => { await a.hold(2.4); const H = await a.run(() => document.documentElement.scrollHeight - innerHeight); for (let y = innerHeightStep(a); y < Math.min(H, innerHeightStep(a) * 6); y += innerHeightStep(a)) { await a.scroll(y, 1.3); await a.hold(1.8); } await a.hold(.6); } },
  'menu': { url: 'index_v5.html', settle: 2500, go: async a => { await a.hold(1.6); await a.click('[data-menu-open]', { lead: .5, after: .4 }); await a.hold(1.4);
      for (let i = 1; i <= 5; i++) { await a.click('.panes__secs li:nth-child(' + i + ') .panes__sec', { lead: .45, after: .3 }); await a.hold(1.5); }
      await a.click('[data-menu-close]', { lead: .5, after: .3 }); await a.hold(1.4); } },
  'menu-m': { url: 'index_v5.html', phone: true, settle: 2500, go: async a => { await a.hold(1.4); await a.click('[data-menu-open]', { lead: .45, after: .35 }); await a.hold(1.2);
      await a.click('.panes__secs li:nth-child(1) .panes__sec', { lead: .4, after: .3 }); await a.hold(1.8); await a.click('#panes-1 .panes__back', { lead: .4, after: .3 }); await a.hold(.8);
      await a.click('.panes__secs li:nth-child(4) .panes__sec', { lead: .4, after: .3 }); await a.hold(1.8); await a.click('#panes-4 .panes__back', { lead: .4, after: .3 }); await a.hold(.8);
      await a.click('[data-menu-close]', { lead: .45, after: .3 }); await a.hold(1.2); } },
  'parts-m': { url: 'order-parts.html', phone: true, prep: async a => { await a.run(() => { const h = document.querySelector('.subhero__title'); if (!h) return; const box = h.parentElement.getBoundingClientRect().width; let f = parseFloat(getComputedStyle(h).fontSize); h.style.overflowWrap = 'normal'; while (h.scrollWidth > box + 1 && f > 32) { f -= 2; h.style.fontSize = f + 'px'; } }); }, settle: 2500, go: async a => { await a.hold(2.4); const H = await a.run(() => document.documentElement.scrollHeight - innerHeight);
      for (let y = innerHeightStep(a); y < Math.min(H, innerHeightStep(a) * 4); y += innerHeightStep(a)) { await a.scroll(y, 1.3); await a.hold(1.8); } await a.hold(.6); } },
  'sched-m': { url: 'schedule-service.html', phone: true, prep: async a => { await a.run(() => { const h = document.querySelector('.subhero__title'); if (!h) return; const box = h.parentElement.getBoundingClientRect().width; let f = parseFloat(getComputedStyle(h).fontSize); h.style.overflowWrap = 'normal'; while (h.scrollWidth > box + 1 && f > 32) { f -= 2; h.style.fontSize = f + 'px'; } }); }, settle: 2500, go: async a => { await a.hold(2.4); const H = await a.run(() => document.documentElement.scrollHeight - innerHeight);
      for (let y = innerHeightStep(a); y < Math.min(H, innerHeightStep(a) * 4); y += innerHeightStep(a)) { await a.scroll(y, 1.3); await a.hold(1.8); } await a.hold(.6); } },
  /* 01 Home, round 5 (Alex, 2026-12-30: "show the whole home page"): top to footer at a human pace, holds on each band */
  'home-full': { url: 'index_v5.html', settle: 3000, go: async a => { await a.hold(3.2); await to(a, '.showcase', 1.6); await range(a);
      for (const s of ['#inventory', '#pre-owned', '.adp', '#service', '#collision', '#lifestyle', '#house', '#visit']) { await to(a, s, 1.5); await a.hold(2.2); }
      await a.scroll('bottom', 1.5); await a.hold(2.6); } },
  'home-full-m': { url: 'index_v5.html', phone: true, settle: 3000, go: async a => { await a.hold(3); await to(a, '.showcase', 1.4); await a.hold(2);
      for (const s of ['#inventory', '#pre-owned', '.adp', '#service', '#collision', '#lifestyle', '#house', '#visit']) { await to(a, s, 1.4); await a.hold(2); }
      await a.scroll('bottom', 1.4); await a.hold(2.4); } },
  /* entry 01 (round 4): the home below its slides, so the case never shows the hero twice: the showroom band, new, then pre-owned */
  home:  { url: 'index_v5.html', settle: 2500, prep: prepInv, go: async a => { await a.hold(2.6); await to(a, '#new .inv-grid', 1.5, 24); await a.hold(2.6); await to(a, '#pre-owned', 1.5, 24); await a.hold(2.8); } },
  'home-m':  { url: 'index_v5.html', phone: true, settle: 2500, prep: prepInv, go: async a => { await a.hold(2.4); await to(a, '#new .vcard', 1.4, 16); await a.hold(2.4); await to(a, '#pre-owned', 1.4, 16); await a.hold(2.6); } },
  'home-hero':  { url: 'index_v5.html', settle: 3500, prep: unveil, go: async a => { await park(a); await restart(a); await a.hold(8.4); for (const n of [1, 2, 7]) { await a.click(`[data-hero] [data-go="${n}"]`); await park(a); await a.hold(3.6); } } },   // opens on slide 10, the Revuelto unveiled at Lamborghini Miami, from the first frame of its film (the case hero cuts into it), then Lamborghini Miami, Temerario Spyder, Revuelto SV
  range: { url: 'index_v5.html', settle: 1000, prep: async a => { const y = await pinStop(a, 0); await a.p.evaluate(y => window.__lenis.scrollTo(y, { immediate: true, force: true }), y); await a.p.waitForTimeout(3000); }, go: range },
  model: { url: 'model-temerario.html', settle: 3000, go: tour(['.mnum', '#exterior', '#in-stock'], 1.8, 1.2) },   // ends on the cars in stock; images eager (rec.mjs) so nothing lands mid-scroll
  vdp:   { url: 'vdp.html', settle: 3500, go: async a => { await park(a); await a.hold(2); await a.click('.vdp-gallery__nav--next'); await park(a); await a.hold(1.4); await a.click('.vdp-gallery__nav--next'); await park(a); await a.hold(1.4); await to(a, '.vdp-sections', 1.4, 24); await a.hold(2); } },
  adp:   { url: 'ad-personam.html', settle: 3500, go: async a => { const end = await a.run(() => document.querySelector('#steps').getBoundingClientRect().top + scrollY - innerHeight);
           await a.hold(2); await to(a, '#programme', 1.4); await a.hold(2); await a.scroll(end, 1.4); await a.hold(2); } },
  story: { url: 'our-story.html', settle: 3500, go: tour(['.chap', '.quote', async a => { await to(a, '#pictures', 1.5, -700); await a.hold(2); }], 1.6, 1.3) },   // ends on the picture film's first full spread
  rest:  { url: 'index_v5.html', settle: 1000, prep: async a => { await a.p.evaluate(() => { const y = document.querySelector('#service').getBoundingClientRect().top + scrollY - document.querySelector('.site-header').getBoundingClientRect().bottom; window.__lenis.scrollTo(y, { immediate: true, force: true }); }); await a.p.waitForTimeout(3000); },
           go: tour(['#house', '#visit'], 2) },   // Service, Since 1988, Visit (ends on the visit, the footer's first line under it)
  'home-hero-m':  { url: 'index_v5.html', phone: true, settle: 3500, prep: unveil, go: async a => { await restart(a); await a.hold(8.4); for (const n of [1, 2, 7]) { await a.click(`[data-hero] [data-go="${n}"]`); await a.hold(3.4); } } },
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
