/* Frame-stepped recorder for the Czinger Miami case (pattern: _src/lambo/tools/rec.mjs).
   node rec.mjs <clip>  -> JPEG frames in $OUT/<clip>/, then: python3 encode.py <dir> <out.mp4>
   Records the LIVE site (ours, AAN-built). Never submits a form: every submit is blocked in the page.
   GPU Chromium (Metal) so the hero's WebGL runs at speed; reCAPTCHA badge and scrollbar hidden;
   the hero slider's photo dwell is lengthened so slide 02 never hands back to slide 01 (the police car). */
import { chromium } from '/Users/alex/.npm-global/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { clips } from './clips.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = process.env.OUT || '/private/tmp/claude-501/s/021571233529/scratchpad/cz/rec';
const BASE = 'https://www.czingerofmiami.com/';
const name = process.argv[2]; const clip = clips[name]; if (!clip) { console.log('clips:', Object.keys(clips).join(' ')); process.exit(1); }
const phone = !!clip.phone; const W = phone ? 390 : 1440, H = clip.H || (phone ? 797 : 900), FPS = 30, DT = 1000 / FPS;
const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--hide-scrollbars', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone,
  userAgent: phone ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
await ctx.route(/googletagmanager|google-analytics|userway|doubleclick|facebook|hotjar|clarity/, r => r.abort());
await ctx.route(/hero-banner\.js/, async r => { const res = await r.fetch(); const t = (await res.text()).replace('PHOTO_MS = 8000', 'PHOTO_MS = 6000000'); await r.fulfill({ response: res, body: t }); });
await ctx.addInitScript({ path: path.join(HERE, 'clock.js') });
await ctx.addInitScript(() => {
  const s = document.createElement('style');
  s.textContent = 'html{scrollbar-width:none;scroll-behavior:auto!important}::-webkit-scrollbar{display:none}.grecaptcha-badge,.hero__dot-pause,[data-hero-pause],.vid__toggle,[data-vid-toggle],#back-to-top,.back-to-top,.mf-grab{visibility:hidden!important}#__ring{position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:2px solid rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(0,0,0,.35),inset 0 0 0 1px rgba(0,0,0,.35);background:rgba(255,255,255,.12);pointer-events:none;z-index:2147483647;opacity:0}';
  document.addEventListener('DOMContentLoaded', () => { document.head.appendChild(s); const r = document.createElement('div'); r.id = '__ring'; document.body.appendChild(r); });
  document.addEventListener('submit', e => { e.preventDefault(); e.stopImmediatePropagation(); }, true);   // NEVER a real lead
});
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + clip.url, { waitUntil: 'load', timeout: 120000 });
await p.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
await p.evaluate(() => document.fonts.ready);
await p.evaluate(async () => { document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); }))); });
const ov = await p.evaluate(() => { const iw = innerWidth; return { sw: document.documentElement.scrollWidth, iw }; });
console.log('overflow', JSON.stringify(ov));
const cdp = await ctx.newCDPSession(p);
let frame = 0;
/* the clip is in page coordinates: it follows the scroll */
const shot = async (o = [0, 0]) => { const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93, clip: { x: o[0], y: o[1], width: W, height: H, scale: 2 } }); fs.writeFileSync(path.join(dir, String(frame++).padStart(5, '0') + '.jpg'), Buffer.from(data, 'base64')); };
const step = async () => { const o = await p.evaluate(async dt => { await window.__step(dt); return [scrollX, scrollY]; }, DT); await shot(o); };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const sy = () => p.evaluate(() => scrollY);
const setY = y => p.evaluate(y => window.scrollTo(0, y), y);
const yOf = async (t, off) => { if (typeof t === 'number') return t; return p.evaluate(([s, o]) => { if (s === 'bottom') return document.documentElement.scrollHeight - innerHeight; const e = document.querySelector(s); return Math.max(0, Math.min(e.getBoundingClientRect().top + scrollY - (o ?? 0), document.documentElement.scrollHeight - innerHeight)); }, [t, off]); };
const center = s => p.evaluate(s => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
const ring = (x, y, o, sc = 1) => p.evaluate(([x, y, o, sc]) => { const r = document.getElementById('__ring'); r.style.transform = `translate(${x}px,${y}px) scale(${sc})`; r.style.opacity = o; }, [x, y, o, sc]);
const api = {
  p, W, H, phone, cdp, ring,
  hold: async s => { for (let i = 0, n = Math.round(s * FPS); i < n; i++) await step(); },
  scroll: async (t, s, off) => { const y0 = await sy(); const y1 = await yOf(t, off); const n = Math.round(s * FPS); for (let i = 1; i <= n; i++) { await setY(y0 + (y1 - y0) * ease(i / n)); await step(); } },
  /* a long run at an even pace (soft in, soft out): scroll-scrubbed sections read smoothly */
  glide: async (t, s, off) => { const y0 = await sy(); const y1 = await yOf(t, off); const n = Math.round(s * FPS); for (let i = 1; i <= n; i++) { const k = i / n; const e = k < .15 ? (k / .15) ** 2 * .075 : k > .85 ? 1 - ((1 - k) / .15) ** 2 * .075 : .075 + (k - .15) / .7 * .85; await setY(y0 + (y1 - y0) * e); await step(); } },
  click: async (sel, { lead = .4, after = .35 } = {}) => {
    const [x, y] = await center(sel); const nl = Math.round(lead * FPS), na = Math.round(after * FPS);
    if (!phone) await p.mouse.move(x, y);
    for (let i = 1; i <= nl; i++) { await ring(x, y, Math.min(1, i / (nl * .6)), 1.15 - .15 * i / nl); await step(); }
    await ring(x, y, 1, .82);
    if (phone) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y);
    for (let i = 1; i <= na; i++) { await ring(x, y, 1 - i / na, .82 + .3 * i / na); await step(); }
    await ring(x, y, 0);
  },
  /* a drag across an element: the ring follows the pointer / finger; dx in CSS px over s seconds */
  /* quiet: no ring at all (the model pages' 360, Alex/critic 2026-12-30: no drag ring in the frame) */
  drag: async (sel, dx, s, quiet) => {
    const R = quiet ? async () => {} : ring;
    const [x0, y] = await center(sel); const n = Math.round(s * FPS), xs = x0 - dx / 2;
    for (let i = 1; i <= 8; i++) { await R(xs, y, i / 8, 1.1 - .1 * i / 8); await step(); }
    if (phone) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: xs, y }] }); else { await p.mouse.move(xs, y); await p.mouse.down(); }
    for (let i = 1; i <= n; i++) { const x = xs + dx * ease(i / n); if (phone) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] }); else await p.mouse.move(x, y); await R(x, y, 1, .9); await step(); }
    if (phone) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await p.mouse.up();
    const xe = xs + dx; for (let i = 1; i <= 8; i++) { await R(xe, y, 1 - i / 8, .9 + .2 * i / 8); await step(); }
    await R(xe, y, 0);
  },
  run: (fn, arg) => p.evaluate(fn, arg), step,
};
if (clip.prep) await clip.prep(api);
await p.waitForTimeout(clip.settle ?? 1500);
await p.evaluate(async () => { const vs = [...document.querySelectorAll('video')].filter(v => v.currentSrc || v.getAttribute('src')); const t0 = performance.now(); while (vs.some(v => v.readyState < 3 && v.getBoundingClientRect().bottom > 0 && v.getBoundingClientRect().top < innerHeight) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 200)); });
await p.evaluate(() => window.__manual());
await clip.go(api);
fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ name, phone, frames: frame, fps: FPS, errs }, null, 1));
console.log(name, 'frames', frame, 'errors', errs.length, errs.slice(0, 5));
await b.close();
