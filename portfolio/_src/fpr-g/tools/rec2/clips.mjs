/* FPR G 03-06 recordings (PLAN-03-08.md §10, §12). Each clip opens on the recognition frame (the Ferrari picture the case
   page has just shown, at the dealer site's own size), holds, then goes to the part that works, and ends where it began
   (encode.py dissolves the last 12 frames into the first). The site's own states only: no pointer, ring or focus. */
const band = a => a.run(() => { let h = 0; document.querySelectorAll('.header__navigation-section, .header__mobile-section').forEach(el => { if (getComputedStyle(el).position === 'sticky' && el.offsetParent !== null) h = Math.max(h, el.getBoundingClientRect().height); }); return h; });
// scroll so the element's top sits `extra` px under the sticky band (the band is measured once stuck)
const to = async (a, sel, s = 1.2, extra = 0) => { const b = await band(a); await a.scroll(sel, s, b + extra); };
const jump = async (a, sel, extra = 0) => { const y0 = await a.run(([s, e]) => { let h = 0; document.querySelectorAll('.header__navigation-section, .header__mobile-section').forEach(el => { if (getComputedStyle(el).position === 'sticky' && el.offsetParent !== null) h = Math.max(h, el.getBoundingClientRect().height); }); const el = document.querySelector(s); return el.getBoundingClientRect().top + scrollY - h - e; }, [sel, extra]);
  await a.run(y => { const l = window.__lenis; if (l) l.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, y0); await a.p.waitForTimeout(1200);
  const y1 = await a.run(([s, e]) => { let h = 0; document.querySelectorAll('.header__navigation-section, .header__mobile-section').forEach(el => { if (getComputedStyle(el).position === 'sticky' && el.offsetParent !== null) h = Math.max(h, el.getBoundingClientRect().height); }); const el = document.querySelector(s); return el.getBoundingClientRect().top + scrollY - h - e; }, [sel, extra]);
  await a.run(y => { const l = window.__lenis; if (l) l.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, y1); await a.p.waitForTimeout(1500); };
// the 2026 range: the rail at the 12Cilindri's page, instantly (before the clock stops)
const railTo = (a, page) => a.run(pg => { const line = document.querySelector('.pr-lineup__track'); const t = line.querySelector('li'); const tw = t.getBoundingClientRect().width + 20;
  const per = Math.max(1, Math.floor((line.clientWidth - 2 * parseFloat(getComputedStyle(line).paddingLeft)) / tw)); line.scrollLeft = Math.min(line.scrollWidth - line.clientWidth, pg * per * tw); return per; }, page);
const cardHover = async a => { if (a.phone) return; const r = await a.run(() => { const line = document.querySelector('.pr-lineup__track'); const lr = line.getBoundingClientRect(); const li = [...line.children].find(li => li.getBoundingClientRect().left >= lr.left + parseFloat(getComputedStyle(line).paddingLeft) - 30); const q = li.getBoundingClientRect(); return [q.left + q.width * .5, q.top + q.height * .3]; }); await a.p.mouse.move(r[0], r[1]); };
const NEXT = '.pr-lineup__arrow[data-step="1"]', PREV = '.pr-lineup__arrow[data-step="-1"]';
const rangeGo = (fw, back, hold) => async a => {
  await a.run(() => { window.__SD = 700; });
  await cardHover(a); await a.hold(2);
  for (let i = 0; i < fw; i++) { await a.click(NEXT); await a.park(); await a.hold(.7); await cardHover(a); await a.hold(hold); }
  for (let i = 0; i < back; i++) { await a.click(PREV); await a.park(); await a.hold(.7); await cardHover(a); await a.hold(hold); }
  for (let i = 0; i < back - fw; i++) { await a.click(NEXT); await a.park(); await a.hold(.7); await cardHover(a); await a.hold(hold); }
  await a.hold(.6);
};
// truth CSS for the SRP: the three listings that only have the source's "Photos coming soon" frame never show
const SRP_CSS = '';
const srpPrep = async a => { await a.run(() => { const s = document.querySelector('select option[value="price-desc"]').parentNode; s.value = 'price-desc'; s.dispatchEvent(new Event('change', { bubbles: true })); s.dispatchEvent(new Event('input', { bubbles: true })); }); await a.p.waitForTimeout(800); };
export const clips = {
  /* 03: the home page's 2026 range, opening on the 12Cilindri (page 3 of 5 at 1440), the arrows through all ten, back to it */
  'range-2': { url: 'index.html', settle: 1500, prep: async a => { await jump(a, '.pr-lineup', 0); await railTo(a, 2); await a.p.waitForTimeout(800); }, go: rangeGo(2, 4, 1.2) },
  'range-phone-2': { phone: true, url: 'index.html', settle: 1500, prep: async a => { await jump(a, '.pr-lineup', 8); await railTo(a, 4); await a.p.waitForTimeout(800); }, go: rangeGo(5, 5, .9) },
  /* 04: Ferrari Approved's hero (Ferrari's photograph), a straight cut to the SRP as "Search now" goes, the grid at a human pace */
  'srp-2': { segs: [
    { url: 'ferrari-approved.html', settle: 2500, go: async a => { await a.hold(1.6); } },
    // the first row only: the 296 GTB in row two carries the feed's placeholder colour ("Extra Sample"), so its words never come on screen
    { url: 'pre-owned.html', settle: 1500, prep: srpPrep, go: async a => { await a.hold(1.8); await to(a, '.pr-srp__grid', 1.3, 24); await a.hold(2.2); await a.scroll(await a.run(() => scrollY + 160), 1, 0); await a.hold(2); } } ] },
  'srp-phone-2': { phone: true, css: '@media (max-width: 64rem){.pr-srp__layout{grid-template-columns:minmax(0,1fr)!important}}', segs: [  // the site's SRP grid overflows 390 (inventory.css 1fr): the fix injected, as in the D recordings
    { url: 'ferrari-approved.html', settle: 2500, go: async a => { await a.hold(1.6); } },
    { url: 'pre-owned.html', settle: 1500, prep: srpPrep, go: async a => { await a.hold(1.6); await to(a, '.pr-srp__grid > li@0', 1.3, 16); await a.hold(1.8); await to(a, '.pr-srp__grid > li@1', 1.2, 16); await a.hold(1.8); await to(a, '.pr-srp__grid > li@2', 1.2, 16); await a.hold(1.8); } } ] },
  /* 04: the 2024 Roma F301025's page on the phone: the hero, the price with Inquire and Schedule test drive, the overview.
     The gallery's grid (fifteen near-identical watermarked dealer shots) is left out (design critic, 2026-12-30). */
  'vdp-phone-2': { phone: true, url: 'pre-owned-2024-ferrari-roma-f301025.html', settle: 2500, go: async a => {
    await a.hold(2.4); await to(a, '.pr-vdp__head', 1.4, 16); await a.hold(2.6); await to(a, '.pr-vdp__overview', 1.3, 16); await a.hold(2.2); } },
  /* 05: the Hybrid Recharge Guide: its hero (Ferrari's 296 Smart Guide photograph), then the eManettino's four modes */
  'hybrid-phone-2': { phone: true, url: 'hybrid-recharge-guide.html', settle: 2500, go: async a => {
    await a.hold(2); await to(a, '#drive', 1.4, 0); await a.hold(1.8); await to(a, '#drive .pr-ed__copy', 1.2, 16); await a.hold(1.8);
    await to(a, '#drive dl > div@0', 1.2, 16); await a.hold(2); await to(a, '#drive dl > div@2', 1.2, 16); await a.hold(2); } },
  /* 05: Owner's Manuals: its hero, then Ferrari's Smart Guides one by one */
  'manuals-phone-2': { phone: true, url: 'owners-manuals.html', settle: 2500, go: async a => {
    await a.hold(1.8); await to(a, '#guides', 1.4, 0); await a.hold(1.6);
    for (let i = 0; i < 3; i++) { await to(a, '#guides .pr-life__item@' + i, 1.1, 16); await a.hold(1.4); } } },
  /* 06: the Event Schedule: its hero, "Every date, one calendar", the CATEGORY dropdown to XX Programme, a row's arrow to the form */
  'schedule-2': { url: 'event-schedule.html', settle: 2500, go: async a => {
    await a.hold(1.6); await to(a, '.fa-welcome', 1.3, 0); await a.hold(1.6); await to(a, '#calendar', 1.3, 0); await a.hold(1.2);
    await a.click('.pr-cal__filter .pr-dd__toggler'); await a.hold(.9);
    await a.hover('.pr-cal__filter .pr-dd__item@4'); await a.hold(.5); await a.click('.pr-cal__filter .pr-dd__item@4'); await a.park(); await a.hold(1.8);
    await a.click('.pr-cal__row:not([hidden]) .pr-cal__go@0'); await a.hold(.2); await a.park(); await a.hold(3.2); } },
  'schedule-phone-2': { phone: true, url: 'event-schedule.html', settle: 2500, go: async a => {
    await a.hold(1.6); await to(a, '.fa-welcome', 1.3, 0); await a.hold(1.6); await to(a, '#calendar', 1.3, 0); await a.hold(1.2);
    await a.click('.pr-cal__filter .pr-dd__toggler'); await a.hold(.9); await a.click('.pr-cal__filter .pr-dd__item@4'); await a.hold(1.8);
    await a.click('.pr-cal__row:not([hidden]) .pr-cal__go@0'); await a.hold(3.4); } },
};
