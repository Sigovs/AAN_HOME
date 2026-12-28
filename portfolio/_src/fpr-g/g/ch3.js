<script>
/* G 03: one buyer's path. Live only from 992 px with motion allowed (class g3-live); otherwise the static .g3-flat stands.
   The scroll p (0..1 over the run) drives: the pointer to the card (the site's hover), a click on the name, Ferrari's
   page rising over it (the 12Cilindri film, kit/g-12c/001..284.webp, scrubbed), closing back, the pointer to "Schedule
   test drive", a click, the drawer sliding in, the phone rising. Points are in % of the 1440 x 900 captures. */
(function () {
  'use strict';
  var s = document.querySelector('.g3'); if (!s) return;
  var root = document.documentElement, RM = root.classList.contains('rm') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var run = s.querySelector('.g3-run'), st = s.querySelector('.g3-st'), fr = s.querySelector('.g3-fr'), cv = s.querySelector('.g3-cv'), ph = s.querySelector('.g3-ph');
  var lis = [].slice.call(s.querySelectorAll('.g3-route li')), caps = [].slice.call(s.querySelectorAll('.g3-caps p'));
  var N = 284, BASE = 'media/case/ferrari-of-puerto-rico/kit/g-12c/', imgs = new Array(N);
  var F0 = 21, F1 = 261, NAME = [21.2, 60.1], TD = [21.2, 65.6], FROM = [74, 104];
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var sm = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  function live() { return !RM && innerWidth >= 992; }
  function setLive() { s.classList.toggle('g3-live', live()); }
  setLive(); addEventListener('resize', setLive);
  if (RM) return;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) s.classList.add('in'); }, { threshold: .05 }).observe(s); else s.classList.add('in');
  // the film's frames: coarse first, when the chapter comes near
  var q = [], busy = 0, started = false, dirty = 1;
  function pad(i) { return ('00' + (i + 1)).slice(-3); }
  function pump() { while (busy < 6 && q.length) { var i = q.shift(); if (imgs[i]) continue; busy++; var im = new Image(); im.decoding = 'async'; im.onload = im.onerror = function () { busy--; dirty = 1; pump(); }; im.src = BASE + pad(i) + '.webp?v=1'; imgs[i] = im; } }
  function start() { if (started) return; started = true; var seen = {}; [16, 8, 4, 2, 1].forEach(function (k) { for (var i = F0; i <= F1; i += k) if (!seen[i]) { seen[i] = 1; q.push(i); } }); pump(); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting && live()) start(); }, { rootMargin: '150% 0px' }).observe(s); else start();
  function got(im) { return im && im.complete && im.naturalWidth; }
  function nearest(i) { for (var d = 0; d < N; d++) { if (got(imgs[i - d])) return imgs[i - d]; if (got(imgs[i + d])) return imgs[i + d]; } return null; }
  var W = 0, H = 0, dpr = 1, key = '';
  function size() { if (!live()) return; dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); key = ''; dirty = 1; place(); }
  function draw(i) {
    var im = nearest(clamp(i, F0, F1)); if (!im || !W) return; var k = im.src + W + 'x' + H; if (k === key) return; key = k;
    var x = cv.getContext('2d'), FW = im.naturalWidth, FH = im.naturalHeight, sc = Math.max(W / FW, H / FH), w = FW * sc, h = FH * sc;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  }
  // the phone: over the frame's lower left corner, its foot a little below the frame's foot
  function place() {
    s.classList.toggle('g3-tight', fr.offsetWidth < 1000);
    var a = fr.getBoundingClientRect(), b = st.getBoundingClientRect(), pw = clamp(a.height * .36, 150, 240);
    ph.style.setProperty('--pw', pw.toFixed(1) + 'px');
    ph.style.setProperty('--phx', (a.left - b.left - pw * .42).toFixed(1) + 'px');
    ph.style.setProperty('--phy', (a.bottom - b.top - pw * 147.6 / 71.6).toFixed(1) + 'px'); /* its foot on the frame's foot line */
  }
  addEventListener('resize', size); size();
  var cur = 0, lastP = -1, step = -1;
  function set(e, k, v) { e.style.setProperty(k, typeof v === 'number' ? v.toFixed(4) : v); }
  (function frame() {
    requestAnimationFrame(frame);
    if (!s.classList.contains('g3-live')) return;
    if (!W) size();
    var rr = run.getBoundingClientRect(), p = clamp(-rr.top / Math.max(1, run.offsetHeight - st.offsetHeight), 0, 1);
    // the film runs while Ferrari's page is open
    var t = F0 + clamp((p - .25) / .33, 0, 1) * (F1 - F0); cur += (t - cur) * .16; if (Math.abs(t - cur) < .05) cur = t;
    if (dirty || cur !== t || p !== lastP) { draw(Math.round(cur)); dirty = 0; }
    if (p === lastP) return; lastP = p;
    // 1, the card: the pointer comes in, finds the name, the card answers (the site's hover), a click
    var u1 = sm((p - .03) / .12), u3 = sm((p - .665) / .06), px, py, po;
    if (p < .4) { px = mix(FROM[0], NAME[0], u1); py = mix(FROM[1], NAME[1], u1); po = sm((p - .02) / .04) * (1 - sm((p - .215) / .02)); }
    else { px = mix(NAME[0], TD[0], u3); py = mix(NAME[1], TD[1], u3); po = sm((p - .64) / .025) * (1 - sm((p - .79) / .03)); }
    var c1 = clamp((p - .175) / .05, 0, 1), c2 = clamp((p - .735) / .05, 0, 1);
    set(fr, '--px', px); set(fr, '--py', py); set(fr, '--po', po);
    set(fr, '--ck', Math.sin(Math.PI * Math.max(c1 < 1 ? c1 : 0, c2 < 1 ? c2 : 0)));
    set(fr, '--cr', c1 > 0 && c1 < 1 ? c1 : c2 > 0 && c2 < 1 ? c2 : 0);
    set(fr, '--on', sm((p - .13) / .035));
    // 2, Ferrari's page rises over it and goes back down
    set(fr, '--rl', 1 - sm((p - .205) / .06) + sm((p - .595) / .055));
    // 3, back on the card, the button, the drawer, the phone
    set(fr, '--td', sm((p - .70) / .03));
    set(fr, '--dr', sm((p - .775) / .08));
    set(ph, '--ph', sm((p - .86) / .09));
    set(st, '--f1', sm((p - .18) / .05)); set(st, '--f2', sm((p - .6) / .06));
    var n = p < .225 ? 0 : p < .63 ? 1 : 2;
    if (n !== step) { step = n; lis.forEach(function (e, i) { e.classList.toggle('on', i <= n); e.classList.toggle('cur', i === n); }); caps.forEach(function (e, i) { e.classList.toggle('on', i === n); }); }
  })();
})();
</script>
