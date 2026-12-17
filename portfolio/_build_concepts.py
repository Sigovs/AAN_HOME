# Builds the three portfolio concept sketches (A viewfinder, B montage track, C pile to order) from projects.json
# and the site's own header/footer. Sketches for the art director to choose from, 2026-12-17. Run: python _build_concepts.py
import io, json, html

P = json.load(open('projects.json', encoding='utf-8'))
FER = [
    ('ferrari-las-vegas', 'Ferrari of Las Vegas', 'Las Vegas',
     'Visit the authorized Dealer Ferrari of Las Vegas for a wide choice of used and new Ferrari for sale.',
     'https://www.allautonetwork.com/portfolio/ferrari-las-vegas/'),
    ('ferrari-of-greenwich', 'Ferrari of Greenwich', 'Greenwich, CT',
     'As the Official Ferrari Dealer of Greenwich, CT, we proudly offer an unparalleled selection of the most exclusive new and pre-owned Ferrari models.',
     'https://www.allautonetwork.com/portfolio/ferrari-of-greenwich/'),
    ('cauley-ferrari', 'Cauley Ferrari of Detroit', 'Detroit',
     'Visit the authorized Dealer Cauley Ferrari of Detroit for a wide choice of used and new Ferrari for sale.',
     'https://www.allautonetwork.com/portfolio/cauley-ferrari/'),
    ('ferrari-of-central-new-jersey', 'Ferrari Central New Jersey', 'New Jersey',
     'Ferrari of Central New Jersey is the first and only authorized Ferrari franchise in New Jersey.',
     'https://www.allautonetwork.com/portfolio/ferrari-of-central-new-jersey/'),
]
FSLUGS = {f[0] for f in FER}
ARCH = [p for p in P if p['slug'] not in FSLUGS and 'ferrari' not in p['cats']]
CATS = ['exotic', 'classic', 'luxury', 'portals', 'specialty']
LABEL = {'exotic': 'Exotic', 'classic': 'Classic', 'luxury': 'Luxury', 'portals': 'Portals', 'specialty': 'Specialty', 'other': 'Other'}
for p in ARCH:
    p['img'] = p['img'].replace('media/', 'media/')
    p['main'] = next((c for c in CATS if c in p['cats']), 'other')

HEAD = '''<!doctype html>
<html data-v2="inner" lang="en-US">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Portfolio, concept {L} | All Auto Network</title>
<meta name="robots" content="noindex">
<!-- PORTFOLIO, CONCEPT SKETCH {L}: {NAME}. One of three directions shown to the art director (2026-12-17).
     Featured: the Ferrari Collection (AAN's own four and their own words). Archive: the other {N} projects, from the live
     page, with its categories. Screens: the live site's own thumbnails, re-encoded into media/. -->
<link rel="icon" type="image/png" sizes="32x32" href="../wp-content/uploads/fbrfg/favicon-32x32.png">
<link rel="stylesheet" href="../fonts-new/fonts.css?v=1">
<script src="../fx/arrive.js?v=1"></script>
<link rel="stylesheet" href="../services/services.css?v=24">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700&family=Big+Shoulders+Display:wght@100..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../fonts-new/v2-fonts.css?v=53">
<link rel="stylesheet" href="../fx/mobile-chrome.css?v=20">
<link rel="stylesheet" href="pf.css?v=4">
<style>{CSS}</style>
</head>
<body class="pf-body pf-{l}">
'''
TAIL = '''
<script>var FER = {FERJ}, ARCH = {ARCHJ}, LABEL = {LABELJ};</script>
<script>var PF = { filters: function (cb) { var nav = document.querySelectorAll('.pf-filters'); [].forEach.call(nav, function (n) { n.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return; [].forEach.call(document.querySelectorAll('.pf-filters button'), function (x) { x.setAttribute('aria-pressed', String(x.dataset.f === b.dataset.f)); }); cb(b.dataset.f); }); }); } };</script>
<script>{JS}</script>
<script src="../fx/mobile-chrome.js?v=4" defer></script>
<script src="pf-switch.js?v=2" defer></script>
</body>
</html>
'''
hdr = io.open('_chrome_header.html', encoding='utf-8').read()
ftr = io.open('_chrome_footer.html', encoding='utf-8').read()
FERJ = json.dumps([{'slug': f[0], 'name': f[1], 'city': f[2], 'text': f[3], 'href': f[4], 'img': 'media/featured/%s.webp' % f[0]} for f in FER])
ARCHJ = json.dumps([{'name': p['name'], 'cats': p['cats'], 'main': p['main'], 'href': p['href'], 'img': p['img']} for p in ARCH])

def page(letter, name, css, body, js):
    h = HEAD.replace('{L}', letter.upper()).replace('{l}', letter).replace('{NAME}', name).replace('{N}', str(len(ARCH))).replace('{CSS}', css)
    t = TAIL.replace('{FERJ}', FERJ).replace('{ARCHJ}', ARCHJ).replace('{LABELJ}', json.dumps(LABEL)).replace('{JS}', js)
    html = h + hdr + '\n<main class="pf">\n' + body + '\n' + ftr + '\n</main>' + t
    io.open('concept-%s.html' % letter, 'w', encoding='utf-8', newline='').write(html)
    if letter == 'c':      # the portfolio's own address IS concept C for now (a redirect page would drop the page transition)
        for n in ('index.html', 'index_v2.html', 'index_v3.html'):
            io.open(n, 'w', encoding='utf-8', newline='').write(html)
    print('wrote concept-%s.html' % letter)

FILTERS = '<nav class="pf-filters" aria-label="Filter projects"><button type="button" aria-pressed="true" data-f="all">All</button>' + ''.join(
    '<button type="button" aria-pressed="false" data-f="%s">%s</button>' % (c, LABEL[c]) for c in CATS) + '</nav>'

# ------------------------------------------------------------------ A: the viewfinder
A_CSS = '''
.pfa-hero { position: relative; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(32px, 5vw, 96px); align-items: center; min-height: 100svh; padding: 140px 0 72px; }
.pfa-list { margin: clamp(24px, 4vh, 44px) 0 0; padding: 0; list-style: none; border-top: 1px solid rgba(255,255,255,.12); }
.pfa-list li { border-bottom: 1px solid rgba(255,255,255,.12); }
.pfa-list button { display: flex; align-items: baseline; gap: 14px; width: 100%; min-height: 52px; padding: 10px 0; border: 0; background: none; color: rgba(255,255,255,.38); text-align: left; cursor: pointer;
  font: 800 clamp(22px, 2vw, 30px)/1.05 'Big Shoulders Display', 'Archivo', sans-serif; text-transform: uppercase; letter-spacing: .01em; transition: color .4s ease; }
.pfa-list button small { font: 500 14px/1 'Archivo', sans-serif; letter-spacing: .08em; color: rgba(255,255,255,.4); text-transform: uppercase; }
.pfa-list button[aria-current="true"] { color: #fff; }
.pfa-list button[aria-current="true"]::before { content: ""; align-self: center; width: 0; height: 22px; border-left: 2px solid var(--gold, #edb000); transform: rotate(29deg); margin-right: 4px; }
.pfa-note { min-height: 6.2em; margin: 20px 0 0; max-width: 34em; color: rgba(255,255,255,.7); font-size: 16px; line-height: 1.55; }
.pfa-lens { position: relative; padding: 22px; }
.pfa-lens i { position: absolute; width: 34px; height: 34px; border: 2px solid #fff; }
.pfa-lens i:nth-child(1) { left: 0; top: 0; border-right: 0; border-bottom: 0; } .pfa-lens i:nth-child(2) { right: 0; top: 0; border-left: 0; border-bottom: 0; }
.pfa-lens i:nth-child(3) { left: 0; bottom: 0; border-right: 0; border-top: 0; } .pfa-lens i:nth-child(4) { right: 0; bottom: 0; border-left: 0; border-top: 0; }
.pfa-win { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #000; }
.pfa-strip { position: absolute; left: 0; right: 0; top: 0; will-change: transform; }
.pfa-strip img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: 50% 0; margin-bottom: 24px; }
.pfa-read { display: flex; justify-content: space-between; margin-top: 12px; font: 500 14px/1 'Archivo', sans-serif; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.5); }
.pfa-arch { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(32px, 5vw, 96px); padding: 40px 0 120px; }
.pfa-names { margin: 0; padding: 0; list-style: none; }
.pfa-names li[hidden] { display: none; }
.pfa-names a { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; min-height: 44px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,.08); color: rgba(255,255,255,.45); transition: color .25s ease;
  font: 700 20px/1.1 'Big Shoulders Display', 'Archivo', sans-serif; text-transform: uppercase; letter-spacing: .02em; }
.pfa-names a small { font: 500 14px/1 'Archivo', sans-serif; letter-spacing: .06em; color: rgba(255,255,255,.32); text-transform: none; white-space: nowrap; }
.pfa-names a.is-on { color: #fff; } .pfa-names a.is-on small { color: rgba(255,255,255,.6); }
.pfa-side { position: sticky; top: 120px; align-self: start; }
.pfa-side .pfa-lens { padding: 16px; } .pfa-side .pfa-lens i { width: 24px; height: 24px; }
.pfa-side img { display: block; width: 100%; aspect-ratio: 16/10; object-fit: cover; object-position: 50% 0; }
@media (max-width: 991px) {
  .pfa-hero { grid-template-columns: 1fr; min-height: 0; padding: 96px 0 40px; gap: 24px; }
  .pfa-hero .pfa-lens { order: -1; }
  .pfa-arch { grid-template-columns: 1fr; gap: 0; padding: 24px 0 64px; }
  .pfa-side { position: sticky; top: 64px; z-index: 3; order: -1; margin: 0 0 12px; background: #0b0b0d; padding-bottom: 8px; }
}
'''
A_BODY = '''
<section class="wrap pfa-hero" aria-labelledby="pf-h">
  <div>
    <p class="pf-kicker">Our Portfolio</p>
    <h1 id="pf-h" class="pf-h1"><span>Our Ferrari</span> <b>Collection</b></h1>
    <ol class="pfa-list" id="pfa-list"></ol>
    <p class="pfa-note" id="pfa-note" aria-live="polite"></p>
    <a class="pf-go" id="pfa-go" href="#">View Project <i aria-hidden="true"><svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 6 15 12 9 18"/></svg></i></a>
  </div>
  <div class="pfa-lens" aria-hidden="true"><i></i><i></i><i></i><i></i><div class="pfa-win"><div class="pfa-strip" id="pfa-strip"></div></div>
    <div class="pfa-read"><span id="pfa-r1"></span><span id="pfa-r2"></span></div></div>
</section>
<section class="wrap pf-arch-head" aria-labelledby="pf-all"><h2 id="pf-all" class="pf-h2">All Projects</h2>''' + FILTERS + '''</section>
<section class="wrap pfa-arch">
  <ul class="pfa-names" id="pfa-names"></ul>
  <div class="pfa-side" aria-hidden="true"><div class="pfa-lens"><i></i><i></i><i></i><i></i><img id="pfa-shot" alt=""></div><div class="pfa-read"><span id="pfa-s1"></span><span id="pfa-s2"></span></div></div>
</section>
'''
A_JS = '''
(function(){
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var list = document.getElementById('pfa-list'), strip = document.getElementById('pfa-strip'), note = document.getElementById('pfa-note'), go = document.getElementById('pfa-go');
  FER.forEach(function(f, i){
    var li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.innerHTML = f.name + ' <small>' + f.city + '</small>';
    b.addEventListener('click', function(){ show(i, true); }); li.appendChild(b); list.appendChild(li);
    var im = new Image(); im.src = f.img; im.alt = ''; im.decoding = 'async'; strip.appendChild(im);
  });
  var cur = 0, timer = 0;
  function show(i, hold){
    cur = (i + FER.length) % FER.length; var f = FER[cur];
    [].forEach.call(list.querySelectorAll('button'), function(b, k){ b.setAttribute('aria-current', String(k === cur)); });
    note.textContent = f.text; go.href = f.href;
    document.getElementById('pfa-r1').textContent = 'Ferrari Collection'; document.getElementById('pfa-r2').textContent = (cur + 1) + ' / ' + FER.length;
    var win = strip.parentNode, step = win.offsetHeight + 24;
    strip.style.transition = RM ? 'none' : 'transform 1.1s cubic-bezier(.65,0,.2,1)'; strip.style.transform = 'translateY(' + (-cur * step) + 'px)';
    clearTimeout(timer); if (!RM) timer = setTimeout(function(){ show(cur + 1); }, hold ? 9000 : 5200);
  }
  addEventListener('resize', function(){ show(cur, true); });
  show(0);
  // archive: the names list, the lens follows the name in focus (pointer, keyboard, or the one at the screen's middle)
  var names = document.getElementById('pfa-names'), shot = document.getElementById('pfa-shot');
  ARCH.forEach(function(p){
    var li = document.createElement('li'); li.dataset.cats = p.cats.join(' ');
    li.innerHTML = '<a href="' + p.href + '">' + p.name + '<small>' + LABEL[p.main] + '</small></a>';
    li.firstChild.dataset.img = p.img; names.appendChild(li);
  });
  var on = null;
  function focus(a){ if (!a || a === on) return; if (on) on.classList.remove('is-on'); on = a; a.classList.add('is-on'); shot.src = a.dataset.img;
    document.getElementById('pfa-s1').textContent = a.firstChild.textContent; document.getElementById('pfa-s2').textContent = a.querySelector('small').textContent; }
  names.addEventListener('pointerover', function(e){ var a = e.target.closest('a'); if (a) focus(a); });
  names.addEventListener('focusin', function(e){ var a = e.target.closest('a'); if (a) focus(a); });
  function mid(){ var y = innerHeight * (innerWidth < 992 ? .62 : .5), best = null, bd = 1e9;
    [].forEach.call(names.querySelectorAll('li:not([hidden]) a'), function(a){ var r = a.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - y); if (d < bd) { bd = d; best = a; } }); focus(best); }
  addEventListener('scroll', function(){ requestAnimationFrame(mid); }, { passive: true }); mid();
  PF.filters(function(f){ [].forEach.call(names.children, function(li){ li.hidden = !(f === 'all' || li.dataset.cats.split(' ').indexOf(f) > -1); }); on = null; mid(); });
})();
'''
page('a', 'the viewfinder', A_CSS, A_BODY, A_JS)

# ------------------------------------------------------------------ B: the montage track
B_CSS = '''
.pfb-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; padding: 132px 0 22px; }
.pfb-frame { position: relative; aspect-ratio: 21 / 9; overflow: hidden; background: #000; }
.pfb-frame img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 12%; }
.pfb-frame img.is-in { animation: pfb-cut .55s cubic-bezier(.7,0,.2,1) both; }
@keyframes pfb-cut { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0); } }
.pfb-plate { position: absolute; left: 0; bottom: 0; right: 0; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; padding: 80px clamp(20px, 3vw, 44px) 26px;
  background: linear-gradient(rgba(5,5,7,0), rgba(5,5,7,.88) 70%); }
.pfb-plate h2 { margin: 0; font: 800 clamp(30px, 3.4vw, 56px)/.95 'Big Shoulders Display', 'Archivo', sans-serif; text-transform: uppercase; }
.pfb-plate p { max-width: 36em; margin: 10px 0 0; color: rgba(255,255,255,.72); font-size: 16px; line-height: 1.5; }
.pfb-track { position: relative; margin: 18px 0 0; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; cursor: grab; }
.pfb-track::-webkit-scrollbar { display: none; }
.pfb-rail { display: flex; gap: 26px; width: max-content; padding: 30px 0 8px; }
.pfb-seg { position: relative; display: flex; gap: 6px; }
.pfb-seg > span { position: absolute; left: 0; top: -26px; font: 600 14px/1 'Archivo', sans-serif; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.5); white-space: nowrap; }
.pfb-seg button { width: 112px; height: 70px; padding: 0; border: 0; background: #000; opacity: .5; cursor: pointer; outline-offset: 3px; transition: opacity .2s ease; }
.pfb-seg button img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; pointer-events: none; }
.pfb-seg button:hover, .pfb-seg button:focus-visible { opacity: .9; }
.pfb-seg button[aria-current="true"] { opacity: 1; box-shadow: 0 0 0 2px var(--gold, #edb000); }
.pfb-seg[hidden] { display: none; }
.pfb-hint { margin: 10px 0 0; color: rgba(255,255,255,.45); font-size: 14px; }
@media (max-width: 991px) {
  .pfb-top { display: block; padding: 96px 0 16px; }
  .pfb-frame { aspect-ratio: 16 / 10; }
  .pfb-plate { position: static; display: block; padding: 16px 0 0; background: none; }
  .pfb-plate h2 { font-size: 32px; }
  .pfb-seg button { width: 96px; height: 60px; }
}
'''
B_BODY = '''
<section class="wrap" aria-labelledby="pf-h">
  <div class="pfb-top"><div><p class="pf-kicker">Our Portfolio</p><h1 id="pf-h" class="pf-h1"><span>See our</span> <b>latest projects</b></h1></div>''' + FILTERS + '''</div>
  <div class="pfb-frame" id="pfb-frame"><div class="pfb-plate"><div><h2 id="pfb-name"></h2><p id="pfb-text"></p></div><a class="pf-go" id="pfb-go" href="#">View Project <i aria-hidden="true"><svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="9 6 15 12 9 18"/></svg></i></a></div></div>
  <div class="pfb-track" id="pfb-track"><div class="pfb-rail" id="pfb-rail"></div></div>
  <p class="pfb-hint">Drag the strip or pick a project. The Ferrari Collection plays first.</p>
</section>
<div style="height:96px"></div>
'''
B_JS = '''
(function(){
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var frame = document.getElementById('pfb-frame'), rail = document.getElementById('pfb-rail'), track = document.getElementById('pfb-track');
  var all = FER.map(function(f){ return { name: f.name, text: f.text, href: f.href, img: f.img, main: 'ferrari', cats: ['ferrari'] }; }).concat(ARCH);
  var groups = [['ferrari', 'Ferrari Collection']].concat(['exotic','classic','luxury','portals','specialty','other'].map(function(c){ return [c, LABEL[c]]; }));
  var btns = [];
  groups.forEach(function(g){
    var items = all.filter(function(p){ return p.main === g[0]; }); if (!items.length) return;
    var seg = document.createElement('div'); seg.className = 'pfb-seg'; seg.dataset.g = g[0]; seg.innerHTML = '<span>' + g[1] + ' &middot; ' + items.length + '</span>';
    items.forEach(function(p){ var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', p.name); b.innerHTML = '<img loading="lazy" alt="" src="' + p.img + '">';
      b.addEventListener('click', function(){ if (!dragged) { show(all.indexOf(p), true); } }); seg.appendChild(b); btns[all.indexOf(p)] = b; });
    rail.appendChild(seg);
  });
  var cur = -1, timer = 0;
  function show(i, user){
    if (i === cur) return; cur = i; var p = all[i];
    var im = new Image(); im.alt = ''; im.src = p.img; if (!RM) im.className = 'is-in'; frame.insertBefore(im, frame.querySelector('.pfb-plate'));
    var olds = frame.querySelectorAll('img'); if (olds.length > 2) frame.removeChild(olds[0]);
    document.getElementById('pfb-name').textContent = p.name; document.getElementById('pfb-text').textContent = p.text || (LABEL[p.main] || '') ;
    document.getElementById('pfb-go').href = p.href;
    btns.forEach(function(b, k){ if (b) b.setAttribute('aria-current', String(k === i)); });
    var b = btns[i]; if (b) { var r = b.getBoundingClientRect(), t = track.getBoundingClientRect(); if (r.left < t.left || r.right > t.right) track.scrollBy({ left: r.left - t.left - t.width / 3, behavior: RM ? 'auto' : 'smooth' }); }
    clearTimeout(timer); if (!user && !RM) timer = setTimeout(function(){ show((cur + 1) % FER.length); }, 5200);
  }
  show(0);
  // drag to scrub the strip
  var down = false, sx = 0, sl = 0, dragged = false;
  track.addEventListener('pointerdown', function(e){ if (e.pointerType !== 'mouse') return; down = true; dragged = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', function(e){ if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 4) dragged = true; track.scrollLeft = sl - dx; });
  addEventListener('pointerup', function(){ down = false; setTimeout(function(){ dragged = false; }, 0); });
  track.addEventListener('wheel', function(e){ if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { track.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  PF.filters(function(f){ [].forEach.call(rail.children, function(seg){ var g = seg.dataset.g;
    seg.hidden = !(f === 'all' || g === 'ferrari' || all.some(function(p){ return p.main === g && p.cats.indexOf(f) > -1; }));
    [].forEach.call(seg.querySelectorAll('button'), function(b){ var p = all[btns.indexOf(b)]; b.hidden = !(f === 'all' || p.cats.indexOf(f) > -1 || g === 'ferrari'); }); }); track.scrollLeft = 0; });
})();
'''
page('b', 'the montage track', B_CSS, B_BODY, B_JS)

# ------------------------------------------------------------------ C: the pile becomes the lot
C_CSS = """
.pfc-stage { position: relative; height: 100svh; min-height: 620px; }
.pfc-copy { position: absolute; z-index: 6; left: 0; bottom: clamp(40px, 9vh, 104px); max-width: 520px; }
.pfc-copy .pf-filters { margin-top: 24px; }
.pfc-veil { position: absolute; inset: 0; z-index: 5; pointer-events: none; background: radial-gradient(ellipse 58% 70% at 16% 82%, rgba(11,11,13,.95), rgba(11,11,13,0) 72%); }
.pfc-fly { position: absolute; left: 0; top: 0; width: 100%; height: 0; z-index: 4; pointer-events: none; --p: 0; }
.pfc-fly.is-done { visibility: hidden; }
.pfc-card { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; background: #000; border-radius: 8px; overflow: hidden; box-shadow: 0 18px 40px rgba(0,0,0,calc(.55 * (1 - var(--p)))); }
.pfc-card img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; filter: brightness(calc(.42 + .58 * var(--p))) saturate(calc(.75 + .25 * var(--p))); }
.pfc-card.is-fer img { filter: none; }
.pfc-card.is-fer { z-index: 2; box-shadow: 0 24px 60px rgba(0,0,0,.6); }
.pfc-tag { position: absolute; left: 10px; bottom: 10px; border-radius: 4px; padding: 6px 10px 5px; background: #0b0b0d; font: 800 16px/1 'Big Shoulders Display', 'Archivo', sans-serif; letter-spacing: .04em; text-transform: uppercase; white-space: nowrap; opacity: calc(1 - var(--p) * 2); }
.pfc-arch { position: relative; padding: 40px 0 120px; }
.pfc-fer { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 36px 28px; margin: 22px 0 64px; }
.pfc-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px 24px; margin-top: 26px; }
.pfc-arch a { display: block; color: #fff; }
.pfc-arch a[hidden] { display: none; }
.pfc-arch figure { margin: 0; aspect-ratio: 16/10; overflow: hidden; background: #000; border-radius: 8px; }   /* rounded (Alex, 2026-12-17) */
.pfc-arch figure img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; transition: transform .5s cubic-bezier(.2,.7,.2,1); }
.is-flying .pfc-arch figure img { opacity: 0; }
.pfc-arch a:hover figure img { transform: scale(1.04); }
.pfc-arch span { display: flex; justify-content: space-between; gap: 12px; margin-top: 10px; font: 700 18px/1.1 'Big Shoulders Display', 'Archivo', sans-serif; text-transform: uppercase; letter-spacing: .02em; }
.pfc-fer span { font-size: 26px; }
.pfc-fer p { margin: 8px 0 0; max-width: 34em; color: rgba(255,255,255,.66); font-size: 15px; line-height: 1.5; }
.pfc-arch small { font: 500 14px/1 'Archivo', sans-serif; letter-spacing: .06em; color: rgba(255,255,255,.45); text-transform: none; white-space: nowrap; }
@media (max-width: 991px) {
  .pfc-stage { height: 88svh; min-height: 540px; }
  .pfc-copy { right: 0; bottom: 28px; }
  .pfc-fer { grid-template-columns: 1fr; gap: 28px; margin-bottom: 44px; }
  .pfc-fer span { font-size: 22px; }
  .pfc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 14px; }
  .pfc-grid span { font-size: 15px; flex-direction: column; gap: 4px; }
}
"""
C_BODY = """
<section class="pfc-stage" id="pfc-stage" aria-labelledby="pf-h">
  <div class="pfc-veil"></div>
  <div class="wrap" style="position:relative;height:100%"><div class="pfc-copy">
    <p class="pf-kicker">Our Portfolio</p>
    <h1 id="pf-h" class="pf-h1"><span>See our</span> <b>latest projects</b></h1>
    <p class="pf-sub">Choose yours!</p>""" + FILTERS + """
  </div></div>
</section>
<div class="pfc-fly" id="pfc-fly" aria-hidden="true"></div>
<section class="wrap pfc-arch" id="pfc-arch">
  <h2 class="pf-h2">Our Ferrari Collection</h2><div class="pfc-fer" id="pfc-fer"></div>
  <h2 class="pf-h2" id="pf-all">All Projects</h2><div class="pfc-grid" id="pfc-grid"></div>
</section>
"""
C_JS = """
(function(){
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  var stage = document.getElementById('pfc-stage'), fly = document.getElementById('pfc-fly'), fer = document.getElementById('pfc-fer'), grid = document.getElementById('pfc-grid');
  function rnd(s){ return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  var R = rnd(11), items = [];
  // the real archive, in the page: links, names, pictures (these are what remain once the heap has landed)
  FER.forEach(function(f){ var a = document.createElement('a'); a.href = f.href; a.innerHTML = '<figure><img alt="" src="' + f.img + '"></figure><span>' + f.name + '<small>' + f.city + '</small></span><p>' + f.text + '</p>'; fer.appendChild(a);
    items.push({ a: a, fer: true, cats: ['ferrari'], img: f.img, name: f.name }); });
  ARCH.forEach(function(p){ var a = document.createElement('a'); a.href = p.href; a.dataset.cats = p.cats.join(' ');
    a.innerHTML = '<figure><img loading="lazy" alt="" src="' + p.img + '"></figure><span>' + p.name + '<small>' + LABEL[p.main] + '</small></span>'; grid.appendChild(a);
    items.push({ a: a, cats: p.cats, img: p.img }); });
  // the heap: a copy of every screen, scattered over the first screen; the Ferrari four on top, larger
  var FPOS = [[.6,.22,-6],[.82,.34,4],[.62,.6,3],[.86,.7,-5]], fi = 0;
  items.forEach(function(it){
    var c = document.createElement('div'); c.className = 'pfc-card' + (it.fer ? ' is-fer' : ''); c.innerHTML = '<img alt="" src="' + it.img + '"' + (it.fer ? '' : ' loading="lazy"') + '>' + (it.fer ? '<span class="pfc-tag">' + it.name + '</span>' : '');
    fly.appendChild(c); it.c = c;
    if (it.fer) { var f = FPOS[fi++]; it.fx = f[0]; it.fy = f[1]; it.r = f[2]; it.s = 1; } else { it.fx = R(); it.fy = R(); it.r = (R() - .5) * 32; it.s = .75 + R() * .55; }
  });
  var filt = 'all';
  function lay(){
    var W = stage.offsetWidth, H = stage.offsetHeight, phone = W < 992, base = phone ? W * .42 : Math.max(190, W * .14);
    var sy = scrollY, top0 = fly.getBoundingClientRect().top + sy;
    items.forEach(function(it){
      var w0 = it.fer ? (phone ? W * .58 : W * .25) : base * it.s;
      var x0 = it.fer ? (phone ? (.08 + (it.fx - .6) * 1.3) * W : it.fx * W - w0 / 2) : (it.fx * 1.2 - .1) * W - w0 / 2;
      var y0 = it.fer ? (phone ? (.1 + (it.fy - .2) * .7) * H : it.fy * H - w0 * .31) : (it.fy * 1.1 - .08) * H - w0 * .31;
      it.x0 = x0; it.y0 = y0 - top0; it.w0 = w0;
      var shown = !it.a.hidden, fig = it.a.querySelector('figure'), r = fig.getBoundingClientRect();
      it.on = shown; if (shown) { it.x1 = r.left; it.y1 = r.top + sy - top0; it.w1 = r.width; }
      it.c.style.width = (shown ? it.w1 : it.w0) + 'px'; it.c.style.height = ((shown ? it.w1 : it.w0) * .625) + 'px';
    });
    var a = document.getElementById('pfc-arch').getBoundingClientRect().top + sy; travel = Math.max(200, a - 110);
    move();
  }
  var travel = 600;
  function ease(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function move(){
    var p = RM ? 1 : Math.max(0, Math.min(1, scrollY / travel)), e = ease(p);
    fly.style.setProperty('--p', e.toFixed(3));
    fly.classList.toggle('is-done', p >= 1); root.classList.toggle('is-flying', p < 1);
    items.forEach(function(it, k){
      if (!it.on) { it.c.style.opacity = String(1 - Math.min(1, e * 2)); var s0 = it.w0 / (it.w0); it.c.style.transform = 'translate(' + it.x0 + 'px,' + it.y0 + 'px) rotate(' + it.r + 'deg)'; return; }
      it.c.style.opacity = '1';
      var x = it.x0 + (it.x1 - it.x0) * e, y = it.y0 + (it.y1 - it.y0) * e, sc = (it.w0 + (it.w1 - it.w0) * e) / it.w1, rr = it.r * (1 - e);
      it.c.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + rr.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
    });
  }
  addEventListener('scroll', function(){ requestAnimationFrame(move); }, { passive: true });
  addEventListener('resize', lay); addEventListener('load', lay); lay();
  PF.filters(function(f){ filt = f;
    items.forEach(function(it){ if (!it.fer) it.a.hidden = !(f === 'all' || it.cats.indexOf(f) > -1); });
    lay(); if (scrollY < travel) scrollTo({ top: travel, behavior: RM ? 'auto' : 'smooth' });
  });
})();
"""
page('c', 'the pile becomes the lot', C_CSS, C_BODY, C_JS)
