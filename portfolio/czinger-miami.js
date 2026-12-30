/* Czinger Miami case page (plan: portfolio/_src/czinger/PLAN.md).
   1. --hdr: our header's height; the nav turns ink over the grey and the white, hides reading down, returns on the first move up.
   2. Recordings and the film: the phone file under 768 px, a source only when near the screen, playing only on it (no playhead,
      no timecode). A click pauses or plays. Reduced motion: posters (composed frames), a click plays.
   3. The opening: slide 02 of the site's hero, live (czinger-miami-hero.js), exactly as the site plays it: its own distortion
      and x-ray cycle, nothing added. The picture is there from the first frame; the client's marks rise from the foot.
      One screen; the photograph melts into 01's ink, 01's words below it.
   5. The 360 (the peak): the scroll turns the car (damped, so the wheel's steps never reach the picture), drag adds to it
      (inertia, kept on release), the keyboard steps a frame; the expression dissolves into the next at the angle it
      was left (reversible). Reduced motion: frame 15, no scroll rotation, instant swaps, drag still works.
   6. Entrances and exits: words rise 24 px into place and leave straight up before our header's line; frames rise 72 px
      once, a phone 160 ms after its frame. Transform and opacity only. Reduced motion and no-JS: nothing hidden, nothing moves.
   Lenis comes from fx/mobile-chrome.js (window.__lenis); this file only reads the scroll. */
(function () {
  var root = document.documentElement, RM = root.classList.contains('rm');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var phone = matchMedia('(max-width: 767.98px)');
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var io = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var out = function (t) { return 1 - Math.pow(1 - t, 3); };
  var HDR = 64, VH = innerHeight, mast = $('.mast');
  function measure() { HDR = mast ? Math.round(mast.getBoundingClientRect().height) : 64; root.style.setProperty('--hdr', HDR + 'px'); VH = innerHeight; }
  measure(); addEventListener('resize', measure);

  /* 1. nav */
  (function () {
    var lg = mast && mast.querySelector('.logo img'); if (!mast) return;
    var Wsrc = lg && lg.getAttribute('src'), INK = '../fonts-new/logo-v2-blue-name.svg', on = null, ly = scrollY;
    function up() { var y = mast.offsetHeight / 2, l = false;
      $$('[data-ground="light"], [data-ground="white"]').forEach(function (s) { var b = s.getBoundingClientRect(); if (b.top <= y && b.bottom >= y) l = true; });
      if (l !== on) { on = l; root.classList.toggle('cz-light', l); if (lg) lg.setAttribute('src', l ? INK : Wsrc); } }
    function dir() { var y = scrollY, d = y - ly; if (Math.abs(d) > 6) { root.classList.toggle('cz-nav-off', d > 0 && y > 8 && !$('.nav.is-open')); ly = y; } }
    var q = 0; addEventListener('scroll', function () { dir(); if (!q) q = requestAnimationFrame(function () { q = 0; up(); }); }, { passive: true }); up();
  })();

  /* 2. media */
  var vids = $$('[data-rec] video, [data-film]');
  function pick(v) {
    if (v.dataset.poster === undefined) v.dataset.poster = v.getAttribute('poster') || '';
    var m = phone.matches, want = (m && v.dataset.posterM) || v.dataset.poster;
    if (want && v.getAttribute('poster') !== want) v.setAttribute('poster', want);
    return (m && v.dataset.srcM) || v.dataset.src;
  }
  function arm(v) { var s = pick(v); if (s && v.getAttribute('src') !== s) { v.src = s; v.__first = true; } }
  function play(v) { if (v.__hold) { v.__want = true; return; } if (v.__first) { v.__first = false; try { v.currentTime = 0; } catch (e) {} } v.play().catch(function () {}); }
  vids.forEach(function (v) {
    pick(v);
    v.addEventListener('click', function () { arm(v); if (v.paused) { v.__user = false; v.__hold = false; play(v); } else { v.pause(); v.__user = true; } });
  });
  if (!RM && 'IntersectionObserver' in window) {
    var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) arm(e.target); }); }, { rootMargin: '100% 0px' });
    var vis = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target;
      if (e.isIntersecting) { arm(v); if (!v.__user) play(v); } else { v.__want = false; if (!v.paused) v.pause(); } }); }, { threshold: .2 });
    vids.forEach(function (v) { near.observe(v); vis.observe(v); });
  }
  if (phone.addEventListener) phone.addEventListener('change', function () { vids.forEach(function (v) { if (v.getAttribute('src')) { var p = !v.paused; arm(v); if (p) play(v); } else pick(v); }); });

  /* 3. the opening */
  var op = $('.cz-op'), opSay = $('.cz-op-say'), hero = null;
  var sayIn = function () { if (opSay) opSay.classList.add('is-in'); };
  /* the photograph's car stays clear of the marks: its top (uv y .45) at least 64 px under the words' last line */
  var wordsFoot = function () { var t = $('.cz-op-tx'); return t ? t.getBoundingClientRect().bottom - op.getBoundingClientRect().top + 64 : 0; };
  if (op && !RM && window.CzHero) {
    var cv = $('.cz-op-gl', op);
    /* slide 02 exactly as the site plays it (its own distortion and x-ray cycle, its own pace); the picture is there from the first
       frame, only the words rise */
    hero = window.CzHero(cv, { base: op.dataset.base || cv.dataset.base || 'media/case/czinger-miami/hero/',
      fit: function () { return phone.matches ? 'phone' : 'cover'; }, ky: .3, cy: .3, minTop: function () { return phone.matches ? 0 : wordsFoot(); },
      onReady: function (api) { sayIn(); addEventListener('load', api.refit); if (document.fonts) document.fonts.ready.then(api.refit); },
      onFail: function () { root.classList.add('cz-nogl'); sayIn(); } });
    if (!hero) { root.classList.add('cz-nogl'); sayIn(); }
  } else sayIn();
  setTimeout(sayIn, 4000);   // nothing can stay hidden

  /* 5. the 360 */
  var sp = $('.cz-spin'), spin = null;
  if (sp) spin = (function () {
    var cv = $('.cz-spin-cv', sp), ctx = cv.getContext('2d'), base = sp.dataset.base;
    var X = [{ k: 'hdf', n: '21C HDF', tag: 'Downforce without compromise.' }, { k: 'vmax', n: '21C VMax', tag: 'Optimized for top speed.' },
      { k: 'spyder', n: '21C Spyder', tag: 'BioLogic\u2122 Engineering meets the open air.' }];
    var V = JSON.parse(sp.dataset.v || '{}'), F = X.map(function () { return []; }), loaded = [false, false, false];
    function want(i) { if (loaded[i]) return; loaded[i] = true; var k = X[i].k;
      for (var f = 0; f < 36; f++) { var im = new Image(); im.decoding = 'async'; var n = (f < 10 ? '0' : '') + f; im.src = base + k + '/' + k + '-spin-d' + n + '.webp' + (V[k] ? '?v=' + V[k] : ''); im.onload = function () { dirty = true; }; F[i][f] = im; } }
    var tag = $('.cz-spin-tag', sp), names = $$('.cz-spin-names button', sp), cnt = $('.cz-spin-n', sp);
    var cur = 0, from = 0, to = 0, t0 = -1, DUR = 600, ang = 15, tgt = 15, drag = 0, vel = 0, down = null, dirty = true, D = 1, Wc = 0, Hc = 0;
    function fit() { D = Math.min(devicePixelRatio || 1, 2); var r = cv.getBoundingClientRect(); Wc = r.width; Hc = r.height; cv.width = Math.round(Wc * D); cv.height = Math.round(Hc * D); dirty = true; }
    /* the frame's box: the car (y 182-1127, x 78-1528 of 1600 x 1200) between the chapter's words; on a phone it spans the width */
    function box() {
      var s;
      if (phone.matches) { s = Wc / 1450 * .98; var cy = Hc * .47; return [Wc / 2 - 803 * s, cy - 654 * s, 1600 * s, 1200 * s]; }
      var topY = HDR + 140, botY = Hc - 150, ch = Math.max(200, botY - topY);
      s = Math.min(ch / 945, Wc * .78 / 1450); var cyy = (topY + botY) / 2;
      return [Wc / 2 - 803 * s, cyy - 654.5 * s, 1600 * s, 1200 * s];
    }
    function frameOf(a) { return ((Math.round(a) % 36) + 36) % 36; }
    function img(i, f) { var im = F[i][f]; return im && im.complete && im.naturalWidth ? im : null; }
    var lastF = [0, 0];
    function draw(now) {
      var f = frameOf(ang + drag), b = box();
      ctx.setTransform(D, 0, 0, D, 0, 0); ctx.fillStyle = '#CED0D1'; ctx.fillRect(0, 0, Wc, Hc);
      var A = img(from, f) || img(from, lastF[0]); if (A) { ctx.drawImage(A, b[0], b[1], b[2], b[3]); lastF[0] = f; }
      if (t0 >= 0) {
        var k = clamp((now - t0) / DUR, 0, 1), B = img(to, f);         // a plain dissolve, one expression into the next at the same angle
        if (B) { ctx.globalAlpha = io(k); ctx.drawImage(B, b[0], b[1], b[2], b[3]); ctx.globalAlpha = 1; }
        if (k >= 1) { t0 = -1; from = to; cur = to; dirty = true; }
      }
      if (cnt) cnt.textContent = (f + 1) + ' / 36';
      cv.setAttribute('aria-valuenow', f + 1); cv.setAttribute('aria-valuetext', X[t0 >= 0 ? to : from].n + ', frame ' + (f + 1) + ' of 36');
    }
    function setX(i, instant) {
      if (i === to && t0 < 0 && i === from) return;
      if (t0 >= 0) { from = to; t0 = -1; }
      to = i; want(i);
      names.forEach(function (n, j) { n.setAttribute('aria-pressed', String(j === i)); });
      if (tag) tag.textContent = X[i].tag;
      if (instant || RM) { from = to; cur = to; dirty = true; } else t0 = performance.now();
    }
    /* scroll map, in screens: rest .15, then per expression a turn of 1.25 revolutions and a hold; the swap at the hold's middle */
    var L = function () { return phone.matches ? { rest: .15, turn: .52, hold: .18 } : { rest: .15, turn: .7, hold: .2 }; };
    function prog() { var r = sp.getBoundingClientRect(); return clamp(-r.top / VH, 0, (sp.offsetHeight - VH) / VH); }
    function fromScroll() {
      if (RM) return;
      var u = prog(), l = L(), seg = l.turn + l.hold, x = u - l.rest, k = clamp(Math.floor(x / seg), 0, 2), inK = x - k * seg;
      var turned = clamp(x < 0 ? 0 : k * l.turn + Math.min(inK, l.turn), 0, 3 * l.turn) / l.turn;     // revolutions in units of one turn
      tgt = 15 + 45 * turned;
      var ix = x < 0 ? 0 : clamp(Math.floor((x + l.hold / 2) / seg), 0, 2);
      if (ix !== to) setX(ix);
    }
    function stopOf(i) { var l = L(), top = sp.getBoundingClientRect().top + scrollY; return top + VH * (l.rest + i * (l.turn + l.hold) + .01); }
    names.forEach(function (n, i) { n.addEventListener('click', function () {
      if (RM) { setX(i, true); return; }
      var y = stopOf(i); if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: 'smooth' }); }); });
    cv.addEventListener('pointerdown', function (e) { down = { x: e.clientX, d: drag, t: performance.now(), lx: e.clientX }; vel = 0; try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
    cv.addEventListener('pointermove', function (e) { if (!down) return; var now = performance.now(); drag = down.d - (e.clientX - down.x) / 16; vel = -(e.clientX - down.lx) / 16 / Math.max(8, now - down.t) * 16; down.lx = e.clientX; down.t = now; dirty = true; });
    function release() { down = null; }
    cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);
    cv.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); drag = Math.round(drag) + (e.key === 'ArrowLeft' ? -1 : 1); dirty = true; } });
    var running = false, raf = 0;
    function loop(now) {
      fromScroll();
      if (!down && Math.abs(vel) > .01) { drag += vel; vel *= .92; dirty = true; }
      var d = tgt - ang; if (Math.abs(d) > .01) { ang += d * .14; dirty = true; } else ang = tgt;
      if (dirty || t0 >= 0) { dirty = false; draw(now); }
      if (running) raf = requestAnimationFrame(loop);
    }
    function go(on) { if (on && !running) { running = true; raf = requestAnimationFrame(loop); } else if (!on && running) { running = false; cancelAnimationFrame(raf); } }
    fit(); addEventListener('resize', fit); want(0);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { if (es[0].isIntersecting) { want(0); want(1); want(2); } }, { rootMargin: '150% 0px' }).observe(sp);
      new IntersectionObserver(function (es) { go(es[0].isIntersecting); }).observe(sp);
    } else { want(1); want(2); go(true); }
    if (RM) { ang = tgt = 15; }
    return { draw: draw };
  })();

  /* the opening's words leave straight up a little faster than the page, gone by a third of a screen (the nav steps away on the
     first move down, so they never pass under it) */
  function opWords() { if (!opSay || RM) return; var y = Math.max(0, scrollY), k = clamp(y / (VH * .33), 0, 1);
    opSay.style.transform = y ? 'translate3d(0,' + (-y * .35).toFixed(1) + 'px,0)' : ''; opSay.style.opacity = (1 - out(k)).toFixed(3); }

  /* 6. entrances and exits */
  var items = [];
  if (!RM && root.classList.contains('cz-m')) {
    window.__czM = true;
    $$('.cz-sec .cz-say > *, .cz-film-say > *, .cz-kit, .cz-facts, .cz-credit, .cz-next').forEach(function (el) { el.setAttribute('data-w', ''); items.push({ el: el, w: true, t0: null }); });
    $$('.cz-sec .cz-rec, .cz-sec .cz-ph').forEach(function (el) { el.setAttribute('data-f', ''); var grp = el.parentElement, ix = [].indexOf.call(grp.children, el); items.push({ el: el, w: false, t0: null, lag: el.classList.contains('cz-ph') || ix > 0 ? Math.min(ix, 3) * (el.closest('.cz-phones') ? 140 : 160) : 0 }); });
    $$('.cz-spin-top .cz-say > *, .cz-spin-foot').forEach(function (el) { el.setAttribute('data-w', ''); items.push({ el: el, w: true, t0: null, fixed: true }); });
  }
  function motion(now) {
    items.forEach(function (it) {
      var r = it.el.getBoundingClientRect(), rt = r.top - (it.y || 0);
      if (it.t0 === null && r.top < VH * .9 && r.bottom > 0) { var sib = it.el.previousElementSibling; it.t0 = now + (it.lag || 0) + (it.w && sib && sib.hasAttribute('data-w') ? 90 : 0); }
      var k = it.t0 === null ? 0 : clamp((now - it.t0) / (it.w ? 700 : 900), 0, 1), e = out(k), y = (1 - e) * (it.w ? 24 : 72), o = e;
      if (it.w && !it.fixed && r.height < 160) { var ex = clamp((HDR + 96 - rt) / 96, 0, 1); y -= 32 * ex; o *= 1 - ex; }   // leave straight up, gone at our header's line
      it.y = y;
      it.el.style.transform = y ? 'translate3d(0,' + y.toFixed(1) + 'px,0)' : '';
      it.el.style.opacity = o.toFixed(3);
    });
  }

  /* one ticker */
  (function tick(now) { opWords(); if (items.length) motion(now); requestAnimationFrame(tick); })(performance.now());
})();
