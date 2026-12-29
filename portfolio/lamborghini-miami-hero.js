/* Lamborghini Miami case: the opening (see lamborghini-miami-hero.css for the choreography).
   Own file, so the album's motion layer (lamborghini-miami.js) is never touched by it. Reads window.scrollY (Lenis drives it).
   - The film gets its source at once (the first request of the page); the recording is armed 1.2 s later, so the frame it
     is cut to is in memory before the first scroll (its poster is that same frame, the cover coming off the Revuelto).
   - One threshold makes the cut (.is-cut on the section): it is a straight cut both ways, never a fade.
   - After the cut the scroll moves only transforms: the full-screen site settles into THE frame.
   - Reduced motion: none of this runs (html.lm-hxm is never set); the CSS shows a composed still of the film instead. */
(function () {
  var root = document.documentElement, RM = root.classList.contains('rm');
  var sec = document.querySelector('[data-hx]'); if (!sec) return;
  var stage = sec.querySelector('.lm-hx-stage'), film = sec.querySelector('.lm-hx-film'), rec = sec.querySelector('.lm-hx-rec'), rv = rec.querySelector('video');
  var portrait = matchMedia('(orientation: portrait)').matches, phone = matchMedia('(max-width: 767.98px)').matches;
  if (portrait && film.dataset.posterM) film.setAttribute('poster', film.dataset.posterM);
  if (phone && rv.dataset.posterM) rv.setAttribute('poster', rv.dataset.posterM);
  var recSrc = function () { return (phone && rv.dataset.srcM) || rv.dataset.src; };
  rv.addEventListener('click', function () { if (!rv.getAttribute('src')) rv.src = recSrc(); if (rv.paused) { rv.__user = false; rv.play().catch(function () {}); } else { rv.pause(); rv.__user = true; } });
  if (RM) return;

  root.classList.add('lm-hxm');
  film.loop = true; film.muted = true;
  film.src = (portrait && film.dataset.srcM) || film.dataset.src;
  film.play().catch(function () {});

  /* the name rises once the film is moving (2.2 s at the latest) */
  var named = false;
  function nameNow() { if (named) return; named = true; root.classList.add('lm-hx-named'); }
  film.addEventListener('playing', function () { setTimeout(nameNow, 350); }, { once: true });
  setTimeout(nameNow, 2200);

  var armed = false;
  function arm() { if (armed) return; armed = true; rv.preload = 'auto'; rv.src = recSrc(); rv.load(); }
  setTimeout(arm, 1200);

  var CUT = .06, HOLD = .3, SET = .8;                                         // fractions of the pinned run
  var run = 0, stH = 0, stW = 0, rw = 0, rh = 0, hdr = 0, s7 = 0, top0 = 0, cut = false, inView = true;
  function geo() {
    stH = stage.offsetHeight; stW = stage.offsetWidth; rw = rec.offsetWidth; rh = rec.offsetHeight;
    var cs = getComputedStyle(root); hdr = parseFloat(cs.getPropertyValue('--hdr')) || 0; s7 = parseFloat(cs.getPropertyValue('--s-7')) || 48;
    run = sec.offsetHeight - stH; top0 = sec.getBoundingClientRect().top + scrollY;
  }
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function io(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function setCut(on) {
    if (on === cut) return; cut = on; sec.classList.toggle('is-cut', on);
    if (on) { arm(); film.pause(); if (!rv.__user) { if (!rv.__first) { rv.__first = true; try { rv.currentTime = 0; } catch (x) {} } rv.play().catch(function () {}); } }
    else { if (!rv.paused) rv.pause(); if (inView) film.play().catch(function () {}); }
  }
  var last = -1;
  function paint(force) {
    var y = scrollY; if (y === last && !force) return; last = y;
    var p = run > 0 ? cl((y - top0) / run) : 1;
    if (!armed && p > 0) arm();
    setCut(p >= CUT);
    var e = io(cl((p - HOLD) / (SET - HOLD)));
    var areaH = stH - hdr, s0 = Math.max(1, stW / rw), s = s0 + (1 - s0) * e;   // full width first, its top on our header's line
    var y0 = (rh * s0 - areaH) / 2;
    var yS = Math.max(0, (areaH - rh) / 2 - s7);                              // settled: on the stage's foot line, s-7 above it
    rec.style.setProperty('--hx-s', s.toFixed(4));
    rec.style.setProperty('--hx-y', (y0 * (1 - e) + yS * e).toFixed(1) + 'px');
  }
  function tick() { paint(false); requestAnimationFrame(tick); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    inView = es[0].isIntersecting;
    if (!inView) { film.pause(); if (!rv.paused && !rv.__user) rv.pause(); }
    else if (cut) { if (!rv.__user) rv.play().catch(function () {}); } else film.play().catch(function () {});
  }).observe(sec);
  geo(); paint(true); requestAnimationFrame(tick);
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { geo(); paint(true); }, 120); });
  addEventListener('load', function () { geo(); paint(true); });
})();
