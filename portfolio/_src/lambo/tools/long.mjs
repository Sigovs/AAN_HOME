/* Entry 05 (round 2): srp.html at 1440 as ONE cropped image, from the top of the announcement bar down to 48 capture px
   below the second row's Schedule Consultation buttons. Scrollbar hidden by CSS (the round 1 capture had a 24 px gutter
   strip at the right), sticky bars unpinned, reveals played (reduced motion), every image eager.
   Output: media/long/srp-cut.webp (2400 wide) + long.json; prints the measured width and the right-edge strip check. */
import { chromium } from '/Users/alex/.npm-global/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const OUT = '/Users/alex/Desktop/WORK/_______________AAN/___ALL AUTO NETWORK REDESIGN/portfolio/media/case/lamborghini-miami/long';
const TMP = '/private/tmp/claude-501/s/021571233529/scratchpad/lambo/long'; fs.mkdirSync(TMP, { recursive: true });
const b = await chromium.launch({ args: ['--hide-scrollbars'] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
await ctx.addInitScript(() => { const s = document.createElement('style'); s.textContent = 'html{scrollbar-width:none!important;scrollbar-gutter:auto!important}html::-webkit-scrollbar,body::-webkit-scrollbar,::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}'; document.addEventListener('DOMContentLoaded', () => document.head.appendChild(s)); });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:8795/srp.html', { waitUntil: 'load' }); await p.waitForLoadState('networkidle').catch(() => {});
const H0 = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < Math.min(H0, 4000); y += 500) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(250); }
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(600);
await p.evaluate(async () => {
  for (const el of document.querySelectorAll('body *')) { const s = getComputedStyle(el); if (s.position === 'sticky') el.style.position = 'relative'; if (s.position === 'fixed' && el.getBoundingClientRect().height < innerHeight * .5) el.style.position = 'absolute'; }
  document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
});
await p.waitForTimeout(800);
const m = await p.evaluate(() => {
  const bs = [...document.querySelectorAll('.srp-results [data-lead-open="consultation"]')].map(e => e.getBoundingClientRect()).map(r => ({ t: Math.round(r.top + scrollY), b: r.bottom + scrollY }));
  const tops = [...new Set(bs.map(x => x.t))].sort((a, b) => a - b);
  const row2 = bs.filter(x => x.t === tops[1]);
  return { iw: innerWidth, cw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, rows: tops.slice(0, 3), foot: Math.max(...row2.map(x => x.b)), n: row2.length };
});
const S = 2400 / 1440, bottom = Math.round(m.foot + 48 / S);
console.log('measure', JSON.stringify(m), 'crop CSS bottom', bottom);
const cdp = await ctx.newCDPSession(p);
const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: bottom, scale: 2 } });
const raw = `${TMP}/srp-cut.png`; fs.writeFileSync(raw, Buffer.from(data, 'base64'));
const r = execFileSync('python3', ['-c', `from PIL import Image, ImageStat
im=Image.open('${raw}').convert('RGB')
w=2400;h=round(im.height*w/im.width)
im=im.resize((w,h),Image.LANCZOS)
# the right-edge strip check: the last 40 px column band against the band 40 px in from it, over the white card area
a=ImageStat.Stat(im.crop((w-40,h//2,w,h-60)).convert('L')).mean[0]; b_=ImageStat.Stat(im.crop((w-120,h//2,w-80,h-60)).convert('L')).mean[0]
im.save('${OUT}/srp-cut.webp','WEBP',quality=86,method=6)
print(w,h,round(a,1),round(b_,1))`]).toString().trim();
const [w, h, ra, rb] = r.split(' ');
fs.writeFileSync(`${OUT}/long.json`, JSON.stringify({ 'srp-cut.webp': [+w, +h] }));
console.log('image', w, h, 'right strip luma', ra, 'vs inner', rb);
await b.close();
