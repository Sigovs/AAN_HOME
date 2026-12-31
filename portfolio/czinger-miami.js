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

  /* 3. the opening: one box for the photograph (the canvas, the still and both melts share it). The car (uv x .211-.789,
     y .527-.712 of the 2400 x 1800 slide) is the dominant: about 80 % of the width on a desktop, between the lockup and the
     quiet row at the foot; on a phone it spans the width at 45 % of the screen's height, the marks at the foot. Under it the
     photograph melts into ink inside the picture (the 11 stops of the Lambo film), so no grey band ever shows below it. */
  var op = $('.cz-op'), opSay = $('.cz-op-say'), opSub = $('.cz-op-sub'), hero = null;
  var stage = $('.cz-op-stage'), still = $('.cz-op-still'), meltB = $('.cz-op-melt'), meltT = $('.cz-op-melt-t');
  var STOPS = [[1, 0], [.97, .08], [.9, .16], [.78, .25], [.62, .34], [.45, .43], [.29, .52], [.16, .61], [.07, .7], [.02, .78], [0, .86]];
  /* the melt down from y0 (clear) to y1 (ink), then ink to the stage's foot */
  function meltDown(y0, y1) { var L = y1 - y0; return 'linear-gradient(to bottom, ' + STOPS.slice().reverse().map(function (q) {
    return 'rgba(10, 10, 10, ' + q[0] + ') ' + (y0 + L * (1 - q[1] / .86)).toFixed(1) + 'px'; }).join(', ') + ')'; }
  var CW = .578, CT = .527, CB = .712;                       // the car in the slide: width share, top and foot (uv)
  function opBox() {
    if (!stage || !opSay || !opSub) return null;
    stage.style.setProperty('--op-sub', opSub.offsetHeight + 'px');
    var SW = stage.clientWidth, SH = stage.clientHeight, vh = Math.max(innerHeight, phone.matches ? 560 : 600), lk = $('.cz-op-lk');
    var lkT = opSay.offsetTop + lk.offsetTop, lkB = lkT + lk.offsetHeight, sbT = opSub.offsetTop;   // offsets: the entrance transforms don't count
    var f, top, mEnd, ch = function (f) { return (CB - CT) * .75 * f * SW / CW; };
    if (phone.matches) { f = .9; top = vh * .45 - ch(f) / 2; mEnd = lkT - 8; }
    else { var rT = lkB + 64, rB = sbT - 140, av = rB - rT; f = clamp(av * CW / ((CB - CT) * .75 * SW), CW, .8); top = rT + (av - ch(f)) / 2; mEnd = sbT - 8; }
    var sx = Math.max(SW, f * SW / CW), sh = sx * .75, oy = top - CT * sh, ox = SW / 2 - sx / 2;
    var mS = Math.min(oy + CB * sh - .008 * sh, mEnd - 96);   // from the tyres down to the marks: a long melt, never a line
    if (meltB) { meltB.style.cssText = 'top:0;bottom:0;height:auto;background:' + meltDown(mS, mEnd); }
    if (meltT) { var t0 = Math.max(0, oy), t1 = t0 + .2 * sh;   // the photograph's top edge (it sits inside the stage on tall screens)
      meltT.style.cssText = oy > -2 ? 'height:' + t1.toFixed(1) + 'px;background:linear-gradient(to bottom, ' + STOPS.map(function (q) {
        return 'rgba(10, 10, 10, ' + q[0] + ') ' + (t0 + (t1 - t0) * q[1] / .86).toFixed(1) + 'px'; }).join(', ') + ')' : 'display:none'; }
    if (still) { still.classList.add('is-boxed'); still.style.cssText = 'left:' + ox.toFixed(1) + 'px;top:' + oy.toFixed(1) + 'px;width:' + sx.toFixed(1) + 'px;height:' + sh.toFixed(1) + 'px'; }
    return [ox, oy, sx, sh];
  }
  var sayIn = function () { if (op) op.classList.add('is-in'); };
  if (op) { opBox(); addEventListener('resize', opBox); addEventListener('load', opBox); if (document.fonts) document.fonts.ready.then(opBox); }
  if (op && !RM && window.CzHero) {
    var cv = $('.cz-op-gl', op);
    /* slide 02 exactly as the site plays it (its own distortion and x-ray cycle, its own pace); the picture is there from the first
       frame, only the words rise */
    hero = window.CzHero(cv, { base: op.dataset.base || cv.dataset.base || 'media/case/czinger-miami/hero/', box: opBox,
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
    /* the frame's box: the car (y 182-1127, x 78-1528 of 1600 x 1200) as the dominant; on a phone it spans the width */
    function box() {
      var s;
      if (phone.matches) { s = Wc / 1450 * .98; var cy = Hc * .47; return [Wc / 2 - 803 * s, cy - 654 * s, 1600 * s, 1200 * s]; }
      /* the peak: the car at about 74 % of the width (never under 70 %); the words may lie on the floor around it */
      s = Math.min(Wc * .74 / 1450, (Hc - HDR) * 1.02 / 945); var cyy = HDR + (Hc - HDR) * .5;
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
      /* the frame's own edge never shows: its outer tenth fades into the stage's ground */
      var g, e = .1, x0 = b[0], y0 = b[1], x1 = b[0] + b[2], y1 = b[1] + b[3], ex = b[2] * e, ey = b[3] * e;
      [[x0, 0, x0 + ex, 0], [x1, 0, x1 - ex, 0], [0, y0, 0, y0 + ey], [0, y1, 0, y1 - ey]].forEach(function (q) {
        g = ctx.createLinearGradient(q[0], q[1], q[2], q[3]); g.addColorStop(0, 'rgba(206,208,209,1)'); g.addColorStop(1, 'rgba(206,208,209,0)');
        ctx.fillStyle = g; ctx.fillRect(Math.min(q[0], q[2]) || 0, Math.min(q[1], q[3]) || 0, q[0] === q[2] ? Wc : ex, q[1] === q[3] ? Hc : ey); });
      ctx.fillStyle = '#CED0D1'; if (x0 > 0) ctx.fillRect(0, 0, x0, Hc); if (x1 < Wc) ctx.fillRect(x1, 0, Wc - x1, Hc); if (y0 > 0) ctx.fillRect(0, 0, Wc, y0); if (y1 < Hc) ctx.fillRect(0, y1, Wc, Hc - y1);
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
  function opWords() { if (!opSay || RM) return; var y = Math.max(0, scrollY), k = clamp(y / (VH * .33), 0, 1), o = (1 - out(k)).toFixed(3);
    [opSay, opSub].forEach(function (e, i) { if (!e) return; e.style.transform = y ? 'translate3d(0,' + (-y * (i ? .2 : .35)).toFixed(1) + 'px,0)' : ''; e.style.opacity = o; }); }

  /* 6a. 06, the model pages as one held stage (desktop): the HDF page holds, the VMax page rises over it from under the screen,
     holds, then the Spyder page. Scroll-linked, damped; the page under it stays as it is (no dimming, no effect on the footage). */
  var stk = $('.cz-stack'), stkIn = stk && $('.cz-stack-in', stk), stkR = stkIn ? $$('.cz-rec', stkIn) : [], stkOn = false, stkY = [0, 0, 0];
  function stackFit() { if (!stk) return; stkOn = !RM && !phone.matches; stk.style.setProperty('--fh', (stkIn.clientWidth * 10 / 16).toFixed(1) + 'px');
    if (!stkOn) stkR.forEach(function (r) { r.style.transform = ''; }); }
  function stack() {
    if (!stkOn) return;
    var r = stk.getBoundingClientRect(), top = parseFloat(getComputedStyle(stkIn).top) || 0, run = Math.max(1, stk.offsetHeight - stkIn.offsetHeight);
    var p = clamp((top - r.top) / run, 0, 1), from = VH - top + 24;
    stkR.forEach(function (el, i) { if (!i) return;
      var a = i === 1 ? .12 : .58, k = clamp((p - a) / .3, 0, 1), y = (1 - io(k)) * from;
      stkY[i] += (y - stkY[i]) * .2; if (Math.abs(y - stkY[i]) < .3) stkY[i] = y;
      el.style.transform = 'translate3d(0,' + stkY[i].toFixed(1) + 'px,0)';
      var cov = clamp(1 - stkY[i] / from, 0, 1), under = stkR[i - 1]; if (under) under.style.filter = cov > .001 ? 'brightness(' + (1 - .6 * cov).toFixed(3) + ')' : ''; });
  }
  if (stk) { stackFit(); addEventListener('resize', stackFit); stkY = [0, VH, VH]; }

  /* 6. entrances and exits */
  var items = [];
  if (!RM && root.classList.contains('cz-m')) {
    window.__czM = true;
    $$('.cz-sec .cz-say > *, .cz-film-say > *, .cz-kit, .cz-facts, .cz-credit, .cz-next').forEach(function (el) { el.setAttribute('data-w', ''); items.push({ el: el, w: true, t0: null }); });
    $$('.cz-sec .cz-rec, .cz-sec .cz-ph').filter(function (el) { return !(stkOn && el.closest('.cz-stack')); }).forEach(function (el) { el.setAttribute('data-f', ''); var grp = el.parentElement, ix = [].indexOf.call(grp.children, el); items.push({ el: el, w: false, t0: null, lag: el.classList.contains('cz-ph') || ix > 0 ? Math.min(ix, 3) * (el.closest('.cz-phones') ? 140 : 160) : 0 }); });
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
  (function tick(now) { opWords(); stack(); if (items.length) motion(now); requestAnimationFrame(tick); })(performance.now());
})();
