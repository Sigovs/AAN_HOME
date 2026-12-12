/* Headlight glow and night light round the existing cars: separate layers registered to the
   same footage frame as the car canvas; the car images are never touched. It watches
   html[data-car] (set by fx/car-fx.js) to know when a car leaves and when the next has landed.
   Values live in fx/car-lights.css. Desktop only — on phones the car is part of the photograph. */
(function () {
  'use strict';

  var doc = document, root = doc.documentElement;
  var host = doc.querySelector('.home-banner-car');
  if (!host) return;
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
  var SWAP_MS = 1100, IMPACT = 0.545;            // the production transition's clock

  /* Headlight and reflection geometry, per car, in footage pixels on the 1920x1080 frame
     (measured on the car images themselves). s = lamp size, w/h = floor pool size,
     bx/by = bumper light centre inside the car texture in %. */
  var CARS = {
    ferrari: {
      lamps: [{ x: 722.5, y: 527.5, s: 1 }, { x: 914, y: 510, s: 0.72 }],
      floor: [{ x: 660, y: 612, w: 280, h: 36, rot: -3, o: 1 }, { x: 606, y: 621, w: 300, h: 40, rot: -5, o: 0.34 }],
      bx: '36%', by: '66%'
    },
    porsche: {
      lamps: [{ x: 665, y: 517.5, s: 0.9 }, { x: 738, y: 517, s: 1 }],
      floor: [{ x: 606, y: 604, w: 270, h: 34, rot: -3, o: 1 }, { x: 552, y: 613, w: 290, h: 38, rot: -5, o: 0.34 }],
      bx: '31.5%', by: '64%'
    }
  };
  var NAMES = Object.keys(CARS);

  function el(tag, cls, parent, style) { var n = doc.createElement(tag); if (cls) n.className = cls; if (style) n.setAttribute('style', style); if (parent) parent.appendChild(n); return n; }

  /* two layers: floor reflections go UNDER the car, everything else OVER it */
  var under = el('div', 'lx lx-under'), over = el('div', 'lx lx-over');
  [under, over].forEach(function (c) { c.setAttribute('aria-hidden', 'true'); });
  var groups = {};
  NAMES.forEach(function (n) {
    var c = CARS[n];
    var u = el('div', 'lx-car lx-' + n, under), o = el('div', 'lx-car lx-' + n, over);
    c.floor.forEach(function (f) { el('i', 'lx-ground', u, '--x:' + f.x + ';--y:' + f.y + ';--w:' + f.w + ';--h:' + f.h + ';--rot:' + f.rot + 'deg;--o:' + f.o); });
    el('i', 'lx-skin lx-body', o);
    el('i', 'lx-skin lx-bumper', o, '--bx:' + c.bx + ';--by:' + c.by);
    c.lamps.forEach(function (l) {
      var h = el('b', 'lx-h', o, '--x:' + l.x + ';--y:' + l.y + ';--s:' + l.s);
      ['lx-haze', 'lx-bloom', 'lx-streak', 'lx-core'].forEach(function (k) { el('i', k, h); });
    });
    groups[n] = [u, o];
  });

  /* CAR GRADE layers (see car-lights.css): contact shadow under the car; contrast, tone and rim
     light over it. Shadow geometry per car, in % of the car texture (centre x/y, radii). */
  var SHADOW = { ferrari: { sx: '48.6%', sy: '78.5%', sw: '21%', sh: '9%' }, porsche: { sx: '45.8%', sy: '77%', sw: '23%', sh: '8.5%' } };
  var grade = {};
  NAMES.forEach(function (n) {
    var sh = SHADOW[n];
    grade[n] = {
      under: el('div', 'cg cg-shadow cg-' + n, null, '--sx:' + sh.sx + ';--sy:' + sh.sy + ';--sw:' + sh.sw + ';--sh:' + sh.sh),
      over: ['contrast', 'tone', 'rim'].map(function (k) { return el('div', 'cg cg-' + k + ' cg-' + n); })
    };
    [grade[n].under].concat(grade[n].over).forEach(function (g) { g.setAttribute('aria-hidden', 'true'); });
  });
  function gradeOff() { NAMES.forEach(function (n) { [grade[n].under].concat(grade[n].over).forEach(function (g) { g.classList.remove('is-on'); }); }); }
  function gradeOn(n) { gradeOff(); [grade[n].under].concat(grade[n].over).forEach(function (g) { g.classList.add('is-on'); }); }

  var canvas = null;
  function mount() {
    canvas = doc.querySelector('canvas.car-fx');
    if (!canvas) return false;
    canvas.parentNode.insertBefore(under, canvas);                 // footage < floor light < car
    NAMES.forEach(function (n) { canvas.parentNode.insertBefore(grade[n].under, canvas); });          // contact shadow, under the car
    canvas.parentNode.insertBefore(over, canvas.nextSibling);      // car < lamps
    NAMES.forEach(function (n) { grade[n].over.forEach(function (g) { canvas.parentNode.insertBefore(g, over); }); });   // car < grade < lamps
    scale();
    return true;
  }
  function scale() {                                               // frame px -> screen px, read off the car canvas
    if (!canvas) return;
    var k = canvas.getBoundingClientRect().width / 1600;
    [under, over].forEach(function (c) { c.style.setProperty('--k', k.toFixed(5)); });
  }
  window.addEventListener('resize', function () { requestAnimationFrame(scale); });

  /* ---------- which car is lit ---------- */
  var lit = null, timers = [];
  function off(n) { if (n) groups[n].forEach(function (g) { g.classList.remove('is-on', 'is-igniting', 'is-out'); }); }
  function ignite(n) {
    NAMES.forEach(function (m) { if (m !== n) off(m); });
    groups[n].forEach(function (g) {
      g.classList.remove('is-out', 'is-igniting');
      void g.offsetWidth;                                           // restart the ignition
      g.classList.add('is-on');
      if (!REDUCED.matches) g.classList.add('is-igniting');
    });
    lit = n;
  }
  function current() { return root.dataset.car === 'porsche' ? 'porsche' : 'ferrari'; }
  function swap() {                                                // a transition has just started on the page
    timers.forEach(clearTimeout); timers = [];
    var to = current();
    // every lamp goes out NOW, with the car that is leaving — including a lamp that is still in
    // the middle of its ignition (a running ignition would otherwise keep it lit over an empty floor)
    NAMES.forEach(function (n) {
      groups[n].forEach(function (g) { g.classList.remove('is-igniting'); if (g.classList.contains('is-on')) g.classList.add('is-out'); });
    });
    timers.push(setTimeout(function () { NAMES.forEach(off); }, 70));
    gradeOff();                                                    // the grade belongs to a car standing still
    timers.push(setTimeout(function () { gradeOn(to); }, REDUCED.matches ? 260 : SWAP_MS + 60));   // back once the new car has settled
    var wait = REDUCED.matches ? 200 : SWAP_MS * IMPACT + 50;       // lamps strike just after the car has landed
    timers.push(setTimeout(function () { ignite(to); }, wait));
  }
  new MutationObserver(swap).observe(root, { attributes: true, attributeFilter: ['data-car'] });

  /* first load: wait for the production script to put the car down, then strike the lamps */
  (function boot(tries) {
    var st = window.__carFx && window.__carFx.state && window.__carFx.state();
    if (!canvas && !mount()) { if (tries < 100) setTimeout(function () { boot(tries + 1); }, 60); return; }
    if (st && st.entered) { ignite(current()); (function wait(n) { var q = window.__carFx.state(); if (!q.busy) { gradeOn(current()); return; } if (n < 80) setTimeout(function () { wait(n + 1); }, 50); })(0); return; }
    if (tries < 100) setTimeout(function () { boot(tries + 1); }, 60);
  })(0);

  /* handle for the lighting lab's panel (fx/lights/panel.js); nothing on the page itself uses it */
  window.__lights = {
    layers: [under, over], names: NAMES, current: current,
    ignite: function () { ignite(current()); },
    state: function () { return { lit: lit, k: over.style.getPropertyValue('--k') }; }
  };
})();
