<script>
/* G 03: one car, from the card to the test drive. Live only from 992 px with motion allowed (class g3-live); otherwise
   the static .g3-flat stands. The stage is CSS-sticky; this maps the scroll (b = vh scrolled into the run) to transforms,
   clip-path and opacity. Holds (vh): S1 the card 0-40, S2 the carry-over 40-120, S3 Ferrari's film 120-200, S4 into the
   form 200-270, S5 form and phone 270-330; then the exit as the stage leaves (phone 1.30, frame 1.12, caption 0.88).
   Ferrari's film is never scrubbed: it waits on its start frame while it is carried, and plays by itself only once the
   box is fully open. The hand-overs (photo to film, film to the capture's photo) are one hard edge, never a dissolve. */
(function () {
  'use strict';
  var s = document.querySelector('.g3'); if (!s) return;
  var root = document.documentElement, RM = root.classList.contains('rm') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var PHONE = matchMedia('(max-width: 600px)').matches;
  var TITLE = !/[?&]film=loop\b/.test(location.search); // default: the title start (decided 2026-12-28); ?film=loop = the whole-car loop
  // the film: a loop of the part where the whole car is in frame. Default g-12c.mp4 = frames 40-160, starting on frame 140
  // (the 12Cilindri in three-quarter as on the card, facing the other way: Ferrari's film is never mirrored). ?film=title:
  // g-12c-t.mp4 = frames 100-190, starting on Ferrari's own title frame 112, shown whole (no zoom).
  var T0 = (TITLE ? 12.5 : 100.5) / 24, Z0 = TITLE ? 1 : 1.33, FX = .49, FY = TITLE ? .5 : .6;
  // full bleed on a screen narrower than 16:9 cuts the film's sides: cut only its right side (the logotype slides in at
  // its left edge, the car ends at ~82 % of its width), unless that would cut the car; then cut both sides evenly
  function fxFull() { var v = (innerWidth / innerHeight) / (16 / 9); return v >= 1 ? FX : v >= .84 ? 0 : FX; }
  var $$ = function (q, c) { return [].slice.call((c || document).querySelectorAll(q)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  function bez(x1, y1, x2, y2) { return function (t) { if (t <= 0) return 0; if (t >= 1) return 1; var u = t; for (var i = 0; i < 8; i++) { var xu = 3 * x1 * u * (1 - u) * (1 - u) + 3 * x2 * u * u * (1 - u) + u * u * u - t, d = 3 * x1 * (1 - u) * (1 - u) + 6 * (x2 - x1) * u * (1 - u) + 3 * (1 - x2) * u * u; if (Math.abs(d) < 1e-6) break; u = clamp(u - xu / d, 0, 1); } return 3 * y1 * u * (1 - u) * (1 - u) + 3 * y2 * u * u * (1 - u) + u * u * u; }; }
  var eLaunch = bez(.16, 1, .3, 1), eShift = bez(.76, 0, .24, 1);
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  function lr(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)]; }

  // ?film=title: the sequence's film and posters follow the film's start
  if (TITLE) $$('.g3-flat video', s).forEach(function (v) {
    v.poster = (PHONE && v.getAttribute('data-poster-mt')) || v.getAttribute('data-poster-t');
    v.setAttribute('data-src', v.getAttribute('data-src-t')); v.setAttribute('data-src-m', v.getAttribute('data-src-mt'));
  });
  // the film in the sequence starts where its poster is
  $$('.g3-flat video', s).forEach(function (v) { v.addEventListener('loadedmetadata', function f() { v.removeEventListener('loadedmetadata', f); if (v.currentTime < .05) try { v.currentTime = T0; } catch (e) {} }); });

  // below 992 px the header is fixed: the chapter fades out under its foot line
  var mast = document.querySelector('.mast-row'), mq = matchMedia('(max-width: 991px)'), mraf = 0;
  function mtop() { mraf = 0; if (!mq.matches) return; var h = mast ? mast.getBoundingClientRect().bottom : 64, r = s.getBoundingClientRect(), v = (r.top < h + 24 && r.bottom > 0) ? (h - r.top).toFixed(1) + 'px' : '-100px'; if (s.__mt !== v) { s.__mt = v; s.style.setProperty('--mt', v); } }
  addEventListener('scroll', function () { if (!mraf) mraf = requestAnimationFrame(mtop); }, { passive: true }); addEventListener('resize', mtop); mtop();

  // the lead-in: its lines rise once, as soon as it comes in
  var lead = s.querySelector('.g3-lead');
  if (RM || !('IntersectionObserver' in window)) lead.classList.add('in');
  else { var lio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { lead.classList.add('in'); lio.disconnect(); } }, { rootMargin: '0px 0px -6% 0px' }); lio.observe(lead); }

  function live() { return !RM && innerWidth >= 992; }
  function setLive() { s.classList.toggle('g3-live', live()); }
  setLive();
  if (RM) return;

  var run = s.querySelector('.g3-run'), st = s.querySelector('.g3-st'), ghost = s.querySelector('.g3-ghost'), fr = s.querySelector('.g3-fr'),
    car = s.querySelector('.g3-car'), photo = s.querySelector('.g3-photo'), film = s.querySelector('.g3-film'),
    ph = s.querySelector('.g3-st .g3-ph'), caps = s.querySelector('.g3-caps'), cap = $$('.g3-cap', caps), pp = s.querySelector('.g3-pp');
  var CARD = s.getAttribute('data-card').split(' ').map(Number), DRAWER = s.getAttribute('data-drawer').split(' ').map(Number);
  if (TITLE) film.poster = film.getAttribute('data-poster-t');

  var G = null;
  function measure() {
    var a = st.getBoundingClientRect(), g = ghost.getBoundingClientRect();
    var gx = g.left - a.left, gy = g.top - a.top, gw = g.width, gh = g.height;
    var card = [gx + CARD[0] / 100 * gw, gy + CARD[1] / 100 * gh, CARD[2] / 100 * gw, CARD[3] / 100 * gh];
    // the photo grows to ~1.6x the card and no further (924 px source); the box takes the film's 16:9 on the way
    var bw = Math.min(card[2] * 1.6, gw * .6), bh = bw * 9 / 16;
    G = { vw: a.width, vh: a.height, gy: gy, gh: gh, card: card, box: [gx + (gw - bw) / 2, gy + (gh - bh) / 2, bw, bh], full: [0, 0, a.width, a.height],
      frame: [gx, gy, gw, gh], drawer: [gx + DRAWER[0] / 100 * gw, gy + DRAWER[1] / 100 * gh, DRAWER[2] / 100 * gw, DRAWER[3] / 100 * gh] };
    s.__G = G;
  }
  var cache = {};
  function set(el, k, v) { var key = (el.__id || (el.__id = Math.random())) + k; if (cache[key] !== v) { cache[key] = v; el.style.setProperty(k, v); } }
  function f4(v) { return v.toFixed(4); }

  // the film: loaded as the chapter comes near, seeked to its start frame while nobody sees it play
  var loaded = false, user = false, atStart = false;
  function load() { if (loaded) return; loaded = true; film.src = film.getAttribute(TITLE ? 'data-film-t' : 'data-film'); film.preload = 'auto'; film.addEventListener('loadedmetadata', function () { seekStart(); }); film.load(); }
  function seekStart() { if (film.readyState < 1) return; try { film.currentTime = T0; atStart = true; } catch (e) {} }
  function play() { var p = film.play(); if (p && p.catch) p.catch(function () {}); }
  function plate() { var on = !film.paused; pp.textContent = on ? 'Pause' : 'Play'; pp.setAttribute('aria-label', (on ? 'Pause' : 'Play') + " Ferrari's film of the 12Cilindri"); st.classList.toggle('pp-held', user && film.paused); }
  film.addEventListener('play', plate); film.addEventListener('pause', plate);
  function toggle() { if (film.paused) { user = false; play(); } else { user = true; film.pause(); } st.classList.add('pp-show'); clearTimeout(st.__t); st.__t = setTimeout(function () { st.classList.remove('pp-show'); }, 1500); }
  car.addEventListener('click', toggle); pp.addEventListener('click', toggle); plate();

  // a picture scaled from its natural size (nw x nh) to cover R, zoom z about its focus (fx, fy) -> [x, y, scale]
  function cover(R, nw, nh, z, fx, fy) { var a = nw / nh, w = (R[2] / R[3] > a ? R[2] : R[3] * a) * z, h = w / a; return [R[0] + R[2] * fx - w * fx, R[1] + R[3] * fy - h * fy, w / nw]; }
  function tf(el, c) { el.style.transform = 'translate3d(' + c[0].toFixed(2) + 'px,' + c[1].toFixed(2) + 'px,0) scale(' + c[2].toFixed(5) + ')'; }
  // an edge at stage x = e: keep the element's part left of it ('l') or right of it ('r'), in its own (unscaled) px
  function edge(c, nw, e, keep) { var lx = clamp((e - c[0]) / c[2], 0, nw); return keep === 'l' ? 'inset(0 ' + (nw - lx).toFixed(2) + 'px 0 0)' : 'inset(0 0 0 ' + lx.toFixed(2) + 'px)'; }

  var step = -1, landed = false, raf = 0;
  function tick() {
    raf = 0;
    if (!s.classList.contains('g3-live')) return;
    if (!G) measure();
    var vh = innerHeight, rr = run.getBoundingClientRect();
    if (rr.top > vh * 2.5 || rr.bottom < -vh * 1.5) { if (!film.paused) film.pause(); return; }
    load();
    var U = vh / 100, b = clamp(-rr.top / U, 0, 330), stTop = rr.top > 0 ? rr.top : Math.min(0, rr.bottom - vh);
    set(s, '--st', stTop.toFixed(1) + 'px');
    set(s, '--hb', (mast ? mast.getBoundingClientRect().bottom : 0).toFixed(1) + 'px');
    // S1 entrance: the frame rises with the page and fills from its foot, done before it reaches its place
    var fTop = stTop + G.gy; set(fr, '--r', f4(eLaunch(clamp((vh - fTop) / (vh * .55), 0, 1))));
    var p2 = clamp((b - 40) / 80, 0, 1), p4 = clamp((b - 200) / 70, 0, 1), p5 = clamp((b - 270) / 60, 0, 1);
    var R, z = Z0, rad = 0, po = 0, vo = 0, dim = 0, fy = 0, fo = 1, sa = 1, sb = 0, pc = 'none', vc = 'none', open = false;
    var cp, cv;
    if (p4 > 0) {
      // S4: the playing film closes to the frame, then shrinks inside the frame's lines onto the photo at the head of the
      // drawer; the form screen comes up only in the last quarter of that, so the film never slides over its title; on
      // landing the same hard edge hands over to the capture's own photo
      var k1 = eLaunch(clamp(p4 / .35, 0, 1)), k2 = eShift(clamp((p4 - .35) / .5, 0, 1)), fx4 = p4 < .35 ? lerp(fxFull(), FX, k1) : FX;
      R = p4 < .35 ? lr(G.full, G.frame, k1) : lr(G.frame, G.drawer, k2); z = 1; vo = 1; open = true;
      sa = 0; sb = 1; fo = clamp((p4 - .64) / .21, 0, 1);
      cv = cover(R, 1920, 1080, 1, fx4, FY); tf(film, cv);
      var h4 = eShift(clamp((p4 - .87) / .13, 0, 1));
      if (h4 > 0) { vc = edge(cv, 1920, R[0] + R[2] * (1 - h4), 'l'); if (h4 >= 1) vo = 0; }
    } else if (p2 > .62) {
      // S2 end + S3: the box opens to full bleed, the dimmed screen falls away; the film plays once it is fully open
      var o = eShift(clamp((p2 - .62) / .38, 0, 1));
      R = lr(G.box, G.full, o); z = lerp(Z0, 1, o); rad = lerp(12, 0, o); vo = 1; open = o >= 1;
      dim = .65; fy = o * .04 * G.gh; fo = 1 - o;
      cv = cover(R, 1920, 1080, z, lerp(FX, fxFull(), o), FY); tf(film, cv);
    } else {
      // S1 / S2: the photo lifts out of its card and grows to the box; the screen dims to 35 %. Then one hard vertical
      // edge runs right to left across the box: Ferrari's film opens behind it, the photo leaves ahead of it
      var g2 = eLaunch(clamp(p2 / .5, 0, 1)), u2 = eShift(clamp(p2 / .5, 0, 1)), w = eShift(clamp((p2 - .5) / .12, 0, 1));
      R = lr(G.card, G.box, g2); rad = 12 * g2; po = clamp(p2 / .08, 0, 1); dim = .65 * u2;
      cp = cover(R, 924, 924, 1, .5, .48); tf(photo, cp);
      if (w > 0) {
        var e = R[0] + R[2] * (1 - w); vo = 1;
        cv = cover(R, 1920, 1080, Z0, FX, FY); tf(film, cv);
        vc = edge(cv, 1920, e, 'r'); pc = edge(cp, 924, e, 'l');
        if (w >= 1) po = 0;
      }
    }
    set(car, '--clip', 'inset(' + R[1].toFixed(2) + 'px ' + (G.vw - R[0] - R[2]).toFixed(2) + 'px ' + (G.vh - R[1] - R[3]).toFixed(2) + 'px ' + R[0].toFixed(2) + 'px round ' + rad.toFixed(1) + 'px)');
    set(car, '--po', f4(po)); set(car, '--vo', f4(vo)); set(photo, '--pc', pc); set(film, '--vc', vc);
    set(fr, '--dim', f4(dim)); set(fr, '--fo', f4(fo)); set(fr, '--sa', f4(sa)); set(fr, '--sb', f4(sb));
    // S5: the phone comes up from below (1.16 of the scroll), lands on the foot line and settles once
    var q = eLaunch(clamp(p5 / .6, 0, 1));
    // the exit: the stage leaves straight up, its layers part (phone 1.30, frame 1.12, caption 0.88, gone by 45vh)
    var d = Math.max(0, -stTop), D = vh * .45;
    set(ph, '--pho', p5 > 0 ? '1' : '0'); set(ph, '--py', ((1 - q) * .75 * vh * 1.16 - .30 * d).toFixed(1) + 'px');
    if (q >= .999 && !landed) { landed = true; ph.classList.remove('landed'); void ph.offsetWidth; ph.classList.add('landed'); } else if (q < .98 && landed) { landed = false; ph.classList.remove('landed'); }
    set(fr, '--fy', (fy - .12 * d).toFixed(1) + 'px');
    set(caps, '--cy', (.12 * d).toFixed(1) + 'px'); set(st, '--cy', (.12 * d).toFixed(1) + 'px'); set(caps, '--co', f4(1 - clamp((d - D * .7) / (D * .3), 0, 1)));
    // the caption for the step on screen, swapped in time
    var n = rr.top > vh * .75 ? -1 : b < 40 + 80 * .62 ? 0 : b < 200 ? 1 : 2;
    if (n !== step) { step = n; cap.forEach(function (c, i) { c.classList.toggle('on', i === n); }); }
    // the film plays by itself once the box is fully open; while it is carried it waits on its start frame
    var seen = rr.top < vh && rr.bottom > 0;
    st.classList.toggle('g3-fa', open && vo > .5 && seen); pp.tabIndex = open && vo > .5 && seen ? 0 : -1;
    if (open && vo > 0 && seen) { if (!user && film.paused) play(); atStart = false; }
    else if (!open || vo <= 0 || !seen) { if (!film.paused) film.pause(); if (vo === 0 && p4 === 0 && !atStart) { user = false; seekStart(); } /* only while nobody sees it */ }
  }
  function req() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { setLive(); G = null; req(); });
  addEventListener('load', function () { G = null; req(); });
  if (window.ResizeObserver) new ResizeObserver(function () { G = null; req(); }).observe(document.body);
  req();
})();
</script>
