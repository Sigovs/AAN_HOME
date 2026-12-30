/* The third layer of the opening: the live site's own hero interface on slide 02 (eyebrow, name, line, CTAs, the
   01 / 02 controls with 02 lit, its scrim), captured with a transparent ground: the photograph, the shader canvas,
   the film slide and the site header hidden. node ui.mjs -> hero/ui-d.webp (1440x900 @2), hero/ui-m.webp (390x844 @2) */
import { chromium } from '/Users/alex/.npm-global/lib/node_modules/playwright/index.mjs';
const OUT = process.argv[2];
const b = await chromium.launch({ args: ['--use-angle=metal', '--hide-scrollbars'] });
for (const [tag, W, H, m] of [['d', 1440, 900, false], ['m', 390, 844, true]]) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: m, hasTouch: m });
  await ctx.route(/googletagmanager|userway|doubleclick/, r => r.abort());
  await ctx.route(/hero-banner\.js/, async r => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()).replace('PHOTO_MS = 8000', 'PHOTO_MS = 6000000') }); });
  const p = await ctx.newPage();
  await p.goto('https://www.czingerofmiami.com/', { waitUntil: 'load', timeout: 120000 }); await p.waitForTimeout(2500);
  await p.click('[data-hero-go="1"]'); await p.waitForTimeout(3000);
  await p.addStyleTag({ content: `html,body,#page,.hero,.hero__slide{background:transparent!important}
    header,.header,.grecaptcha-badge,.hero__photo,.hero__distort,.hero__slide--film,.hero__film,.hero__video,.hero__veil,canvas{visibility:hidden!important}
    .hero__dot:not(.is-active) .hero__dot-bar i{transform:scaleX(0)!important}.hero__dot.is-active .hero__dot-bar i{transform:scaleX(.18)!important} *{transition:none!important;animation-play-state:paused!important}` });
  await p.evaluate(() => document.querySelectorAll('section:not(.hero), footer').forEach(e => e.style.visibility = 'hidden'));
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${OUT}/ui-${tag}.png`, omitBackground: true });
  const info = await p.evaluate(() => { const r = e => e && (b => [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)])(e.getBoundingClientRect()); return { id: r(document.querySelector('.hero__id')), dots: r(document.querySelector('.hero__dots')), cap: r(document.querySelector('.hero__caption')) }; });
  console.log(tag, JSON.stringify(info));
  await ctx.close();
}
await b.close();
