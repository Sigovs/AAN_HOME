/* All Auto Network — service 03, Digital Marketing. The scenes step exactly as on the other service pages (wheel, keys,
   swipe, arrows). This file lays out the collage: where each scrap lies in each scene, how its edge is torn, and how the
   pile answers the pointer.
     scene 1  Copy     — the AAN race car's photograph, in halftone, on the torn orange field; two pieces of work behind it;
     scene 2  Balance  — the photograph stands back and six pieces of our work come forward;
     scene 3  A/B test — two versions of one screen side by side, lettered A and B.
   The pointer shifts the layers a little, nearer scraps more. A click on the pile reshuffles it.
   Reduced motion: the pieces go straight to their places. Phone: one still pile. */
(function () {
  'use strict';
  var dx = document.querySelector('.dx');
  var stage = document.querySelector('.dm-stage');
  var facts = Array.prototype.slice.call(document.querySelectorAll('.dx-facts li'));
  var num = document.querySelector('.dx-num b');
  var steps = Array.prototype.slice.call(document.querySelectorAll('.dx-step'));
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 992px)');
  var scene = 0, last = facts.length - 1, lock = 0;

  /* where everything lies. x, y: the centre, as a share of the window's width and height. w: width, in units of the
     ad size. r: turn, degrees. z: order. o: strength (1 = full, 0 = put away). */
  var LAY = [
    // Copy: the race car's photograph on the torn field; two pieces of our work peep out behind, the rest put away
    { field: [68.2, 53, 1.95, -3, 1], car: [67.8, 53, 1.72, -4, 4], p0: [57.2, 33.5, 0.7, -8, 2], p1: [80.6, 36, 0.36, 7, 5], p2: [60, 60, 0.4, 6, 0, 0], p3: [76, 62, 0.4, -6, 0, 0], p4: [66, 50, 0.4, 3, 0, 0], p5: [70, 50, 0.4, -3, 0, 0],
      note: [80, 70, 0.8, 5, 6], tape: [60, 71.5, 1.25, -5, 7], la: [60, 33, 0, -6, 7, 0], lb: [76, 33, 0, 5, 7, 0],
      brush: [67, 72.5, 2.15, -4, 0], arrow: [71.5, 31, 0.5, 28, 8], stamp: [58.2, 57, 0.56, -15, 8], code: [84.6, 55, 0.5, 90, 0], cmyk: [75.8, 27.8, 0.6, 0, 0] },
    // Balance: the photograph stands back; six pieces of work come forward, in two rows
    { field: [68.2, 48, 1.9, 3, 1], car: [67, 36, 1.12, 2, 2], p0: [58.2, 57, 0.72, -7, 3], p2: [69.4, 55.5, 0.72, 2, 4], p3: [79.6, 57.5, 0.66, 7, 3], p4: [62.6, 72, 0.72, 4, 5], p5: [74.4, 73, 0.72, -4, 6], p1: [81.6, 37, 0.34, -6, 7],
      note: [82, 36, 0.8, -5, 3, 0], tape: [58.6, 43.5, 1.25, 4, 8], la: [60, 33, 0, -6, 7, 0], lb: [76, 33, 0, 5, 7, 0],
      brush: [68, 64, 2.2, 3, 0], arrow: [79.2, 50.5, 0.42, 150, 9], stamp: [80.2, 67.5, 0.52, 13, 9], code: [84.6, 52, 0.5, 90, 0], cmyk: [60.6, 27.8, 0.6, 0, 0] },
    // A/B test: two versions of one screen, side by side and lettered
    { field: [68.2, 53, 1.95, -1, 1], car: [68.2, 31, 0.8, 0, 2, 0], p4: [60.4, 55, 0.96, -3, 6], p5: [76, 55, 0.96, 3, 6], p0: [58, 60, 0.4, -9, 0, 0], p1: [80, 60, 0.3, 8, 0, 0], p2: [64, 60, 0.4, 6, 0, 0], p3: [74, 60, 0.4, -6, 0, 0],
      note: [80, 70, 0.8, 5, 6, 0], tape: [68.2, 76, 1.25, -2, 7], la: [54.4, 44.5, 0.26, -7, 8, 1], lb: [70, 44.5, 0.26, 6, 8, 1],
      brush: [68.2, 36, 2.1, -2, 0], arrow: [67.6, 40.5, 0.4, 62, 9], stamp: [80.6, 67, 0.54, -12, 9], code: [84.6, 55, 0.5, 90, 0], cmyk: [75.8, 27.8, 0.6, 0, 0] }
  ];
  /* v1 is a different sheet altogether: a clean collage on pale paper. Things cut out with scissors, one orange disc
     that colours whatever it crosses, fine lines, a technical drawing, a newspaper column; a great deal of air. */
  var V1 = false;      // the clean collage was tried and dropped
  if (V1) LAY = [
    // Copy: the car, and the disc laid over its tail
    { disc: [61.5, 47, 1.25, 0, 5], car: [69, 56, 2.5, 0, 4], plan: [78.5, 30, 1.1, 0, 1], col: [82.2, 75.5, 0.4, 0, 6], lines: [68, 47, 2.7, 0, 2] },
    // Balance: the car stands smaller and higher; the disc moves to its nose
    { disc: [76.5, 44, 1.0, 0, 5], car: [68, 46, 2.05, 0, 4], plan: [60.5, 72, 1.0, 0, 1], col: [80.6, 74, 0.4, 0, 6], lines: [69, 50, 2.7, 0, 2] },
    // A/B test: the same car twice. A as it is; B under the disc, which turns it to one colour
    { disc: [76.2, 62, 1.2, 0, 6], car: [63.2, 40, 1.5, 0, 4], carb: [75.6, 63, 1.5, 0, 5], plan: [79.6, 30, 0.8, 0, 1], lines: [68.2, 52, 2.7, 0, 0], la: [55.4, 30.5, 0.22, -5, 8, 1], lb: [84, 51.5, 0.22, 4, 8, 1] }
  ];
  /* v3 is a third sheet: one photograph over the whole ground (a race car's taped headlight), and on it only a few
     things pasted: the rows of small type, a strip of real torn paper carrying the scene's word, and in the last two
     scenes prints of our own work, taped down. */
  var V3 = true;      // the one-photograph sheet is used in every design version
  if (V3) LAY = [{}, {}, {}];      // nothing is pasted on in v3 but the word: the scenes move the photograph itself
  var parts = {}, shuffle = {};
  Array.prototype.forEach.call(stage.querySelectorAll('[data-k]'), function (el) { parts[el.getAttribute('data-k')] = el; });

  // a torn edge: points round the rectangle, pushed in and out by a fixed rule. Some sides are torn, some cut straight
  function tear(seed, sides, amp) {
    var s = seed, rnd = function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    var pts = [], n = 18, i, a, k = amp || 2.6;
    for (i = 0; i <= n; i++) { a = sides[0] ? rnd() * k : 0.2; pts.push((i / n * 100).toFixed(1) + '% ' + a.toFixed(1) + '%'); }
    for (i = 1; i <= n; i++) { a = sides[1] ? rnd() * k : 0.2; pts.push((100 - a).toFixed(1) + '% ' + (i / n * 100).toFixed(1) + '%'); }
    for (i = n - 1; i >= 0; i--) { a = sides[2] ? rnd() * k : 0.2; pts.push((i / n * 100).toFixed(1) + '% ' + (100 - a).toFixed(1) + '%'); }
    for (i = n - 1; i > 0; i--) { a = sides[3] ? rnd() * k : 0.2; pts.push(a.toFixed(1) + '% ' + (i / n * 100).toFixed(1) + '%'); }
    return 'polygon(' + pts.join(',') + ')';
  }
  ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'].forEach(function (k, i) { parts[k].querySelector('.dm-in').style.clipPath = tear(11 + i * 7, [i % 2, 1, (i + 1) % 2, i % 3 !== 0]); });
  parts.car.querySelector('.dm-in').style.clipPath = tear(97, [1, 1, 1, 0], 3.4);
  if (V1) {      // scissors, not tearing: v1 has its own car, already cut out along its outline
    var pic1 = parts.car.querySelector('img');
    pic1.src = 'work/porsche.webp'; pic1.setAttribute('width', '1500'); pic1.setAttribute('height', '662');
    parts.car.querySelector('.dm-in').style.clipPath = 'none';
    ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'].forEach(function (k) { parts[k].querySelector('.dm-in').style.clipPath = 'none'; });
  }
  parts.field.style.clipPath = tear(29, [1, 1, 1, 1], 4.2); parts.field.style.setProperty('--tear', tear(53, [1, 1, 1, 1], 3.4));
  parts.note.style.clipPath = tear(71, [1, 0, 1, 1], 3.2);
  parts.tape.style.clipPath = tear(83, [0, 1, 0, 1], 2.2);

  function place(instant) {
    var r = stage.getBoundingClientRect(), big = wide.matches;
    var unit = big ? Math.min(window.innerWidth * 0.16, window.innerHeight * 0.3) : r.width * 0.42;
    var lay = LAY[big ? scene : 0];
    Object.keys(parts).forEach(function (k) {
      var el = parts[k], v = lay[k] || [50, 50, 0.3, 0, 0, 0], sh = shuffle[k] || [0, 0, 0];      // a piece this sheet does not use is put away
      // on a phone the same sheet, mapped into the stage's own box
      var x = big ? v[0] / 100 * r.width : ((v[0] - 52) / 35) * r.width, y = big ? v[1] / 100 * r.height : ((v[1] - 22) / 62) * r.height;
      var w = v[2] * unit, auto = k === 'tape' || k === 'note' || k === 'code' || k === 'col' || k === 'car' || k === 'carb' || k[0] === 'p';
      var pic = el.querySelector('img'), ratio = pic ? Number(pic.getAttribute('height')) / Number(pic.getAttribute('width')) : 1;
      var SHAPE = { field: 0.74, arrow: 0.6, stamp: 1, brush: 0.2, cmyk: 0.085, disc: 1, lines: 0.7, plan: 0.62, col: 2.3 };
      var h = SHAPE[k] ? w * SHAPE[k] : (pic ? w * ratio * 1.03 : (k === 'tape' ? 38 : (k === 'code' ? 44 : (k === 'note' ? w * 0.9 : w))));
      if (instant) el.style.transition = 'none';
      el.style.width = w + 'px'; el.style.height = auto ? '' : h + 'px';
      el.style.left = (x - w / 2 + sh[0]) + 'px'; el.style.top = (y - h / 2 + sh[1]) + 'px';
      el.style.transform = 'rotate(' + (v[3] + sh[2]) + 'deg)';
      el.style.zIndex = String(v[4]);
      el.style.opacity = v[5] === undefined ? '1' : String(v[5]);
      el.style.pointerEvents = v[5] === 0 ? 'none' : '';
      el.style.visibility = v[5] === 0 ? 'hidden' : '';
      el.setAttribute('data-depth', String(v[4]));
      if (instant) { void el.offsetWidth; el.style.transition = ''; }
    });
  }

  function go(n) {
    n = Math.max(0, Math.min(last, n));
    if (n === scene) return;
    scene = n; shuffle = {};
    dx.setAttribute('data-scene', String(n));
    facts.forEach(function (li, i) { li.classList.toggle('is-on', i === n); });
    num.textContent = ('0' + (n + 1)).slice(-2);
    steps[0].disabled = n === 0; steps[1].disabled = n === last;
    place(calm.matches);
  }
  function step(dir) {
    var now = Date.now();
    if (now < lock || scene + dir < 0 || scene + dir > last) return;
    lock = now + (calm.matches ? 250 : 900);
    go(scene + dir);
  }
  window.addEventListener('wheel', function (e) { if (!wide.matches || Math.abs(e.deltaY) < 8) return; step(e.deltaY > 0 ? 1 : -1); }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); return; }
    if (!wide.matches) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') { step(1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { step(-1); e.preventDefault(); }
  });
  steps.forEach(function (b) { b.addEventListener('click', function () { step(Number(b.getAttribute('data-dir'))); }); });
  steps[0].disabled = true;
  var ty0 = null;
  window.addEventListener('touchstart', function (e) { ty0 = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', function (e) { if (!wide.matches || ty0 === null) return; var d = ty0 - e.changedTouches[0].clientY; ty0 = null; if (Math.abs(d) > 50) step(d > 0 ? 1 : -1); }, { passive: true });
  burger.addEventListener('click', function () { var open = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  setTimeout(function () { document.documentElement.classList.remove('is-intro'); }, 3000);

  // the pointer: the layers shift a little against it, the nearer ones more
  var raf = 0, mx = 0, my = 0, cx = 0, cy = 0;
  function drift() {
    cx += (mx - cx) * 0.08; cy += (my - cy) * 0.08;
    Object.keys(parts).forEach(function (k) { var d = Number(parts[k].getAttribute('data-depth')) || 0; parts[k].style.translate = (cx * (d + 1) * 2.2).toFixed(1) + 'px ' + (cy * (d + 1) * 1.6).toFixed(1) + 'px'; });
    raf = (Math.abs(mx - cx) > 0.002 || Math.abs(my - cy) > 0.002) ? requestAnimationFrame(drift) : 0;
  }
  window.addEventListener('pointermove', function (e) {
    if (calm.matches || !wide.matches || e.pointerType === 'touch') return;
    mx = 0.5 - e.clientX / window.innerWidth; my = 0.5 - e.clientY / window.innerHeight;
    if (!raf) raf = requestAnimationFrame(drift);
  });
  // a click on the pile: the scraps are nudged and turned, as if a hand had gone through them
  if (!calm.matches) stage.classList.add('can-shuffle');
  var turn = 0;
  stage.addEventListener('click', function (e) {
    if (calm.matches || !wide.matches || !e.target.closest || !e.target.closest('.dm-p')) return;
    turn++;
    ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'note', 'tape', 'car'].forEach(function (k, i) {
      var a = Math.sin(turn * 12.9898 + i * 78.233) * 43758.5453, b = Math.sin(turn * 39.346 + i * 11.135) * 24634.6345; a -= Math.floor(a); b -= Math.floor(b);
      shuffle[k] = scene === 2 && (k === 'p4' || k === 'p5') ? [0, 0, (a - 0.5) * 5] : [(a - 0.5) * 46, (b - 0.5) * 38, (a - 0.5) * 16];
    });
    place(false);
  });

  /* the outline of a strip of tape. Each end is finished in its own way, picked afresh every time: torn by hand in fine
     fibres · torn with one deep rip in it · torn on a slant · a swallowtail · pinked · bitten off in a curve · cut square.
     Whatever the kind, the edge is given fine detail: many small points, none of them even. The long sides waver a little. */
  function tapeEdge() {
    var end = function (x0, dir) {
      var pts = [], kind = Math.floor(Math.random() * 7), d = 4 + Math.random() * 7, n = 14 + Math.floor(Math.random() * 10), i, v, rip = 0.2 + Math.random() * 0.6;
      for (i = 0; i <= n; i++) {
        var y = i / n, fine = Math.random() * 1.6 + (i % 2 ? 0.9 : 0);
        if (kind === 0) v = Math.random() * d * 0.7 + fine;
        else if (kind === 1) v = Math.random() * d * 0.35 + fine + (Math.abs(y - rip) < 0.09 ? d * 1.5 : 0);
        else if (kind === 2) v = y * d * 1.5 + fine;
        else if (kind === 3) v = (1 - Math.abs(y - 0.5) * 2) * d * 1.4 + fine;
        else if (kind === 4) v = (i % 2 ? d * 0.75 : 0) + Math.random() * 0.8;
        else if (kind === 5) v = Math.sin(y * Math.PI) * d * 1.2 + fine;
        else v = d * 0.15 + Math.random() * 0.7;
        pts.push((x0 + dir * v).toFixed(1) + '% ' + (y * 100).toFixed(1) + '%');
      }
      return pts;
    };
    var side = function (y0, dir, back) { var pts = [], i; for (i = 1; i < 6; i++) pts.push(((back ? 6 - i : i) / 6 * 100).toFixed(0) + '% ' + (y0 + dir * Math.random() * 4).toFixed(1) + '%'); return pts; };
    return 'polygon(' + end(0, 1).reverse().concat(side(0, 1, false), end(100, -1), side(100, -1, true)).join(', ') + ')';
  }
  // the strips that hold the labels and the note are torn the same way
  var deck0 = stage.querySelector('.dm-deck:not(.dm-under)');
  if (deck0) ['--te1', '--te2', '--te3', '--te4'].forEach(function (k) { deck0.style.setProperty(k, tapeEdge()); });
  // v3: a click on the car sticks a cross of tape there (twelve at most; the oldest comes off)
  var deck = stage.querySelector('.dm-deck:not(.dm-under)'), stuck = [];
  if (V3 && deck) document.addEventListener('click', function (e) {
    if (!wide.matches || !e.target.closest || e.target.closest('a, button, input, header, footer, .dx-copy, .dx-count')) return;
    var r = deck.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (x < 0.2 || x > 1 || y < 0.08 || y > 0.96) return;
    // every one is different: one, two or three strips; each its own length, width, colour and angle, with ragged ends
    var t = document.createElement('i'); t.className = 'dm-tx';
    t.style.setProperty('--x', (x * 100).toFixed(2) + '%'); t.style.setProperty('--y', (y * 100).toFixed(2) + '%'); t.style.setProperty('--r', Math.round(Math.random() * 60 - 30) + 'deg');
    var INK = ['#101012', '#101012', '#101012', '#f2c300', '#e2241a', '#e8ddba', '#f3efe4', '#1d4fb8', '#f0441c'];
    var n = [2, 2, 2, 1, 1, 3][Math.floor(Math.random() * 6)], base = Math.random() * 180, same = Math.random() < 0.6, col = INK[Math.floor(Math.random() * INK.length)];
    for (var q = 0; q < n; q++) {
      var st = document.createElement('i'), jag = function () { return (Math.random() * 9).toFixed(1); };
      st.style.width = 'calc(' + (2.6 + Math.random() * 4.2).toFixed(2) + ' * var(--u))'; st.style.height = 'calc(' + (0.62 + Math.random() * 0.62).toFixed(2) + ' * var(--u))';
      var c = same ? col : INK[Math.floor(Math.random() * INK.length)];
      // tape, not paper: the weave of the cloth along it, a soft light across its width, and a little of the car showing through
      st.style.background = 'repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, rgba(0,0,0,.05) 1px 2px, transparent 2px 4px), linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,0) 35%, rgba(0,0,0,.16)), ' + c;
      st.style.opacity = c === '#101012' ? '.93' : '.88';
      st.style.transform = 'translate(-50%, -50%) rotate(' + (base + q * (180 / n) + Math.random() * 24 - 12).toFixed(1) + 'deg)';
      st.style.clipPath = tapeEdge();
      t.appendChild(st);
    }
    deck.appendChild(t); stuck.push(t);
    if (stuck.length > 12) deck.removeChild(stuck.shift());
  });
  /* v3, the end of the opening: the rows of small type are assembled piece by piece, in about 0.8 s, starting 1.85 s in.
     One sequence on one clock (Web Animations; no library). Rules and the bar grow from the left; every word and mark
     is uncovered by a mask moving left to right. The pieces are the existing elements; nothing is duplicated. */
  if (V3 && wide.matches && !calm.matches && document.documentElement.classList.contains('is-intro') && stage.animate) {
    var rows = stage.querySelector('.dm-rows'), P = rows.querySelectorAll('p'), T0 = 1850, EASE = 'cubic-bezier(.2, .7, .2, 1)';
    var opt = function (at, d, pseudo) { var o = { delay: T0 + at, duration: d, easing: EASE, fill: 'backwards' }; if (pseudo) o.pseudoElement = pseudo; return o; };
    var wipe = function (el, at, d) { el.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], opt(at, d)); };
    var rule = function (el, at, d, pseudo) { el.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], opt(at, d, pseudo)); };
    var a1 = P[0].children, a2 = P[1].children, a3 = P[2].children, i3;
    rule(P[0], 0, 140, '::before');                                   // the upper hairline
    wipe(a1[0], 60, 110); wipe(a1[1], 125, 120); wipe(a1[2], 185, 80); wipe(a1[3], 230, 120); wipe(a1[4], 300, 80);
    rule(P[1], 290, 120, '::before');                                 // the next rule, the number, the bar
    wipe(a2[0], 350, 80); rule(a2[1], 385, 190);
    wipe(a2[2], 455, 110); wipe(a2[3], 515, 70); wipe(a2[4], 550, 80);
    rule(P[2], 540, 110, '::before');                                 // the lower rule, then its four terms, left to right
    for (i3 = 0; i3 < a3.length; i3++) wipe(a3[i3], 600 + Math.ceil(i3 / 2) * 58, 80);      // each slash comes with the term after it
    rule(P[2], 700, 120, '::after');
    rows.classList.add('is-go');
  }
  window.addEventListener('resize', function () { place(true); });
  wide.addEventListener('change', function () { place(true); });
  place(true);
  window.__detail = { go: go, state: function () { return scene; } };
})();
