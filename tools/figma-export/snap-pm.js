const {chromium}=require('/Users/alex/.npm-global/lib/node_modules/playwright');
const fs=require('fs');
const OUT=__dirname+'/';
const S=JSON.parse(process.argv[2]);const tag=process.argv[3]||'pm';
(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('http://127.0.0.1:8642/portfolio/prestige-marine.html');await p.waitForTimeout(3000);
await p.addScriptTag({path:OUT+'walk-pm.js'});
const fonts=(await p.evaluate(()=>window.__fonts()))+fs.readFileSync(OUT+'archivo.css','utf8');
const frames=[];const bgs={};
await p.evaluate(()=>document.querySelectorAll('main.pm > section, .pm-shore').forEach((s,i)=>s.dataset.si=i));
for(const [name,si,f] of S){
  const y=await p.evaluate(([i,f])=>{const s=document.querySelector(`[data-si="${i}"]`);const t=s.getBoundingClientRect().top+scrollY;return Math.round(t+Math.max(0,s.offsetHeight-innerHeight)*f)},[si,f]);
  await p.evaluate(y=>window.__lenis.scrollTo(y,{immediate:true,force:true}),y);
  await p.waitForTimeout(3500);
  await p.screenshot({path:OUT+'pmref-'+name.slice(0,2)+'.png'});
  // canvas shots: freeze? take each visible canvas alone
  const cv=await p.evaluate(()=>{const a=[];document.querySelectorAll('canvas').forEach((c,i)=>{c.dataset.ci=i;const r=c.getBoundingClientRect();const l=Math.max(0,r.left),t=Math.max(0,r.top),rr=Math.min(innerWidth,r.right),bb=Math.min(innerHeight,r.bottom);if(rr-l>2&&bb-t>2&&getComputedStyle(c).visibility!=='hidden')a.push({i,l,t,w:rr-l,h:bb-t,full:r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})});return a});
  const shots={};
  for(const c of cv){
    await p.addStyleTag({content:`html,body{background:transparent!important}body *{visibility:hidden!important;transition:none!important}canvas[data-ci="${c.i}"]{visibility:visible!important}`}).then(h=>h.evaluate(e=>e.id='__iso'));
    await p.waitForTimeout(80);
    const buf=await p.screenshot({clip:{x:c.l,y:c.t,width:c.w,height:c.h},type:'jpeg',quality:88});
    await p.evaluate(()=>document.getElementById('__iso').remove());
    shots[c.i]={d:'data:image/jpeg;base64,'+buf.toString('base64'),c};
  }
  const rv=await p.evaluate(()=>{const a=[];document.querySelectorAll('.c-s3-site, .coty-card').forEach((e,i)=>{e.dataset.ri=i;const r=e.getBoundingClientRect();const l=Math.max(0,Math.floor(r.left)),t=Math.max(0,Math.floor(r.top)),rr=Math.min(innerWidth,Math.ceil(r.right)),bb=Math.min(innerHeight,Math.ceil(r.bottom));if(rr-l>2&&bb-t>2)a.push({i,l,t,w:rr-l,h:bb-t})});return a});
  const rs={};
  for(const c of rv){
    const h=await p.addStyleTag({content:`html,body{background:transparent!important}body *{visibility:hidden!important;transition:none!important}[data-ri="${c.i}"],[data-ri="${c.i}"] *{visibility:visible!important}`});await h.evaluate(e=>e.id='__iso2');
    await p.waitForTimeout(120);
    const buf=await p.screenshot({clip:{x:c.l,y:c.t,width:c.w,height:c.h},omitBackground:true});
    await p.evaluate(()=>document.getElementById('__iso2').remove());
    rs[c.i]={d:'data:image/png;base64,'+buf.toString('base64'),l:c.l,t:c.t,w:c.w,h:c.h};
  }
  await p.evaluate(rs=>{window.__rs=rs},rs);
  // canvases partly off screen: store as full-size images positioned by their visible part -> simpler: replace with visible-part image
  await p.evaluate(sh=>{window.__cs={};for(const k in sh)window.__cs[k]=sh[k].d;window.__csr=Object.fromEntries(Object.entries(sh).map(([k,v])=>[k,v.c]))},shots);
  await p.waitForTimeout(400);
  const r=await p.evaluate(()=>window.__snap());
  Object.assign(bgs,r.bgs);
  frames.push(`<div class="fz" data-name="${name}" style="position:relative;width:1920px;height:1080px;overflow:hidden;background:#0b2a3a;margin:0 0 40px">${r.html}</div>`);
  console.log(name,y,cv.length,'canvas',r.n,'els',Math.round(r.html.length/1024)+'KB');
}
let css='';for(const [k,v] of Object.entries(bgs))css+=`.${k}{background-image:url(${v})}\n`;
const doc=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts}\nhtml,body{margin:0;background:#111}*{box-sizing:border-box}\n${css}</style></head><body>${frames.join('\n')}</body></html>`;
fs.writeFileSync(OUT+tag+'-1920.html',doc);console.log('total',Math.round(doc.length/1048576*10)/10,'MB');
await b.close()})();
