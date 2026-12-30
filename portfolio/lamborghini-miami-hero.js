/* Lamborghini Miami case: the opening, round 4 "Esploso" (see lamborghini-miami-hero.css and PLAN.md "Round 4").
   Own file, so the album's motion layer (lamborghini-miami.js) is never touched by it. Reads window.scrollY (Lenis drives it).
   1. Five iframes of one same-origin copy of the dealer's home hero, one layer each (#l=film | copy | ctrl | promo | head).
      Each plane is clipped to its own content (header, bar and controls are strips, the headline its block, the film whole).
   2. Black, then the film lights (its first played frame), then the rest of the site comes on (2 s later, or at the first
      scroll): bar and header fade in, the headline and buttons by the site's own entrance.
   3. Landscape, the pinned run: explode along one tilted depth axis (fast attack), hold large with the notes, close, whole.
      The values follow the scroll with an exponential settle (tau 0.2 s). Transforms, clip and opacity only.
   4. Portrait and phones: one layer at a time, large (scale 0.88+): the film, then headline and controls, then header and
      bar, each sliding in and out on Y with its note; then the hero closes whole.
   Reduced motion: nothing here runs (the CSS shows the captured still with its notes). ?lm-ex=1 holds the explode (capture;
   in portrait it lays the three groups apart in one frame for the still). */
(function () {
  var root = document.documentElement, RM = root.classList.contains('rm');
  var sec = document.querySelector('[data-ex]'); if (!sec || RM) return;
  var view = sec.querySelector('.lm-ex-view'), rig = sec.querySelector('.lm-ex-rig'), svg = sec.querySelector('.lm-ex-lines');
  var H1 = sec.querySelector('.lm-ex-h');
  var L = {}; [].forEach.call(sec.querySelectorAll('.lm-ex-l'), function (el) { L[el.dataset.l] = el; });
  var ORDER = ['film', 'copy', 'ctrl', 'promo', 'head'];                       // back to front
  var GROUPS = ['top', 'film', 'low'];
  var HOLD = /[?&]lm-ex=1/.test(location.search);
  root.classList.add('lm-exm');

  var vert = false;
  function mode() { vert = matchMedia('(orientation: portrait), (max-width: 767.98px)').matches; sec.classList.toggle('is-v', vert); }
  mode();
  var NOTES = function () { return [].slice.call(sec.querySelectorAll(vert ? '.lm-ex-notes--m .lm-ex-n' : '.lm-ex-notes--d .lm-ex-n')); };
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function eo(t) { return 1 - Math.pow(1 - t, 3); }
  function eio(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  /* 1. the layers */
  var docs = {}, nLoaded = 0, src = view.dataset.src, film = null;
  ORDER.forEach(function (k) {
    var f = document.createElement('iframe');
    f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.title = '';
    f.src = src + '#l=' + k;
    L[k].appendChild(f);
    /* ready as soon as the layer's document is parsed (its load waits for images and the font sheet) */
    (function poll() {
      var d = f.contentDocument;
      if (d && d.readyState !== 'loading' && d.documentElement && d.documentElement.dataset.l === k) { docs[k] = d; ready(k); return; }
      setTimeout(poll, 30);
    })();
  });

  /* 2. black, light, on */
  var lit = false, on = false, t0 = performance.now();
  function light() {
    if (lit) return; lit = true; sec.classList.add('is-lit'); window.__lmLit = Math.round(performance.now());
    setTimeout(siteOn, 2000);
  }
  function siteOn() {
    if (on) return; on = true; sec.classList.add('is-on');
    ['copy', 'ctrl', 'promo', 'head'].forEach(function (k) { if (docs[k]) docs[k].documentElement.classList.add('is-loaded'); });
    var c = docs.ctrl && docs.ctrl.querySelector('.hero__controls');
    if (c) { c.style.transition = 'opacity 600ms ease-out 450ms'; c.style.opacity = '1'; }
  }
  function ready(k) {
    var d = docs[k];
    if (k === 'ctrl') { var c = d.querySelector('.hero__controls'); if (c && !on) c.style.opacity = '0'; }
    if (on && k !== 'film') d.documentElement.classList.add('is-loaded');
    if (k === 'film') {
      d.documentElement.classList.add('is-loaded');
      film = d.querySelector('.hero__video');
      var m = d.defaultView.matchMedia('(max-width: 1199.98px) and (orientation: portrait)').matches;
      film.src = (m ? film.dataset.srcM : film.dataset.srcD);
      film.muted = true; film.loop = true;
      film.addEventListener('playing', function () { film.classList.add('is-playing'); light(); }, { once: true });
      film.play().catch(function () {});
      setTimeout(light, Math.max(0, 700 - (performance.now() - t0)));
    }
    if (++nLoaded === ORDER.length) geo();
  }
  setTimeout(light, 1000);                                                    // never stays black

  /* geometry */
  var top0 = 0, run = 1, VW = 0, VH = 0, Z = 1;
  var D = { S: .75, dx: 0, dy: 0, RX: -7, RY: -16, G: 450 };
  var OFF = {};                                                              // each plane's own lift in the explode (rig px)                  // landscape; S, dx, dy fitted in geo()
  var BOX = {};                                                              // each plane's content box, view px (Z applied)
  var C = {};                                                                // corner markers per plane (projected by the browser)
  var V = { box: {}, show: {}, noteY: {}, S1: .88, all: null };              // portrait

  function rectIn(k, sels, pad) {
    var d = docs[k], r = null;
    sels.forEach(function (s) { [].forEach.call(d.querySelectorAll(s), function (e) {
      var b = e.getBoundingClientRect(); if (!b.width || !b.height) return;
      r = r ? { l: Math.min(r.l, b.left), t: Math.min(r.t, b.top), r: Math.max(r.r, b.right), b: Math.max(r.b, b.bottom) } : { l: b.left, t: b.top, r: b.right, b: b.bottom };
    }); });
    if (!r) return { l: 0, t: 0, r: VW, b: VH };
    pad = pad || 0;
    return { l: Math.max(0, r.l * Z - pad), t: Math.max(0, r.t * Z - pad), r: Math.min(VW, r.r * Z + pad), b: Math.min(VH, r.b * Z + pad) };
  }
  function marker(k, i) {
    C[k] = C[k] || [];
    if (!C[k][i]) { var m = document.createElement('i'); m.style.cssText = 'position:absolute;width:1px;height:1px;left:0;top:0;pointer-events:none'; L[k].appendChild(m); C[k][i] = m; }
    return C[k][i];
  }
  function placeMarkers(k) {
    var b = BOX[k], pts = [[b.l, b.t], [b.r, b.t], [b.r, b.b], [b.l, b.b]];
    pts.forEach(function (p, i) { var m = marker(k, i); m.style.left = p[0] + 'px'; m.style.top = p[1] + 'px'; });
  }
  function quad(k) {                                                         // projected corners, view px
    var v = view.getBoundingClientRect();
    return C[k].map(function (m) { var r = m.getBoundingClientRect(); return [r.left - v.left, r.top - v.top]; });
  }

  function geo() {
    mode();
    VW = view.clientWidth; VH = view.clientHeight;
    /* a short stage (our header takes its share of the screen) would cut the site's hero at its foot: the copy is then given
       a taller window and drawn at Z, so the dealer's hero is always whole (1280x720: 760 tall, at .82; a 390 phone: 840, .93) */
    Z = Math.min(1, VH / (vert ? 840 : 760));
    ORDER.forEach(function (k) { var f = L[k].querySelector('iframe');
      f.style.width = f.style.height = (100 / Z) + '%'; f.style.transformOrigin = '0 0'; f.style.transform = Z < 1 ? 'scale(' + Z + ')' : ''; });
    top0 = sec.getBoundingClientRect().top + scrollY;
    run = Math.max(1, sec.offsetHeight - innerHeight);
    ORDER.forEach(function (k) { L[k].style.transform = ''; L[k].style.clipPath = ''; L[k].style.opacity = ''; }); view.style.perspective = '';
    [H1].concat([].slice.call(sec.querySelectorAll('.lm-ex-n'))).forEach(function (n) { n.style.left = n.style.right = n.style.width = n.style.transform = ''; });
    rig.style.transform = '';
    if (!vert) geoD(); else geoV();
    force = true;
  }

  /* landscape: the planes clipped to their content; the stack fitted large in the field right of the notes */
  function geoD() {
    BOX.film = { l: 0, t: 0, r: VW, b: VH };
    BOX.head = rectIn('head', ['.site-header'], 0);
    BOX.promo = rectIn('promo', ['.promo'], 0);
    BOX.copy = rectIn('copy', ['.hero__copy'], 16);
    BOX.ctrl = rectIn('ctrl', ['.hero__actions', '.hero__controls'], 16);
    ['head', 'promo'].forEach(function (k) { BOX[k].l = 0; BOX[k].r = VW; });                 // full-width strips, as on the site
    BOX.ctrl.r = Math.max(BOX.ctrl.r, rectIn('ctrl', ['.hero__arrows', '.hero__controls'], 16).r);
    ORDER.forEach(function (k) {
      var b = BOX[k];
      L[k].style.clipPath = k === 'film' ? '' : 'inset(' + b.t.toFixed(1) + 'px ' + (VW - b.r).toFixed(1) + 'px ' + (VH - b.b).toFixed(1) + 'px ' + b.l.toFixed(1) + 'px)';
      placeMarkers(k);
    });
    /* the staircase: the strips above the film's top in the site's own order, the controls below its foot, the headline
       floating in front of the film where it stands on the site */
    view.style.perspective = Math.round(Math.max(4200, VW * 4)) + 'px';
    var gap = Math.round(VH * .1);
    OFF = { film: [0, 0], copy: [0, 0], ctrl: [0, Math.round(gap * 1.1)] };                     // the controls drop clear of the film's foot
    var tops = ['head', 'promo'].sort(function (a, b) { return BOX[b].t - BOX[a].t; });      // lowest first
    var edge = -Math.round(gap * 2);
    tops.forEach(function (k) { OFF[k] = [0, edge - BOX[k].b]; edge -= (BOX[k].b - BOX[k].t) + gap; });
    var colL = parseFloat(getComputedStyle(NOTES()[0]).left) || 64, colW = NOTES()[0].offsetWidth;
    var fl = Math.max(colL + colW + 48, VW * .3), fr = VW - Math.max(32, colL * .5), ft = 32, fb = VH - 32;
    D.S = .75; D.dx = 0; D.dy = 0;
    for (var it = 0; it < 4; it++) {
      applyD(1);
      var u = unionQ();
      var k = Math.min((fr - fl) / (u.r - u.l), (fb - ft) / (u.b - u.t));
      D.S = Math.min(.8, D.S * k);
      applyD(1); u = unionQ();
      D.dx += (fl + fr) / 2 - (u.l + u.r) / 2; D.dy += (ft + fb) / 2 - (u.t + u.b) / 2;
    }
  }
  function unionQ() {
    var b = { l: 1e9, t: 1e9, r: -1e9, b: -1e9 };
    ORDER.forEach(function (k) { quad(k).forEach(function (p) { b.l = Math.min(b.l, p[0]); b.r = Math.max(b.r, p[0]); b.t = Math.min(b.t, p[1]); b.b = Math.max(b.b, p[1]); }); });
    return b;
  }

  /* portrait: three groups; each group's content box; the staged positions */
  function geoV() {
    var hb = rectIn('head', ['.site-header'], 0).b;
    var pb = rectIn('promo', ['.promo'], 0).b;
    var mr = rectIn('film', ['.hero__media'], 0);
    var ftp = Math.max(mr.t, pb), fbt = mr.b;
    var lo = rectIn('copy', ['.hero__copy'], 8), lc = rectIn('ctrl', ['.hero__actions', '.hero__controls'], 0);
    V.box = { top: [0, hb], film: [ftp, fbt], low: [lo.t, Math.max(lo.b, lc.b)] };
    L.film.style.clipPath = 'inset(' + ftp.toFixed(1) + 'px 0 ' + Math.max(0, VH - fbt).toFixed(1) + 'px 0)';
    var notes = NOTES(), hH = H1.offsetHeight;
    var key = {}; notes.forEach(function (n) { key[n.dataset.for] = hH + 8 + n.offsetHeight; });
    /* one group at a time: scaled so content + its key fit with air; centred as one block */
    GROUPS.forEach(function (g) {
      var h = V.box[g][1] - V.box[g][0], kb = key[g] || 60;
      var s = Math.min(.92, Math.max(.85, Math.min(1, (VH - kb - 24 - 48) / h)));
      if (h * s + 24 + kb > VH - 32) s = (VH - 32 - 24 - kb) / h;                // never run past the stage
      var blockTop = Math.max(16, (VH - (h * s + 24 + kb)) / 2);
      V.show[g] = { s: s, T: blockTop + kb + 24 - V.box[g][0] * s, contentTop: blockTop + kb + 24, keyTop: blockTop };
    });
    /* the still (and ?lm-ex=1): the three groups apart in one frame, a key in each gap (24 px kept off the foot) */
    var gap = 12, top = 16, nh = notes.map(function (n) { return n.offsetHeight; });
    var g1 = top + hH + 16 + nh[0] + gap, g2 = gap + nh[1] + gap, g3 = gap + nh[2] + gap;
    var tot = (V.box.top[1] - V.box.top[0]) + (V.box.film[1] - V.box.film[0]) + (V.box.low[1] - V.box.low[0]);
    var s = Math.min(.8, (VH - g1 - g2 - g3 - 16 - 24) / tot);
    var yTop = g1, yFilm = yTop + V.box.top[1] * s + g2, yLow = yFilm + (V.box.film[1] - V.box.film[0]) * s + g3;
    V.all = { s: s, T: { top: yTop, film: yFilm - V.box.film[0] * s, low: yLow - V.box.low[0] * s },
      noteY: [g1 - gap - nh[0], yTop + V.box.top[1] * s + gap, yFilm + (V.box.film[1] - V.box.film[0]) * s + gap], h1Y: top };
    var xl = Math.round((VW - VW * s) / 2), wl = Math.round(VW * s);
    if (HOLD && VW >= 600) [H1].concat(notes).forEach(function (n) { n.style.left = xl + 'px'; n.style.right = 'auto'; n.style.width = wl + 'px'; });
  }

  /* 3. landscape */
  function target(p) {
    if (HOLD) return 1;
    if (p < .02) return 0;
    if (p < .22) return eo((p - .02) / .2);
    if (p < .55) return 1;
    if (p < .78) return 1 - eio((p - .55) / .23);
    return 0;
  }
  function applyD(e) {
    var s = 1 - (1 - D.S) * e;
    rig.style.transform = 'translate3d(' + (D.dx * e).toFixed(2) + 'px,' + (D.dy * e).toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ') rotateX(' + (D.RX * e).toFixed(3) + 'deg) rotateY(' + (D.RY * e).toFixed(3) + 'deg)';
    ORDER.forEach(function (k, i) {
      var o = OFF[k] || [0, 0]; L[k].style.transform = 'translate3d(' + (o[0] * e).toFixed(2) + 'px,' + (o[1] * e).toFixed(2) + 'px,' + ((i - 2) * D.G * e).toFixed(2) + 'px)';
      L[k].style.setProperty('--fr', k === 'film' ? cl(e * 1.4 - .2).toFixed(3) : '0');
    });
  }

  /* 4. portrait: the staged run (states per group: in, show, up, down) */
  var ST = [
    { p: 0, g: { top: 'in', film: 'in', low: 'in' } },
    { p: .04, g: { top: 'in', film: 'in', low: 'in' } },
    { p: .14, g: { top: 'up', film: 'show', low: 'down' }, note: 'film' },
    { p: .28, g: { top: 'up', film: 'show', low: 'down' }, note: 'film' },
    { p: .38, g: { top: 'up', film: 'up', low: 'show' }, note: 'low' },
    { p: .50, g: { top: 'up', film: 'up', low: 'show' }, note: 'low' },
    { p: .60, g: { top: 'show', film: 'up', low: 'down' }, note: 'top' },
    { p: .72, g: { top: 'show', film: 'up', low: 'down' }, note: 'top' },
    { p: .84, g: { top: 'in', film: 'in', low: 'in' } },
    { p: 1.01, g: { top: 'in', film: 'in', low: 'in' } }
  ];
  function pos(g, state) {
    var sh = V.show[g], b = V.box[g];
    if (state === 'in') return { T: 0, s: 1 };
    if (state === 'show') return { T: sh.T, s: sh.s };
    if (state === 'up') return { T: -b[1] * sh.s - 48, s: sh.s };
    return { T: VH - b[0] * sh.s + 48, s: sh.s };                            // down
  }
  function applyV(p) {
    rig.style.transform = 'none';
    var i = 0; while (i < ST.length - 2 && p >= ST[i + 1].p) i++;
    var a = ST[i], b = ST[i + 1], f = eio(cl((p - a.p) / (b.p - a.p)));
    GROUPS.forEach(function (g) {
      var A = pos(g, a.g[g]), B = pos(g, b.g[g]);
      var T = A.T + (B.T - A.T) * f, s = A.s + (B.s - A.s) * f;
      ORDER.forEach(function (k) { if (L[k].dataset.g === g) { L[k].style.transform = 'translate3d(0,' + T.toFixed(2) + 'px,0) scale(' + s.toFixed(4) + ')'; L[k].style.setProperty('--fr', '0'); } });
    });
    /* the key (our line + the layer's note) only while its layer stands still */
    var note = (a.note && a.note === b.note) ? a.note : null;
    var o = note ? cl(Math.min(p - a.p, b.p - p) / .02) : 0;
    NOTES().forEach(function (n) {
      var me = n.dataset.for === note;
      n.style.opacity = me ? o.toFixed(3) : '0';
      if (me) n.style.transform = 'translate3d(0,' + (V.show[note].keyTop + H1.offsetHeight + 8).toFixed(1) + 'px,0)';
    });
    H1.style.opacity = o.toFixed(3);
    if (note) H1.style.transform = 'translate3d(0,' + V.show[note].keyTop.toFixed(1) + 'px,0)';
  }
  function applyVAll() {                                                     // ?lm-ex=1 in portrait: the still
    var A = V.all;
    ORDER.forEach(function (k) { L[k].style.transform = 'translate3d(0,' + A.T[L[k].dataset.g].toFixed(2) + 'px,0) scale(' + A.s.toFixed(4) + ')'; });
    NOTES().forEach(function (n, i) { n.style.opacity = '1'; n.style.transform = 'translate3d(0,' + A.noteY[i].toFixed(1) + 'px,0)'; });
    H1.style.opacity = '1'; H1.style.transform = 'translate3d(0,' + A.h1Y + 'px,0)';
  }

  /* the frame loop: landscape follows e, portrait follows a smoothed p */
  var e = 0, ps = 0, last = 0, force = true, lastY = -1;
  function frame(now) {
    var dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
    var y = scrollY, p = cl((y - top0) / run);
    if (!on && y > top0 + 4) { light(); siteOn(); }
    var k = 1 - Math.exp(-dt / .2);
    if (nLoaded === ORDER.length) {
      if (vert) {
        var np = Math.abs(p - ps) < .0004 ? p : ps + (p - ps) * k;
        if (np !== ps || force) { ps = np; force = false; if (HOLD) applyVAll(); else applyV(ps); lines.forEach(function (ln) { ln.style.opacity = 0; }); }
      } else {
        var t = target(p), ne = Math.abs(t - e) < .0008 ? t : e + (t - e) * k;
        if (ne !== e || force || y !== lastY) { e = ne; force = false; lastY = y; applyD(e); notesD(e); }
      }
    }
    requestAnimationFrame(frame);
  }

  /* landscape notes: our line first, then each note on the height of its plane's left edge; a leader only where it
     reaches its plane without crossing another */
  var lines = [];
  function segX(a, b, c, d) {                                                // segments ab and cd intersect
    function o(p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); }
    return (o(a, b, c) > 0) !== (o(a, b, d) > 0) && (o(c, d, a) > 0) !== (o(c, d, b) > 0);
  }
  function inQ(p, q) { var s = 0; for (var i = 0; i < 4; i++) { var a = q[i], b = q[(i + 1) % 4]; var c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); if (c !== 0) { if (s && Math.sign(c) !== s) return false; s = Math.sign(c); } } return true; }
  function crosses(a, b, own, Q) {
    return ORDER.some(function (k) {
      if (k === own || (own === 'copy' && k === 'film')) return false; var q = Q[k];             // the headline floats on the film: its leader may run onto it
      if (inQ(a, q) || inQ(b, q)) return true;
      for (var i = 0; i < 4; i++) if (segX(a, b, q[i], q[(i + 1) % 4])) return true;
      return false;
    });
  }
  function notesD(e) {
    var list = NOTES(), Q = {};
    ORDER.forEach(function (k) { Q[k] = quad(k); });
    var colX = list[0].offsetLeft, colR = colX + list[0].offsetWidth + 16;
    /* anchor: a point on the plane's left edge (top-left to bottom-left), the clear one nearest its middle */
    var items = list.map(function (n) {
      var k = n.dataset.for, q = Q[k], best = null;
      var fr = [.5, .4, .6, .3, .7, .2, .8, .12, .88];
      for (var i = 0; i < fr.length; i++) {
        var t = fr[i], ax = q[0][0] + (q[3][0] - q[0][0]) * t - 6, ay = q[0][1] + (q[3][1] - q[0][1]) * t;
        if (!crosses([colR, ay], [ax, ay], k, Q)) { best = [ax, ay]; break; }
        if (!best) best = [ax, ay, 1];
      }
      return { n: n, k: k, ax: best[0], ay: best[1], h: n.offsetHeight };
    });
    var hH = H1.offsetHeight;
    var sorted = items.slice().sort(function (a, b) { return a.ay - b.ay; });
    var minY = 24 + hH + 24, yPrev = -1e9;
    sorted.forEach(function (it) { it.y = Math.max(it.ay - 10, minY, yPrev + 24); yPrev = it.y + it.h; });
    var over = yPrev - (VH - 24);
    if (over > 0) sorted.forEach(function (it) { it.y -= over; });
    var firstY = sorted[0].y;
    H1.style.transform = 'translate3d(0,' + (firstY - hH - 24 - parseFloat(getComputedStyle(H1).top)).toFixed(1) + 'px,0)';
    H1.style.opacity = cl((e - .74) / .1).toFixed(3);
    while (lines.length < items.length) { var ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); svg.appendChild(ln); lines.push(ln); }
    items.forEach(function (it, i) {
      var j = ORDER.indexOf(it.k);
      var o = cl((e - .74 - j * .035) / .08);
      it.n.style.opacity = o.toFixed(3);
      it.n.style.transform = 'translate3d(' + ((1 - o) * -16).toFixed(1) + 'px,' + it.y.toFixed(1) + 'px,0)';
      var a = [colR, it.y + 10], b = [it.ax, it.ay];
      var ln = lines[i];
      ln.setAttribute('x1', a[0].toFixed(1)); ln.setAttribute('y1', a[1].toFixed(1));
      ln.setAttribute('x2', b[0].toFixed(1)); ln.setAttribute('y2', b[1].toFixed(1));
      var ok = b[0] > a[0] + 40 && !crosses(a, b, it.k, Q);
      ln.style.opacity = ok ? o.toFixed(3) : '0';
    });
  }

  /* the film plays only while the stage is on screen */
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    if (!film) return;
    if (es[0].isIntersecting) film.play().catch(function () {}); else film.pause();
  }).observe(sec);

  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (nLoaded === ORDER.length) geo(); }, 150); });
  addEventListener('load', function () { if (nLoaded === ORDER.length) geo(); });
  requestAnimationFrame(frame);
})();
