// renders a few frames of each fprv-<v>-1920.html to out-<v>-NN.png for comparison with ref-<v>-NN.png
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const v of ['a', 'b', 'c']) {
    await p.goto('file:///' + __dirname.replace(/\\/g, '/') + '/fprv-' + v + '-1920.html');
    await p.waitForTimeout(1500);
    const els = await p.$$('.fz');
    for (const i of [0, 1, 5, 10, 15]) if (els[i]) await els[i].screenshot({ path: __dirname + '/out-' + v + '-' + String(i).padStart(2, '0') + '.png' });
  }
  await b.close();
})();
