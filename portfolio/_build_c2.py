# Portfolio, concept C2: "the pile becomes the lot" in the house language of the service pages (Alex, 2026-12-17:
# "nash stil' budesh derzhat'? posmotri na SERVICES PAGES"; C kept as the base: "prikol'no, veselo, ostav' kak bazu").
# The kicker plate, the two-weight headline, the gold "Choose yours!" plate, the lanes with slashes under one rule (as the
# services index), the scene counter, the facts (gold rule, heading, paragraph), the ring button. Run: python _build_c2.py
import io, json, hashlib
_v = lambda f: hashlib.md5(open(f, 'rb').read()).hexdigest()[:8]
from _pd_part import PD_CSS, PD_JS, pd_html

P = json.load(open('projects.json', encoding='utf-8'))
OWN = json.load(open('own.json', encoding='utf-8'))          # FEATURED (Alex, 2026-12-17): AAN's strongest work as full case studies (_build_own.py)
DET = json.load(open('details.json', encoding='utf-8'))      # every live project's page: words, screens, sampled palette (_build_details.py)
FER = [(o['slug'], o['name'], o.get('place') or o.get('cat', ''), o['text'][0], '?p=' + o['slug']) for o in OWN]
FS = {f[0] for f in FER}
ARCH = [p for p in P if p['slug'] not in FS]      # the four live Ferrari dealers now stand in All Projects
CATS = ['exotic', 'classic', 'luxury', 'portals', 'specialty']
LABEL = {'exotic': 'Exotic', 'classic': 'Classic', 'luxury': 'Luxury', 'portals': 'Portals', 'specialty': 'Specialty', 'ferrari': 'Ferrari'}
count = {c: sum(1 for p in ARCH if c in p['cats']) for c in CATS}

hdr = io.open('_chrome_header.html', encoding='utf-8').read()
ftr = io.open('_chrome_footer.html', encoding='utf-8').read()
CHEV = '<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 6 15 12 9 18"/></svg>'
DOWN = '<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="6 9 12 15 18 9"/></svg>'
UP = DOWN.replace('6 9 12 15 18 9', '6 15 12 9 18 15')

lanes = ['<button class="pl-lane is-on is-hot" type="button" aria-pressed="true" data-f="all"><span class="pl-name">All</span><span class="pl-keys">%d projects</span></button>' % (len(ARCH) + len(FER))]
for c in CATS:
    if not count[c]: continue   # a category with no project left has no lane (portfolio trimmed, 2026-12-17)
    lanes.append('<button class="pl-lane" type="button" aria-pressed="false" data-f="%s"><span class="pl-name">%s</span><span class="pl-keys">%d projects</span></button>' % (c, LABEL[c], count[c]))
LANES = '<nav class="pl-lanes" aria-label="Choose a category">' + ''.join(lanes) + '</nav>'

fer_html = ''
for i, f in enumerate(FER):
    fer_html += ('<article class="pf2-fer-item"><a class="pf2-fig" href="%s" data-slug="%s"><figure><img alt="%s website" src="media/featured/%s.webp" width="1440" height="900"></figure></a>'
                 '<div class="pf2-fact"><p class="pf2-plate"><span class="pf2-no">%02d</span><span class="pf2-pname">%s</span></p><h3>%s</h3><p>%s</p>'
                 '<a class="dx-go" href="%s" data-slug="%s"><span>View Project</span><i class="dx-ring">%s</i></a></div></article>') % (f[4], f[0], f[1], f[0], i + 1, f[1], f[1], f[3], f[4], f[0], CHEV)

# the project panel's data: one entry per project, in the page's order (own, the Ferrari four, then the archive)
PD = {}
for o in OWN:
    e = {'name': o['name'], 'own': 1, 'text': o['text'], 'specs': o['specs'], 'pal': o['pal'], 'cats': ['featured'], 'cat': 'Featured',   # the category itself stands in the facts table
          'palsrc': o.get('palsrc', 'tokens')}
    if o.get('pairs'): e['pairs'] = o['pairs']
    else: e['shots'] = o['shots']
    if o.get('films'): e['films'] = o['films']   # the case films lead the screens
    PD[o['slug']] = e
for p in P:
    if p['slug'] in FS: continue
    d = DET.get(p['slug'], {})
    PD[p['slug']] = {'name': p['name'], 'client': d.get('title') or p['name'], 'text': d.get('text', []), 'shots': d.get('shots', []), 'pal': d.get('pal', []), 'year': d.get('year'), 'cats': p['cats']}

CSS = r'''
/* ground: the services' ink with a low blue light from the right (no colour another page owns) */
.pf2 { position: relative; overflow-x: clip; background: radial-gradient(ellipse 60% 55% at 82% 18%, rgba(0, 73, 148, .28), rgba(0, 73, 148, 0) 70%), #0b0b0d; }
html:has(.pf2), html .pf-body { height: auto !important; overflow: visible !important; }
/* STICKY HEADER (Alex: "HEADER STICKY"): on the desktop too, with no bar and no gradient under it (Alex, 2026-12-22) */
@media (min-width: 992px) {
  .pf-body .mast { position: fixed; }
  .pf-body .mast-row { position: relative; }
}
/* ---------- the first screen ---------- */
.pf2-stage { position: relative; display: flex; flex-direction: column; height: 100svh; min-height: 680px; }
.pf2-board { position: relative; z-index: 6; flex: 1 1 auto; display: flex; flex-direction: column; justify-content: flex-end; padding: 120px 0 0; pointer-events: none; }
.pf2-board > * { pointer-events: auto; }
.pf2-copy { max-width: 560px; padding-bottom: clamp(26px, 5vh, 56px); }
.pf2-veil { position: absolute; inset: 0; z-index: 5; pointer-events: none;
  background: linear-gradient(90deg, rgba(11,11,13,.9) 0%, rgba(11,11,13,.62) 30%, rgba(11,11,13,0) 52%), linear-gradient(0deg, rgba(11,11,13,.96) 0%, rgba(11,11,13,.6) 22%, rgba(11,11,13,0) 42%); }
/* the kicker plate, as the service pages' */
.pf2-kick { display: inline-flex; align-items: stretch; height: 44px; margin: 0 0 clamp(16px, 3vh, 30px); border: 1px solid rgba(255,255,255,.5); font: 600 14px/1 'Archivo', sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #fff; }
.pf2-kick .no { display: flex; align-items: center; gap: 6px; padding: 0 13px 0 14px; background: var(--gold, #edb000); color: #141416; }
.pf2-kick .no b { font: 800 1.7em/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: 0; }
.pf2-kick .no i { font-style: normal; opacity: .72; font-size: .86em; letter-spacing: .04em; }
.pf2-kick .nm { display: flex; align-items: center; padding: 0 16px; }
.pf2-kick .ch { display: flex; align-items: center; padding: 0 10px; border-left: 1px solid rgba(255,255,255,.5); color: var(--gold, #edb000); }
.pf2 h1 { margin: 0; font-family: 'Big Shoulders Display', 'Archivo', sans-serif; font-size: clamp(54px, min(6vw, 10.6vh), 116px); line-height: .88; letter-spacing: .005em; text-transform: uppercase; }
.pf2 h1 .ln { display: block; white-space: nowrap; } .pf2 h1 .ln:first-child { font-weight: 300; } .pf2 h1 .ln:last-child { font-weight: 900; }
.pf2-lead { margin: clamp(12px, 2.2vh, 24px) 0 0; font: 400 clamp(20px, min(1.9vw, 3.4vh), 34px)/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: .24em; }
.pf2-lead span { display: inline-block; margin-left: -.3em; padding: .04em .3em .03em; background: #000; color: var(--gold, #edb000); text-transform: uppercase; white-space: nowrap; }
/* the lanes: the services index's row under one rule, a slash between each; here they choose the category */
.pl-lanes { display: flex; align-items: stretch; border-top: 1px solid rgba(255,255,255,.16); --pad: clamp(12px, 2.2vh, 22px); --gut: clamp(22px, 2vw, 40px); }
.pl-lane { position: relative; flex: 1 1 0; min-width: 0; transition: flex-grow .7s cubic-bezier(.16,.84,.3,1); min-height: 44px; padding: var(--pad) 0 clamp(14px, 2.6vh, 26px) var(--gut); border: 0; background: none; color: #fff; text-align: left; cursor: pointer; }
.pl-lane:first-child { padding-left: 0; }
.pl-lane::after { content: ""; position: absolute; left: 0; right: 0; top: -1px; height: 1px; background: linear-gradient(90deg, var(--gold, #edb000), rgba(237,176,0,0)); transform: scaleX(0); transform-origin: 0 50%; transition: transform .6s cubic-bezier(.2,.7,.2,1); }
.pl-lane + .pl-lane::before { content: ""; position: absolute; left: 0; top: var(--pad); width: 1px; height: 32px; background: rgba(255,255,255,.26); transform: skewX(-29deg); transition: transform .62s cubic-bezier(.34,1.28,.44,1); }
/* as on the services index: the lane under the pointer opens (wider, slashes part, the gold line runs in); off the row it is the chosen one again */
.pl-lane.is-hot { flex-grow: 1.6; }
.pl-lane.is-hot + .pl-lane::before { transform: translateX(10px) skewX(-29deg); }
.pl-lane.is-hot::before { transform: translateX(-10px) skewX(-29deg); }
.pl-lane.is-hot::after { transform: scaleX(1); }
.pl-name { display: block; font: 800 clamp(19px, 1.55vw, 26px)/1.04 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: .03em; text-transform: uppercase; opacity: .62; transition: opacity .3s ease, color .3s ease; }
.pl-keys { display: block; margin-top: 6px; font: 300 15px/1.4 'Archivo', sans-serif; color: rgba(255,255,255,.62); }
.pl-lane.is-hot .pl-name { opacity: 1; color: var(--gold, #edb000); }
.pl-lane:focus-visible { outline: 2px solid var(--gold, #edb000); outline-offset: -2px; }
/* the scene counter, as the service pages' */
.pf2-count { position: fixed; z-index: 7; right: clamp(20px, 4vw, 64px); top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; align-items: center; gap: 10px; }
.pf2-count .n { display: flex; flex-direction: column; align-items: center; gap: 8px; margin: 0; }
.pf2-count .n b { font: 700 34px/1 'Big Shoulders Display', 'Archivo', sans-serif; }
.pf2-count .n span { padding-top: 8px; border-top: 1px solid rgba(255,255,255,.4); font: 400 14px/1 'Archivo', sans-serif; color: rgba(255,255,255,.6); }
.pf2-count .tr { position: relative; width: 1px; height: clamp(60px, 13vh, 130px); background: rgba(255,255,255,.2); }
.pf2-count .tr i { position: absolute; left: -1px; top: 0; width: 3px; height: 33.34%; background: var(--gold, #edb000); transition: transform .9s cubic-bezier(.2,.7,.2,1); }
.pf2-count button { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; color: #fff; cursor: pointer; opacity: .8; }
.pf2-count button:hover { opacity: 1; color: var(--gold, #edb000); }
/* ---------- the heap: copies of every screen; on scroll each flies to its place in the lot ---------- */
.pf2-fly { position: absolute; left: 0; top: 0; width: 100%; height: 0; z-index: 4; --p: 0; }
.pf2-fly.is-done { visibility: hidden; }
.pf2-card { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; display: block; color: #fff; }
.pf2-card .in { position: relative; width: 100%; height: 100%; background: #000; box-shadow: 0 18px 40px rgba(0,0,0,calc(.55 * (1 - var(--p)))); transition: transform .45s cubic-bezier(.2,.7,.2,1); }
.pf2-card img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; filter: brightness(calc(.4 + .6 * var(--p))) saturate(calc(.7 + .3 * var(--p))); transition: filter .35s ease; }
.pf2-card.is-fer img { filter: none; }
.pf2-card.is-fer { z-index: 2; }
.pf2-card.is-fer .in { box-shadow: 0 24px 60px rgba(0,0,0,.62); }
/* HOVER on the heap (Alex: "hovers na images?"): a screen lifts, straightens a touch, comes out of the dusk, shows its name */
.pf2-fly:not(.is-moving) .pf2-card { pointer-events: auto; cursor: pointer; }
.pf2-card:hover { z-index: 4; }
.pf2-card:hover .in { transform: translateY(-10px) scale(1.06) rotate(calc(var(--r) * -.5deg)); box-shadow: 0 30px 70px rgba(0,0,0,.75); }
.pf2-card:hover img { filter: none; }
.pf2-tag { position: absolute; left: 0; top: 100%; display: inline-flex; align-items: stretch; height: 32px; margin-top: 8px; border: 1px solid rgba(255,255,255,.4); background: #0b0b0d;
  font: 600 13px/1 'Archivo', sans-serif; letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; opacity: calc(1 - var(--p) * 2.5); }
.pf2-tag .no { display: flex; align-items: center; padding: 0 9px; background: var(--gold, #edb000); color: #141416; font: 800 18px/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: 0; }
.pf2-tag .nm { display: flex; align-items: center; padding: 0 10px; }
.pf2-card:not(.is-fer) .pf2-tag { opacity: 0; transform: translateY(-4px); transition: opacity .25s ease, transform .35s cubic-bezier(.2,.7,.2,1); }
.pf2-card:not(.is-fer):hover .pf2-tag { opacity: 1; transform: none; }
/* ---------- the lot: the Ferrari Collection, then every project ---------- */
.pf2-sec { position: relative; z-index: 1; padding: clamp(64px, 10vh, 120px) 0 0; }
.pf2-sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; flex-wrap: wrap; margin-bottom: clamp(26px, 4vh, 44px); }
.pf2-sec-head h2 { margin: 0; font: 900 clamp(40px, 4vw, 72px)/.9 'Big Shoulders Display', 'Archivo', sans-serif; text-transform: uppercase; }
.pf2-sec-head h2 span { display: block; font-weight: 300; }
.pf2-fer { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(44px, 6vh, 72px) clamp(28px, 3vw, 56px); }
.pf2-fig { display: block; } .pf2-fig figure, .pf2-grid figure { margin: 0; aspect-ratio: 16 / 10; overflow: hidden; background: #000; }
.pf2-fig img, .pf2-grid img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; transition: transform .6s cubic-bezier(.2,.7,.2,1); }
.is-flying .pf2-fig img, .is-flying .pf2-grid figure img { opacity: 0; }
.pf2-fig:hover img { transform: scale(1.035); }
.pf2-fact { position: relative; padding-top: 22px; margin-top: 22px; }
.pf2-fact::before { content: ""; position: absolute; left: 0; top: 0; width: 56px; height: 3px; background: var(--gold, #edb000); }
.pf2-plate { display: inline-flex; align-items: stretch; height: 30px; margin: 0 0 14px; border: 1px solid rgba(255,255,255,.35); font: 600 13px/1 'Archivo', sans-serif; letter-spacing: .14em; text-transform: uppercase; }
.pf2-plate .pf2-no { display: flex; align-items: center; padding: 0 9px; background: var(--gold, #edb000); color: #141416; font: 800 17px/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: 0; }
.pf2-plate .pf2-pname { display: flex; align-items: center; padding: 0 11px; color: rgba(255,255,255,.85); }
.pf2-fact h3 { margin: 0; font: 800 clamp(24px, 2vw, 32px)/1.05 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: .04em; text-transform: uppercase; }
.pf2-fact > p:not(.pf2-plate) { max-width: 30em; margin: 10px 0 0; font: 400 16px/1.62 'Archivo', sans-serif; color: rgba(255,255,255,.86); }
.dx-go { display: inline-flex; align-items: center; gap: 18px; margin-top: clamp(14px, 2.6vh, 26px); color: #fff; font: 700 20px/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: .14em; text-transform: uppercase; }
.dx-ring { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 60px; height: 60px; border-radius: 50%; border: 1px solid rgba(255,255,255,.22); color: var(--gold, #edb000); transition: transform .5s cubic-bezier(.2,.7,.2,1); }
.dx-ring::before { content: ""; position: absolute; inset: -1px; border-radius: 50%; border: 2px solid var(--gold, #edb000); clip-path: polygon(50% 50%, 100% 0, 100% 100%, 50% 100%); transition: transform .8s cubic-bezier(.2,.7,.2,1); }
.dx-go:hover .dx-ring { transform: scale(1.08); } .dx-go:hover .dx-ring::before { transform: rotate(180deg); }
.pf2-all-bar { position: sticky; top: 74px; z-index: 5; margin: 0 0 clamp(26px, 4vh, 40px); padding-top: 6px; background: linear-gradient(#0b0b0d 75%, rgba(11,11,13,0)); }
.pf2-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(34px, 5vh, 48px) clamp(20px, 2vw, 32px); padding-bottom: 120px; }
.pf2-grid a { position: relative; display: block; color: #fff; }
.pf2-grid a[hidden] { display: none; }
.pf2-grid a::after { content: ""; position: absolute; left: 0; right: 0; top: -2px; height: 3px; background: var(--gold, #edb000); transform: scaleX(0); transform-origin: 0 50%; transition: transform .6s cubic-bezier(.2,.7,.2,1); }
.pf2-grid a:hover::after, .pf2-grid a:focus-visible::after { transform: scaleX(1); }
.pf2-grid a:hover img { transform: scale(1.04); }
.pf2-grid .nm { display: block; margin-top: 12px; font: 800 clamp(18px, 1.3vw, 22px)/1.04 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: .03em; text-transform: uppercase; }
.pf2-grid .ks { display: block; margin-top: 5px; font: 300 15px/1.4 'Archivo', sans-serif; color: rgba(255,255,255,.62); }
.pf2-grid .cv { position: absolute; right: 0; bottom: 4px; color: var(--gold, #edb000); opacity: 0; transform: translateX(-10px); transition: opacity .3s ease, transform .5s cubic-bezier(.2,.7,.2,1); }
.pf2-grid a:hover .cv { opacity: 1; transform: none; }
.pf2-empty { display: none; padding: 40px 0 120px; color: rgba(255,255,255,.62); }
@media (max-width: 1199px) { .pf2-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 991px) {
  .pf2-stage { height: 92svh; min-height: 600px; }
  .pf2-board { padding-top: 96px; }
  .pf2-copy { padding-bottom: 20px; }
  .pf2 h1 { font-size: clamp(44px, 13vw, 84px); }
  .pf2-count { display: none; }
  .pf2-kick .no i { display: none; }      /* "106 / projects | Our Portfolio" broke into two lines at 390: fewer words, never smaller type */
  .pf2-kick .nm { white-space: nowrap; }
  .pl-lanes { overflow-x: auto; scrollbar-width: none; margin-right: calc(-1 * var(--side, 24px)); padding-right: var(--side, 24px); }
  .pl-lane { flex: 0 0 auto; padding-right: 4px; }
  .pl-name { font-size: 20px; } .pl-keys { font-size: 14px; }
  .pf2-fer { grid-template-columns: 1fr; }
  .pf2-all-bar { top: 64px; }
  .pf2-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 14px; }
  .pf2-grid .nm { font-size: 17px; }
}
@media (prefers-reduced-motion: reduce) { .pf2-card .in, .pf2-card img, .dx-ring, .dx-ring::before, .pl-lane::after, .pl-lane, .pl-lane::before { transition: none; } }
'''

BODY = '''
<section class="pf2-stage" id="pf2-stage" aria-labelledby="pf-h">
  <div class="pf2-veil"></div>
  <div class="wrap pf2-board">
    <div class="pf2-copy">
      <p class="pf2-kick"><span class="no"><b>%d</b><i>/ projects</i></span><span class="nm">Our Portfolio</span><span class="ch">%s</span></p>
      <h1 id="pf-h"><span class="ln">See our</span> <span class="ln">latest projects</span></h1>
      <p class="pf2-lead"><span>Choose yours!</span></p>
    </div>
    %s
  </div>
</section>
<div class="pf2-count" aria-hidden="true"><button type="button" data-dir="-1" tabindex="-1">%s</button><p class="n"><b id="pf2-n">01</b><span>03</span></p><i class="tr"><i id="pf2-tr"></i></i><button type="button" data-dir="1" tabindex="-1">%s</button></div>
<div class="pf2-fly" id="pf2-fly" aria-hidden="true"></div>
<section class="wrap pf2-sec" id="pf2-fer" aria-labelledby="pf2-fer-h">
  <div class="pf2-sec-head"><h2 id="pf2-fer-h"><span>Featured</span> Projects</h2></div>
  <div class="pf2-fer" id="pf2-fer-list">%s</div>
</section>
<section class="wrap pf2-sec" id="pf2-all" aria-labelledby="pf2-all-h">
  <div class="pf2-sec-head"><h2 id="pf2-all-h"><span>All</span> Projects</h2></div>
  <div class="pf2-all-bar">%s</div>
  <div class="pf2-grid" id="pf2-grid"></div>
  <p class="pf2-empty" id="pf2-empty">No projects in this category yet.</p>
</section>
''' % (len(ARCH) + len(FER), DOWN, LANES, UP, DOWN, fer_html, LANES.replace('aria-label="Choose a category"', 'aria-label="Filter all projects"'))

JS = r'''
(function(){
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  var stage = document.getElementById('pf2-stage'), fly = document.getElementById('pf2-fly'), grid = document.getElementById('pf2-grid');
  function rnd(s){ return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  var R = rnd(11), items = [];
  var ferA = document.querySelectorAll('#pf2-fer-list .pf2-fer-item');
  FER.forEach(function(f, i){ items.push({ a: ferA[i], fig: ferA[i].querySelector('figure'), fer: true, cats: ['ferrari'], img: f.img, name: f.name, href: f.href, slug: f.slug, k: i }); });
  ARCH.forEach(function(p){
    var a = document.createElement('a'); a.href = p.href; a.dataset.slug = p.slug; a.dataset.cats = p.cats.join(' ');
    var ks = p.cats.filter(function(c){ return LABEL[c]; }).map(function(c){ return LABEL[c]; }).join(' / ') || 'Dealer website';
    a.innerHTML = '<figure><img loading="lazy" alt="' + p.name + ' website" src="' + p.img + '" width="800" height="500"></figure><span class="nm">' + p.name + '</span><span class="ks">' + ks + '</span><span class="cv">' + CHEV + '</span>';
    grid.appendChild(a); items.push({ a: a, fig: a.querySelector('figure'), cats: p.cats, img: p.img, name: p.name, href: p.href, slug: p.slug });
  });
  // the heap: a copy of every screen over the first screen, the Ferrari four on top and larger, with their plates
  var FPOS = [[.52,.27,-6],[.74,.23,4],[.93,.34,-3],[.6,.54,3],[.82,.6,-5],[.66,.76,2],[.95,.8,-4]];   // 07 Lamborghini Miami (2026-12-29)
  items.forEach(function(it){
    var c = document.createElement('a'); it.top = it.fer && it.k < FPOS.length; c.className = 'pf2-card' + (it.top ? ' is-fer' : ''); c.href = it.href; c.dataset.slug = it.slug; c.tabIndex = -1;
    c.innerHTML = '<div class="in"><img alt="" src="' + it.img + '"' + (it.top ? '' : ' loading="lazy"') + '><span class="pf2-tag">' + (it.top ? '<span class="no">0' + (it.k + 1) + '</span>' : '') + '<span class="nm">' + it.name + '</span></span></div>';
    fly.appendChild(c); it.c = c;
    if (it.top) { var f = FPOS[it.k]; it.fx = f[0]; it.fy = f[1]; it.r = f[2]; it.s = 1; } else { it.fx = R(); it.fy = R(); it.r = (R() - .5) * 32; it.s = .75 + R() * .55; }
    c.style.setProperty('--r', it.r);
  });
  var travel = 600;
  function lay(){
    var W = stage.offsetWidth, H = stage.offsetHeight, phone = W < 992, base = phone ? W * .42 : Math.max(190, W * .14), sy = scrollY, top0 = fly.getBoundingClientRect().top + sy;
    items.forEach(function(it){
      var w0 = it.top ? (phone ? W * .5 : W * .2) : base * it.s;
      var x0 = it.top ? (phone ? (.1 + (it.fx - .56) * 1.25) * W : it.fx * W - w0 / 2) : (it.fx * 1.2 - .1) * W - w0 / 2;
      var y0 = it.top ? (phone ? (.12 + (it.fy - .2) * .6) * H : it.fy * H - w0 * .31) : (it.fy * 1.05 - .1) * H - w0 * .31;
      it.x0 = x0; it.y0 = y0 - top0; it.w0 = w0;
      var shown = !it.a.hidden, r = it.fig.getBoundingClientRect(); it.on = shown;
      if (shown) { it.x1 = r.left; it.y1 = r.top + sy - top0; it.w1 = r.width; }
      var w = shown ? it.w1 : it.w0; it.c.style.width = w + 'px'; it.c.style.height = (w * .625) + 'px';
    });
    travel = Math.max(240, document.getElementById('pf2-fer').getBoundingClientRect().top + sy - 140);
    move();
  }
  function ease(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function move(){
    var p = RM ? 0 : Math.max(0, Math.min(1, scrollY / travel)), e = ease(p);
    fly.style.setProperty('--p', e.toFixed(3)); fly.classList.toggle('is-moving', p > .02 && p < 1);
    fly.classList.toggle('is-done', !RM && p >= 1); root.classList.toggle('is-flying', !RM && p < 1);
    items.forEach(function(it){
      if (!it.on || RM) { it.c.style.opacity = RM ? '1' : String(1 - Math.min(1, e * 2)); it.c.style.transform = 'translate(' + it.x0 + 'px,' + it.y0 + 'px) rotate(' + it.r + 'deg) scale(' + (it.w0 / (it.on ? it.w1 : it.w0)) + ')'; return; }
      it.c.style.opacity = '1';
      var x = it.x0 + (it.x1 - it.x0) * e, y = it.y0 + (it.y1 - it.y0) * e, sc = (it.w0 + (it.w1 - it.w0) * e) / it.w1, rr = it.r * (1 - e);
      it.c.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + rr.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
    });
    // the scene counter: 01 the heap, 02 the Ferrari Collection, 03 all projects
    var allTop = document.getElementById('pf2-all').getBoundingClientRect().top, s = allTop < innerHeight * .5 ? 2 : (p > .6 ? 1 : 0);
    document.getElementById('pf2-n').textContent = '0' + (s + 1); document.getElementById('pf2-tr').style.transform = 'translateY(' + (s * 100) + '%)';
  }
  addEventListener('scroll', function(){ requestAnimationFrame(move); }, { passive: true });
  addEventListener('resize', lay); addEventListener('load', lay); lay();
  document.querySelectorAll('.pf2-count button').forEach(function(b){ b.addEventListener('click', function(){
    var n = +document.getElementById('pf2-n').textContent - 1 + (+b.dataset.dir), t = [0, document.getElementById('pf2-fer'), document.getElementById('pf2-all')][Math.max(0, Math.min(2, n))];
    scrollTo({ top: t ? t.getBoundingClientRect().top + scrollY - 90 : 0, behavior: RM ? 'auto' : 'smooth' }); }); });
  // as on the services index: pointing at a lane opens it; leaving the row gives it back to the chosen one
  function hot(row, lane){ lane = lane || row.querySelector('.pl-lane.is-on'); row.querySelectorAll('.pl-lane').forEach(function(x){ x.classList.toggle('is-hot', x === lane); }); }
  document.querySelectorAll('.pl-lanes').forEach(function(row){
    row.querySelectorAll('.pl-lane').forEach(function(l){
      l.addEventListener('pointerenter', function(e){ if (e.pointerType !== 'touch') hot(row, l); });
      l.addEventListener('focus', function(){ hot(row, l); });
    });
    row.addEventListener('pointerleave', function(){ hot(row); });
    row.addEventListener('focusout', function(e){ if (!row.contains(e.relatedTarget)) hot(row); });
  });
  // the lanes choose the category, in both rows; the heap lands into the chosen set
  document.addEventListener('click', function(e){
    var b = e.target.closest('.pl-lane'); if (!b) return; var f = b.dataset.f;
    document.querySelectorAll('.pl-lane').forEach(function(x){ var on = x.dataset.f === f; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    document.querySelectorAll('.pl-lanes').forEach(function(row){ if (!row.contains(b)) hot(row); });
    var n = 0; items.forEach(function(it){ if (!it.fer) { it.a.hidden = !(f === 'all' || it.cats.indexOf(f) > -1); if (!it.a.hidden) n++; } });
    document.getElementById('pf2-empty').style.display = n ? 'none' : 'block';
    lay(); if (b.closest('.pf2-board')) scrollTo({ top: document.getElementById('pf2-all').getBoundingClientRect().top + scrollY - 90, behavior: RM ? 'auto' : 'smooth' });
  });
})();
'''

HEAD = '''<!doctype html>
<html data-v2="inner" lang="en-US">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Portfolio | All Auto Network</title>
<meta name="robots" content="noindex">
<!-- PORTFOLIO, concept C2 (2026-12-17): the heap of every client site becomes the lot, in the service pages' language.
     Featured: the Ferrari Collection (AAN's own four, their own words). Built by _build_c2.py from projects.json. -->
<link rel="icon" type="image/png" sizes="32x32" href="../wp-content/uploads/fbrfg/favicon-32x32.png">
<link rel="stylesheet" href="../fonts-new/fonts.css?v=1">
<script src="../fx/arrive.js?v=1"></script>
<link rel="stylesheet" href="../services/services.css?v=26">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700&family=Big+Shoulders+Display:wght@100..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../fonts-new/v2-fonts.css?v=53">
<link rel="stylesheet" href="../fx/mobile-chrome.css?v=20">
<style>''' + CSS + PD_CSS + '''</style>
</head>
<body class="pf-body">
'''
out = (HEAD + hdr + '\n<main class="pf2" id="service">\n' + BODY + '\n' + ftr + '\n</main>\n' + pd_html(CHEV)
       + '<script>var FER = ' + json.dumps([{'slug': f[0], 'name': f[1], 'href': f[4], 'img': 'media/featured/%s.webp' % f[0]} for f in FER])
       + ', ARCH = ' + json.dumps([{'slug': p['slug'], 'name': p['name'], 'cats': p['cats'], 'href': p['href'], 'img': p['img']} for p in ARCH])
       + ', PD = ' + json.dumps(PD, ensure_ascii=False, separators=(',', ':')) + ', PDO = ' + json.dumps(list(PD.keys()))
       + ', LABEL = ' + json.dumps(LABEL) + ', CHEV = ' + json.dumps(CHEV) + ';</script>\n<script>' + JS + '</script>\n<script>' + PD_JS + '</script>\n'
       + '<script src="czinger-miami-hero.js?v=' + _v('czinger-miami-hero.js') + '"></script>\n<script src="czinger-card.js?v=' + _v('czinger-card.js') + '" defer></script>\n'   # Czinger's featured card: slide 02 live (2026-12-30)
       + '<script src="../fx/mobile-chrome.js?v=4" defer></script>\n</body>\n</html>\n')
io.open('concept-c2.html', 'w', encoding='utf-8', newline='').write(out)
for n in ('index.html', 'index_v2.html', 'index_v3.html'):      # the portfolio's own address IS Pile 2 (a redirect would drop the page transition)
    io.open(n, 'w', encoding='utf-8', newline='').write(out)
print('wrote concept-c2.html', len(ARCH) + len(FER), 'projects')
