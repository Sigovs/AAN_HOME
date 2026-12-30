# The project panel of Pile 2 (Alex, 2026-12-17): "Project details na etoj zhe page, nikuda ne ukhodim; ekran delitsja na
# levuju chast' 70% i pravuju: sleva images, sprava text", the text side as a Behance case study (NEXUSE, Vaymont: the name,
# a facts table with hairlines, numbered steps on a line with nodes, the palette as colour plates), the image side as
# "Web Design / Desktop & Mobile". Motion from his effects list: CARD ZOOM (the clicked screen flies from its place into the
# panel and back) and THREAD (the steps' line draws itself down, the facts' hairlines run in). Imported by _build_c2.py.
PREV = '<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="15 6 9 12 15 18"/></svg>'

PD_CSS = r'''
/* ---------- the project panel: the page never leaves; 70 / 30, the screens left, the case right ---------- */
html.pd-open, html.pd-open body { overflow: hidden !important; }
.pd { position: fixed; inset: 0; z-index: 15; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none;
  /* deslop-ignore-next-line 06 (the portfolio's own ground, carried into the panel) */
  background: radial-gradient(ellipse 60% 55% at 82% 18%, rgba(0,73,148,.22), rgba(0,73,148,0) 70%), #0b0b0d;
  opacity: 0; visibility: hidden; transition: opacity .38s ease, visibility 0s linear .38s; }
.pd::-webkit-scrollbar { display: none; }
.pd.is-open { opacity: 1; visibility: visible; transition: opacity .38s ease; }
.pd-in { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 3fr); min-height: 100%; }
.pd-media { padding: 128px clamp(28px, 3.4vw, 64px) 120px var(--side, clamp(24px, 6vw, 120px)); }
.pd-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin: 0 0 clamp(24px, 4vh, 40px); }
.pd-h { margin: 0; font: 900 clamp(40px, 4vw, 72px)/.9 'Big Shoulders Display', 'Archivo', sans-serif; text-transform: uppercase; }
.pd-h span { display: block; font-weight: 300; }
.pd-sub { margin: 0 0 6px; font: 400 15px/1.4 'Archivo', sans-serif; color: rgba(255,255,255,.62); white-space: nowrap; }
.pd-shot { margin: 0 0 clamp(28px, 4vh, 48px); }
.pd-cap { display: flex; align-items: baseline; gap: 12px; margin: 0 0 12px; font: 400 14px/1 'Archivo', sans-serif; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.62); }
.pd-cap b { font: 700 18px/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: 0; color: var(--gold, #edb000); }
.pd-shot img, .pd-shot video { display: block; width: 100%; height: auto; background: #000; transition: opacity .2s ease; }
.pd-film video { aspect-ratio: 16 / 10; object-fit: cover; }
.pd-film video, .pd-scene { cursor: pointer; }
/* the device scene (Czinger is the test bed, 2026-12-17): a giant project word and a dark backdrop behind; the devices lie on one tilted
   plane, the tablet half hidden behind a phone; the plane floats, follows the mouse and the layers move at different depths */
.pd-scene { position: relative; height: clamp(460px, 50vw, 720px); overflow: hidden; perspective: 1800px; container-type: inline-size; background: #08090b;
  --mx: 0; --my: 0; --l: 0; }
.pd-bg { position: absolute; inset: -6%; background: center / cover no-repeat; filter: brightness(.42); transform: translate(calc(var(--mx) * -18px), calc(var(--my) * -12px)) scale(1.04); }
.pd-scene::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(120% 90% at 50% 45%, rgba(8,9,11,0) 40%, rgba(8,9,11,.85) 100%); }
.pd-word { position: absolute; left: 0; right: 0; top: 4%; margin: 0; text-align: center; font: 700 25cqw/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: -.01em; text-transform: uppercase;
  color: rgba(255,255,255,.13); white-space: nowrap; pointer-events: none; transform: translate(calc(var(--mx) * -10px), calc(var(--my) * -6px)); }
.pd-float { position: absolute; inset: 0; display: grid; place-items: center; transform-style: preserve-3d; z-index: 1; pointer-events: none; }
.pd-dev { pointer-events: auto; }
.pd-desk { position: relative; --h: 42cqw; height: var(--h); width: calc(var(--h) * var(--dw, 1.42)); transform-style: preserve-3d;
  --bx: 26deg; --by: -16deg; --bz: -12deg;
  transform: rotateX(calc(var(--bx) - var(--l) * 14deg - var(--my) * 9deg)) rotateY(calc(var(--by) + var(--mx) * 16deg + var(--l) * 10deg)) rotateZ(calc(var(--bz) + var(--l) * 8deg)) scale(calc(1 - var(--l) * .03)); }
.pd-dev { position: absolute; transform-style: preserve-3d; transform-origin: 50% 100%; transform: translateZ(calc(var(--z, 0px) + var(--lift, 0px))) rotateX(var(--tx, 0deg)) scale(var(--k, 1)); transition: transform .7s cubic-bezier(.2,.7,.2,1), filter .5s ease; }
.pd-body { position: absolute; inset: 0; border-radius: inherit; background: #1b1c21; animation: pd-bob var(--bob, 6s) ease-in-out var(--ph, 0s) infinite alternate;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.14), -6px 10px 0 -1px #050506, -6px 10px 0 0 rgba(255,255,255,.06); }
@keyframes pd-bob { from { transform: translate3d(0, -2.2%, 0); } to { transform: translate3d(0, 2.2%, 10px); } }
.pd-dev video { position: absolute; display: block; object-fit: cover; background: #000; aspect-ratio: auto; }
.pd-dev.is-phone { height: 80%; aspect-ratio: 402 / 856; border-radius: 12% / 5.6%; }
.pd-dev.is-phone video { inset: .7% 1.5%; width: 97%; height: 98.6%; border-radius: 10.4% / 4.8%; }
.pd-dev.is-tablet { height: 100%; aspect-ratio: 1262 / 1802; border-radius: 6% / 4.2%; }
.pd-dev.is-tablet video { inset: .9% 1.27%; width: 97.46%; height: 98.2%; border-radius: 4.6% / 3.2%; }
.pd-dev.is-tabletl { height: 74%; aspect-ratio: 1500 / 1050; border-radius: 4.2% / 6%; }
.pd-dev.is-tabletl video { inset: 1.24% .87%; width: 98.26%; height: 97.52%; border-radius: 3.4% / 4.9%; }
@media (hover: hover) and (pointer: fine) {
  .pd-desk:has(.pd-dev:hover) .pd-dev:not(:hover) { filter: brightness(.6); }
  .pd-dev:hover { --k: 1.02; --lift: calc(190px - var(--z, 0px)); z-index: 9; }
}
.pd-scene.is-one .pd-dev { position: relative; left: auto; right: auto; top: auto; bottom: auto; height: 100%; }
.pd-scene.is-one .pd-desk { width: auto; display: grid; place-items: center; }
/* a light ground: the bench grey of the Czinger site */
.pd-scene.is-light { background: radial-gradient(90% 80% at 40% 35%, #eef0f1, #ced0d1 55%, #b4b7b9); }
.pd-scene.is-light::after { background: radial-gradient(120% 90% at 50% 45%, rgba(206,208,209,0) 55%, rgba(150,153,156,.45) 100%); }
.pd-scene.is-light .pd-word { color: rgba(10,10,10,.07); }
.pd-scene.is-light .pd-desk { --bx: 24deg; --by: -16deg; --bz: 0deg;
  transform: rotateX(calc(var(--bx) - var(--my) * 5deg)) rotateY(calc(var(--by) + var(--mx) * 7deg)) scale(calc(1 - var(--l) * .02)); }
.pd-scene.is-light .pd-float { inset: 2% 0 -2%; }
@media (hover: hover) and (pointer: fine) { .pd-scene.is-light .pd-desk:has(.pd-dev:hover) .pd-dev:not(:hover) { filter: brightness(.85) saturate(.8); } }
@media (max-width: 991px) { .pd-scene { height: 112vw; } .pd-desk { --h: 60cqw; } .pd-scene.is-wide .pd-desk { --h: 52cqw; } }
@media (prefers-reduced-motion: reduce) { .pd-float, .pd-body { animation: none; } .pd-dev { transition: none; } .pd-desk { transform: rotateX(18deg) rotateY(-10deg) rotateZ(-8deg); } }
.pd-pair { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 1fr); gap: clamp(16px, 2vw, 32px); align-items: start; }
.pd-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 clamp(16px, 2vw, 32px); align-items: start; }
/* the right column holds still while the screens pass */
.pd-info { position: sticky; top: 132px; margin-top: 132px; align-self: start; height: calc(100vh - 132px); height: calc(100dvh - 132px); overflow-y: auto; scrollbar-width: none;
  padding: 24px var(--side, clamp(24px, 6vw, 120px)) 48px clamp(24px, 2.4vw, 44px); border-left: 1px solid rgba(255,255,255,.1);
  -webkit-mask-image: linear-gradient(transparent, #000 24px); mask-image: linear-gradient(transparent, #000 24px); }   /* starts under the header: the case never runs under the menu */
.pd-media { padding-top: 156px; }
.pd-info::-webkit-scrollbar { display: none; }
.pd-bar { display: flex; align-items: center; justify-content: flex-end; gap: 2px; margin: 0 0 clamp(16px, 2.6vh, 28px); }
.pd-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; color: #fff; cursor: pointer; opacity: .8; transition: opacity .2s, color .2s; }
.pd-btn:hover { opacity: 1; color: var(--gold, #edb000); }
.pd-btn:focus-visible, .pd .dx-go:focus-visible { outline: 2px solid var(--gold, #edb000); outline-offset: 2px; }
.pd-x::before, .pd-x::after { content: ""; position: absolute; left: 50%; top: 50%; width: 22px; height: 1.5px; background: currentColor; transform: translate(-50%, -50%) rotate(45deg); }
.pd-x::after { transform: translate(-50%, -50%) rotate(-45deg); }
.pd .pf2-plate { margin-bottom: 16px; }
.pd .pf2-no i { margin-left: 5px; font: 400 13px/1 'Archivo', sans-serif; font-style: normal; opacity: .72; }
.pd-name { margin: 0; font: 900 clamp(40px, 3.5vw, 74px)/.88 'Big Shoulders Display', 'Archivo', sans-serif; text-transform: uppercase; letter-spacing: .005em; overflow-wrap: anywhere; }
.pd-name span { display: block; }
.pd-name span:first-child { font-weight: 300; }
/* the facts, as a case study's table: label left, value right, a hairline under each */
.pd-spec { margin: clamp(20px, 3.6vh, 38px) 0 0; }
.pd-spec div { position: relative; display: flex; justify-content: space-between; gap: 20px; padding: 13px 0 12px; font: 400 15px/1.35 'Archivo', sans-serif; }
.pd-spec div::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: rgba(255,255,255,.18); transform-origin: 0 50%; }
.pd-spec dt { color: rgba(255,255,255,.62); }
.pd-spec dd { margin: 0; text-align: right; color: #fff; }
/* the steps: /01 the client in its own words, then AAN's three words for every site (website-development page) */
.pd-steps { position: relative; margin: clamp(30px, 5vh, 52px) 0 0; padding: 0 0 0 30px; list-style: none; }
/* deslop-ignore-next-line 06 (the line Alex asked for: gold to zero) */
.pd-steps::before { content: ""; position: absolute; left: 4px; top: 8px; bottom: 10px; width: 1px; background: linear-gradient(180deg, var(--gold, #edb000), rgba(237,176,0,0)); transform-origin: 50% 0; }
.pd-steps li { position: relative; margin: 0 0 clamp(20px, 3.2vh, 30px); }
.pd-steps .k { display: flex; align-items: baseline; gap: 14px; margin: 0 0 8px; }
.pd-steps .k i { font: 700 18px/1 'Big Shoulders Display', 'Archivo', sans-serif; font-style: normal; color: var(--gold, #edb000); }
.pd-steps .k b { font: 600 14px/1.2 'Archivo', sans-serif; letter-spacing: .14em; text-transform: uppercase; }
.pd-steps p { margin: 0 0 8px; font: 400 15px/1.6 'Archivo', sans-serif; color: rgba(255,255,255,.74); }
/* the palette, as colour plates: hex and rgb on the colour itself */
.pd-palh { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin: clamp(8px, 2vh, 20px) 0 12px; }
.pd-palh b { font: 600 14px/1.2 'Archivo', sans-serif; letter-spacing: .14em; text-transform: uppercase; }
.pd-palh span { font: 400 14px/1.3 'Archivo', sans-serif; color: rgba(255,255,255,.62); text-align: right; }
.pd-pal { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.pd-sw { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; min-height: 112px; padding: 14px 16px; font: 400 14px/1.45 'Archivo', sans-serif; box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); }
.pd-sw b { font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }
.pd-sw.is-dark { color: #fff; } .pd-sw.is-light { color: #141416; }
.pd .dx-go { margin-top: clamp(28px, 5vh, 48px); padding: 0; border: 0; background: none; cursor: pointer; }
/* card zoom: the clicked screen, flying */
.pd-shade { position: fixed; z-index: 16; overflow: hidden; pointer-events: none; transform-origin: 0 0; background: #000; }
.pd-shade img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
/* the reveal: the hairlines run in, the steps' line draws down, the words come up out of a mask */
.pd .rv { clip-path: inset(0 0 100% 0); transform: translateY(14px); transition: clip-path .7s cubic-bezier(.16,.84,.3,1), transform .7s cubic-bezier(.16,.84,.3,1); transition-delay: calc(var(--i, 0) * 55ms + 160ms); }
.pd.is-in .rv { clip-path: inset(0 0 -2px 0); transform: none; }
.pd-spec div::after { transform: scaleX(0); transition: transform .8s cubic-bezier(.16,.84,.3,1); transition-delay: calc(var(--i, 0) * 55ms + 200ms); }
.pd.is-in .pd-spec div::after { transform: scaleX(1); }
.pd-steps::before { transform: scaleY(0); transition: transform 1.1s cubic-bezier(.65,0,.35,1) .5s; }
.pd.is-in .pd-steps::before { transform: scaleY(1); }
.pd-shot.is-wait img, .pd-shot.is-wait video { opacity: 0; transition: none; }
/* the step nodes stand outside their item: the mask leaves room for them */
.pd .pd-steps li.rv { clip-path: inset(0 0 100% -40px); }
.pd.is-in .pd-steps li.rv { clip-path: inset(-6px 0 -2px -40px); }
@media (max-width: 991px) {
  .pd-in { display: flex; flex-direction: column; }
  .pd-media, .pd-shots { display: contents; }
  /* the phone reads the case first, then the screens: a whole home page before the name would bury it */
  .pd-head { order: 2; margin: 48px var(--side, 24px) 20px; }
  .pd-shots > * { order: 3; margin-left: var(--side, 24px); margin-right: var(--side, 24px); }
  .pd-shots > :last-child { margin-bottom: 72px; }
  .pd-info { order: 1; padding-top: 128px !important; position: static; margin-top: 0; height: auto; overflow: visible; padding: 8px var(--side, 24px) 8px; border-left: 0; -webkit-mask-image: none; mask-image: none; }
  .pd-bar { position: fixed; z-index: 2; top: 0; left: 0; right: 0; margin: 0; padding: calc(64px + env(safe-area-inset-top, 0px)) calc(var(--side, 24px) - 10px) 8px var(--side, 24px); background: linear-gradient(#0b0b0d 82%, rgba(11,11,13,0)); }   /* from the very top: the panel scrolls inside itself, so the phone header's own scrim never wakes */
  .pd-cols { grid-template-columns: 1fr; }
  .pd-pair { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
  .pd-head .pd-sub { white-space: normal; text-align: right; }
}
@media (prefers-reduced-motion: reduce) {
  .pd, .pd .rv, .pd-spec div::after, .pd-steps::before { transition: none !important; }
  .pd .rv { clip-path: none; transform: none; } .pd-spec div::after, .pd-steps::before { transform: none; }
}
'''

def pd_html(chev):
    return '''
<div class="pd" id="pd" role="dialog" aria-modal="true" aria-labelledby="pd-name" hidden>
  <div class="pd-in">
    <div class="pd-media">
      <div class="pd-head"><h3 class="pd-h"><span>Web</span> Design</h3><p class="pd-sub" id="pd-sub"></p></div>
      <div class="pd-shots" id="pd-shots"></div>
    </div>
    <aside class="pd-info" aria-label="About the project">
      <div class="pd-bar"><button class="pd-btn" type="button" data-d="-1" aria-label="Previous project">%s</button><button class="pd-btn" type="button" data-d="1" aria-label="Next project">%s</button><button class="pd-btn pd-x" type="button" aria-label="Close the project"></button></div>
      <p class="pf2-plate rv"><span class="pf2-no" id="pd-no"></span><span class="pf2-pname" id="pd-cat"></span></p>
      <h2 class="pd-name rv" id="pd-name"></h2>
      <dl class="pd-spec" id="pd-spec"></dl>
      <ol class="pd-steps" id="pd-steps"></ol>
      <div class="pd-palh rv" style="--i:13"><b>Palette</b><span id="pd-palsrc"></span></div>
      <div class="pd-pal" id="pd-pal"></div>
      <button class="dx-go rv" style="--i:19" type="button" id="pd-next"><span>Next project</span><i class="dx-ring">%s</i></button>
    </aside>
  </div>
</div>
''' % (PREV, chev, chev)

PD_JS = r'''
(function(){
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  var CASEPAGE = { 'prestige-marine': 'prestige-marine.html', 'ferrari-genuine-store': 'ferrari-genuine-store.html', 'ferrari-of-puerto-rico': 'ferrari-of-puerto-rico-g.html', 'pagani-of-miami': 'pagani-of-miami.html', 'vegas-auto-gallery': 'vegas-auto-gallery.html', 'lamborghini-miami': 'lamborghini-miami.html', 'czinger-miami': 'czinger-miami.html' };
  var pd = document.getElementById('pd'), info = pd.querySelector('.pd-info'), main = document.querySelector('main');
  // AAN's own three words for every site it builds (the website-development page, verbatim)
  var STEPS = [['Design', 'We are very passionate about our designs and take great pride in creating what we believe to be the most premier automobile websites online.'],
    ['Engagement', 'We are ready for any challenge you can give us. Take advantage of our know-how and experience.'],
    ['Conversion', 'Our team consists of many talented people with a wide range of knowledge and experience. Use our cutting edge skills to help your business succeed.']];
  var cur = null, origin = null, pushed = false;
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function visible(){ return PDO.filter(function(s){ var a = document.querySelector('#pf2-grid a[data-slug="' + s + '"]'); return !a || !a.hidden; }); }
  function catLabel(d){ if (d.cat) return d.cat; return d.cats.filter(function(c){ return LABEL[c]; }).map(function(c){ return LABEL[c]; }).join(' / ') || 'Dealer website'; }
  var filmIO = new IntersectionObserver(function(es){ es.forEach(function(e){ var v = e.target; if (e.isIntersecting) { if (v.dataset.held) return; v.preload = 'auto'; v.play().catch(function(){}); } else v.pause(); }); }, { root: null, threshold: .3 });
  // the scene follows the mouse: the plane lifts towards the viewer and turns after the pointer, the word and the backdrop
  // move less (depth), and all of it settles back on leave
  if (!RM && matchMedia('(hover: hover) and (pointer: fine)').matches) (function(){
    var el = null, t = [0, 0, 0], c = [0, 0, 0], raf = 0;
    function draw(){
      var d = 0; for (var i = 0; i < 3; i++) { c[i] += (t[i] - c[i]) * .07; d += Math.abs(t[i] - c[i]); }
      if (el) { el.style.setProperty('--l', c[0].toFixed(4)); el.style.setProperty('--mx', c[1].toFixed(4)); el.style.setProperty('--my', c[2].toFixed(4)); }
      raf = d > .0005 ? requestAnimationFrame(draw) : 0;
    }
    function aim(a, x, y){ t = [a, x, y]; if (!raf) raf = requestAnimationFrame(draw); }
    pd.addEventListener('pointermove', function(e){
      var st = e.target.closest && e.target.closest('.pd-scene');
      if (!st) { if (t[0]) aim(0, 0, 0); return; }
      if (st !== el) { el = st; c = [0, 0, 0]; }
      var r = st.getBoundingClientRect();
      aim(.6, Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)), Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)));
    });
    pd.addEventListener('pointerleave', function(){ aim(0, 0, 0); });
  })();
  // a click on a film pauses it, a second click plays it on (Alex, 2026-12-17); the observer leaves a paused film alone
  pd.addEventListener('click', function(e){
    var f = e.target.closest && e.target.closest('.pd-film'); if (!f) return;
    var vs = f.querySelectorAll('video'), on = [].some.call(vs, function(v){ return !v.paused; });
    [].forEach.call(vs, function(v){ if (on) { v.dataset.held = '1'; v.pause(); } else { delete v.dataset.held; v.preload = 'auto'; v.play().catch(function(){}); } });
    f.classList.toggle('is-held', on);
  });
  function lum(hex){ var n = parseInt(hex.slice(1), 16); return (.2126 * (n >> 16) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255; }
  function render(slug){
    var d = PD[slug], i = PDO.indexOf(slug); cur = slug;
    $('pd-no').innerHTML = pad(i + 1) + '<i>/ ' + PDO.length + '</i>';
    $('pd-cat').textContent = catLabel(d);
    var w = d.name.split(' '), first = w.shift();
    $('pd-name').innerHTML = '<span>' + esc(first) + '</span>' + (w.length ? '<span>' + esc(w.join(' ')) + '</span>' : '');
    $('pd-name').style.setProperty('--i', 1);
    var specs = d.specs || [['Client', d.client], d.place ? ['Location', d.place] : null, ['Category', catLabel(d)], ['Service', 'Web Site Development'],
      ['Screens', pad(d.shots.length)], d.year ? ['In portfolio since', d.year] : null].filter(Boolean);
    $('pd-spec').innerHTML = specs.map(function(s, k){ var v = ' style="--i:' + (k + 2) + '"'; return '<div' + v + '><dt class="rv"' + v + '>' + esc(s[0]) + '</dt><dd class="rv"' + v + '>' + esc(s[1]) + '</dd></div>'; }).join('');
    var st = []; if (d.text && d.text.length) st.push(['The client', d.text]);
    STEPS.forEach(function(s){ st.push([s[0], [s[1]]]); });
    $('pd-steps').innerHTML = st.map(function(s, k){ return '<li class="rv" style="--i:' + (k + 8) + '"><p class="k"><b>' + esc(s[0]) + '</b></p>' + s[1].map(function(t){ return '<p>' + esc(t) + '</p>'; }).join('') + '</li>'; }).join('');
    $('pd-palsrc').textContent = d.own && d.palsrc !== 'sampled' ? '/ from the design tokens' : '/ sampled from the screens';
    $('pd-pal').innerHTML = (d.pal || []).map(function(c, k){ return '<div class="pd-sw rv ' + (lum(c.hex) > .55 ? 'is-light' : 'is-dark') + '" style="--i:' + (k + 14) + ';background:' + c.hex + '"><b>' + esc(c.name || '') + '</b><span>HEX ' + c.hex + '<br>RGB ' + c.rgb + '</span></div>'; }).join('');
    var base = 'media/detail/' + slug + '/', h;
    if (d.pairs) {
      $('pd-sub').textContent = '/ Desktop & Mobile';
      h = d.pairs.map(function(p, k){ var lz = k ? ' loading="lazy"' : ''; return '<figure class="pd-shot"><figcaption class="pd-cap"><b>/' + pad(k + 1) + '</b>' + esc(p.label) + '</figcaption><div class="pd-pair">'
        + '<img alt="' + esc(d.name + ', ' + p.label + ', desktop') + '" src="' + base + pad(k + 1) + '-d.webp" width="' + p.d[0] + '" height="' + p.d[1] + '"' + lz + '>'
        + '<img alt="' + esc(d.name + ', ' + p.label + ', phone') + '" src="' + base + pad(k + 1) + '-m.webp" width="' + p.m[0] + '" height="' + p.m[1] + '"' + lz + '></div></figure>'; }).join('');
    } else {
      var n = d.shots.length;
      $('pd-sub').textContent = '/ Desktop · ' + n + (n === 1 ? ' screen' : ' screens');
      var fig = function(s, k){ return '<figure class="pd-shot"><figcaption class="pd-cap"><b>/' + pad(k + 1) + '</b></figcaption><img alt="' + esc(d.name) + ' website, screen ' + (k + 1) + '" src="' + base + pad(k + 1) + '.webp" width="' + s[0] + '" height="' + s[1] + '"' + (k ? ' loading="lazy"' : '') + '></figure>'; };
      h = n ? fig(d.shots[0], 0) + (n > 1 ? '<div class="pd-cols">' + d.shots.slice(1).map(function(s, k){ return fig(s, k + 1); }).join('') + '</div>' : '') : '<p class="pd-sub">Screens to come.</p>';
    }
    if (d.films) h = d.films.map(function(f, k){
      var vid = function(src, w, ht, pre, label){ return '<video muted loop playsinline preload="' + pre + '" poster="' + src + '.webp" width="' + w + '" height="' + ht + '" aria-label="' + esc(d.name + ', ' + label) + '"><source src="' + src + '.mp4" type="video/mp4"></video>'; };
      var body = f.devices
        ? '<div class="pd-scene' + (f.devices.length < 2 ? ' is-one' : '') + (f.theme ? ' is-' + f.theme : '') + (f.wide ? ' is-wide' : '') + '">' + (f.bg ? '<div class="pd-bg" style="background-image:url(' + f.bg + ')"></div>' : '') + (f.word ? '<p class="pd-word" aria-hidden="true">' + esc(f.word) + '</p>' : '')
          + '<div class="pd-float"><div class="pd-desk"' + (f.dw ? ' style="--dw:' + f.dw + '"' : '') + '>' + f.devices.map(function(v){
            var tl = v.kind === 'tabletl', tab = v.kind === 'tablet' || tl, ph = !tab, w = tl ? 1474 : tab ? 1230 : 780, ht = tl ? 1024 : tab ? 1770 : 1688;
            var cls = 'pd-dev is-' + (ph ? 'phone' : v.kind);
            var inner = vid(v.src, w, ht, 'none', v.label);
            return '<div class="' + cls + '" style="' + (v.at || '') + '"><div class="pd-body">' + inner + '</div></div>'; }).join('') + '</div></div></div>'
        : vid(f.src, 1440, 900, k ? 'none' : 'auto', f.label);
      return '<figure class="pd-shot pd-film"><figcaption class="pd-cap"><b>/F' + (k + 1) + '</b>' + esc(f.label) + '</figcaption>' + body + '</figure>'; }).join('') + h;
    $('pd-shots').innerHTML = h;
    filmIO.disconnect(); if (!RM) pd.querySelectorAll('.pd-film video').forEach(function(v){ filmIO.observe(v); });
  }
  // card zoom: a copy of the clicked screen flies from its place onto the panel's first screen (and back on close)
  function fly(fromR, toR, src, back, done){
    var w = toR.width, h = toR.height, sh = document.createElement('div'); sh.className = 'pd-shade';
    sh.style.cssText = 'left:' + toR.left + 'px;top:' + toR.top + 'px;width:' + w + 'px;height:' + h + 'px';
    sh.innerHTML = '<img alt="" src="' + src + '">'; document.body.appendChild(sh);
    var t0 = 'translate(' + (fromR.left - toR.left) + 'px,' + (fromR.top - toR.top) + 'px) scale(' + (fromR.width / w) + ',' + (fromR.height / h) + ')';
    sh.animate([{ transform: t0 }, { transform: 'none' }], { duration: back ? 560 : 760, easing: 'cubic-bezier(.65,0,.2,1)' }).finished.then(function(){ done(sh); });
  }
  function fade(sh){ sh.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished.then(function(){ sh.remove(); }); }
  function firstBox(){ var f = pd.querySelector('.pd-shot img, .pd-shot video'); if (!f) return null; var r = f.getBoundingClientRect(); return { img: f, r: { left: r.left, top: r.top, width: r.width, height: Math.min(r.height, r.width * .625) } }; }
  function open(slug, src, push){
    if (!PD[slug]) return;
    var was = pd.classList.contains('is-open');
    render(slug); if (src) origin = src;
    pd.hidden = false; pd.scrollTop = 0; info.scrollTop = 0;
    root.classList.add('pd-open'); if (main) main.inert = true;
    if (push) { history.pushState({ pd: slug }, '', '?p=' + slug); pushed = true; }
    pd.classList.remove('is-in'); void pd.offsetWidth;
    var fb = firstBox();
    if (src && fb && !RM && !was && fb.r.top < innerHeight - 80) {
      var fig = fb.img.closest('.pd-shot'); fig.classList.add('is-wait');
      fly(src.r, fb.r, src.src, false, function(sh){ fig.classList.remove('is-wait'); if (fb.img.tagName === 'VIDEO' ? fb.img.readyState > 1 : fb.img.complete) fade(sh); else { fb.img.addEventListener(fb.img.tagName === 'VIDEO' ? 'loadeddata' : 'load', function(){ fade(sh); }, { once: true }); setTimeout(function(){ if (sh.isConnected) fade(sh); }, 1400); } });
    }
    requestAnimationFrame(function(){ pd.classList.add('is-open'); pd.querySelector('.pd-x').focus({ preventScroll: true }); setTimeout(function(){ pd.classList.add('is-in'); }, was ? 30 : 140); });
  }
  function shut(){
    if (!pd.classList.contains('is-open')) return;
    var o = origin, fb = firstBox(); origin = null; cur = null; pushed = false;
    if (o && fb && !RM && pd.scrollTop < 120 && o.el.isConnected) {
      var r = o.el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight && r.width > 0) fly(fb.r, { left: r.left, top: r.top, width: r.width, height: r.height }, fb.img.poster || fb.img.currentSrc || fb.img.src, true, fade);
    }
    pd.classList.remove('is-open', 'is-in'); root.classList.remove('pd-open'); if (main) main.inert = false;
    if (o && o.a && o.a.isConnected) { try { o.a.focus({ preventScroll: true }); } catch (e) {} }
  }
  function close(){ if (pushed && history.state && history.state.pd) history.back(); else { shut(); history.replaceState(null, '', location.pathname); } }
  function step(dir){ var list = visible(), k = list.indexOf(cur), s = list[(k + dir + list.length) % list.length]; history.replaceState({ pd: s }, '', '?p=' + s); open(s, null, false); }
  addEventListener('popstate', function(e){ if (e.state && e.state.pd) open(e.state.pd, null, false); else shut(); });
  document.addEventListener('click', function(e){
    var a = e.target.closest('[data-slug]');
    if (a && !pd.contains(a)) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      if (CASEPAGE[a.dataset.slug]) { e.preventDefault(); location.href = CASEPAGE[a.dataset.slug]; return; }   // a case with a page of its own (Prestige Marine, 2026-12-18)
      e.preventDefault();
      var it = a.closest('.pf2-fer-item'), img = a.querySelector('img') || (it && it.querySelector('.pf2-fig img'));
      open(a.dataset.slug, img ? { r: img.getBoundingClientRect(), src: img.currentSrc || img.src, el: img, a: a } : null, true);
      return;
    }
    var b = e.target.closest('.pd-btn');
    if (b) { if (b.classList.contains('pd-x')) close(); else step(+b.dataset.d); return; }
    if (e.target.closest('#pd-next')) step(1);
  });
  addEventListener('keydown', function(e){
    if (!pd.classList.contains('is-open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
  });
  var m = location.search.match(/[?&]p=([^&]+)/);
  if (m && PD[m[1]]) { history.replaceState({ pd: m[1] }, '', location.href); open(m[1], null, false); }
})();
'''
