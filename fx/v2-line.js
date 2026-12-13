/* All Auto Network — v2/v3 home. The gold line sits just under the headline. Where the headline ends
   depends on the window (the page column, the section's padding, the type size), so it is measured,
   not assumed: the result goes to --line-top, which the v2 stylesheet uses for the line and its plate. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.hasAttribute('data-v2')) return;
  var wide = window.matchMedia('(min-width: 992px)');
  function place() {
    if (!wide.matches) { root.style.removeProperty('--line-top'); return; }
    var hs = document.querySelectorAll('.banner-top-hover h1'), bottom = 0, size = 0;
    for (var i = 0; i < hs.length; i++) {
      var r = hs[i].getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.bottom > bottom) { bottom = r.bottom; size = parseFloat(getComputedStyle(hs[i]).fontSize) || 0; }
    }
    if (bottom) root.style.setProperty('--line-top', (bottom + size * 0.16).toFixed(1) + 'px');
  }
  var raf = 0;
  function soon() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; place(); }); }
  window.addEventListener('resize', soon);
  window.addEventListener('load', function () { place(); setTimeout(place, 600); setTimeout(place, 2000); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  if (window.ResizeObserver) { var ro = new ResizeObserver(soon); var h = document.querySelectorAll('.banner-top-hover h1'); for (var k = 0; k < h.length; k++) ro.observe(h[k]); }
  place();
})();
