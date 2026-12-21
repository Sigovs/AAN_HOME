/* All Auto Network — the phone header (fx/mobile-chrome.css), SHARED like the stylesheet. Alex, 2026-12-16: the
   header stays on screen while the page scrolls; once it scrolls, only the AAN box of the logo stays (the wordmark
   folds away), with the call and menu buttons. This script only says whether the page has scrolled. */
(function () {
  'use strict';
  var root = document.documentElement, on = false, raf = 0;
  // RULE (Alex, 2026-12-17: "all auto network v logo ubiraetsja tol'ko esli ekran imeet scroll"): the name folds away
  // only on a page that is taller than the screen and has really been scrolled; a one-screen page (the login) never
  // folds it, not even on iOS's rubber-band bounce
  function scrollable() { return root.scrollHeight - innerHeight > 8; }
  function check() { raf = 0; var s = scrollable() && (window.scrollY || root.scrollTop) > 8; if (s !== on) { on = s; root.classList.toggle('is-mast-scrolled', s); } }
  addEventListener('resize', function () { if (!raf) raf = requestAnimationFrame(check); });
  addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  check();

  // THE MENU on every page (Alex, 2026-12-17: "mobil'nyj header i footer teper' na vseh pages"). The page's own script
  // toggles .nav.is-open and aria-expanded (services.js, login e.js...); this only keeps the button saying what it does
  // and shuts the menu when a link in it is followed. A page with no script of its own marks the button data-mc-own,
  // and this toggles it too.
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  if (burger && nav) {
    var label = function () { burger.textContent = burger.getAttribute('aria-expanded') === 'true' ? 'Close' : 'Menu'; };
    var set = function (open) { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    if (burger.hasAttribute('data-mc-own')) burger.addEventListener('click', function () { set(!nav.classList.contains('is-open')); });
    new MutationObserver(label).observe(burger, { attributes: true, attributeFilter: ['aria-expanded'] });
    nav.addEventListener('click', function (e) { if (e.target.closest('a[href]') && nav.classList.contains('is-open')) set(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); burger.focus(); } });
    label();
  }
})();

/* LENIS ON EVERY PAGE (Alex's standing rule: "LENIS dobav' po vsemu sajtu"). Loaded from here because every page loads this file.
   A page that builds its own (the Prestige Marine case pages) keeps it. Not under reduced motion. anchors on; nested scrollers
   (panels, lists) keep their own wheel; while a menu or panel locks the page (overflow hidden on html/body) Lenis leaves the wheel alone. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var me = document.currentScript && document.currentScript.src, base = me ? me.replace(/mobile-chrome\.js.*$/, '') : 'fx/';
  var locked = function () { var h = getComputedStyle(document.documentElement).overflowY, b = getComputedStyle(document.body).overflowY; return h === 'hidden' || b === 'hidden'; };
  function start() {
    if (window.__lenis || !window.Lenis) return;
    window.__lenis = new Lenis({ anchors: true, autoRaf: true, lerp: 0.085, wheelMultiplier: 0.9, allowNestedScroll: true,
      virtualScroll: function () { return !locked(); } });
  }
  function go() {
    if (window.__lenis || document.documentElement.classList.contains('lenis')) return;
    if (window.Lenis) return start();
    var s = document.createElement('script'); s.src = base + 'lenis.min.js?v=1'; s.onload = start; document.head.appendChild(s);
  }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', go); else setTimeout(go, 0);
})();
