const {chromium}=require('/Users/alex/.npm-global/lib/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+__dirname+'/'+(process.argv[2]||'part.html'));await p.waitForTimeout(800);
const n=await p.evaluate(()=>document.querySelectorAll('.fz').length);
for(let i=0;i<n;i++){const e=(await p.$$('.fz'))[i];await e.screenshot({path:__dirname+`/out-${i}.png`});}
console.log(n);await b.close()})();
