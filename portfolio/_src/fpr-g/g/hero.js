<script>
/* G, the opening: the Ferrari Luce, live. Frames: kit/g-luce/<colour>/001..200.webp (Ferrari's configurator film, every frame).
   The scroll sets the target frame, the pointer adds a small turn towards itself, the drawn frame follows with a damped
   settle (fast attack, long settle). Paint: two canvases; the new colour fades in on the same frame on the upper one, then
   becomes the lower. Until the visitor picks a colour, they change by themselves every few seconds while the car is on screen.
   Reduced motion: one still frame, the lit nose, the paint swaps at once. */
(function () {
  'use strict';
  var hero = document.querySelector('.gx'); if (!hero) return;
  var root = document.documentElement, RM = root.classList.contains('rm');
  var run = hero.querySelector('.gx-run'), st = hero.querySelector('.gx-st'), A = hero.querySelector('.gx-a'), B = hero.querySelector('.gx-b');
  var name = hero.querySelector('.gx-pn'), sw = hero.querySelector('.gx-sw'), btns = [].slice.call(hero.querySelectorAll('.gx-sw button'));
  var BASE = 'media/case/ferrari-of-puerto-rico/kit/g-luce/', N = 200, STILL = 12, FV = '1920a'; // the frames' version: a new cut gets a new value, so no browser keeps drawing an old cached frame
  var COLS = [['rosso', 'Rosso Fiammante'], ['blu', 'Blu Elettrico'], ['verde', 'Verde Masoni'], ['bianco', 'Bianco Artico'], ['grigio', 'Grigio Silverstone Opaco']];
  var imgs = COLS.map(function () { return new Array(N); });
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  function pad(i) { return ('00' + (i + 1)).slice(-3); }
  setTimeout(function () { root.classList.add('gx-done'); }, RM ? 0 : 2700);

  // ---- loading: a queue, the visible colour first, a coarse pass (every 8th frame) before the fine ones
  var q = [], busy = 0;
  function order(c, near, coarse) { var o = [], seen = {}; (coarse ? [8, 4] : [8, 4, 2, 1]).forEach(function (s) { for (var i = 0; i < N; i += s) if (!seen[i]) { seen[i] = 1; o.push(i); } });
    if (near != null) o.sort(function (a, b) { return Math.abs(a - near) - Math.abs(b - near); }); return o.map(function (i) { return [c, i]; }); }
  function pump() { while (busy < 6 && q.length) { var t = q.shift(), c = t[0], i = t[1]; if (imgs[c][i]) continue; busy++;
    var im = new Image(); im.decoding = 'async'; im.onload = im.onerror = function () { busy--; dirty = 1; pump(); }; im.src = BASE + COLS[c][0] + '/' + pad(i) + '.webp?v=' + FV; imgs[c][i] = im; } }
  function want(c, near, first, coarse) { var o = order(c, near, coarse); q = first ? o.concat(q) : q.concat(o); pump(); }
  function got(im) { return im && im.complete && im.naturalWidth; }
  function nearest(c, i) { for (var d = 0; d < N; d++) { if (got(imgs[c][i - d])) return imgs[c][i - d]; if (got(imgs[c][i + d])) return imgs[c][i + d]; } return null; }

  // ---- drawing
  var W = 0, H = 0, dpr = 1, phone = false;
  function size() { dpr = Math.min(devicePixelRatio || 1, 2); W = st.clientWidth; H = st.clientHeight; phone = W < 768;
    [A, B].forEach(function (cv) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.__k = ''; }); dirty = 1; }
  function draw(cv, c, i) {
    var im = nearest(c, i); if (!im) return false;
    var key = c + ':' + im.src + ':' + W + 'x' + H; if (cv.__k === key) return true; cv.__k = key;
    // the car a size smaller than the screen (air round it for the words), sized by the smaller side so a wide screen never
    // blows it up past the film's own pixels
    var FW = im.naturalWidth, FH = im.naturalHeight; // measured from the frame itself, never assumed
    var x = cv.getContext('2d'), s = phone ? (W * 1.35) / FW : Math.min(W * .94 / FW, H * .84 / FH), w = FW * s, h = FH * s;
    var x0 = (W - w) / 2, y0 = (H - h) / 2 + (phone ? 0 : H * .045);
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    x.drawImage(im, x0, y0, w, h);
    // a screen wider than the frame: the studio floor runs on past the film's edges (its outer columns stretched, so there is
    // no seam), then falls off into the dark towards the screen's edge
    if (x0 > .5) {
      var e = 6;
      x.drawImage(im, 0, 0, e, FH, 0, y0, x0 + 1, h);
      x.drawImage(im, FW - e, 0, e, FH, x0 + w - 1, y0, x0 + 1, h);
    }
    // the fall-off reaches well into the frame (a short one read as an edge at 1440), eased so it has no visible start
    if (!phone) {
      var L = Math.max(x0 + w * .12, W * .2);
      [[0, L], [W, W - L]].forEach(function (g) {
        var gr = x.createLinearGradient(g[0], 0, g[1], 0);
        gr.addColorStop(0, 'rgba(0,0,0,.8)'); gr.addColorStop(.35, 'rgba(0,0,0,.42)'); gr.addColorStop(.7, 'rgba(0,0,0,.1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = gr; x.fillRect(Math.min(g[0], g[1]), 0, L, H);
      });
    }
    return true;
  }

  // ---- state
  var col = 0, next = -1, fadeEnd = 0, cur = RM ? STILL : 0, look = 0, lookT = 0, dirty = 1, picked = false, visible = true;
  function target() {
    if (RM) return STILL;
    var r = run.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, run.offsetHeight - innerHeight), 0, 1);
    return clamp(p * (N - 1) + look, 0, N - 1);
  }
  function paint(n, user) {
    if (user && !picked) { picked = true; hero.classList.add('gx-picked'); }
    if (n === col && next < 0) return;
    btns.forEach(function (b, k) { b.setAttribute('aria-checked', k === n ? 'true' : 'false'); b.tabIndex = k === n ? 0 : -1; });
    sw.style.setProperty('--i', n); sw.style.setProperty('--kc', btns[n].style.getPropertyValue('--c')); if (picked) { if (timer) timer.cancel(); } else clock();
    if (name.textContent !== COLS[n][1]) { name.textContent = COLS[n][1];
      if (!RM && name.animate) name.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22, 1, .36, 1)' }); }
    want(n, Math.round(cur), true);
    if (RM) { col = n; next = -1; A.__k = ''; dirty = 1; return; }
    next = n; B.__k = ''; B.style.transition = 'none'; B.style.opacity = '0'; void B.offsetWidth;
    B.style.transition = 'opacity .8s cubic-bezier(.22, 1, .36, 1)'; B.style.opacity = '1'; fadeEnd = performance.now() + 820; dirty = 1;
  }
  btns.forEach(function (b, k) {
    b.addEventListener('click', function () { paint(k, true); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!d) return;
      e.preventDefault(); var n = (k + d + btns.length) % btns.length; paint(n, true); btns[n].focus();
    });
  });
  // the pointer turns the car a little towards itself (desktop)
  if (!RM && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', function (e) { lookT = ((e.clientX / innerWidth) - .5) * 2 * 9; });
    hero.addEventListener('pointerleave', function () { lookT = 0; });
  }
  // the colours change by themselves until the visitor picks one
  // the line inside the capsule is the timer: when it is full, the next paint (held while the car is off screen or the tab
  // is hidden, then taken as soon as it is back)
  var due = false, bar = hero.querySelector('.gx-kt'), timer = null;
  function tick() { due = false; if (!picked) paint(((next >= 0 ? next : col) + 1) % COLS.length); }
  function ready() { return visible && document.visibilityState === 'visible'; }
  function clock() { if (RM || picked || !bar.animate) return; if (timer) timer.cancel();
    timer = bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 3600, easing: 'linear', fill: 'forwards' });
    timer.onfinish = function () { if (picked) return; if (ready()) tick(); else due = true; }; }
  document.addEventListener('visibilitychange', function () { if (due && ready()) tick(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (due && ready()) tick(); }).observe(st);

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible && !dirty) return;
    look += (lookT - look) * .06;
    var t = target(); cur += (t - cur) * (RM ? 1 : .12); if (Math.abs(t - cur) < .02) cur = t;
    var pp = RM ? 0 : clamp(-run.getBoundingClientRect().top / Math.max(1, run.offsetHeight - innerHeight), 0, 1); if (st.__p !== pp) { st.__p = pp; st.style.setProperty('--p', pp.toFixed(4)); }
    var i = clamp(Math.round(cur), 0, N - 1);
    // the leaving words: gone before the sticky header as the stage moves away
    var out = clamp(-st.getBoundingClientRect().top / (innerHeight * .25), 0, 1); if (st.__o !== out) { st.__o = out; st.style.setProperty('--out', out.toFixed(3)); }
    var okA = draw(A, col, i);
    if (next >= 0) {
      draw(B, next, i);
      if (now >= fadeEnd && got(nearest(next, i))) { col = next; next = -1; A.__k = ''; draw(A, col, i); B.style.transition = 'none'; B.style.opacity = '0'; B.__k = ''; }
    }
    if (okA && !hero.classList.contains('on')) hero.classList.add('on');
    dirty = 0;
  }
  size(); addEventListener('resize', size);
  want(0, RM ? STILL : 0, true);
  // the other paints: every 4th frame in the background (enough for the swap to land on the same pose); all their frames
  // only once a paint is on the car
  setTimeout(function () { for (var c = 1; c < COLS.length; c++) want(c, null, false, true); }, 1500);
  clock();
  requestAnimationFrame(frame);
})();
</script>
