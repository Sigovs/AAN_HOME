/* Frame-stepped recorder for the Vegas Auto Gallery case (records the live site).
   node rec.mjs <clipName>   (clips in clips.mjs)  -> frames in $OUT/<clip>/ then encode.py */
import { chromium } from '/Users/alex/.npm-global/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { clips } from './clips.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = process.env.OUT || '/private/tmp/claude-501/s/021571233529/scratchpad/vegas/rec';
const BASE = 'https://www.vegasautogallery.com/';
const name = process.argv[2]; const clip = clips[name]; if (!clip) { console.log('clips:', Object.keys(clips).join(' ')); process.exit(1); }
const phone = !!clip.phone; const W = phone ? 390 : 1440, H = phone ? 844 : 900, FPS = 30, DT = 1000 / FPS;
const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] });
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone,
  userAgent: phone ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
await ctx.addInitScript({ path: path.join(HERE, 'clock.js') });
await ctx.addInitScript(() => { const s = document.createElement('style'); s.textContent = 'html{scrollbar-width:none}::-webkit-scrollbar{display:none}#__ring{position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:2px solid rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(0,0,0,.35),inset 0 0 0 1px rgba(0,0,0,.35);background:rgba(255,255,255,.12);pointer-events:none;z-index:2147483647;opacity:0}'; document.addEventListener('DOMContentLoaded', () => { document.head.appendChild(s); const r = document.createElement('div'); r.id = '__ring'; document.body.appendChild(r); }); });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
await p.goto(BASE + clip.url, { waitUntil: 'load', timeout: 90000 });
await p.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
await p.evaluate(() => document.fonts.ready);
// every image eager and decoded before the clock starts: a lazy image landing mid-scroll shifts the layout (model.mp4 265-267)
await p.evaluate(async () => { document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); }))); });
// overflow probe (phone): anything unclipped ending right of innerWidth
const ov = await p.evaluate(() => { const iw = innerWidth; const bad = []; for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.width && r.right > iw + 1) { let c = el.parentElement, clipped = false; while (c && c !== document.body) { const s = getComputedStyle(c); if (/(hidden|clip|auto|scroll)/.test(s.overflowX)) { const cr = c.getBoundingClientRect(); if (cr.right <= iw + 1) { clipped = true; break; } } c = c.parentElement; } if (!clipped && getComputedStyle(el).visibility !== 'hidden') bad.push(el.tagName + '.' + el.className + ' ' + Math.round(r.right)); } } return { sw: document.documentElement.scrollWidth, iw, bad: bad.slice(0, 8), n: bad.length }; });
console.log('overflow', JSON.stringify(ov));
const cdp = await ctx.newCDPSession(p);
let frame = 0;
const shot = async (o = [0, 0]) => { const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95, clip: { x: o[0], y: o[1], width: W, height: H, scale: 2 } }); fs.writeFileSync(path.join(dir, String(frame++).padStart(5, '0') + '.jpg'), Buffer.from(data, 'base64')); };
const step = async () => { const o = await p.evaluate(async dt => { await window.__step(dt); return [scrollX, scrollY]; }, DT); await shot(o); };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const sy = () => p.evaluate(() => scrollY);
const setY = y => p.evaluate(y => { const l = window.__lenis; if (l) l.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y);
const yOf = async (t, off) => { if (typeof t === 'number') return t; return p.evaluate(([s, o]) => { if (s === 'bottom') return document.documentElement.scrollHeight - innerHeight; const [q, n] = s.split('@'); const e = n ? document.querySelectorAll(q)[+n] : document.querySelector(q); const hdr = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0; return Math.max(0, Math.min(e.getBoundingClientRect().top + scrollY - (o ?? 0), document.documentElement.scrollHeight - innerHeight)); }, [t, off]); };
const center = s => p.evaluate(s => { const e = typeof s === 'string' ? document.querySelector(s) : null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
const ring = (x, y, o, sc = 1) => p.evaluate(([x, y, o, sc]) => { const r = document.getElementById('__ring'); r.style.transform = `translate(${x}px,${y}px) scale(${sc})`; r.style.opacity = o; }, [x, y, o, sc]);
const api = {
  p, W, H, phone,
  hold: async s => { for (let i = 0, n = Math.round(s * FPS); i < n; i++) await step(); },
  scroll: async (t, s, off) => { const y0 = await sy(); const y1 = await yOf(t, off); const n = Math.round(s * FPS); for (let i = 1; i <= n; i++) { await setY(y0 + (y1 - y0) * ease(i / n)); await step(); } },
  scrollLinear: async (t, s, off) => { const y0 = await sy(); const y1 = await yOf(t, off); const n = Math.round(s * FPS); for (let i = 1; i <= n; i++) { const k = i / n; const e = k < .15 ? (k / .15) ** 2 * .075 / 1 : k > .85 ? 1 - ((1 - k) / .15) ** 2 * .075 : .075 + (k - .15) / .7 * .85; await setY(y0 + (y1 - y0) * e); await step(); } },
  click: async (sel, { lead = .4, after = .35 } = {}) => {
    const [x, y] = await center(sel); const nl = Math.round(lead * FPS), na = Math.round(after * FPS);
    if (!phone) await p.mouse.move(x, y);
    for (let i = 1; i <= nl; i++) { await ring(x, y, Math.min(1, i / (nl * .6)), 1.15 - .15 * i / nl); await step(); }
    await ring(x, y, 1, .82);
    if (phone) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y);
    for (let i = 1; i <= na; i++) { await ring(x, y, 1 - i / na, .82 + .3 * i / na); await step(); }
    await ring(x, y, 0);
  },
  run: (fn, arg) => p.evaluate(fn, arg), step,
};
if (clip.prep) { await clip.prep(api); console.log('y after prep', await p.evaluate(() => scrollY)); }
await p.waitForTimeout(clip.settle ?? 1500);
await p.evaluate(async () => { const vs = [...document.querySelectorAll('video')].filter(v => v.currentSrc || v.getAttribute('src')); vs.forEach(v => { v.preload = 'auto'; }); const t0 = performance.now(); while (vs.some(v => v.readyState < 3) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 200)); });
console.log('y before manual', await p.evaluate(() => scrollY));
await p.evaluate(() => window.__manual());
await clip.go(api);
fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ name, phone, frames: frame, fps: FPS, errs }, null, 1));
console.log(name, 'frames', frame, 'errors', errs.length, errs.slice(0, 5));
await b.close();
