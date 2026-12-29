/* Ferrari Genuine Store case: frame-by-frame recorder for the store's v3 pages (2026-12-28).
   Chrome (Playwright channel "chrome"), a 2x device scale, one JPEG (q95) per frame at 30 fps, the page's clock stepped by
   hand: every CSS transition / animation / WAAPI animation is paused and its currentTime set from our own clock, so a drawer
   or a reflow plays at the site's speed however slow the capture is. Every scroll is ours, eased on the same clock (no
   smooth-scroll, no snap). The pointer is drawn only around a click (a quiet ring). Placeholder data is hidden before the
   first frame (prices, "Placeholder price(s)", part number "TBC", copy "TBC", the hero's promotion slide).
   Usage: const R = await rec.open({ url, vw, vh, out }); await R.hold(2); await R.click('sel'); ... await R.close();
   NODE_PATH must reach playwright (design_dna/node_modules). */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const FPS = 30, DT = 1000 / FPS;

const CLEAN_CSS = `
html{scroll-behavior:auto!important;scrollbar-width:none!important}
::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
.pdp__price,.pdp__note,.tile__price,.bline__price,.bagd__row,.bagd__note,.sum dl,.sum__ph,.ship__price,
.sum-m summary>span:last-child,.slide--2,.hero__nav,.ck__preview,.cks__mock{display:none!important}
.bag-page .bline__info>*{grid-column:1!important}
#__ptr{position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;
  border:1.5px solid rgba(255,255,255,.95);background:rgba(24,24,24,.28);z-index:2147483647;pointer-events:none;opacity:0}
`;

function cleanPage() {
  // copy that is not final: drop the sentence or the whole fact, never print it
  document.querySelectorAll('.pfact').forEach(f => { const dt = f.querySelector('dt'); if (dt && /part number/i.test(dt.textContent)) f.remove(); });
  document.querySelectorAll('details.acc').forEach(d => {
    const s = d.querySelector('summary'); const t = d.textContent;
    if (s && /description/i.test(s.textContent) && /TBC|supplied by/i.test(t)) d.remove();
  });
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const fix = [[/\s*Returns policy TBC by Cauley\./g, ''], [/\s*\(wording TBC by Cauley\)/g, ''], [/\s*Consent copy TBC by Cauley\./g, ''],
    [/\s*Mockup: nothing was sent\./g, ''], [/\s*Mockup: no payment is taken\./g, '']];
  let n; while ((n = walk.nextNode())) { let v = n.nodeValue, w = v; fix.forEach(([a, b]) => { w = w.replace(a, b); }); if (w !== v) n.nodeValue = w; }
  document.querySelectorAll('p').forEach(pp => { if (/CF-000000/.test(pp.innerHTML)) pp.innerHTML = pp.innerHTML.replace(/Order <b>CF-000000<\/b> \(example number\) is placed\./, 'Your order is placed.'); });
  // the hero carousel stays on its first slide (the promotion slide is a placeholder)
  const tg = document.getElementById('heroToggle');
  if (tg && /pause/i.test(tg.getAttribute('aria-label') || '')) tg.click();
  document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
  const p = document.createElement('div'); p.id = '__ptr'; document.body.appendChild(p);
  window.__clk = 0;
  window.__tick = function (dt) {
    window.__clk += dt;
    document.getAnimations().forEach(a => {
      if (a.__t0 === undefined) a.__t0 = window.__clk - dt;
      try {
        a.pause();
        const t = window.__clk - a.__t0, end = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming().endTime : Infinity;
        if (isFinite(end) && t >= end && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); else a.currentTime = t;
      } catch (e) {}
    });
  };
}

const ease = {
  io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,         // scroll: in-out cubic
  out: t => 1 - Math.pow(1 - t, 3),
  lin: t => t
};

async function open(o) {
  const b = await chromium.launch({ ...(process.env.FGS_CHROME ? { executablePath: process.env.FGS_CHROME } : { channel: 'chrome' }), args: ['--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--force-color-profile=srgb'] });
  const m = o.vw < 600;
  const ctx = await b.newContext({ viewport: { width: o.vw, height: o.vh }, deviceScaleFactor: o.dsf || 2, isMobile: m, hasTouch: m,
    userAgent: m ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  // native smooth scrolls run on the real clock and jump in a stepped recording: the page only names its target, we scroll
  await p.addInitScript(() => { Element.prototype.scrollIntoView = function () { window.__siv = this; }; });
  if (o.session) await p.addInitScript(s => { try { Object.keys(s).forEach(k => sessionStorage.setItem(k, s[k])); } catch (e) {} }, o.session);
  fs.mkdirSync(o.out, { recursive: true }); fs.readdirSync(o.out).forEach(f => fs.unlinkSync(path.join(o.out, f)));
  const cdp = await ctx.newCDPSession(p);
  // Playwright's deviceScaleFactor does not reach this Chrome build (devicePixelRatio stayed 1): set it on the page itself
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: o.vw, height: o.vh, deviceScaleFactor: o.dsf || 2, mobile: m });
  let k = 0, ptr = { x: o.vw * .6, y: o.vh * .6, on: 0 };
  const R = {
    page: p, errs, vw: o.vw, vh: o.vh,
    async prep(url) {
      if (url !== 'here') await p.goto(url || o.url, { waitUntil: 'load' });
      await p.addStyleTag({ content: CLEAN_CSS + (o.css || '') });
      await p.evaluate(cleanPage);
      await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
      await p.evaluate(() => document.fonts.ready);
      if (o.setup) await o.setup(p);
      await p.waitForTimeout(400);
      await p.evaluate(() => window.__tick(0));
    },
    async fill(map) { await p.evaluate(m => { Object.keys(m).forEach(s => { const e = document.querySelector(s); if (!e) return; if (e.type === 'checkbox' || e.type === 'radio') e.checked = !!m[s]; else e.value = m[s]; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }); }, map); },
    async frame() {
      await p.evaluate(([dt, x, y, on]) => { window.__tick(dt); const e = document.getElementById('__ptr'); if (e) { e.style.transform = `translate(${x}px,${y}px) scale(${on > 1 ? .82 : 1})`; e.style.opacity = Math.min(1, on); } }, [DT, ptr.x, ptr.y, ptr.on]);
      const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95, captureBeyondViewport: false });
      fs.writeFileSync(path.join(o.out, String(k++).padStart(5, '0') + '.jpg'), Buffer.from(r.data, 'base64'));
    },
    async still(file) {   // lossless, the state on screen now (used as the signature still = frame 0)
      const r = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
    },
    async hold(sec) { for (let i = 0, n = Math.round(sec * FPS); i < n; i++) await R.frame(); },
    async scrollTo(y, sec, e) {
      const y0 = await p.evaluate(() => scrollY), n = Math.max(1, Math.round(sec * FPS)), f = ease[e || 'io'];
      for (let i = 1; i <= n; i++) { await p.evaluate(v => window.scrollTo(0, v), Math.round(y0 + (y - y0) * f(i / n))); await R.frame(); }
    },
    async scrollToEl(sel, off, sec) {
      const y = await p.evaluate(([s, o]) => { const e = document.querySelector(s); return Math.max(0, Math.round(e.getBoundingClientRect().top + scrollY - o)); }, [sel, off || 0]);
      await R.scrollTo(y, sec || 1.1);
    },
    async move(x, y, sec) {   // the ring fades in on its way
      const x0 = ptr.x, y0 = ptr.y, n = Math.max(1, Math.round(sec * FPS));
      for (let i = 1; i <= n; i++) { const t = ease.io(i / n); ptr.x = x0 + (x - x0) * t; ptr.y = y0 + (y - y0) * t; ptr.on = Math.min(1, ptr.on + 1 / 6); await R.frame(); }
    },
    async ptrIn(x, y) { ptr.x = x; ptr.y = y; ptr.on = 0; },
    async ptrOut(sec) { const n = Math.round((sec || .4) * FPS); for (let i = 1; i <= n; i++) { ptr.on = Math.max(0, 1 - i / n); await R.frame(); } ptr.on = 0; },
    async box(sel) { return p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, l: r.left, t: r.top, w: r.width, h: r.height }; }, sel); },
    async click(sel, o2) {
      o2 = o2 || {};
      const bx = await R.box(sel); if (!bx) throw new Error('no ' + sel);
      if (o2.from) { ptr.x = o2.from[0]; ptr.y = o2.from[1]; }
      await R.move(bx.x, bx.y, o2.move || .7);
      ptr.on = 2; await R.frame(); await R.frame();
      if (o2.nav) {   // a link: the next frame is the next page (a straight cut), cleaned like the first
        await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), p.evaluate(s => { document.querySelector(s).click(); }, sel)]);
        ptr.on = 0; await R.prep('here'); return;
      }
      await p.evaluate(s => { const e = document.querySelector(s); e.click(); }, sel);
      if (o2.then) await o2.then(p);   // same frame: what the page does with the click (e.g. its own jump to the next step)
      ptr.on = 1; await R.frame();
      if (o2.out !== false) await R.ptrOut(.4);
    },
    async type(sel, text, cps) {
      await p.focus(sel);
      const per = Math.max(1, Math.round(FPS / (cps || 14)));
      for (const ch of text) { await p.keyboard.type(ch); for (let i = 0; i < per; i++) await R.frame(); }
    },
    count() { return k; },
    async close() { await b.close(); if (errs.length) console.log('page errors:', errs.slice(0, 5)); }
  };
  return R;
}

module.exports = { open, FPS };
