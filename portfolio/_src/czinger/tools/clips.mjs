/* Shot list (PLAN.md section 4). Every home clip opens on hero slide 02 (dot 02 clicked before the clock stops),
   so the slide-01 film and its police car never appear. */
const slide2 = async a => { await a.p.click('[data-hero-go="1"]'); await a.p.waitForTimeout(2600); if (!a.phone) await a.p.mouse.move(a.W * .7, a.H * .6); };
const atY = sel => async a => { await a.run(s => { const e = document.querySelector(s); scrollTo(0, e.getBoundingClientRect().top + scrollY); }, sel); await a.p.waitForTimeout(2500); };
const hdr = a => a.run(() => { const h = document.querySelector('header.header, header'); return h ? Math.round(h.getBoundingClientRect().height) : 0; });
const secTop = (a, sel) => a.run(s => { const e = document.querySelector(s); return Math.round(e.getBoundingClientRect().top + scrollY); }, sel);
const park = async a => { if (!a.phone) await a.p.mouse.move(a.W * .5, a.H - 6); };
/* the bench: three stations, chosen on the site's own rail (21C HDF / 21C VMax / 21C Spyder; its arrows are hidden on desktop) */
const bench = async (a, hold = 2.6) => { for (const i of [1, 2]) { await a.click(`[data-rail-go="${i}"]`, { lead: .35, after: .3 }); await park(a); await a.hold(hold); } };
export const clips = {
  /* R1 home, top to footer at a human pace */
  'r1-home': { url: '', prep: slide2, go: async a => {
    await a.hold(4.2);
    await a.scroll('#bench', 1.6); await a.hold(2.2); await bench(a, 2.2);
    await a.scroll('#engineering', 1.5); await a.hold(2.4);
    const sx = await secTop(a, '[data-scrubx]'); const sxh = await a.run(() => document.querySelector('[data-scrubx]').offsetHeight - innerHeight);
    await a.scroll(sx, 1.2); await a.glide(sx + sxh, 5.5); await a.hold(.8);
    for (const s of ['[data-beats]', '#manufacturing', '#records', '[data-records]', '#miami']) { await a.scroll(s, 1.4); await a.hold(1.9); }
    await a.hold(1.2);
  } },
  /* R2 the bench only: HDF, VMax, Spyder */
  'r2-bench': { url: '', prep: async a => { await slide2(a); await atY('#bench')(a); await a.run(() => { const b = document.querySelector('[data-rail-go="0"]'); b && b.click(); }); await a.p.waitForTimeout(2500); await park(a); },
    go: async a => { await a.hold(3); await bench(a, 3.4); } },
  /* R3 engineering: the film, then the CG chassis scrub with its stops */
  'r3-eng': { url: '', prep: async a => { await slide2(a); await atY('#engineering')(a); await park(a); },
    go: async a => { await a.hold(4.5); const sx = await secTop(a, '[data-scrubx]'); const sxh = await a.run(() => document.querySelector('[data-scrubx]').offsetHeight - innerHeight);
      await a.scroll(sx, 1.4); await a.hold(.8); await a.glide(sx + sxh * .5, 3.2); await a.hold(1.4); await a.glide(sx + sxh, 3.2); await a.hold(1.6); } },
  /* r4-spyder the 21C Spyder page: its hero film, the 360 dragged through a third of a turn, the specifications */
  'r4-spyder': { url: '21c-spyder/', go: async a => {
    await a.hold(3.6);
    await a.scroll('#spin', 1.6); await a.hold(.8); await a.drag('[data-tt-stage]', -480, 2.8); await park(a); await a.hold(1);
    await a.scroll('#specs', 1.6); await a.hold(2.6);
  } },
  /* r7-hdf the 21C HDF page: its hero film, the 360 dragged through a third of a turn, the specifications */
  'r7-hdf': { url: '21c-hdf/', go: async a => {
    await a.hold(3.6);
    await a.scroll('#spin', 1.6); await a.hold(.8); await a.drag('[data-tt-stage]', -480, 2.8); await park(a); await a.hold(1);
    await a.scroll('#specs', 1.6); await a.hold(2.6);
  } },
  /* r8-vmax the 21C VMax page: its hero film, the 360 dragged through a third of a turn, the specifications */
  'r8-vmax': { url: '21c-vmax/', go: async a => {
    await a.hold(3.6);
    await a.scroll('#spin', 1.6); await a.hold(.8); await a.drag('[data-tt-stage]', -480, 2.8); await park(a); await a.hold(1);
    await a.scroll('#specs', 1.6); await a.hold(2.6);
  } },
  /* P1 phone home: slide 02, the one-line name, the bench and engineering, to Records */
  'p1-home': { url: '', phone: true, prep: slide2, go: async a => {
    await a.hold(3.4);
    for (const s of ['#bench', '#engineering', '[data-scrubx]', '[data-beats]', '#records']) { await a.scroll(s, 1.4); await a.hold(1.9); }
  } },
  /* P2 phone Spyder page: its hero film, then the cockpit (the site's phone turntable bleeds the car off the screen, so it is not shown) */
  'p2-spyder': { url: '21c-spyder/', phone: true, go: async a => { await a.hold(4.2); await a.scroll('#cockpit', 1.8); await a.hold(3.2); } },
  /* P3 phone HDF page: its hero film, then the specifications (no sheet, no form, no turntable) */
  'p3-hdf': { url: '21c-hdf/', phone: true, go: async a => { await a.hold(4.2); await a.scroll('#specs', 1.8); await a.hold(3.2); } },
};
