/* All Auto Network — v2/v3 home. The gold line sits just under the headline. Where the headline ends
   depends on the window (the page column, the section's padding, the type size), so it is measured,
   not assumed: the result goes to --line-top, which the v2 stylesheet uses for the line and its plate. */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.hasAttribute('data-v2')) return;
  var wide = window.matchMedia('(min-width: 992px)');
  function place() {
    if (!wide.matches) { root.style.removeProperty('--line-top'); root.style.removeProperty('--head-top'); root.style.removeProperty('--col-right'); return; }
    // the right edge of the header's Login plate: what stands on the right of the page lines up with it
    var lg = document.querySelector('header .login-btn');
    if (lg) { var lr = lg.getBoundingClientRect(); if (lr.width > 2) root.style.setProperty('--col-right', (document.documentElement.clientWidth - lr.right).toFixed(1) + 'px'); }
    var hs = document.querySelectorAll('.banner-top-hover h1'), bottom = 0, size = 0, top = 1e9;
    for (var i = 0; i < hs.length; i++) {
      var r = hs[i].getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.bottom > bottom) { bottom = r.bottom; size = parseFloat(getComputedStyle(hs[i]).fontSize) || 0; }
      if (r.top < top) top = r.top;
    }
    if (bottom) root.style.setProperty('--line-top', (bottom + size * 0.16).toFixed(1) + 'px');
    // where the headline's capitals start (the line box begins a hair above them): things beside it line up here
    if (top < 1e9) root.style.setProperty('--head-top', (top + size * 0.008).toFixed(1) + 'px');
  }
  var raf = 0;
  function soon() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; place(); }); }
  window.addEventListener('resize', soon);
  window.addEventListener('load', function () { place(); setTimeout(place, 600); setTimeout(place, 2000); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  if (window.ResizeObserver) { var ro = new ResizeObserver(soon); var h = document.querySelectorAll('.banner-top-hover h1'); for (var k = 0; k < h.length; k++) ro.observe(h[k]); }
  place();
})();
