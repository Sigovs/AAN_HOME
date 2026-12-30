/* QA of the case page: node qa.mjs <w> <h> [rm] [shots] -> measurements + viewport frames (pattern: _src/lambo/tools/qa.mjs) */
import { chromium } from '/Users/alex/.npm-global/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [w, h] = [+process.argv[2], +process.argv[3]]; const mode = process.argv[4] || ''; const shots = process.argv.includes('shots');
const OUT = '/private/tmp/claude-501/s/021571233529/scratchpad/cz/qa';
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }); const m = w < 600;
const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m, deviceScaleFactor: m ? 2 : 1, reducedMotion: mode === 'rm' ? 'reduce' : 'no-preference' });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message)); p.on('console', c => { if (c.type() === 'error') errs.push('console ' + c.text()); }); p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
await p.goto('http://127.0.0.1:8791/portfolio/czinger-miami.html', { waitUntil: 'load' }); await p.waitForTimeout(3500);
const r = await p.evaluate(() => {
  const R = e => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.right), Math.round(b.top + scrollY), Math.round(b.bottom + scrollY)]; };
  const Ws = [...document.querySelectorAll('.cz-W')].filter(e => e.offsetWidth).map(e => R(e).slice(0, 2).join('-'));
  const frames = [...document.querySelectorAll('.cz-sec .cz-rec, .cz-sec .cz-ph, .cz-kit, .cz-facts')].filter(e => e.offsetWidth).map(e => [e.className.split(' ')[0], ...R(e)]);
  const say = [...document.querySelectorAll('.cz-sec .cz-say')].map(s => { const lb = s.children[0].getBoundingClientRect(), tx = s.children[1].getBoundingClientRect(), nx = s.nextElementSibling; return [Math.round(tx.top - lb.bottom), nx ? Math.round(nx.getBoundingClientRect().top - s.getBoundingClientRect().bottom) : null]; });
  const sb = [...document.querySelectorAll('.cz-ph')].map(ph => { const s = ph.querySelector('.cz-ph-sb').getBoundingClientRect(), v = ph.querySelector('video').getBoundingClientRect(), sc = ph.querySelector('.cz-ph-scr').getBoundingClientRect(); return [Math.round(s.height), Math.round(v.top - s.bottom), Math.round(sc.width), Math.round(v.height), (v.width / v.height).toFixed(4)]; });
  const duo = [...document.querySelectorAll('.cz-duo, .cz-bench, .cz-three')].map(d => [...d.children].map(c => { const b = c.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.width), Math.round(b.top + scrollY), Math.round(b.bottom + scrollY)]; }));
  const lb = getComputedStyle(document.querySelector('.cz-lb')), tx = getComputedStyle(document.querySelector('.cz-sec .cz-tx'));
  return { sw: document.documentElement.scrollWidth - innerWidth, H: document.documentElement.scrollHeight, hdr: getComputedStyle(document.documentElement).getPropertyValue('--hdr'), Ws: [...new Set(Ws)], say: JSON.stringify(say), sb: JSON.stringify(sb), duo: JSON.stringify(duo), frames: frames.length,
    type: lb.fontSize + '/' + lb.lineHeight + '/' + lb.fontWeight + ' ' + lb.letterSpacing + ' | ' + tx.fontSize + '/' + tx.lineHeight + ' ' + tx.letterSpacing,
    gl: !!document.querySelector('.cz-op-gl') && document.querySelector('.cz-op-gl').width, nogl: document.documentElement.className };
});
console.log(w + 'x' + h, mode, JSON.stringify(r), 'errs', errs.length, errs.slice(0, 4).join(' | '));
if (shots) {
  const tag = `${w}${mode ? '-' + mode : ''}`; fs.rmSync(`${OUT}/${tag}`, { recursive: true, force: true }); fs.mkdirSync(`${OUT}/${tag}`, { recursive: true });
  let k = 0; const H = r.H;
  for (let y = 0; y < H; y += Math.round(h * .8)) {
    await p.evaluate(y => { window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }, y); await p.waitForTimeout(1100);
    await p.screenshot({ path: `${OUT}/${tag}/${String(k++).padStart(3, '0')}.jpg`, quality: 70 });
  }
  console.log('shots', k);
}
await b.close();
