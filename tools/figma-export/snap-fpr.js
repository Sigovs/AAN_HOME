const {chromium}=require('/Users/alex/.npm-global/lib/node_modules/playwright');
const fs=require('fs');
const OUT=__dirname+'/';
// [name, selector, fraction of (height-1080) to scroll into the section]
const S=[['00 · Hero','.w-hero',0],['01 · Dealer','.w-dealer',0],['02 · Home','.ch[data-n="2"]',.5],['03 · Model','.w-model',0],
['04 · Pre-owned','.c-cpo',.7],['05 · Service','.ch[data-n="5"]',.5],['06 · Owners','.ch[data-n="6"]',.6],['07 · Race','.c-race',.5],
['08 · News','.ch[data-n="8"]',.5],['09 · Value','.ch[data-n="9"]',.5],['10 · Events','.ch[data-n="10"]',.5],['11 · Kit','.c-kit',.35],
['12 · Site map','.ch.sm',.5],['13 · Close','.fp-close',0]];
const only=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('http://127.0.0.1:8642/portfolio/ferrari-of-puerto-rico.html');await p.waitForTimeout(2500);
await p.addScriptTag({path:OUT+'walk-fpr.js'});
const fonts=(await p.evaluate(()=>window.__fonts()))+fs.readFileSync(OUT+'archivo.css','utf8');
const frames=[];const bgs={};
for(const [name,sel,f] of S){ if(only&&!name.startsWith(only))continue;
  const y=await p.evaluate(([sel,f])=>{const s=document.querySelector(sel);const t=s.getBoundingClientRect().top+scrollY;return Math.round(t+Math.max(0,s.offsetHeight-innerHeight)*f)+2},[sel,f]);
  await p.evaluate(y=>window.__lenis.scrollTo(y,{immediate:true,force:true}),y);
  await p.waitForTimeout(3200);
  await p.screenshot({path:OUT+'ref-'+name.slice(0,2)+'.png'});
  const r=await p.evaluate(()=>window.__snap());
  Object.assign(bgs,r.bgs);
  frames.push(`<div class="fz" data-name="${name}" style="position:relative;width:1920px;height:1080px;overflow:hidden;background:#181818;margin:0 0 40px">${r.html}</div>`);
  console.log(name,y,r.n,'els',Math.round(r.html.length/1024)+'KB');
}
let css='';for(const [k,v] of Object.entries(bgs))css+=`.${k}{background-image:url(${v})}\n`;
const doc=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts}\nhtml,body{margin:0;background:#111}*{box-sizing:border-box}\n${css}</style></head><body>${frames.join('\n')}</body></html>`;
fs.writeFileSync(OUT+(only?'part.html':'fpr-1920.html'),doc);console.log('total',Math.round(doc.length/1048576*10)/10,'MB');
await b.close()})();
