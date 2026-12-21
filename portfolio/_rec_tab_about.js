// Re-record tab-about.mp4 (the About page on a landscape tablet, 1180 x 820) for prestige-marine.html's tablet insert.
// 1. serve the Marine site:   cd ".../PRESTIGE/______MARINE PRESTIGE/site" && python3 -m http.server 8650 --bind 127.0.0.1
// 2. film frames beside this file in ff/:  ffmpeg -i site/assets/video/about-hero-cut.mp4 -t 14 -vf framerate=fps=30 -q:v 2 ff/%04d.jpg
// 3. KEYS='[[0,0],[192,0],[276,820],[348,820],[438,1470]]' node _rec_tab_about.js 552 shots 2
// 4. loop: frames 30..539, then 12 frames blended 540..551 -> 18..29 (PIL Image.blend, w=(j+1)/12), encode
//    -vf scale=1180:820:flags=lanczos -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 18 -r 30 -movflags +faststart
// Virtual time was tried first and hangs Page.captureScreenshot on macOS; this drives a page clock by hand instead.
// Records the Prestige Marine About page as a landscape tablet (1180x820), 30 fps, on a page clock driven frame by frame:
// rAF, performance.now and Date.now are stepped by hand; every CSS transition / animation is paused and set to the clock;
// the intro film is fed frame by frame through the video's poster (frames served by route fulfil), so it never freezes.
const fs = require('fs'), path = require('path');
const { chromium } = require('/Users/alex/Desktop/WORK/design_dna/node_modules/playwright');
const N = +process.argv[2] || 60, OUT = process.argv[3] || 'shots', DPR = +process.argv[4] || 2, VW = +process.argv[5] || 1180, VH = +process.argv[6] || 820;
const FF = path.join(__dirname, 'ff');
fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, T = (s) => Math.round(s * FPS);
const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
const KEYS = JSON.parse(process.env.KEYS || 'null') || [[0, 0], [T(6.0), 0], [T(8.6), 860], [T(11.2), 860], [T(13.6), 1480]];
function scrollAt(f) { for (let i = 1; i < KEYS.length; i++) { const [f0, y0] = KEYS[i - 1], [f1, y1] = KEYS[i]; if (f <= f1) return y0 + (y1 - y0) * sm((f - f0) / (f1 - f0)); } return KEYS[KEYS.length - 1][1]; }
const CLOCK = `(() => {
  let now = 0, id = 0; const q = new Map(); const D0 = Date.now();
  performance.now = () => now; Date.now = () => D0 + now;
  window.requestAnimationFrame = (cb) => { q.set(++id, cb); return id; };
  window.cancelAnimationFrame = (i) => { q.delete(i); };
  const drive = () => document.getAnimations().forEach((a) => { if (a.__t === undefined) { a.__t = 0; try { a.pause(); } catch (e) {} } a.currentTime = a.__t; });
  window.__step = (ms) => { now += ms;
    document.getAnimations().forEach((a) => { if (a.__t !== undefined) a.__t += ms; });
    drive();
    const cbs = [...q.values()]; q.clear(); cbs.forEach((cb) => { try { cb(now); } catch (e) { console.error(e); } });
    drive(); };
})();`;
(async () => {
  const b = await chromium.launch({ executablePath: '/Users/alex/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
    args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
  const ctx = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DPR });
  await ctx.addInitScript(CLOCK);
  const p = await ctx.newPage();
  p.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
  p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.route(/unpkg\.com\/lenis/, (r) => r.fulfill({ body: '', contentType: 'text/javascript' }));
  await p.route(/\/__f\/(\d+)\.jpg$/, (r) => { const n = r.request().url().match(/(\d+)\.jpg$/)[1]; r.fulfill({ path: path.join(FF, n + '.jpg'), contentType: 'image/jpeg', headers: { 'cache-control': 'max-age=3600' } }); });
  await p.route(/\/about\.html$/, async (r) => {
    const res = await r.fetch(); let h = await res.text();
    h = h.replace(/<source media="\(max-width: 720px\)"[^>]*>\s*<source data-src="assets\/video\/about-hero-cut\.mp4"[^>]*>/, '');
    h = h.replace('poster="assets/img/about-hero-cut.jpg"', 'poster="/__f/0001.jpg" data-rec');
    h = h.replace('</head>', '<style>html{scrollbar-width:none}::-webkit-scrollbar{display:none}html{scroll-behavior:auto!important}</style></head>');
    r.fulfill({ response: res, body: h, headers: { ...res.headers(), 'content-type': 'text/html' } });
  });
  await p.goto('http://127.0.0.1:8650/about.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode ? i.decode().catch(() => {}) : 0; })));
  // pre-roll: two frames so the page's first rAF has started the intro clock at t0
  for (let i = 0; i < 2; i++) await p.evaluate(() => window.__step(1000 / 30));
  const t0 = Date.now();
  for (let f = 0; f < N; f++) {
    const y = scrollAt(f), fr = String(Math.min(420, f + 1)).padStart(4, '0');
    await p.evaluate(async ([y, fr]) => {
      const im = new Image(); im.src = '/__f/' + fr + '.jpg'; await im.decode().catch(() => {});
      window.scrollTo(0, y); const v = document.querySelector('video[data-rec]'); if (v) v.poster = '/__f/' + fr + '.jpg';
      window.__step(1000 / 30);
      await new Promise((r) => setTimeout(r, 30));     // let the browser lay out, run IntersectionObservers and paint
    }, [y, fr]);
    await p.screenshot({ path: path.join(OUT, String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 95, animations: 'allow', caret: 'hide' });
    if (f % 60 === 0) console.log('frame', f, 'y', y.toFixed(0), ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  await b.close();
})();
