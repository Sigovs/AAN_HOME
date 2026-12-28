const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' })).newPage();
  for (const v of ['a','c']) {
    await p.goto('http://127.0.0.1:8791/portfolio/ferrari-of-puerto-rico-' + v + '.html'); await p.waitForTimeout(1500);
    console.log(v, await p.evaluate(() => { const out = [];
      for (const sel of ['.mast', 'header', 'footer', '.foot', '[class*=footer]']) { const e = document.querySelector(sel); if (!e) continue; const cs = getComputedStyle(e), bf = getComputedStyle(e, '::before'), af = getComputedStyle(e, '::after');
        out.push(sel + ' cls=' + e.className + ' pos=' + cs.position + ' bg=' + cs.backgroundColor + ' before=' + bf.content + '/' + bf.backgroundColor + '/' + bf.position + ' after=' + af.content + '/' + af.backgroundColor); }
      return out.join('\n'); }));
  } await b.close(); })();
