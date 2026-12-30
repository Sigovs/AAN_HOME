/* Frame-stepped recorder for FPR G 03-06 (PLAN-03-08.md §12), after the Lamborghini case's rec.mjs.
   Serve the dealer's v3 build on :8797 (tools/nocache_server.py <v3> 8797), then
   node rec.mjs <clip>  -> 2x JPEG frames in $OUT/<clip>/, then python3 encode.py <frames> <out.mp4>.
   Desktop 1440x900 @2 (encoded 1920x1200), phone 390x715 @2 (780x1430, mobile UA: the page between the status bar and
   the browser bar that the case page draws). No pointer, ring, box or focus outline is ever drawn (clock.js hides focus;
   the active element is blurred after every click). A clip may have several segments (a straight cut between pages). */
import { chromium } from '/Users/alex/.npm-global/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { clips } from './clips.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = process.env.OUT || '/private/tmp/claude-501/s/021571233529/scratchpad/fprg/rec';
const BASE = process.env.BASE || 'http://127.0.0.1:8797/';
const name = process.argv[2]; const clip = clips[name]; if (!clip) { console.log('clips:', Object.keys(clips).join(' ')); process.exit(1); }
const phone = !!clip.phone; const W = phone ? 390 : 1440, H = phone ? 715 : 900, FPS = 30, DT = 1000 / FPS;
const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'] });
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone,
  userAgent: phone ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined });
await ctx.addInitScript({ path: path.join(HERE, 'clock.js') });
const css = 'html{scrollbar-width:none}::-webkit-scrollbar{display:none}' + (clip.css || '');
await ctx.addInitScript(c => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = c; document.head.appendChild(s); }); }, css);
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
let frame = 0; let cdp;
const shot = async (o = [0, 0]) => { const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95, clip: { x: o[0], y: o[1], width: W, height: H, scale: 2 } }); fs.writeFileSync(path.join(dir, String(frame++).padStart(5, '0') + '.jpg'), Buffer.from(data, 'base64')); };
const step = async () => { const o = await p.evaluate(async dt => { await window.__step(dt); return [scrollX, scrollY]; }, DT); await shot(o); };
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const sy = () => p.evaluate(() => scrollY);
const setY = y => p.evaluate(y => { const l = window.__lenis || window.lenis; if (l && l.scrollTo) l.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y);
const yOf = async (t, off) => { if (typeof t === 'number') return t; return p.evaluate(([s, o]) => { if (s === 'bottom') return document.documentElement.scrollHeight - innerHeight; const [q, n] = s.split('@'); const e = n ? document.querySelectorAll(q)[+n] : document.querySelector(q); return Math.max(0, Math.min(e.getBoundingClientRect().top + scrollY - (o ?? 0), document.documentElement.scrollHeight - innerHeight)); }, [t, off]); };
const center = s => p.evaluate(s => { const [q, n] = s.split('@'); const e = n ? document.querySelectorAll(q)[+n] : document.querySelector(q); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
const hdr = () => p.evaluate(() => { const h = document.querySelector('header.header, .header'); return h ? Math.max(0, Math.round(h.getBoundingClientRect().bottom)) : 0; });
const api = {
  p, W, H, phone, hdr,
  hold: async s => { for (let i = 0, n = Math.round(s * FPS); i < n; i++) await step(); },
  scroll: async (t, s, off) => { const y0 = await sy(); const y1 = await yOf(t, off); const n = Math.round(s * FPS); for (let i = 1; i <= n; i++) { await setY(y0 + (y1 - y0) * ease(i / n)); await step(); } },
  click: async (sel, after = 0) => { const [x, y] = await center(sel); if (phone) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y);
    await p.evaluate(() => { const a = document.activeElement; if (a && a !== document.body && a.blur) a.blur(); }); if (after) await api.hold(after); },
  hover: async sel => { if (phone) return; const [x, y] = await center(sel); await p.mouse.move(x, y); },
  park: async () => { if (!phone) await p.mouse.move(W - 4, H - 4); },
  run: (fn, arg) => p.evaluate(fn, arg), step,
};
const segs = clip.segs || [clip];
for (let si = 0; si < segs.length; si++) {
  const sg = segs[si];
  await p.evaluate(() => {}).catch(() => {});
  await p.goto(BASE + sg.url, { waitUntil: 'load', timeout: 90000 });
  await p.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(async () => { document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); }))); });
  const ov = await p.evaluate(() => { const iw = innerWidth; const bad = []; for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.width && r.height && r.right > iw + 1) { let c = el.parentElement, clipped = false; while (c && c !== document.body) { const s = getComputedStyle(c); if (/(hidden|clip|auto|scroll)/.test(s.overflowX)) { const cr = c.getBoundingClientRect(); if (cr.right <= iw + 1) { clipped = true; break; } } c = c.parentElement; } const cs = getComputedStyle(el); if (!clipped && cs.visibility !== 'hidden' && cs.display !== 'none' && !el.closest('[aria-hidden="true"], .pr-pop, .mobile-menu, [hidden]')) bad.push(el.tagName + '.' + String(el.className).slice(0, 30) + ' ' + Math.round(r.right)); } } return { sw: document.documentElement.scrollWidth, iw, bad: bad.slice(0, 8), n: bad.length }; });
  console.log('seg', si, sg.url, 'overflow', JSON.stringify(ov));
  cdp = await ctx.newCDPSession(p);
  if (sg.prep) await sg.prep(api);
  await p.waitForTimeout(sg.settle ?? 1500);
  await api.park();
  await p.evaluate(() => window.__manual());
  await sg.go(api);
}
fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ name, phone, frames: frame, fps: FPS, errs }, null, 1));
console.log(name, 'frames', frame, (frame / FPS).toFixed(1) + 's', 'errors', errs.length, errs.slice(0, 5));
await b.close();
