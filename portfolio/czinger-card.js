/* The portfolio's featured card for Czinger Miami (Alex, 2026-12-30: "dlja hero i dlja featured view ... slider #2 animated"):
   slide 02 of the site's hero, live, the site's own cycle unchanged (calm, then the x-ray wave), no entrance scan.
   A small canvas over the card's poster (media/featured/czinger-miami.webp, a frame of the same shader mid-wave), DPR 2 at most,
   drawn only while the card is on screen and the tab is visible (czinger-miami-hero.js). Reduced motion: the poster only. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.CzHero) return;
  function mount(a) {
    var fig = a.querySelector('figure'); if (!fig || fig.querySelector('.cz-card-gl')) return;
    var cv = document.createElement('canvas'); cv.className = 'cz-card-gl'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .4s ease;pointer-events:none';
    if (getComputedStyle(fig).position === 'static') fig.style.position = 'relative';
    fig.appendChild(cv);
    window.CzHero(cv, { base: 'media/case/czinger-miami/hero/', fit: 'cover', onReady: function () { cv.style.opacity = '1'; }, onFail: function () { cv.remove(); } });
  }
  function scan() { document.querySelectorAll('a[data-slug="czinger-miami"]').forEach(mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
