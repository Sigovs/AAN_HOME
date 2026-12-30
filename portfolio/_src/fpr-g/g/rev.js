<script>
/* G 03-07, the shot and the reverse shot. Time-based only: nothing here listens to the scroll. Films and recordings load
   one screen away and play only while on screen (IntersectionObserver); a click (Enter, Space) pauses or plays one (P5).
   The words enter once when their block comes into view. 06's film starts from its first frame when its hold reaches the
   top of the screen (a 1 px mark leaving the top edge), so its nine cuts are always seen whole.
   Reduced motion: nothing plays by itself; posters (each recording's first frame, the recognition) stay; a click plays. */
(function () {
  'use strict';
  var root = document.documentElement, RM = root.classList.contains('rm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var NARROW = matchMedia('(max-width: 767px)').matches;
  var IO = 'IntersectionObserver' in window;

  // ---------- the words
  var blocks = $$('.grv-w, .gcl-in');
  if (RM || !IO) blocks.forEach(function (b) { b.classList.add('in'); });
  else { var wio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('in'); wio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); blocks.forEach(function (b) { wio.observe(b); }); }

  // ---------- films and recordings
  var vids = $$('.gsh video.gv, .grv video.gv, .gpk video.gv');
  function src(v) { return (NARROW && v.getAttribute('data-v-m')) || v.getAttribute('data-v'); }
  vids.forEach(function (v) { if (NARROW && v.getAttribute('data-poster-m')) v.poster = v.getAttribute('data-poster-m');
    if (RM && v.getAttribute('data-poster-rm')) v.poster = (NARROW && v.getAttribute('data-poster-rm-m')) || v.getAttribute('data-poster-rm'); });   // 06 under reduced motion: the FXX-K still
  function load(v) { if (v.__src) return; v.__src = 1; v.src = src(v); v.preload = 'auto'; }
  function go(v) { if (v.__user || (v.hasAttribute('data-peak') && !v.__armed)) return; load(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  vids.forEach(function (v) {
    var box = v.closest('.gs, .gp, .gsh-pic, .gpk-st') || v; v.__box = box; box.__v = v;
    box.classList.add('gv-box'); box.setAttribute('role', 'button'); box.tabIndex = 0;
    function label() { box.setAttribute('aria-label', (v.paused ? 'Play' : 'Pause') + ': ' + (v.getAttribute('aria-label') || 'film')); }
    v.addEventListener('play', label); v.addEventListener('pause', label); label();
    function toggle() { if (v.paused) { v.__user = 0; v.__armed = 1; load(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.__user = 1; v.pause(); } }
    box.addEventListener('click', toggle);
    box.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });
  if (RM || !IO) return;
  var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target.__v); near.unobserve(e.target); } }); }, { rootMargin: '100% 0px' });
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target.__v;
    if (e.isIntersecting) { var lag = +v.getAttribute('data-lag') || 0; clearTimeout(v.__t); if (lag && !v.__lagged) { v.__lagged = 1; v.__t = setTimeout(function () { go(v); }, lag); } else go(v); }
    else { clearTimeout(v.__t); if (!v.paused) v.pause(); } }); }, { threshold: 0 });
  vids.forEach(function (v) { near.observe(v.__box); seen.observe(v.__box); });

  // ---------- 06: the film starts from 0 when its hold reaches the top; it re-arms when the hold leaves downward
  var pk = document.querySelector('[data-peak]'), mark = document.querySelector('.gpk-mark');
  if (pk && mark) new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (!e.isIntersecting && e.boundingClientRect.top < 0) { if (!pk.__armed) { pk.__armed = 1; load(pk); try { pk.currentTime = 0; } catch (x) {} go(pk); } }
    else if (e.isIntersecting) { pk.__armed = 0; if (!pk.paused) pk.pause(); try { if (pk.readyState) pk.currentTime = 0; } catch (x) {} }
  }); }, { threshold: 0 }).observe(mark);
})();
</script>
