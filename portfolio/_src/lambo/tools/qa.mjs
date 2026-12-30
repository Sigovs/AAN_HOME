/* QA of the case page: node qa.mjs <w> <h> [rm|nojs] [shots]  -> measurements + viewport frames for a contact sheet */
import { chromium } from '/Users/alex/.npm-global/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [w, h] = [+process.argv[2], +process.argv[3]]; const mode = process.argv[4] || ''; const shots = process.argv.includes('shots');
const OUT = '/private/tmp/claude-501/s/021571233529/scratchpad/lambo/qa';
const b = await chromium.launch(); const m = w < 600;
const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: m, hasTouch: m, deviceScaleFactor: m ? 2 : 1, reducedMotion: mode === 'rm' ? 'reduce' : 'no-preference', javaScriptEnabled: mode !== 'nojs' });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
await p.goto('http://127.0.0.1:8791/portfolio/lamborghini-miami.html', { waitUntil: 'load' }); await p.waitForTimeout(2200);
const r = await p.evaluate(() => {
  const R = e => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.right), Math.round(b.top + scrollY), Math.round(b.bottom + scrollY)]; };
  const blocks = [...document.querySelectorAll('.lm-W > *')].filter(e => e.offsetWidth && getComputedStyle(e).display !== 'none');
  const L = {}, Rr = {};
  blocks.forEach(e => { const [l, r] = R(e); const k = e.className.split(' ')[0] || e.tagName; (L[l] = L[l] || []).push(k); (Rr[r] = Rr[r] || []).push(k); });
  const gaps = [...document.querySelectorAll('.lm-say')].map(s => { const lb = s.querySelector('.lm-lb'), tx = s.querySelector('.lm-text'); const nx = s.nextElementSibling || s.parentElement.nextElementSibling;
    return [Math.round(tx.getBoundingClientRect().top - lb.getBoundingClientRect().bottom), nx ? Math.round(nx.getBoundingClientRect().top - s.getBoundingClientRect().bottom) : null]; });
  const h1 = document.querySelector('.lm-ex-h, .lm-h1');                       // round 4: the opening's one line (.lm-ex-h)
  const fs = h1 ? getComputedStyle(h1) : null;
  const Wel = document.querySelector('.lm-W'), W = Wel ? Wel.getBoundingClientRect().width : 0;
  const vids = [...document.querySelectorAll('video')].map(v => (v.getAttribute('src') || '-').split('/').pop());
  const rows = [...document.querySelectorAll('.lm-row')].map(r => getComputedStyle(r).transform);
  const car = document.querySelector('.lm-row:first-child .lm-car:nth-child(10)');
  return { sw: document.documentElement.scrollWidth - innerWidth, H: document.documentElement.scrollHeight, W: Math.round(W), lefts: Object.keys(L), rights: Object.keys(Rr), gaps: JSON.stringify(gaps),
    h1: h1 ? [Math.round(h1.getBoundingClientRect().width), fs.fontSize, fs.fontWeight, Math.round(h1.getBoundingClientRect().left)] : null, hdr: getComputedStyle(document.documentElement).getPropertyValue('--hdr'),
    vids: vids.filter(v => v !== '-'), revuelto: car ? Math.round(car.getBoundingClientRect().left) : null, tile: car ? Math.round(car.getBoundingClientRect().width) : null,
    caps: [...document.querySelectorAll('.lm-cap')].filter(c => c.querySelector('.lm-car img') && c.querySelector('.lm-cap-w :is(.lm-h1, .lm-lb)') && c.nextElementSibling).map(c => { const t = c.querySelector('.lm-car img').getBoundingClientRect(), w = c.querySelector('.lm-cap-w').getBoundingClientRect(), f = c.querySelector('.lm-cap-w :is(.lm-h1, .lm-lb)').getBoundingClientRect(), nx = c.nextElementSibling.getBoundingClientRect(), cb = c.getBoundingClientRect();
      return { tile: [Math.round(t.width), Math.round(t.height), Math.round(t.top + scrollY), Math.round(t.bottom + scrollY)], wordsLeft: Math.round(w.left - t.right), firstTop: Math.round(f.top - t.top), recTop: Math.round(nx.top + scrollY), gapToRec: Math.round(nx.top - cb.bottom) }; }),
    three: [...document.querySelectorAll('.lm-three img')].map(i => { const b = i.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.width), Math.round(b.height)]; }),
    long: (() => { const i = document.querySelector('.lm-long img'); if (!i || !i.offsetWidth) return null; const b = i.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height), i.naturalWidth, i.naturalHeight]; })(),
    pairs: [...document.querySelectorAll('.lm-pair')].map(pr => [...pr.children].filter(e => e.offsetWidth).map(e => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.width), Math.round(b.height), Math.round(b.top + scrollY), Math.round(b.bottom + scrollY)]; })),
    type: (() => { const lb = getComputedStyle(document.querySelector('.lm-lb')), tx = getComputedStyle(document.querySelector('.lm-text')), h = h1 ? getComputedStyle(h1) : { fontSize: '-', lineHeight: '-' }; return { lb: lb.fontSize + '/' + lb.lineHeight + '/' + lb.fontWeight, tx: tx.fontSize + '/' + tx.lineHeight + ' ' + tx.color + ' ' + Math.round(document.querySelector('.lm-text').getBoundingClientRect().width), h1: h.fontSize + '/' + h.lineHeight }; })() };
});
console.log(w + 'x' + h, mode, JSON.stringify(r), 'errs', errs.length, errs.slice(0, 4).join(' | '));
if (shots) {
  const tag = `${w}${mode ? '-' + mode : ''}`; fs.mkdirSync(`${OUT}/${tag}`, { recursive: true });
  const H = r.H; let k = 0;
  for (let y = 0; y < H; y += Math.round(h * .85)) {
    await p.evaluate(y => { window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }, y); await p.waitForTimeout(900);
    await p.screenshot({ path: `${OUT}/${tag}/${String(k++).padStart(3, '0')}.jpg`, quality: 70 });
  }
  console.log('shots', k);
}
await b.close();
