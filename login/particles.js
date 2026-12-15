/* All Auto Network — Dealer Login, V2 variant X: dust in the night air over the film.
   A canvas over the video (under the form): torn specks and short fibres (never dots) drifting and turning slowly up and sideways, three depths — far ones
   small, sharp and slow, near ones larger, softer and quicker — so the garage air reads as a volume. They fade out
   toward the form's side. Reduced motion: no particles. Paused when the tab is hidden. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var film = document.querySelector('.le-film');
  if (!film) return;
  var cv = document.createElement('canvas');
  cv.className = 'le-dust'; cv.setAttribute('aria-hidden', 'true');
  film.appendChild(cv);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, DPR = 1, motes = [], raf = 0, last = 0;

  var LAYERS = [               // count per 1000 px of width, radius, speed px/s, alpha, blur
    { n: 30, r: [1.3, 2.2], v: 6,  a: 0.5,  b: 0 },
    { n: 14, r: [2.4, 3.8], v: 12, a: 0.4,  b: 1 },
    { n: 5,  r: [4.5, 7],   v: 22, a: 0.2,  b: 3 }
  ];
  function rnd(a, b) { return a + Math.random() * (b - a); }
  // a mote is never a dot: a torn crumb (4-6 uneven corners) or, one in four, a short fibre
  function shape() {
    if (Math.random() < 0.25) return { fibre: true, len: rnd(2.2, 4.5), bend: rnd(-0.5, 0.5) };
    var n = 4 + Math.floor(Math.random() * 3), pts = [];
    for (var k = 0; k < n; k++) {
      var a = (k / n) * 6.2832 + rnd(-0.35, 0.35), d = rnd(0.35, 1.15);
      pts.push([Math.cos(a) * d, Math.sin(a) * d * rnd(0.45, 1)]);
    }
    return { pts: pts };
  }
  function make(L, anywhere) {
    return {
      L: L, x: rnd(0, W), y: anywhere ? rnd(0, H) : H + 10,
      r: rnd(L.r[0], L.r[1]),
      vx: rnd(-0.6, 0.35) * L.v, vy: -rnd(0.25, 1) * L.v,
      ph: rnd(0, 6.28), tw: rnd(0.4, 1.2),         // a slow twinkle as a mote turns in the light
      rot: rnd(0, 6.28), spin: rnd(-1.4, 1.4),
      shape: shape()
    };
  }
  function size() {
    var b = film.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = b.width; H = b.height;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    motes = [];
    LAYERS.forEach(function (L) { for (var i = 0, n = Math.round(L.n * W / 1000); i < n; i++) motes.push(make(L, true)); });
  }
  function frame(t) {
    var dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i], L = m.L;
      m.ph += dt * m.tw;
      m.x += (m.vx + Math.sin(m.ph) * L.v * 0.35) * dt;
      m.y += m.vy * dt;
      if (m.y < -10 || m.x < -10 || m.x > W + 10) { motes[i] = make(L, false); motes[i].x = rnd(0, W); continue; }
      var side = Math.min(1, Math.max(0, (m.x / W - 0.18) / 0.3));      // gone under the form, full from ~48% across
      var a = L.a * side * (0.6 + 0.4 * Math.sin(m.ph * 1.7));
      if (a <= 0.01) continue;
      ctx.globalAlpha = a;
      ctx.shadowBlur = L.b * 2; ctx.shadowColor = 'rgba(255,244,220,.9)';
      m.rot += m.spin * dt;
      ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.rot); ctx.scale(m.r, m.r);
      var S = m.shape;
      if (S.fibre) {
        ctx.strokeStyle = '#fff4dc'; ctx.lineWidth = 0.42; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-S.len / 2, 0); ctx.quadraticCurveTo(0, S.bend * S.len, S.len / 2, 0); ctx.stroke();
      } else {
        ctx.fillStyle = '#fff4dc';
        ctx.beginPath(); ctx.moveTo(S.pts[0][0], S.pts[0][1]);
        for (var k = 1; k < S.pts.length; k++) ctx.lineTo(S.pts[k][0], S.pts[k][1]);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  size(); start();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 150); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
})();
