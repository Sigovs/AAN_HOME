/* Leaving the home page for another of our pages: the scene streaks away sideways (a whip pan),
   then the browser moves on. Done on the live page, because the video and the WebGL car cannot be
   photographed for the browser's own page transition; the header is left alone so it stays put. */
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var going = false;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="services/"], a[href^="portfolio/"], a[href^="login/"]');   // every page of the new site
    if (!a || going || calm.matches || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var parts = Array.prototype.filter.call(document.body.children, function (el) {
      return el.tagName !== 'HEADER' && el.tagName !== 'SCRIPT' && el.animate;
    });
    if (!parts.length) return;
    e.preventDefault();
    going = true;
    var left = parts.length, href = a.href;
    function done() { if (--left <= 0) window.location.href = href; }
    parts.forEach(function (el) {
      var base = getComputedStyle(el).transform;
      base = base === 'none' ? '' : base + ' ';
      el.animate(
        [{ transform: base + 'translateX(0) scaleX(1)', filter: 'blur(0px)', opacity: 1 },
         { opacity: 1, offset: 0.6 },
         { transform: base + 'translateX(-60%) scaleX(3.4)', filter: 'blur(16px)', opacity: 0 }],
        { duration: 440, easing: 'cubic-bezier(.7,0,.9,.4)', fill: 'forwards' }
      ).finished.then(done, done);
    });
    setTimeout(function () { window.location.href = href; }, 700);   // never strand the visitor
  });
  // coming back with the browser's Back button: the page must not be left streaked
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    going = false;
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el.getAnimations) el.getAnimations().forEach(function (an) { if (an.effect && an.effect.getTiming().fill === 'forwards' && an.effect.getTiming().duration === 440) an.cancel(); });
    });
  });
})();
