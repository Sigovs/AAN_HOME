/* Vegas Auto Gallery: clips recorded from the live site (2026-12-30).
   gk: the home's last band as it plays on the site. The players come in from the sides and the shield drops
   (the site's own reveal, 1 s), then the scroll carries on into the footer's numbers and hours. */
const hide = a => a.run(() => { const s = document.createElement('style'); s.textContent = '#userwayAccessibilityIcon,.uwy,[class*=userway],[id*=userway],.uai{display:none!important}'; document.head.appendChild(s); });
const yOfBand = a => a.run(() => { const e = document.querySelector('.footer__partner'); return Math.round(e.getBoundingClientRect().top + scrollY); });
export const clips = {
  gk: {
    url: '',
    prep: async a => { await hide(a); const y = await yOfBand(a); await a.run(y => window.scrollTo(0, y - innerHeight * 0.72), y); await a.p.waitForTimeout(2500); },
    go: async a => {
      await a.hold(.4);
      const y = await yOfBand(a);
      await a.scroll(y - (a.phone ? 160 : 230), 2.4);
      await a.hold(3);
      await a.scroll(y + (a.phone ? 420 : 30), 1.8);
      await a.hold(2);
    },
  },
  'gk-m': { phone: true },
};
clips['gk-m'] = { ...clips.gk, phone: true };
