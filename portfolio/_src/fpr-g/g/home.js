<script>
/* G 02: the home page, whole. The index on the left follows the capture as it scrolls by (the section crossing the
   middle of the screen is lit); a click scrolls to that section of the capture. */
(function () {
  'use strict';
  var s = document.querySelector('.g2'); if (!s) return;
  var shot = s.querySelector('.g2-shot'), bs = [].slice.call(s.querySelectorAll('.g2-ix button')), Y = bs.map(function (b) { return +b.dataset.y; }), cur = -1;
  function lit(i) { if (i === cur) return; cur = i; bs.forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }
  bs.forEach(function (b, i) { b.addEventListener('click', function () { var r = shot.getBoundingClientRect(), y = r.top + scrollY + r.height * Y[i] - innerHeight * .2;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: 'smooth' }); }); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) s.classList.add('in'); }, { threshold: .05 }).observe(s); else s.classList.add('in');
  function tick() { var r = shot.getBoundingClientRect(); if (!r.height) return; var at = (innerHeight * .5 - r.top) / r.height, i = 0; for (var k = 0; k < Y.length; k++) if (at >= Y[k]) i = k; lit(i); }
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
})();
</script>
