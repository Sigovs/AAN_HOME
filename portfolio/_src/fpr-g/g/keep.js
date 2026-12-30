<script>
/* G 01 and 02 support, kept from the retired gear stage's script (fin.js, 2026-12-30) unchanged in what it does:
   - DNA79: under reduced motion the opening's motion-only parts (the timer line, the second line) are not made at all;
   - below 992 px the fixed header has no plate: 02 fades out under its foot line (--mt, a mask; shared header behaviour);
   - 02 on the phone: the long capture runs in a window under the header at 2.5x the scroll (02's own scene);
   - the paint's name keeps the width of the longest name. */
(function () {
  'use strict';
  var root = document.documentElement, RM = root.classList.contains('rm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  if (RM) $$('.gx-kt, .gx-top2').forEach(function (n) { n.parentNode.removeChild(n); });
  function set(el, k, v) { if (el.__c === undefined) el.__c = {}; if (el.__c[k] !== v) { el.__c[k] = v; el.style.setProperty(k, v); } }
  function tf(el, v) { if (el.__tf !== v) { el.__tf = v; el.style.transform = v; } }

  var mq = matchMedia('(max-width: 991px)'), g2 = $('.g2'), mast = $('.mast');
  function masks() { if (!mq.matches || !g2) return; var mr = mast && $('.mast-row', mast), hb = mr ? mr.getBoundingClientRect().bottom : 64;
    var r = g2.getBoundingClientRect(), v = (r.top < hb + 24 && r.bottom > 0) ? (hb - r.top) + 'px' : '-100px'; set(g2, '--mt', v); }

  var mrun = g2 && $('.g2-mrun', g2), mst = mrun && $('.g2-mst', mrun), flat = mst && $('.g2-flat', mst), phq = matchMedia('(max-width: 767px)');
  function phone2() {
    if (!flat) return; var on = phq.matches && !RM;
    root.classList.toggle('g2-run', on);
    if (!on) { tf(flat, ''); mrun.style.height = ''; return; }
    var wh = mst.offsetHeight, fh = flat.offsetHeight, travel = Math.max(0, fh - wh), runH = Math.round(wh + travel / 2.5);
    if (mrun.__h !== runH) { mrun.__h = runH; mrun.style.height = runH + 'px'; }
    var r = mrun.getBoundingClientRect(), top = parseFloat(getComputedStyle(mst).top) || 0, p = clamp((top - r.top) / Math.max(1, runH - wh), 0, 1);
    tf(flat, 'translate3d(0,' + (-p * travel).toFixed(1) + 'px,0)');
  }

  var pz = $('.gx-pz');
  if (pz) (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { var w = pz.offsetWidth; if (w) { pz.parentNode.style.minWidth = w + 'px'; pz.style.display = 'none'; } });

  var raf = 0;
  function tick() { raf = 0; if (!g2) return; masks(); phone2(); }
  function req() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { if (mrun) mrun.__h = 0; masks(); phone2(); });
  addEventListener('load', function () { masks(); phone2(); });
  if (flat) $$('img', flat).forEach(function (im) { if (phq.matches && !RM) im.loading = 'eager'; im.addEventListener('load', req); });
  masks(); phone2();
})();
</script>
