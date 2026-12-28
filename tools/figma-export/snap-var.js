// node snap-var.js <a|b|c>  -> fprv-<v>-1920.html, frames of 1920x1080 cut top to bottom (static, reduced-motion state)
const { chromium } = require('playwright');
const fs = require('fs'); const OUT = __dirname + '/';
const V = process.argv[2], NAMES = { a: 'A Paper', b: 'B Rosso', c: 'C Index' };
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:8791/portfolio/ferrari-of-puerto-rico-' + V + '.html', { waitUntil: 'load' });
  await p.addStyleTag({ content: 'html{scrollbar-width:none}::-webkit-scrollbar{display:none}' });
  await p.waitForTimeout(2000);
  // load every lazy image and poster first
  await p.evaluate(async () => { document.querySelectorAll('img').forEach(i => i.loading = 'eager'); for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); await Promise.all([...document.images].map(i => i.decode ? i.decode().catch(() => {}) : 0)); });
  await p.addScriptTag({ path: OUT + 'walk-fpr.js' });
  const fonts = (await p.evaluate(() => window.__fonts())) + fs.readFileSync(OUT + 'archivo.css', 'utf8');
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const BG = await p.evaluate(() => { const t = c => c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c); const b = getComputedStyle(document.body).backgroundColor, h = getComputedStyle(document.documentElement).backgroundColor; return t(b) ? b : t(h) ? h : '#fff'; });
  console.log('page ground', BG);
  const frames = []; const bgs = {}; let k = 0;
  for (let y = 0; y < H; y += 1080) {
    const yy = Math.min(y, H - 1080);
    await p.evaluate(y => scrollTo(0, y), yy); await p.waitForTimeout(900);
    const real = await p.evaluate(() => scrollY);
    const lab = await p.evaluate(() => { const h = [...document.querySelectorAll('h1,h2')].find(e => { const r = e.getBoundingClientRect(); return r.top > -40 && r.top < innerHeight * 0.7 && r.width > 0; }); return h ? h.innerText.replace(/\s+/g, ' ').slice(0, 40) : ''; });
    if (k < 2 || k % 5 === 0) await p.screenshot({ path: OUT + `ref-${V}-${String(k).padStart(2, '0')}.png` });
    const r = await p.evaluate(() => window.__snap());
    Object.assign(bgs, r.bgs);
    const name = `${NAMES[V]} · ${String(k).padStart(2, '0')}${lab ? ' · ' + lab : ''}`;
    const fh = Math.min(1080, H - y), sh = y - real;   // the last frame holds only the rest of the page
    frames.push(`<div class="fz" data-name="${name.replace(/"/g, "'")}" style="position:relative;width:1920px;height:${fh}px;overflow:hidden;background:${BG};margin:0 0 40px">${sh ? `<div data-name="shift" style="position:absolute;left:0;top:${-sh}px;width:1920px;height:1080px">${r.html}</div>` : r.html}</div>`);
    console.log(name, 'y', real, r.n, 'els', Math.round(r.html.length / 1024) + 'KB');
    k++; if (yy !== y) break;
  }
  let css = ''; for (const [kk, v] of Object.entries(bgs)) css += `.${kk}{background-image:url(${v})}\n`;
  const doc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts}\nhtml,body{margin:0;background:#111}*{box-sizing:border-box}\n${css}</style></head><body>${frames.join('\n')}</body></html>`;
  fs.writeFileSync(OUT + `fprv-${V}-1920.html`, doc); console.log('H', H, 'frames', k, 'total', Math.round(doc.length / 1048576 * 10) / 10, 'MB');
  await b.close();
})();
