/* Vegas Auto Gallery case page (source portfolio/_src/vegas/album/). The Lamborghini Miami script, copied for Vegas.
   1. --hdr and --st: every section is cut at our header's line, so nothing runs under it.
   2. Recordings and films: the phone file under 768 px, a source only when near the screen, playing only on it.
      Reduced motion: posters (each a composed frame); a click plays or pauses.
   3. The peak, 03 the wall: a pinned stage; the scroll walks the strip of the dealer's cars past, from the first car on the
      content's left line to the last on its right line (transform only, linear with the scroll). Reduced motion and no-JS:
      no pin, the cars as a grid.
   5. Entrances and exits: every caption, frame and still has its own entrance and exit, layer by layer.
      Reduced motion and no-JS: nothing hidden, nothing moves (html.va-m is never set).
   Lenis comes from fx/mobile-chrome.js (window.__lenis); this file only reads the scroll. */
(function () {
  var root = document.documentElement, RM = root.classList.contains('rm');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var phone = matchMedia('(max-width: 767.98px)');
  var HDR = 64, VH = innerHeight, mast = $('.mast');
  function measure() { HDR = mast ? Math.round(mast.getBoundingClientRect().height) : 64; root.style.setProperty('--hdr', HDR + 'px'); VH = innerHeight; }
  measure();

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

  /* 3. the wall */
  var SPD = 2, wall = $('[data-wall]'), strip = wall && $('.va-strip', wall), G = null, inView = false;
  function geo() {
    if (!wall || RM) return;
    strip.style.setProperty('--x', '0px');
    var trav = Math.max(0, Math.ceil(strip.scrollWidth - innerWidth));
    wall.style.setProperty('--trav', Math.round(trav / SPD) + 'px');                // the pin: the strip walks SPD px per px of scroll
    var st = $('.va-wall-st', wall), car = $('.va-car', strip);
    wall.style.setProperty('--shp', Math.ceil(car.offsetHeight) + 'px');
    G = { trav: trav, len: Math.round(trav / SPD), top: wall.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(st).top) };
  }
  function paint() {
    if (!G) return;
    var p = G.len ? Math.max(0, Math.min(1, (scrollY - G.top) / G.len)) : 0;
    strip.style.setProperty('--x', (-G.trav * p).toFixed(1) + 'px');
  }
  if (wall && !RM) {
    geo(); paint();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; if (inView) paint(); }, { rootMargin: '10% 0px' }).observe(wall);
  }

  /* 5. entrances and exits (round 3, 2026-12-29). One ticker (the frame loop below), Lenis' scroll, transform and opacity only.
     A fast attack and a hard stop, nothing floats, nothing bounces.
     - Words (label, caption, the 01 name, car names, the close): in from their column's side (left column
       from the left, the right-hand words of 01 / 04 from the right), the label first, the sentence 90 ms after it, each a
       block (a title moves as one line). Out the way they came, scrubbed by the scroll, gone 8 px before our header's line.
     - Frames (recordings, phones, the cars beside the screens, the Golden Knights still): the frame rises 72 px and lights up,
       a plate of the section's ground with a diagonal leading edge lifts off it (the picture fills its frame from the foot,
       the right corner first). A recording never plays under the plate: it starts when the plate has cleared.
       Then real parallax, measured from the frame's own place: the cars far (k > 0, slower),
       recordings and phones near (k < 0, faster). At rest (the frame centred under the header, or the top /
       foot of the page for frames that cannot get there) the shift is 0, so every edge is the layout's own.
     - Staging: inside a section things start one after another (word 90 ms, then frame 140 ms, frame to frame 70 ms).
     - The phone: shorter distances, durations x .82, no parallax. 768-1199: parallax at 60 %.
     - The wall of 03, the film and the showroom are left alone: the wall is the peak, the others are footage. */
  var MO = null;
  if (!RM && root.classList.contains('va-m')) MO = (function () {
    window.__vaM = true;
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
        kf: m ? .35 : (mid ? .7 : 1), dur: m ? .82 : 1, deg: m ? 8 : 12 }; }
    var FR = '.va-car--one, .va-rec, .va-ph, .va-still';
    var SEL = '.va-h1, .va-h1 span, .va-say > *, .va-film--lab .va-lb, ' + FR + ', .va-car--one .va-car-n, #va-end-h, .va-facts > div, .va-built, .va-next';
    var items = [], gate = Infinity, bySec = new Map();
    function sideOf(el) { return el.closest('.va-cap-w') && !phone.matches ? 1 : -1; }
    $$(SEL).forEach(function (el) {
      if (el.closest('[data-hero]')) return;                                   // the opening has its own move (section 6)
      var it = { el: el, sec: el.closest('.va-sec'), t0: null, done: false, s: '', o: '' };
      if (el.matches('.va-h1')) it.kind = 'wo';
      else if (el.matches('.va-h1 span')) it.kind = 'wi';
      else if (el.matches(FR)) it.kind = 'f';
      else it.kind = 'w';
      if (it.kind === 'f') {
        it.k = el.matches('.va-car--one') ? .3 : el.matches('.va-ph') ? -.18 : -.1;   // far (the cars) / near (the phones) / recordings and the still
        var img = el.matches('.va-car--one') ? el.querySelector('img') : null;
        var b = document.createElement('span'), c = document.createElement('span');
        b.className = 'va-cvb'; c.className = 'va-cv'; b.setAttribute('aria-hidden', 'true'); b.appendChild(c); el.appendChild(b);
        if (img) { b.style.height = 'auto'; b.style.aspectRatio = (img.getAttribute('width') || 16) + ' / ' + (img.getAttribute('height') || 9); }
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
        it.dx = (it.kind === 'wo' || it.kind === 'wi' ? K.h1 : el.matches('.va-text, .va-built, .va-next') ? K.tx : K.lb) * sideOf(el);
        it.z = Math.max(24, Math.min(K.z, it.top - HDR - 8));
        if (it.kind === 'f') {
          room(it);
          it.rest = it.top < VH ? 0 : Math.max(0, Math.min(max, it.top + it.h / 2 - (HDR + VH) / 2));   // the first screen rests as it loads
          it.cv.style.setProperty('--cvd', Math.round(el.offsetWidth * Math.tan(K.deg * Math.PI / 180)) + 'px');
        }
      });
    }
    /* the room a frame may travel: the free space to its nearest neighbour above and below in the same section and column
       (a moving frame shares the gap in halves), keeping 16 px of air; the shift eases into that limit, never past it */
    var NB = '.va-say > *, .va-h1, .va-say, .va-wall, .va-facts, .va-built, .va-next, .va-film--lab .va-lb';
    function room(it) {
      var sec = it.sec, el = it.el, t = it.top, b = t + it.h, l = el.getBoundingClientRect(), up = t - docTop(sec) - 8, dn = docTop(sec) + sec.offsetHeight - b - 8;
      $$(NB + ', ' + FR, sec).forEach(function (o) {
        if (o === el || el.contains(o) || o.contains(el) || !o.offsetParent) return;
        var r = o.getBoundingClientRect(); if (r.right <= l.left + 1 || r.left >= l.right - 1) return;   // another column
        var ot = docTop(o), ob = ot + o.offsetHeight, share = o.matches(FR) ? .5 : 1;
        if (ob <= t + 1) up = Math.min(up, (t - ob - 16) * share); else if (ot >= b - 1) dn = Math.min(dn, (ot - b - 16) * share);
      });
      it.up = Math.max(0, up); it.dn = Math.max(0, dn);
    }
    function soft(v, up, dn) { var R = v < 0 ? up : dn; return R <= 0 ? 0 : R * Math.tanh(v / R); }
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
          var r = EASE.strike(p), py = soft(it.k * K.kf * (y - it.rest), it.up, it.dn);
          it.ty = Math.min(py + K.rise * (1 - r), Math.max(py, it.dn));
          set(it, it.ty || p < 1 ? 'translate3d(0,' + it.ty.toFixed(1) + 'px,0)' : '', p >= 1 ? '1' : cl(p / .35).toFixed(3));
          var pc = it.t0 === null ? 0 : cl((now - it.t0 - DUR.coverLag * K.dur) / (DUR.cover * K.dur));
          if (pc >= 1) release(it);
          else { if (it.cvb.style.display === 'none') it.cvb.style.display = ''; it.cv.style.transform = 'translate3d(0,' + (-100 * EASE.blade(pc)).toFixed(2) + '%,0)'; }
        } else {
          var e = it.kind === 'wi' ? 0 : cl((HDR + 8 + it.z - top) / it.z), ee = e * e;
          var x = it.dx * (1 - EASE.strike(p)) + it.dx * 1.5 * ee, o = cl(p / .5) * (1 - e);
          set(it, Math.abs(x) > .05 ? 'translate3d(' + x.toFixed(1) + 'px,0,0)' : '', o >= 1 ? '1' : o.toFixed(3));
        }
      }
      MO.busy = busy;
    }
    geo();
    return { tick: tick, geo: function () { geo(); MO.busy = true; }, open: function () { if (gate === Infinity) { gate = performance.now(); MO.busy = true; } }, busy: true };
  })();
  if (MO) {
    /* the first screen starts at once: on the name's font and the opening car, never later than 450 ms */
    var car1 = $('.va-open .va-car img');
    Promise.race([Promise.all([document.fonts && document.fonts.load ? document.fonts.load('500 56px "Oswald"') : 0,
      car1 && car1.decode ? car1.decode().catch(function () {}) : 0]), new Promise(function (r) { setTimeout(r, 450); })]).then(function () { MO.open(); });
  }

  /* 6. the opening, a presentation.
     One layer, the frame of the home page recording, holds two videos: the site's recording and, under it, the dealer's film
     placed exactly on the site's own film box (the site's hero plays this same film). At rest the layer is scaled so the film
     covers the screen: the film holds alone on the lit showroom (from its first frame (the poster) to 0.9 s, the one shot where the band under the nav stays dark). Then ONE CUT: the
     recording, seeked to the film's own time, shows over it with the site's header cut away, so the site's words and
     featured car appear on the running film in place. A quarter second later the camera pulls back in one move (1.3 s, fast
     attack, long settle): the layer scales into its frame on the content lines while the site's header comes in at its top
     (a crop on the frame, never anything inside the footage). The first scroll starts the cut and the move at once.
     Reduced motion and no-JS: the landed still. */
  var hero = $('[data-hero]'), HZ = null, HZ_busy = false;
  if (hero) HZ = (function () {
    var hv = $('.va-hero-f', hero), rv = $('.va-hero-r', hero), box = $('.va-hero-rec', hero), st = $('.va-hero-st', hero);
    var START = 0, T = 0.9, OFF = 0.033, LAG = 100, DUR = 1300, t0 = 0;          // OFF: the recording shows the site's film one frame ahead of ours
    function src(v) { var m = phone.matches; v.setAttribute('poster', (m && v.dataset.posterM) || v.dataset.poster || v.getAttribute('poster'));
      if (v.dataset.poster === undefined) v.dataset.poster = v.getAttribute('poster');
      var s = (m && v.dataset.srcM) || v.dataset.src; if (v.getAttribute('src') !== s) v.src = s; }
    hv.dataset.poster = hv.getAttribute('poster'); rv.dataset.poster = rv.getAttribute('poster');
    src(hv); src(rv);
    var live = !RM && root.classList.contains('va-m');
    var G = null;
    function geo() {
      var Ws = innerWidth, Hs = st.offsetHeight, m = phone.matches, W = box.offsetWidth, f, k, fl, ft, fw, fh, cx, cy, head;
      if (m) { f = W / 780; fl = -17; ft = 224; fw = 824; fh = 1464; head = 0; }                 // rec px: the site's phone film box (its header stands above it)
      else { f = W / 1920; fl = 0; ft = -21; fw = 1920; fh = 1080; head = 227; }                // rec px: the film under the site's header
      hv.style.left = fl * f + 'px'; hv.style.top = ft * f + 'px'; hv.style.width = fw * f + 'px'; hv.style.height = fh * f + 'px';
      k = Math.max(Ws / fw, Hs / fh);                                                           // screen px per rec px, the film covering the screen
      cx = fl + fw / 2; cy = ft + fh / 2;
      G = { L: box.offsetLeft, T: box.offsetTop, s0: k / f, l0: Ws / 2 - cx * k, t0: Hs / 2 - cy * k, head: head * f, ft: ft * f, fl: Math.min(0, fl) * f };
    }
    if (!live) { hero.classList.add('is-cut', 'is-set', 'is-ready'); geo(); hv.style.visibility = 'hidden'; return { paint: function () {}, geo: function () {} }; }
    var cut = false, pre = false, last = 0, wrapped = START < 5, set = false;
    function seekStart() { try { hv.currentTime = START; } catch (e) {} }
    if (hv.readyState >= 1) seekStart(); else hv.addEventListener('loadedmetadata', seekStart, { once: true });
    hv.play().catch(function () {});
    rv.pause();
    function show() { cut = true; hero.classList.add('is-cut'); rv.play().catch(function () {}); t0 = performance.now() + LAG; MOVE = true; HZ_busy = true; }
    function doCut() {
      if (cut) return; cut = true;
      var t = wrapped ? Math.max(0, hv.currentTime - OFF + 0.05) : 0;
      if (pre && Math.abs(rv.currentTime - t) < 0.08 && rv.readyState >= 2) show();
      else { rv.addEventListener('seeked', show, { once: true }); try { rv.currentTime = t; } catch (e) { show(); } }
    }
    function watch() {
      if (cut) return;
      var t = hv.currentTime;
      if (last > 20 && t < 5) wrapped = true;
      last = t;
      if (wrapped && !pre && t > 0.05) { pre = true; try { rv.currentTime = T - OFF; } catch (e) {} }   // the cut frame waits, decoded
      if (wrapped && t >= T) { if (pre && rv.readyState >= 2 && !rv.seeking) show(); else doCut(); }
    }
    if (hv.requestVideoFrameCallback) { var rf = function () { watch(); if (!cut) hv.requestVideoFrameCallback(rf); }; hv.requestVideoFrameCallback(rf); }
    hv.addEventListener('timeupdate', watch);
    setTimeout(doCut, 5000);                                                    // never later than 5 s (the film runs 6.2 s), whatever the network
    var MOVE = false;
    function ease(x) { return 1 - Math.pow(1 - x, 4); }                          // fast attack, long settle
    function paint() {
      if (!G) geo();
      if (!cut && scrollY > 4) doCut();
      var p = MOVE ? Math.max(0, Math.min(1, (performance.now() - t0) / DUR)) : 0, e = ease(p);
      if (MOVE && p < 1) HZ_busy = true; else HZ_busy = false;
      var s = G.s0 + (1 - G.s0) * e, tx = (G.l0 - G.L) * (1 - e), ty = (G.t0 - G.T) * (1 - e);
      box.style.transform = e >= 1 ? '' : 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + s.toFixed(5) + ')';
      /* the frame's crop: at rest the film shows above the frame's top (where it covers the screen) and the site's header is
         cut away from the recording; both close as the camera pulls back */
      var q = 1 - e; box.style.clipPath = e >= 1 ? '' : 'inset(' + (G.ft * q).toFixed(2) + 'px ' + (G.fl * q).toFixed(2) + 'px 0 ' + (G.fl * q).toFixed(2) + 'px)';
      rv.style.clipPath = e >= 1 || !G.head ? '' : 'inset(' + (G.head * (1 - e)).toFixed(2) + 'px 0 0 0)';
      var z = e >= 1; if (z !== set) { set = z; hero.classList.toggle('is-set', z); }
      var r = st.getBoundingClientRect(); st.style.setProperty('--hl2', (r.top < 0 ? Math.round(HDR - r.top) : 0) + 'px');
      if (r.bottom < 0) { if (!rv.paused) rv.pause(); if (!hv.paused) hv.pause(); }
      else { if (cut && rv.paused && !rv.__user) rv.play().catch(function () {}); if (hv.paused && !(cut && e >= 1)) hv.play().catch(function () {}); }
      if (cut && e >= 1 && !hv.paused) hv.pause();
    }
    rv.addEventListener('click', function () { if (rv.paused) { rv.__user = false; rv.play(); } else { rv.pause(); rv.__user = true; } });
    if (phone.addEventListener) phone.addEventListener('change', function () { src(hv); src(rv); geo(); paint(); });
    geo(); paint(); hero.classList.add('is-ready');
    return { paint: paint, geo: geo, busy: function () { return HZ_busy; } };
  })();

  /* 1. the header line, per section */
  var secs = $$('.va-sec');
  function cut() {
    secs.forEach(function (s) { var r = s.getBoundingClientRect(); s.style.setProperty('--st', (r.top < VH && r.bottom > 0 ? Math.round(r.top) : 4000) + 'px'); });
  }
  var lastY = -1;
  var hooked = false;
  /* run on Lenis' own scroll event too, so the header cut and the exits read the scroll of THIS frame, not the last one */
  function hook() { if (hooked || !window.__lenis || !window.__lenis.on) return; hooked = true;
    window.__lenis.on('scroll', function () { var y = scrollY; if (y === lastY) return; lastY = y; cut(); if (inView && !RM) paint(); if (HZ) HZ.paint(); if (MO) MO.tick(performance.now()); }); }
  function frame(now) { hook(); var y = scrollY, moved = y !== lastY; if (moved) { lastY = y; cut(); if (inView && !RM) paint(); if (HZ) HZ.paint(); } if (MO && (moved || MO.busy)) MO.tick(now || performance.now()); if (HZ && !moved && HZ.busy && HZ.busy()) HZ.paint(); requestAnimationFrame(frame); }
  cut(); requestAnimationFrame(frame);
  var rt;
  function again() { measure(); geo(); paint(); if (HZ) { HZ.geo(); HZ.paint(); } if (MO) MO.geo(); lastY = -1; }
  addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(again, 120); });
  addEventListener('load', again);
})();
