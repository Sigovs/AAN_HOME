/* All Auto Network — a service page. Wheel, keys, swipe and the two arrows step through the scenes;
   the pointer is followed with a soft lag and each plane takes its own share of it in the CSS. */
(function () {
  'use strict';
  var dx = document.querySelector('.dx');
  var car = document.querySelector('.dx-car');
  var car3d = document.querySelector('.dx-car3d');
  var facts = Array.prototype.slice.call(document.querySelectorAll('.dx-facts li'));
  var num = document.querySelector('.dx-num b');
  var steps = Array.prototype.slice.call(document.querySelectorAll('.dx-step'));
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 992px)');
  var scene = 0, last = facts.length - 1, lock = 0, passTimer = 0;

  function go(n, quiet) {
    n = Math.max(0, Math.min(last, n));
    if (n === scene) return;
    scene = n;
    dx.setAttribute('data-scene', String(n));
    facts.forEach(function (li, i) { li.classList.toggle('is-on', i === n); });
    num.textContent = ('0' + (n + 1)).slice(-2);
    steps[0].disabled = n === 0;
    steps[1].disabled = n === last;
    if (!calm.matches && !quiet) {
      car.classList.remove('is-moving'); void car.offsetWidth; car.classList.add('is-moving');
      if (car3d) { car3d.classList.remove('is-moving'); void car3d.offsetWidth; car3d.classList.add('is-moving'); }
      clearTimeout(passTimer);
      passTimer = setTimeout(function () { car.classList.remove('is-moving'); }, 1400);
    }
  }
  function step(dir) {
    var now = Date.now();
    if (now < lock) return;
    if (scene + dir < 0 || scene + dir > last) return;
    lock = now + (calm.matches ? 250 : 1250);
    go(scene + dir);
  }

  window.addEventListener('wheel', function (e) {
    if (!wide.matches || Math.abs(e.deltaY) < 8) return;
    step(e.deltaY > 0 ? 1 : -1);
  }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); return;
    }
    if (!wide.matches) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') { step(1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { step(-1); e.preventDefault(); }
  });
  steps.forEach(function (b) { b.addEventListener('click', function () { step(Number(b.getAttribute('data-dir'))); }); });
  steps[0].disabled = true;
  var ty0 = null;
  window.addEventListener('touchstart', function (e) { ty0 = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (!wide.matches || ty0 === null) return;
    var d = ty0 - e.changedTouches[0].clientY; ty0 = null;
    if (Math.abs(d) > 50) step(d > 0 ? 1 : -1);
  }, { passive: true });

  var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  function drift() {
    cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
    dx.style.setProperty('--px', cx.toFixed(2) + 'px');
    dx.style.setProperty('--py', cy.toFixed(2) + 'px');
    raf = (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) ? requestAnimationFrame(drift) : 0;
  }
  window.addEventListener('pointermove', function (e) {
    if (calm.matches || !wide.matches || e.pointerType === 'touch') return;
    tx = (e.clientX / window.innerWidth - 0.5) * -22;
    ty = (e.clientY / window.innerHeight - 0.5) * -12;
    if (!raf) raf = requestAnimationFrame(drift);
  });

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  setTimeout(function () { document.documentElement.classList.remove('is-intro'); }, 3000);
  // if the 3D scene has neither started nor given up after a while (its script never arrived), show the picture
  setTimeout(function () { if (!dx.classList.contains('has-3d')) dx.classList.add('no-3d'); }, 9000);
  window.__detail = { go: go, state: function () { return scene; } };
})();
