/* All Auto Network — service 04. The scenes step exactly as on the other service pages (wheel, keys, swipe, arrows).
   The comic is one sheet of three panels, assembled scene by scene (comic.css). A click on a panel goes to its scene. */
(function () {
  'use strict';
  var dx = document.querySelector('.dx');
  var stage = document.querySelector('.cm-stage');
  var panels = Array.prototype.slice.call(document.querySelectorAll('.cm-p'));
  var facts = Array.prototype.slice.call(document.querySelectorAll('.dx-facts li'));
  var num = document.querySelector('.dx-num b');
  var steps = Array.prototype.slice.call(document.querySelectorAll('.dx-step'));
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 992px)');
  var scene = 0, last = facts.length - 1, lock = 0;

  // the sheet is assembled as far as this scene; this scene's panel is the lit one
  function enter(n) { panels.forEach(function (p) { var k = Number(p.getAttribute('data-s')); p.classList.toggle('is-open', k <= n); p.classList.toggle('is-now', k === n); }); }
  function go(n) {
    n = Math.max(0, Math.min(last, n));
    if (n === scene) return;
    scene = n;
    dx.setAttribute('data-scene', String(n));
    facts.forEach(function (li, i) { li.classList.toggle('is-on', i === n); });
    num.textContent = ('0' + (n + 1)).slice(-2);
    steps[0].disabled = n === 0; steps[1].disabled = n === last;
    enter(n);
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

  // a click on a panel goes to its scene
  panels.forEach(function (p) { p.addEventListener('click', function () { if (wide.matches) go(Number(p.getAttribute('data-s'))); }); });

  // the pictures move a little against the pointer
  var raf = 0, mx = 0, my = 0, cx = 0, cy = 0;
  function drift() {
    cx += (mx - cx) * 0.08; cy += (my - cy) * 0.08;
    stage.style.setProperty('--mx', cx.toFixed(3)); stage.style.setProperty('--my', cy.toFixed(3));
    raf = (Math.abs(mx - cx) > 0.002 || Math.abs(my - cy) > 0.002) ? requestAnimationFrame(drift) : 0;
  }
  window.addEventListener('pointermove', function (e) {
    if (calm.matches || !wide.matches || e.pointerType === 'touch') return;
    mx = (0.5 - e.clientX / window.innerWidth) * 2; my = (0.5 - e.clientY / window.innerHeight) * 2;
    if (!raf) raf = requestAnimationFrame(drift);
  });

  /* the living panel. It plays where WebM with alpha plays (Chrome, Edge, Firefox); Safari shows VP9 without its alpha,
     on black, so there, with reduced motion and on a phone, the still of the last frame stays instead */
  var vid = stage.querySelector('.cm-video'), ua = navigator.userAgent;
  var safari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|Firefox|OPR/.test(ua);
  var canVideo = vid && !safari && !calm.matches && wide.matches && vid.canPlayType('video/webm; codecs="vp9"') !== '';
  if (canVideo) stage.classList.add('has-video');
  var played = false;
  function living(n) {
    if (!canVideo) return;
    if (n >= 1 && !played) { played = true; setTimeout(function () { vid.currentTime = 0; var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { stage.classList.remove('has-video'); }); }, 500); }
    if (n === 0) { played = false; vid.pause(); vid.currentTime = 0; }
  }
  var goPlain = go;
  go = function (n) { goPlain(n); living(scene); };

  enter(0);
  window.__detail = { go: go, state: function () { return scene; } };
})();
