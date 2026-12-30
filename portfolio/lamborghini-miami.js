/* Lamborghini Miami case page (plan: portfolio/_src/lambo/PLAN.md).
   1. --hdr and --st: every section is cut at our header's line, so nothing runs under it.
   2. Recordings and films: the phone file under 768 px, a source only when near the screen, playing only on it.
      Reduced motion: posters (each a composed frame); a click plays or pauses.
   3. The one motion: the turntable rows of 04 drift against each other with the scroll (transform only, linear).
      Reduced motion: still, at mid travel (row 1 starts on the Revuelto at the content line).
   4. The H1 condenses once on load through the font's own width axis (wdth 100 -> 25); never a scale.
   5. Entrances and exits (round 3): every caption, frame and still has its own entrance and exit, layer by layer.
      Reduced motion and no-JS: nothing hidden, nothing moves (html.lm-m is never set).
   Lenis comes from fx/mobile-chrome.js (window.__lenis); this file only reads the scroll. */
(function () {
  var root = document.documentElement, RM = root.classList.contains('rm');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var phone = matchMedia('(max-width: 767.98px)');
  var HDR = 64, VH = innerHeight, mast = $('.mast');
  function measure() { HDR = mast ? Math.round(mast.getBoundingClientRect().height) : 64; root.style.setProperty('--hdr', HDR + 'px'); VH = innerHeight; }
  measure();

  /* 4. the name tightens into the brand's voice, after its font and the opening car are ready (1.2 s at most) */
  if (!RM) {
    root.classList.add('lm-pre');
    var car0 = $('.lm-open .lm-car img');
    var ready = Promise.all([
      document.fonts && document.fonts.load ? document.fonts.load('700 56px "LM Flex"') : Promise.resolve(),
      car0 && car0.decode ? car0.decode().catch(function () {}) : Promise.resolve()
    ]);
    var go = function () { root.classList.add('lm-go'); requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('lm-pre'); }); }); };
    Promise.race([ready, new Promise(function (r) { setTimeout(r, 1200); })]).then(go);
  }

  /* 2. media */
  var vids = $$('[data-rec] video');
  function pick(v) {
    if (v.dataset.poster === undefined) v.dataset.poster = v.getAttribute('poster') || '';
    var m = phone.matches;
    var want = (m && v.dataset.posterM) || v.dataset.poster || v.dataset.posterM || '';
    if (want && v.getAttribute('poster') !== want) v.setAttribute('poster', want);
    return (m && v.dataset.srcM) || v.dataset.src || v.dataset.srcM;
  }
  function arm(v) { var s = pick(v); if (s && v.getAttribute('src') !== s) { v.src = s; v.__armed = true; v.__first = true; } }
  /* the first play starts on frame 0, which is the poster (a composed frame), never mid-loop */
  function play(v) { if (v.__hold) { v.__want = true; return Promise.resolve(); } if (v.__first) { v.__first = false; try { v.currentTime = 0; } catch (e) {} } return v.play().catch(function () {}); }
  vids.forEach(function (v) {
    pick(v);
    v.addEventListener('click', function () {
      arm(v);
      if (v.paused) { v.__user = false; v.__hold = false; play(v); } else { v.pause(); v.__user = true; }
    });
  });
  if (!RM && 'IntersectionObserver' in window) {
    var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) arm(e.target); }); }, { rootMargin: '100% 0px' });
    var on = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        v.__vis = e.isIntersecting;
        if (e.isIntersecting) { arm(v); if (!v.__user) play(v); } else { v.__want = false; if (!v.paused) v.pause(); }
      });
    }, { threshold: 0.2 });
    vids.forEach(function (v) { near.observe(v); on.observe(v); });
  }
  if (phone.addEventListener) phone.addEventListener('change', function () {
    vids.forEach(function (v) { if (v.__armed) { var p = !v.paused; arm(v); if (p) play(v); } else pick(v); });
  });

  /* 3. the rows */
  var band = $('[data-rows]'), rows = $$('.lm-row'), G = null, inView = false;
  function geo() {
    if (!band || rows.length < 2) return;
    var car = $('.lm-car', rows[0]), line = $('.lm-W', band);
    var tile = car.getBoundingClientRect().width, step = tile + (parseFloat(getComputedStyle(rows[0]).columnGap) || 4);
    var k = phone.matches ? 0.18 : 0.30, P = band.offsetHeight + VH;
    G = { tile: tile, step: step, cl: line.getBoundingClientRect().left, top: band.getBoundingClientRect().top + scrollY, P: P, k: k, n: rows[0].children.length / 3 };
  }
  function paint() {
    if (!G) return;
    var p = RM ? G.P / 2 : Math.max(0, Math.min(G.P, scrollY + VH - G.top));
    var mid = G.k * G.P / 2;
    var x1 = G.cl + mid - G.k * p;                 // row 1 drifts left; at mid travel the Revuelto stands on the content line
    var x2 = G.cl - G.tile / 2 - mid + G.k * p;    // row 2 drifts right, half a tile off
    rows[0].style.setProperty('--x', (x1 - G.n * G.step).toFixed(1) + 'px');
    rows[1].style.setProperty('--x', (x2 - G.n * G.step).toFixed(1) + 'px');
  }
  if (band) {
    geo(); paint();
    if (!RM && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; if (inView) paint(); }, { rootMargin: '10% 0px' }).observe(band);
  }

  /* 5. entrances and exits (round 3, 2026-12-29). One ticker (the frame loop below), Lenis' scroll, transform and opacity only.
     Lamborghini: a fast attack and a hard stop, nothing floats, nothing bounces.
     - Words (label, caption, the 01 name, car names, archive years, the close): in from their column's side (left column
       from the left, the right-hand words of 01 / 03 from the right), the label first, the sentence 90 ms after it, each a
       block (a title moves as one line). Out straight up, scrubbed by the scroll, gone 8 px before our header's line.
     - Frames (recordings, the search capture, phones, car tiles, archive, walk-round): the frame rises 72 px and lights up,
       a plate of the section's ground with a diagonal leading edge lifts off it (the picture fills its frame from the foot,
       the right corner first). A recording never plays under the plate: it starts when the plate has cleared.
       Then real parallax, measured from the frame's own place: car tiles and the small archive prints far (k > 0, slower),
       recordings, phones and the lead print near (k < 0, faster). At rest (the frame centred under the header, or the top /
       foot of the page for frames that cannot get there) the shift is 0, so every edge is the layout's own.
     - Staging: inside a section things start one after another (word 90 ms, then frame 140 ms, frame to frame 70 ms).
     - The phone: shorter distances, durations x .82, no parallax. 768-1199: parallax at 60 %.
     - The 04 rows and the two films are left alone: the rows are the peak, the films are footage. */
  var MO = null;
  if (!RM && root.classList.contains('lm-m')) MO = (function () {
    window.__lmM = true;
    function bez(x1, y1, x2, y2) {
      function c(a, b, t) { var u = 1 - t; return 3 * u * u * t * a + 3 * u * t * t * b + t * t * t; }
      return function (x) { if (x <= 0) return 0; if (x >= 1) return 1; var lo = 0, hi = 1, t = x;
        for (var i = 0; i < 22; i++) { t = (lo + hi) / 2; if (c(x1, x2, t) < x) lo = t; else hi = t; } return c(y1, y2, t); };
    }
    var EASE = { strike: bez(.18, .9, .22, 1), blade: bez(.55, 0, .12, 1) };            // motion tokens: easings
    var DUR = { word: 560, rise: 720, cover: 760, coverLag: 60 };                         // ms
    var STEP = { ww: 90, wf: 140, ff: 70, fw: 120 };                                      // staging, ms
    var K;                                                                                // distances, per width
    function tok() { var m = phone.matches, mid = innerWidth < 1200;
      return { lb: m ? 20 : 40, tx: m ? 32 : 72, h1: m ? 32 : 64, rise: m ? 32 : 72, z: m ? 96 : 160, line: m ? .94 : .9,
        kf: m ? .35 : (mid ? .7 : 1), dur: m ? .82 : 1, deg: m ? 8 : 12, out: m ? .55 : 1 }; }
    var FR = '.lm-car--one, .lm-rec, .lm-long, .lm-ph, .lm-arch li, .lm-walk li';
    var SEL = '.lm-h1, .lm-h1 span, .lm-say > *, .lm-film--lab .lm-lb, ' + FR + ', .lm-car--one .lm-car-n, .lm-arch .lm-lb, #lm-end-h, .lm-facts > div, .lm-built, .lm-next';
    var items = [], gate = Infinity, bySec = new Map();
    function sideOf(el) { return el.closest('.lm-cap-w') && !phone.matches ? 1 : -1; }
    $$(SEL).forEach(function (el) {
      var it = { el: el, sec: el.closest('.lm-sec'), t0: null, done: false, s: '', o: '' };
      if (el.matches('.lm-h1')) it.kind = 'wo';
      else if (el.matches('.lm-h1 span')) it.kind = 'wi';
      else if (el.matches(FR)) it.kind = 'f';
      else it.kind = 'w';
      if (it.kind === 'f') {
        var ix = [].indexOf.call(el.parentElement.children, el);
        /* far k > 0 (slower), near k < 0 (faster). Rows of tiles keep one k per column (the walk-round and the phones alternate
           by column, so the columns slide past each other); recordings move slowly as whole frames, never inside the film */
        it.k = el.matches('.lm-car--one, .lm-arch li:not(.lm-arch-lead)') ? .3 : el.matches('.lm-walk li') ? (ix % 2 ? -.15 : .15)
          : el.matches('.lm-phones .lm-ph') ? (ix % 2 ? -.1 : -.22) : el.matches('.lm-ph, .lm-arch-lead') ? -.18 : -.1;
        it.grp = el.closest('.lm-walk, .lm-phones, .lm-three');   // a row of tiles rests together
        var img = el.matches('.lm-car--one, .lm-arch li, .lm-walk li') ? el.querySelector('img') : null;
        var b = document.createElement('span'), c = document.createElement('span');
        b.className = 'lm-cvb'; c.className = 'lm-cv'; b.setAttribute('aria-hidden', 'true'); b.appendChild(c); el.appendChild(b);
        if (img) { b.style.height = 'auto'; b.style.aspectRatio = (img.getAttribute('width') || 4) + ' / ' + (img.getAttribute('height') || 3); }
        c.style.setProperty('--cvc', getComputedStyle(it.sec).backgroundColor);
        it.cv = c; it.cvb = b; it.ty = 0;
        it.vid = el.querySelector('video'); if (it.vid) it.vid.__hold = true;
        it.dur = DUR.rise;
      } else it.dur = DUR.word;
      items.push(it);
    });
    items.forEach(function (it) { if (it.kind === 'w' || it.kind === 'wi') { var h = it.el.parentElement.closest(FR); if (h) items.forEach(function (f) { if (f.el === h) it.host = f; }); } });
    function docTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }
    function geo() {
      K = tok(); var max = document.documentElement.scrollHeight - VH;
      items.forEach(function (it) {
        var el = it.el; it.h = el.offsetParent ? el.offsetHeight : 0; if (!it.h) return;
        it.top = docTop(el);
        it.dx = (it.kind === 'wo' || it.kind === 'wi' ? K.h1 : el.matches('.lm-text, .lm-built, .lm-next') ? K.tx : K.lb) * sideOf(el);
        it.z = Math.max(24, Math.min(K.z, it.top - HDR - 8));
        if (it.kind === 'f') {
          if (it.k0 === undefined) { it.k0 = it.k; it.g0 = it.grp; }
          var one = phone.matches && el.matches('.lm-arch li');   // the phone stacks the archive in one column: one speed, one rest
          it.k = one ? .3 : it.k0; it.grp = one ? el.closest('.lm-arch') : it.g0;
          var gt = it.grp ? docTop(it.grp) : it.top, gh = it.grp ? it.grp.offsetHeight : it.h;
          it.rest = gt < VH ? 0 : Math.max(0, Math.min(max, gt + gh / 2 - (HDR + VH) / 2));   // the first screen rests as it loads
          it.cv.style.setProperty('--cvd', Math.round(el.offsetWidth * Math.tan(K.deg * Math.PI / 180)) + 'px');
        }
      });
      items.forEach(function (it) { if (it.kind === 'f' && it.h) room(it); });
    }
    /* the room a frame may travel, read live each frame: its neighbours above and below in the same section and column.
       A caption only blocks while it is still on screen (it has left before the frame reaches its place), a frame blocks
       where it is now, the section's edges always. Air kept: 16 px (or the layout's own gap, if smaller). */
    function room(it) {
      var sec = it.sec, el = it.el, t = it.top, b = t + it.h, l = box(el), st = docTop(sec);
      it.e0 = -(t - st - 8); it.e1 = st + sec.offsetHeight - b - 8; it.nu = []; it.nd = [];
      var cand = items.filter(function (o) { return o !== it && o.h && !o.host && o.kind !== 'wi' && o.sec === sec; })
        .map(function (o) { return { it: o, el: o.el }; }).concat($$('.lm-rows', sec).map(function (e) { return { el: e }; }));
      cand.forEach(function (c) {
        var o = c.el; if (el.contains(o) || o.contains(el)) return;
        var r = box(o); if (r.right <= l.left + 1 || r.left >= l.right - 1) return;   // another column (layout boxes, no transforms)
        var ot = docTop(o), ob = ot + o.offsetHeight;
        if (ob <= t + 1) it.nu.push({ n: c.it, g: t - ob }); else if (ot >= b - 1) it.nd.push({ n: c.it, g: ot - b });
      });
    }
    function box(e) { var x = 0, n = e; while (n) { x += n.offsetLeft; n = n.offsetParent; } return { left: x, right: x + e.offsetWidth }; }
    /* two passes per frame: from the foot up, nothing may come within the air of what lies below it (where that has
       settled this frame); then from the top down, nothing may come within the air of what lies above it */
    function hiOf(it, v) { var hi = it.e1, j, q, a;
      for (j = 0; j < it.nd.length; j++) { q = it.nd[j]; a = q.g - Math.min(16, q.g);
        if (!q.n) hi = Math.min(hi, a); else if (q.n.kind === 'f') hi = Math.min(hi, q.n.ta + a); else if (q.n.on > 0) hi = Math.min(hi, a); }
      return v > hi ? hi : v; }
    function loOf(it, v) { var lo = it.e0, j, q, a;
      for (j = 0; j < it.nu.length; j++) { q = it.nu[j]; a = q.g - Math.min(16, q.g);
        if (!q.n) lo = Math.max(lo, -a); else if (q.n.kind === 'f') lo = Math.max(lo, q.n.ty - a); else if (q.n.on > 0) lo = Math.max(lo, -a); }
      v = v < lo ? lo : v; return v > it.e1 ? it.e1 : v; }
    function lag(a, b) { return a === 'f' ? (b === 'f' ? STEP.ff : STEP.fw) : (b === 'f' ? STEP.wf : STEP.ww); }
    function start(it, now) {
      var key = it.sec;
      var prev = bySec.get(key);
      it.t0 = prev ? Math.max(now, prev.t + lag(prev.kind, it.kind) * K.dur) : now;
      bySec.set(key, { t: it.t0, kind: it.kind === 'f' ? 'f' : 'w' });
      if (it.vid) it.vid.__hold = true;
      if (it.cvb) it.cvb.style.display = '';
    }
    function release(it) {
      if (it.cvb && it.cvb.style.display !== 'none') it.cvb.style.display = 'none';
      var v = it.vid; if (v && v.__hold) { v.__hold = false; if (v.__vis && !v.__user) play(v); }
    }
    function set(it, tr, op) { if (tr !== it.s) { it.el.style.transform = tr; it.s = tr; } if (op !== it.o) { it.el.style.opacity = op; it.o = op; } }
    function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function tick(now) {
      var y = scrollY, line = VH * K.line, busy = now < gate;
      for (var i = 0; i < items.length; i++) { var f = items[i]; if (f.kind === 'f' && f.h) f.raw = f.k * K.kf * (y - f.rest) + (f.t0 === null ? K.rise : K.rise * (1 - EASE.strike(cl((now - f.t0) / (f.dur * K.dur))))); }
      for (var i = items.length - 1; i >= 0; i--) { var f = items[i]; if (f.kind === 'f' && f.h) f.ta = hiOf(f, f.raw); }
      for (var i = 0; i < items.length; i++) {
        var it = items[i]; if (!it.h) continue;
        var top = it.top - y + (it.host ? it.host.ty : 0), bot = top + it.h;
        if (it.kind !== 'wo') {
          if (it.t0 === null) {
            if (bot < HDR) { it.t0 = -1e9; }                                       // already passed: shown at once
            else if (top < line && now >= gate) start(it, now);
          } else if (top > VH + 8) { it.t0 = null; if (it.vid) { it.vid.__hold = true; it.vid.__want = false; } }
        }
        if (it.t0 !== null && now < it.t0 + it.dur * K.dur + DUR.cover) busy = true;
        var p = it.kind === 'wo' ? 1 : it.t0 === null ? 0 : cl((now - it.t0) / (it.dur * K.dur));
        if (it.kind === 'f') {
          it.ty = loOf(it, it.ta);
          set(it, it.ty || p < 1 ? 'translate3d(0,' + it.ty.toFixed(1) + 'px,0)' : '', p >= 1 ? '1' : cl(p / .35).toFixed(3));
          var pc = it.t0 === null ? 0 : cl((now - it.t0 - DUR.coverLag * K.dur) / (DUR.cover * K.dur));
          if (pc >= 1) release(it);
          else { if (it.cvb.style.display === 'none') it.cvb.style.display = ''; it.cv.style.transform = 'translate3d(0,' + (-100 * EASE.blade(pc)).toFixed(2) + '%,0)'; }
        } else {
          var e = it.kind === 'wi' ? 0 : cl((HDR + 8 + it.z - top) / it.z), ee = e * e;
          /* in from the column's side; OUT STRAIGHT UP (Alex, 2026-12-30: "text uhodit ne v bok a na verh"), rising as it fades,
             gone before our header's line */
          var x = it.dx * (1 - EASE.strike(p)), yy = -it.z * .7 * ee, o = cl(p / .5) * cl(1 - e / K.out);
          it.on = o; set(it, Math.abs(x) > .05 || yy < -.05 ? 'translate3d(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px,0)' : '', o >= 1 ? '1' : o.toFixed(3));
        }
      }
      MO.busy = busy;
    }
    geo();
    return { tick: tick, geo: function () { geo(); MO.busy = true; }, open: function () { if (gate === Infinity) { gate = performance.now(); MO.busy = true; } }, busy: true };
  })();
  if (MO) {
    /* the first screen starts at once: on the name's font and the opening car, never later than 450 ms */
    var car1 = $('.lm-open .lm-car img');
    Promise.race([Promise.all([document.fonts && document.fonts.load ? document.fonts.load('700 56px "LM Flex"') : 0,
      car1 && car1.decode ? car1.decode().catch(function () {}) : 0]), new Promise(function (r) { setTimeout(r, 450); })]).then(function () { MO.open(); });
  }

  /* 1. the header line, per section */
  var secs = $$('.lm-sec');
  function cut() {
    secs.forEach(function (s) { var r = s.getBoundingClientRect(); s.style.setProperty('--st', (r.top < VH && r.bottom > 0 ? Math.round(r.top) : 4000) + 'px'); });
  }
  var lastY = -1;
  var hooked = false;
  /* run on Lenis' own scroll event too, so the header cut and the exits read the scroll of THIS frame, not the last one */
  function hook() { if (hooked || !window.__lenis || !window.__lenis.on) return; hooked = true;
    window.__lenis.on('scroll', function () { var y = scrollY; if (y === lastY) return; lastY = y; cut(); if (inView && !RM) paint(); if (MO) MO.tick(performance.now()); }); }
  function frame(now) { hook(); var y = scrollY, moved = y !== lastY; if (moved) { lastY = y; cut(); if (inView && !RM) paint(); } if (MO && (moved || MO.busy)) MO.tick(now || performance.now()); requestAnimationFrame(frame); }
  cut(); requestAnimationFrame(frame);
  var rt;
  function again() { measure(); geo(); paint(); if (MO) MO.geo(); lastY = -1; }
  addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(again, 120); });
  addEventListener('load', again);
})();
