(function(){
const toData=async url=>{try{const r=await fetch(url);const bl=await r.blob();return await new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.readAsDataURL(bl)})}catch(e){return null}};
window.__fonts=async function(){let out='';for(const ss of document.styleSheets){let rules;try{rules=ss.cssRules}catch(e){continue}
  for(const r of rules){if(r.type===5){const m=r.cssText.match(/url\("?([^")]+)"?\)/);if(!m)continue;const abs=new URL(m[1],ss.href||location.href).href;const d=await toData(abs);if(!d)continue;
    out+=r.cssText.replace(/src:[^;]+;/,`src: url(${d});`)+'\n';}}}return out;};
const W=1920,H=1080;
const inter=(a,b)=>({l:Math.max(a.l,b.l),t:Math.max(a.t,b.t),r:Math.min(a.r,b.r),b:Math.min(a.b,b.b)});
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const px=v=>Math.round(v*10)/10;
const Q=s=>String(s).replace(/"/g,"'");
window.__snap=async function(){
  const out=[];let n=0;const bgs={};let bgi=Object.keys(window.__bgk||{}).length;window.__bgk=window.__bgk||{};
  const info=new Map();
  function st(el){if(info.has(el))return info.get(el);const cs=getComputedStyle(el);const par=el.parentElement?st(el.parentElement):{op:1,clip:{l:0,t:0,r:W,b:H},hid:false};
    let op=parseFloat(cs.opacity);const fm=cs.filter&&cs.filter.match(/opacity\(([\d.]+)\)/);if(fm)op*=parseFloat(fm[1]);
    let clip=par.clip;const rc=el.getBoundingClientRect();
    const hid=par.hid||cs.display==='none'||cs.visibility==='hidden';
    const o={cs,op:par.op*op,clip,hid,rc};
    if(cs.overflow!=='visible'||cs.overflowX!=='visible'||cs.clipPath!=='none'){let cr={l:rc.left,t:rc.top,r:rc.right,b:rc.bottom};
      const m=cs.clipPath.match(/inset\(([^)]*)\)/);if(m){const v=m[1].split(' round')[0].trim().split(/\s+/).map((x,i)=>x.endsWith('%')?parseFloat(x)/100*((i%2)?rc.width:rc.height):parseFloat(x));
        const [t,r,b,l]=v.length===1?[v[0],v[0],v[0],v[0]]:v.length===2?[v[0],v[1],v[0],v[1]]:v.length===3?[v[0],v[1],v[2],v[1]]:v;
        cr={l:rc.left+l,t:rc.top+t,r:rc.right-r,b:rc.bottom-b};}
      o.childClip=inter(clip,cr);o.selfClip=cr;}
    o.clip=clip; o.kidClip=o.childClip||clip;
    // children use kidClip
    info.set(el,o);return o;}
  function parInfo(el){return el.parentElement?st(el.parentElement):null}
  function clipFor(el){const p=parInfo(el);return p?p.kidClip:{l:0,t:0,r:W,b:H}}
  async function emit(el,isTop){
    const o=st(el);if(o.hid||o.op<0.02)return;if(el.dataset&&el.dataset.ri&&window.__rs&&window.__rs[el.dataset.ri]){const R=window.__rs[el.dataset.ri];out.push(`<img alt="${el.className.split(' ')[0]}" src="${R.d}" style="position:absolute;left:${R.l}px;top:${R.t}px;width:${R.w}px;height:${R.h}px">`);n++;return;}const cs=o.cs;const rc=o.rc;
    let clip=clipFor(el);if(o.selfClip)clip=inter(clip,o.selfClip);
    if(rc.width<1||rc.height<1){} 
    const box={l:rc.left,t:rc.top,r:rc.right,b:rc.bottom};const vis=inter(box,clip);
    const tag=el.tagName.toLowerCase();
    if(['script','style','noscript','template','link','meta'].includes(tag))return;
    const visible=vis.r-vis.l>0.5&&vis.b-vis.t>0.5;
    const name=(el.getAttribute('aria-label')||el.getAttribute('alt')||(el.className&&typeof el.className==='string'?el.className.split(' ')[0]:'')||tag).slice(0,60);
    const wrap=(inner)=>{ // clip wrapper if clip cuts the box
      const cut=vis.l>box.l+.5||vis.t>box.t+.5||vis.r<box.r-.5||vis.b<box.b-.5;
      if(!cut)return inner(box.l,box.t);
      return `<div data-name="clip" style="position:absolute;left:${px(vis.l)}px;top:${px(vis.t)}px;width:${px(vis.r-vis.l)}px;height:${px(vis.b-vis.t)}px;overflow:hidden">${inner(box.l-vis.l,box.t-vis.t)}</div>`;};
    if(visible){
      const base=(x,y)=>`position:absolute;left:${px(x)}px;top:${px(y)}px;width:${px(rc.width)}px;height:${px(rc.height)}px;opacity:${Math.round(o.op*1000)/1000};border-radius:${cs.borderRadius};`;
      if(tag==='img'||tag==='video'||tag==='canvas'){
        let d=(tag==='canvas'&&window.__cs&&window.__cs[el.dataset.ci])||null;
        if(tag==='img'){const cm=cs.content&&cs.content.match(/url\("?([^")]+)"?\)/);const u=cm?cm[1]:el.currentSrc;if(/\.svg(\?|$)/.test(u)||cm)d=await toData(u);}
        if(!d)try{const c=document.createElement('canvas');const sw=tag==='img'?el.naturalWidth:(tag==='video'?el.videoWidth:el.width),sh=tag==='img'?el.naturalHeight:(tag==='video'?el.videoHeight:el.height);
          if(sw&&sh&&(tag!=='video'||el.readyState>=2)){c.width=sw;c.height=sh;{const g0=c.getContext('2d');const fl=(cs.filter||'none').replace(/opacity\([^)]*\)/g,'').trim();if(fl&&fl!=='none')g0.filter=fl;g0.drawImage(el,0,0);}d=(()=>{const g=c.getContext('2d');let a=false;if(tag!=='video'){const id=g.getImageData(0,0,sw,sh).data;const st=Math.max(4,Math.floor(id.length/4/4000))*4;for(let i=3;i<id.length;i+=st){if(id[i]<250){a=true;break}}}return c.toDataURL(a?'image/png':'image/jpeg',.86)})();}}catch(e){}
        if(!d&&tag==='video'&&el.poster)d=await toData(el.poster);
        if(d){out.push(wrap((x,y)=>`<img alt="${esc(name)}" src="${d}" style="${Q(base(x,y)+`object-fit:${cs.objectFit};object-position:${cs.objectPosition};border:${cs.border};box-shadow:${cs.boxShadow}`)}">`));n++;}
        return;}
      if(tag==='svg'){const c=el.cloneNode(true);c.setAttribute('width',rc.width);c.setAttribute('height',rc.height);
        out.push(wrap((x,y)=>`<div data-name="${esc(name)}" style="${Q(base(x,y)+`color:${cs.color}`)}">${c.outerHTML}</div>`));n++;return;}
      // box
      const bgc=cs.backgroundColor,hasBg=bgc&&!/rgba\(0, 0, 0, 0\)|transparent/.test(bgc);
      const bim=cs.backgroundImage!=='none'?cs.backgroundImage:'';
      const hasB=['Top','Right','Bottom','Left'].some(s=>parseFloat(cs['border'+s+'Width'])>0&&cs['border'+s+'Style']!=='none');
      const hasSh=cs.boxShadow&&cs.boxShadow!=='none';
      if(hasBg||bim||hasB||hasSh||(cs.backdropFilter&&cs.backdropFilter!=='none')){
        let cls='';let bimCss='';
        if(bim){ // urls -> classes, gradients inline
          const urls=[...bim.matchAll(/url\("?([^")]+)"?\)/g)].map(m=>m[1]);
          if(urls.length===1&&!/gradient/.test(bim)){const u=urls[0];if(!window.__bgk[u]){const d=await toData(u);if(d){window.__bgk[u]='b'+(bgi++);bgs[window.__bgk[u]]=d;}}
            if(window.__bgk[u])cls=window.__bgk[u];}
          else if(!urls.length)bimCss=`background-image:${bim};`;
        }
        out.push(wrap((x,y)=>`<div data-name="${esc(name)}" class="${cls}" style="${Q(base(x,y)+`background-color:${bgc};${bimCss}background-size:${cs.backgroundSize};background-position:${cs.backgroundPosition};background-repeat:${cs.backgroundRepeat};border-top:${cs.borderTopWidth} ${cs.borderTopStyle} ${cs.borderTopColor};border-right:${cs.borderRightWidth} ${cs.borderRightStyle} ${cs.borderRightColor};border-bottom:${cs.borderBottomWidth} ${cs.borderBottomStyle} ${cs.borderBottomColor};border-left:${cs.borderLeftWidth} ${cs.borderLeftStyle} ${cs.borderLeftColor};box-shadow:${cs.boxShadow};backdrop-filter:${cs.backdropFilter}`)}"></div>`));n++;}
    }
    for(const ps of ['::before']){const pc=getComputedStyle(el,ps);if(!pc||pc.content==='none'||pc.display==='none')continue;
      const pb=pc.backgroundImage!=='none'&&!/url\(/.test(pc.backgroundImage)?pc.backgroundImage:'';const pbc=pc.backgroundColor;const hasC=pbc&&!/rgba\(0, 0, 0, 0\)/.test(pbc);
      if(!(pb||hasC)||pc.position!=='absolute')continue;
      const T=parseFloat(pc.top),L=parseFloat(pc.left),R=parseFloat(pc.right),B=parseFloat(pc.bottom);if([T,L,R,B].some(isNaN))continue;
      const pr={l:rc.left+L,t:rc.top+T,r:rc.right-R,b:rc.bottom-B};const pv=inter(pr,clip);if(pv.r-pv.l<1||pv.b-pv.t<1)continue;
      out.push(`<div data-name="${ps.slice(2)} shade" style="${Q(`position:absolute;left:${px(pv.l)}px;top:${px(pv.t)}px;width:${px(pv.r-pv.l)}px;height:${px(pv.b-pv.t)}px;opacity:${Math.round(o.op*parseFloat(pc.opacity)*1000)/1000};background-color:${pbc};background-image:${pb||'none'}`)}"></div>`);n++;}
    // text nodes
    for(const ch of el.childNodes){
      if(ch.nodeType===3&&ch.textContent.trim()){
        const r=document.createRange();r.selectNodeContents(ch);const q=r.getBoundingClientRect();if(q.width<1)continue;
        const tb={l:q.left,t:q.top,r:q.right,b:q.bottom};const tv=inter(tb,clipFor(ch.parentElement.firstChild?ch:ch)); // parent's kid clip
        const kc=o.kidClip;const tv2=inter(tb,kc);if(tv2.r-tv2.l<1||tv2.b-tv2.t<1)continue;
        const lines=r.getClientRects().length;const txt=ch.textContent.replace(/\s+/g,' ').trim();
        const sty=`position:absolute;left:${px(q.left)}px;top:${px(q.top)}px;width:${px(q.width+2)}px;opacity:${Math.round(o.op*1000)/1000};color:${cs.color};font-family:${cs.fontFamily};font-size:${cs.fontSize};font-weight:${cs.fontWeight};font-style:${cs.fontStyle};line-height:${cs.lineHeight};letter-spacing:${cs.letterSpacing};text-transform:${cs.textTransform};text-align:${lines>1?cs.textAlign:'left'};white-space:${lines>1?'normal':'nowrap'};margin:0`;
        out.push(`<p data-name="${esc(txt.slice(0,50))}" style="${Q(sty)}">${esc(txt)}</p>`);n++;
      }
    }
    if(tag==='svg')return;
    const emitAfter=()=>{
    for(const ps of ['::after']){const pc=getComputedStyle(el,ps);if(!pc||pc.content==='none'||pc.display==='none')continue;
      const pb=pc.backgroundImage!=='none'&&!/url\(/.test(pc.backgroundImage)?pc.backgroundImage:'';const pbc=pc.backgroundColor;const hasC=pbc&&!/rgba\(0, 0, 0, 0\)/.test(pbc);
      if(!(pb||hasC)||pc.position!=='absolute')continue;
      const T=parseFloat(pc.top),L=parseFloat(pc.left),R=parseFloat(pc.right),B=parseFloat(pc.bottom);if([T,L,R,B].some(isNaN))continue;
      const pr={l:rc.left+L,t:rc.top+T,r:rc.right-R,b:rc.bottom-B};const pv=inter(pr,clip);if(pv.r-pv.l<1||pv.b-pv.t<1)continue;
      out.push(`<div data-name="${ps.slice(2)} shade" style="${Q(`position:absolute;left:${px(pv.l)}px;top:${px(pv.t)}px;width:${px(pv.r-pv.l)}px;height:${px(pv.b-pv.t)}px;opacity:${Math.round(o.op*parseFloat(pc.opacity)*1000)/1000};background-color:${pbc};background-image:${pb||'none'}`)}"></div>`);n++;}
    };
    const az=parseInt(getComputedStyle(el,'::after').zIndex)||0;let done=false;
    for(const k of el.children){if(k.closest('.mast,.pm-rail')&&!isTop&&k.matches('.mast,.pm-rail'))continue;
      const kz=parseInt(getComputedStyle(k).zIndex);if(!done&&!isNaN(kz)&&kz>az){emitAfter();done=true;}await emit(k,isTop);}
    if(!done)emitAfter();
  }
  const top=[...document.querySelectorAll('.mast, .pm-rail')];
  for(const k of document.body.children){if(top.includes(k))continue;await emit(k,false);}
  for(const t of top)await emit(t,true);
  return {html:out.join(''),n,bgs};
};
})();
