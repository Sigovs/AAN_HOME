<script src="../fx/lenis.min.js?v=1"></script>
<script>
/* The case page's driver, variant E. Vanilla, bound by role, one rAF loop that writes CSS variables; CSS does the drawing.
   Desktop with motion (>= 992 px, no reduced motion): html.ex-mo. Pinned scenes get their progress (0..1) from the scroll:
   strip (the whole home page passes through one window; the site's own section in view lights at the left), range (the ten
   cards cross the screen; the readout names the middle one), phones (the row travels, the middle one is largest and plays),
   index (the scroll walks the list). Windows ([data-win]) fill from their foot as they arrive (--r) and drift by depth (--dy).
   Parallax ([data-par]): whole frames travel at their own speed, far ones slower (k > 0), near ones faster (k < 0).
   Everywhere: words slide in from the side (and out before the sticky header on the desktop); films load near the screen,
   play only on it, and a click (Enter, Space) pauses or plays one. Phone and reduced motion: no pins, swipe rows, still. */
(function () {
  'use strict';
  var root = document.documentElement, RM = root.classList.contains('rm');
  var PHONE = matchMedia('(max-width: 600px)').matches;
  var desk = matchMedia('(min-width: 992px)'), fine = matchMedia('(hover: hover) and (pointer: fine)'), mq = matchMedia('(max-width: 991px)');
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  function bez(x1, y1, x2, y2) { return function (t) { if (t <= 0) return 0; if (t >= 1) return 1; var u = t; for (var i = 0; i < 6; i++) { var xu = 3 * x1 * u * (1 - u) * (1 - u) + 3 * x2 * u * u * (1 - u) + u * u * u - t, d = 3 * x1 * (1 - u) * (1 - u) + 6 * (x2 - x1) * u * (1 - u) + 3 * (1 - x2) * u * u; if (Math.abs(d) < 1e-6) break; u -= xu / d; u = clamp(u, 0, 1); } return 3 * y1 * u * (1 - u) * (1 - u) + 3 * y2 * u * u * (1 - u) + u * u * u; }; }
  var eLaunch = bez(.16, 1, .3, 1), eShift = bez(.76, 0, .24, 1);
  function mo() { return desk.matches && !RM; }
  function setMo() { root.classList.toggle('ex-mo', mo());  }
  setMo();
  $$('[data-poster-m]').forEach(function (v) { if (PHONE) v.poster = v.getAttribute('data-poster-m'); });

  // ---------- the opening: the entrance runs once, then its animations are taken away (they would own their properties)
  var open = $('.ex-open');
  setTimeout(function () { if (open) open.classList.add('done'); }, RM ? 0 : 3000);

  // ---------- the words
  var says = $$('[data-say]');
  if (RM || !('IntersectionObserver' in window)) says.forEach(function (e) { e.classList.add('in'); });
  else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' }); says.forEach(function (e) { io.observe(e); }); }

  // ---------- parts
  var ground = $('.ex-ground'), chapters = $$('[data-ground]');
  var wins = $$('[data-win]');
  var strip = $('[data-scene="strip"]'), stripImg = strip && $('.ex-strip', strip), stripWin = strip && $('.ex-strip-win', strip), secs = strip ? $$('.ex-secs li', strip) : [];
  var range = $('[data-scene="range"]'), lineup = range && $('.ex-lineup', range), roN = range && $('.ex-ro-n', range), roT = range && $('.ex-ro-t', range);
  var MODELS = ['849 Testarossa', '849 Testarossa Spider', '296 GTB', '296 GTS', '12Cilindri', '12Cilindri Spider', 'Purosangue', 'Amalfi', 'Amalfi Spider', 'Luce'];
  var phones = $('[data-scene="phones"]'), phs = phones ? $$('.ex-row > li', phones) : [];
  var ix = $('[data-scene="index"]'), ixRun = ix && $('.ex-ix-run', ix), ixItems = ix ? $$('.ex-ix-i', ix) : [], ixShots = ix ? $$('.ex-ix-p', ix) : [], ixOn = 0;
  var pars = $$('[data-par]'), helds = $$('[data-held]');
  var hb = 94, vh = innerHeight;
  function hexRgb(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  chapters.forEach(function (c) { c.__g = hexRgb(c.getAttribute('data-ground')); });
  function sceneP(el, run) { var r = el.getBoundingClientRect(), span = (run || el).offsetHeight - innerHeight; return clamp(-r.top / Math.max(1, span), 0, 1); }
  function set(el, k, v) { if (el.__c === undefined) el.__c = {}; if (el.__c[k] !== v) { el.__c[k] = v; el.style.setProperty(k, v); } }

  var raf = 0;
  function tick() {
    raf = 0; vh = innerHeight;
    var m = mo();
    // the ground: the colour of the chapter at the middle of the screen, blended across a short band at each change
    if (false) {
      var mid = vh * .5, col = null;
      for (var i = 0; i < chapters.length; i++) {
        var r = chapters[i].getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) {
          col = chapters[i].__g.slice(); var nx = chapters[i + 1], band = vh * .18;
          if (nx) { var t = clamp((mid - (r.bottom - band)) / band, 0, 1); if (t > 0) { var g2 = nx.__g; col = col.map(function (c, k) { return Math.round(c + (g2[k] - c) * eShift(t)); }); } }
          break;
        }
      }
      if (col) { var cs = 'rgb(' + col.join(',') + ')'; if (ground.__bg !== cs) { ground.__bg = cs; ground.style.backgroundColor = cs; } }
    }
    if (!m) return;
    // the windows fill from their foot as they rise into the screen; their picture drifts by depth
    wins.forEach(function (w) {
      var r = w.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return;
      var q = eLaunch(clamp((vh - r.top) / (vh * .55), 0, 1));
      set(w, '--r', q.toFixed(4));
      var d = parseFloat(w.getAttribute('data-depth') || 0);
      if (d) set(w, '--dy', (clamp((r.top + r.height / 2 - vh / 2 - (w.__py || 0)) / (vh / 2 + r.height / 2), -1, 1) * -4 * d).toFixed(2) + '%');
    });
    // the whole home page through one window
    if (strip && stripImg && stripWin) {
      var p = sceneP(strip), ih = stripImg.offsetHeight, wh = stripWin.offsetHeight, ty = -(ih - wh) * p;
      var tt = 'translate3d(0,' + ty.toFixed(1) + 'px,0)'; if (stripImg.__t !== tt) { stripImg.__t = tt; stripImg.style.transform = tt; }
      var H = +stripWin.getAttribute('data-h'), top = (-ty / ih) * H + (wh / ih) * H * .35, on = 0;
      secs.forEach(function (li, k) { if (+li.getAttribute('data-at') <= top) on = k; });
      secs.forEach(function (li, k) { li.classList.toggle('is-on', k === on); });
    }
    // the ten models across the screen
    if (range && lineup) {
      var pr = sceneP(range), lw = lineup.offsetWidth, pad = parseFloat(getComputedStyle(root).getPropertyValue('--ex-pad')) || 64;
      var x = pad + (innerWidth - 2 * pad - lw) * eShift(pr * .999 + .0005) ;
      var tr = 'translate3d(' + x.toFixed(1) + 'px,0,0)'; if (lineup.__t !== tr) { lineup.__t = tr; lineup.style.transform = tr; }
      var cw = lw / 10, centre = (innerWidth / 2 - x) / cw, k = clamp(Math.floor(centre), 0, 9);
      if (roN.__k !== k) { roN.__k = k; roN.textContent = (k < 9 ? '0' : '') + (k + 1); roT.textContent = MODELS[k]; }
    }
    // the phones: the row travels so each comes to the middle in turn
    if (phones && phs.length) {
      var pp = sceneP(phones), pos = pp * (phs.length - 1), w0 = phs[0].offsetWidth;
      phs.forEach(function (li, i) {
        var d = i - pos, a = Math.abs(d), s = 1 - Math.min(a, 2) * .17;
        set(li, '--x', (d * w0 * 1.12).toFixed(1) + 'px'); set(li, '--s', s.toFixed(3)); set(li, '--o', (a > 2.6 ? 0 : 1 - Math.max(0, a - 1.6)).toFixed(3));
        set(li, '--z', String(10 - Math.round(a))); set(li, '--lo', (a < .5 ? 1 - a * 2 : 0).toFixed(3));
        li.__mid = a < .5;
      });
    }
    // the index: the scroll walks the list
    if (ix && ixRun) { var pi = sceneP(ix, ixRun); ixSet(Math.min(ixItems.length - 1, Math.floor(pi * ixItems.length * .9999))); }
    // parallax: the frame's place without its own shift (no feedback), its distance from the middle of the screen, times k
    pars.forEach(function (el) {
      var r = el.getBoundingClientRect(), py0 = el.__py || 0, top = r.top - py0; if (top + r.height < -vh || top > vh * 2) return;
      var off = clamp(top + r.height / 2 - vh / 2, -vh * .7, vh * .7), py = -off * parseFloat(el.getAttribute('data-par'));
      el.__py = py; set(el, '--py', py.toFixed(1) + 'px');
    });
    // a held frame darkens as the next one covers it
    helds.forEach(function (el) {
      var c = el.parentNode.querySelector(el.getAttribute('data-held')); if (!c) return;
      var a = $('.ex-pic', el).getBoundingClientRect(), b = $('.ex-pic', c).getBoundingClientRect(); if (a.bottom < 0 || a.top > vh) return;
      set(el, '--cov', clamp((a.bottom - b.top) / a.height, 0, 1).toFixed(3));
    });
    // the words leave the way they came before they reach the sticky header
    says.forEach(function (e) {
      if (!e.classList.contains('in') || e.closest('.ex-open')) return;
      var r = e.getBoundingClientRect(); if (r.bottom < -40 || r.top > vh) return;
      var wp = clamp((hb + 64 - r.top) / 64, 0, 1), q = eShift(wp), tf = wp > 0 ? 'translate3d(' + (-56 * q).toFixed(1) + 'px,0,0)' : '';
      if (e.__t !== tf) { e.__t = tf; e.style.transform = tf; e.style.opacity = wp > 0 ? (1 - q).toFixed(3) : ''; }
    });
  }
  function ixSet(i) {
    if (i === ixOn) return; ixOn = i;
    ixItems.forEach(function (li, k) { li.classList.toggle('is-on', k === i); $('.ex-ix-b', li).setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    ixShots.forEach(function (im, k) { im.classList.toggle('is-on', k === i); });
  }
  $$('.ex-ix-b').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = +b.getAttribute('data-i');
      if (!mo()) { ixSet(i); return; }
      var top = ixRun.getBoundingClientRect().top + scrollY, span = ixRun.offsetHeight - innerHeight, y = top + (i + .5) / ixItems.length * span;
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: .9 }); else scrollTo({ top: y, behavior: 'smooth' });
    });
  });
  function req() { if (!raf) raf = requestAnimationFrame(tick); }
  function measure() { var mr = $('.mast-row'); hb = mr ? mr.getBoundingClientRect().bottom : 94; var f = $('.foot'); if (f) root.style.setProperty('--ex-foot', f.offsetHeight + 'px'); }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { setMo(); measure(); req(); });
  addEventListener('load', function () { measure(); req(); });
  measure(); req();

  // ---------- the phone header has no plate: each column's mask starts at the header's foot line (CSS: --mt, below 992 px)
  var mast = $('.mast'), mcols = $$('.ex .ex-w, .ex-end .ex-w').filter(function (c) { return !c.matches('.gsh-in, .grv-in, .gcl-in'); }), mraf = 0;   // G 03-07's columns (.gsh-in, .grv-in, .gcl-in) are never written from the scroll
  function masks() { mraf = 0; if (!mq.matches) return; var h2 = mast ? $('.mast-row', mast).getBoundingClientRect().bottom : 64;
    mcols.forEach(function (c) { var r = c.getBoundingClientRect(), v = (r.top < h2 + 24 && r.bottom > 0) ? (h2 - r.top) + 'px' : '-100px'; if (c.__mt !== v) { c.__mt = v; c.style.setProperty('--mt', v); } }); }
  addEventListener('scroll', function () { if (!mraf) mraf = requestAnimationFrame(masks); }, { passive: true }); addEventListener('resize', masks); masks();

  // ---------- films
  var vids = $$('video[data-src]'), vis = [];
  function load(v) { if (v.__on) return; v.__on = 1; v.src = (PHONE && v.getAttribute('data-src-m')) || v.getAttribute('data-src'); v.preload = 'auto'; }
  function run(v) {
    if (v.__user) return;
    var li = v.closest('.ex-row > li'); if (li && mo() && !li.__mid) { if (!v.paused) v.pause(); return; }   // only the middle phone plays
    load(v); var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  vids.forEach(function (v) {
    var box = v.closest('.ex-pic, .ex-scr, .ex-film-pic, .ex-open-film, .ex-end-film') || v; v.__box = box; box.__v = v;
    if (v.hasAttribute('data-bg')) return;
    box.setAttribute('role', 'button'); box.tabIndex = 0;
    var pl = document.createElement('span'); pl.className = 'ex-pp'; pl.setAttribute('aria-hidden', 'true'); box.appendChild(pl);
    function plate() { var on = !v.paused; pl.textContent = on ? 'Pause' : 'Play'; box.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' the film: ' + (v.getAttribute('aria-label') || '')); box.classList.toggle('pp-held', !!v.__user && v.paused); }
    v.addEventListener('play', plate); v.addEventListener('pause', plate);
    function toggle() { if (v.paused) { v.__user = 0; load(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.__user = 1; v.pause(); } box.classList.add('pp-show'); clearTimeout(box.__t); box.__t = setTimeout(function () { box.classList.remove('pp-show'); }, 1500); }
    box.addEventListener('click', toggle); box.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    plate();
  });
  if (RM || !('IntersectionObserver' in window)) return;
  var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target.__v); near.unobserve(e.target); } }); }, { rootMargin: '700px 0px' });
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target.__v, k = vis.indexOf(v); if (e.isIntersecting) { if (k < 0) vis.push(v); run(v); } else { if (k >= 0) vis.splice(k, 1); if (!v.paused) v.pause(); } }); }, { threshold: 0 });
  vids.forEach(function (v) { near.observe(v.__box); seen.observe(v.__box); });
  var vraf = 0; addEventListener('scroll', function () { if (!vraf) vraf = requestAnimationFrame(function () { vraf = 0; vis.forEach(run); }); }, { passive: true });
})();
</script>
<script src="../fx/mobile-chrome.js?v=5" defer></script>
</body>
</html>
