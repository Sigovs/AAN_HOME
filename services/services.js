/* All Auto Network — Services. Pointing at a service opens its lane and nudges the slashes
   either side of it; the pit stop drifts a little with the pointer. */
(function () {
  'use strict';
  var root = document.documentElement;
  var list = document.querySelector('.list');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.row'));
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 992px)');
  var current = -1;

  function select(i) {
    if (i === current) return;
    current = i;
    rows.forEach(function (r, n) { r.parentNode.classList.toggle('is-on', n === i); });
    number(i);
  }

  // the big number changes through blur, never by a hard swap
  var ghost = document.querySelector('.ghost'), ghostGen = 0;
  function number(i) {
    var text = ('0' + (i + 1)).slice(-2), mine = ++ghostGen;
    if (ghost.textContent === text) return;
    if (calm.matches || !ghost.animate) { ghost.textContent = text; return; }
    ghost.animate([{ filter: 'blur(0px)', opacity: 1 }, { filter: 'blur(26px)', opacity: 0 }], { duration: 170, easing: 'ease-in', fill: 'forwards' })
      .finished.then(function () {
        if (mine !== ghostGen) return;
        ghost.textContent = text;
        ghost.getAnimations().forEach(function (a) { a.cancel(); });
        ghost.animate([{ filter: 'blur(30px)', opacity: 0 }, { filter: 'blur(0px)', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.16,.84,.3,1)' });
      }, function () {});
  }

  rows.forEach(function (row, i) {
    row.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') select(i); });
    row.addEventListener('focus', function () { select(i); });
  });

  // depth: the pointer is followed with a soft lag, and each plane takes its own share in the CSS
  var stage = document.querySelector('.stage');
  var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  function drift() {
    cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
    stage.style.setProperty('--px', cx.toFixed(2) + 'px');
    stage.style.setProperty('--py', cy.toFixed(2) + 'px');
    raf = (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) ? requestAnimationFrame(drift) : 0;
  }
  window.addEventListener('pointermove', function (e) {
    if (calm.matches || !wide.matches || e.pointerType === 'touch') return;
    tx = (e.clientX / window.innerWidth - 0.5) * -18;
    ty = (e.clientY / window.innerHeight - 0.5) * -10;
    if (!raf) raf = requestAnimationFrame(drift);
  });

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });

  select(0);
  // the arriving class is set in the head, before the first paint; here it is only taken off
  setTimeout(function () { root.classList.remove('is-intro'); }, 2100);
  window.__services = { select: select, state: function () { return current; } };
})();
