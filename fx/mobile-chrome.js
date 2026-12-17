/* All Auto Network — the phone header (fx/mobile-chrome.css), SHARED like the stylesheet. Alex, 2026-12-16: the
   header stays on screen while the page scrolls; once it scrolls, only the AAN box of the logo stays (the wordmark
   folds away), with the call and menu buttons. This script only says whether the page has scrolled. */
(function () {
  'use strict';
  var root = document.documentElement, on = false, raf = 0;
  function check() { raf = 0; var s = (window.scrollY || root.scrollTop) > 8; if (s !== on) { on = s; root.classList.toggle('is-mast-scrolled', s); } }
  addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  check();
})();
