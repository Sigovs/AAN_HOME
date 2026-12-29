/* Pagani of Miami, case page driver (2026-12-28, Round 2). Vanilla, one rAF loop on scroll that writes CSS variables; CSS draws.
   html.pg-anim: script on, motion allowed (timed entrances, 04's held stops). html.pg-mo: also >= 992 px wide (the two scroll
   moves: the hero frame grows to the full width under our header; in 05 the Utopia's desktop picture, whole, sits in a box that
   narrows to a phone and becomes the phone's own picture).
   Films: loaded near the screen, played only on it (never under reduced motion, where a click plays); a click or Enter/Space
   pauses or plays one. Every section fades out at our header's line (--st). Lenis is built by fx/mobile-chrome.js. */
(function () {
  'use strict';
  var root = document.documentElement, RM = root.classList.contains('rm');
  var desk = matchMedia('(min-width: 992px)'), phone = matchMedia('(max-width: 600px)'), upright = matchMedia('(max-width: 600px), (max-width: 991px) and (orientation: portrait)');
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  function bez(x1, y1, x2, y2) { return function (t) { if (t <= 0) return 0; if (t >= 1) return 1; var u = t; for (var i = 0; i < 8; i++) { var xu = 3 * x1 * u * (1 - u) * (1 - u) + 3 * x2 * u * u * (1 - u) + u * u * u - t, d = 3 * x1 * (1 - u) * (1 - u) + 6 * (x2 - x1) * u * (1 - u) + 3 * (1 - x2) * u * u; if (Math.abs(d) < 1e-6) break; u = clamp(u - xu / d, 0, 1); } return 3 * y1 * u * (1 - u) * (1 - u) + 3 * y2 * u * u * (1 - u) + u * u * u; }; }
  var eShift = bez(.76, 0, .24, 1), eIO = bez(.45, 0, .2, 1);
  var set = function (el, k, v) { if (!el) return; el.__v = el.__v || {}; if (el.__v[k] === v) return; el.__v[k] = v; el.style.setProperty(k, v); };
  var play = function (v) { var r = v.play(); if (r && r.catch) r.catch(function () {}); };
  if (!RM) root.classList.add('pg-anim');
  function setMo() { root.classList.toggle('pg-mo', desk.matches && !RM); }
  setMo();

  /* ---------- our header's line and the footer's height ---------- */
  var mast = $('.mast'), foot = $('.foot'), HDR = 64;
  function chrome() {
    HDR = mast ? Math.round(mast.getBoundingClientRect().height) : 64;
    root.style.setProperty('--hdr', HDR + 'px');
    if (foot) root.style.setProperty('--foot-h', foot.offsetHeight + 'px');
  }
  chrome();

  /* ---------- films ---------- */
  var films = $$('video[data-film]');
  function src(v) { return phone.matches && v.dataset.srcM ? v.dataset.srcM : v.dataset.src; }
  function load(v) { if (!v.__src) { v.__src = src(v); v.src = v.__src; v.preload = 'auto'; } }
  films.forEach(function (v) {
    if (phone.matches && v.dataset.posterM) v.poster = v.dataset.posterM;
    if (v.hasAttribute('data-bg')) return;
    var toggle = function () { load(v); v.__user = true; if (v.paused) { v.__userPlay = true; play(v); } else { v.__userPlay = false; v.pause(); } };
    v.addEventListener('click', toggle);
    v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });
  var near = null;
  if ('IntersectionObserver' in window) {
    near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { (e.target.__near || load)(e.target); near.unobserve(e.target); } }); }, { rootMargin: '150% 0px' });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target; v.__on = e.isIntersecting;
        if ((v.hasAttribute('data-sigfilm') || v.closest('[data-side]')) && root.classList.contains('pg-mo')) return;   // 05's films obey the stage
        if (e.isIntersecting) { if (!RM && !(v.__user && !v.__userPlay)) play(v); }
        else if (!v.paused) v.pause();
      });
    }, { threshold: .25 });
    films.forEach(function (v) { near.observe(v); seen.observe(v); });
  } else films.forEach(load);

  /* ---------- timed entrances, once ---------- */
  var gcFilm = $('.pg-gc-film');
  if (!RM && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
    $$('[data-say], [data-win]').concat(gcFilm ? [gcFilm] : []).forEach(function (el) { io.observe(el); });
    // the hero: after its poster is decoded (or 1.2 s at most)
    var hv = $('.pg-hero-fr video'), go = function () { if (!root.classList.contains('pg-in')) requestAnimationFrame(function () { root.classList.add('pg-in'); setTimeout(function () { root.classList.add('pg-done'); }, 1600); }); };
    var img = new Image(); img.onload = img.onerror = go; img.src = hv.poster; setTimeout(go, 1200);
  } else { root.classList.add('pg-in', 'pg-done'); $$('[data-say], [data-win]').forEach(function (el) { el.classList.add('in'); }); if (gcFilm) gcFilm.classList.add('in'); }

  /* ---------- 04: four held stops; crossing one plays the site's own wipe in time (backwards when going back) ---------- */
  var gc = null;
  if (!RM && gcFilm) {
    var holds = $$('[data-gch]', gcFilm), NAMES = ['Codalunga Speedster', 'Huayra Codalunga', 'Huayra Epitome', 'Huayra Tricolore'];
    var mkT = function (i, rev) {
      var base = (upright.matches ? 'gcm' : 'gc'), v = document.createElement('video');
      v.className = 'pg-gc-v pg-gc-t'; v.muted = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-hidden', 'true');
      v.dataset.u = 'media/case/pagani-of-miami/' + base + '-t' + i + (rev ? 'r' : '') + '.mp4?v=3'; gcFilm.appendChild(v); return v;
    };
    $('[data-gct]', gcFilm).remove();
    gc = { run: $('.pg-gc-run'), holds: holds, fwd: [0, 1, 2].map(function (i) { return mkT(i, false); }), rev: [0, 1, 2].map(function (i) { return mkT(i, true); }),
      shown: 0, busy: false, on: false, name: $('[data-gcname]'), n: $('[data-gcn]') };
    holds.forEach(function (v) { if (upright.matches && v.dataset.posterM) v.poster = v.dataset.posterM; });
    holds[0].classList.add('is-on');
    gcFilm.__near = function () {
      holds.forEach(function (v) { v.src = upright.matches ? v.dataset.srcM : v.dataset.src; v.preload = 'auto'; });
      gc.fwd.concat(gc.rev).forEach(function (v) { v.src = v.dataset.u; v.preload = 'auto'; });
    };
    if (near) near.observe(gcFilm); else gcFilm.__near();
    var gcSeen = new IntersectionObserver(function (es) { gc.on = es[0].isIntersecting; var h = holds[gc.shown]; if (gc.on && !gc.busy) play(h); else if (!gc.on) holds.forEach(function (v) { v.pause(); }); }, { threshold: .1 });
    gcSeen.observe(gcFilm);
  }
  function gcLabel(i) { if (gc.name) gc.name.textContent = NAMES[i]; if (gc.n) gc.n.textContent = String(i + 1); }
  function gcShow(i) {   // a hold, from its first frame
    var h = gc.holds[i];
    gc.holds.forEach(function (v, k) { if (k !== i) { v.classList.remove('is-on'); v.pause(); } });
    h.classList.add('is-on'); try { h.currentTime = 0; } catch (e) {}
    if (gc.on) play(h);
    gc.shown = i; gcLabel(i);
  }
  function gcGo(want) {
    if (gc.busy || want === gc.shown) return;
    var from = gc.shown, d = want - from;
    if (Math.abs(d) !== 1 || !gc.on) { gcShow(want); return; }
    var t = d > 0 ? gc.fwd[from] : gc.rev[want];
    if (!(t.readyState >= 2)) { gcShow(want); return; }
    gc.busy = true; gcLabel(want);
    try { t.currentTime = 0; } catch (e) {}
    var shown = false, done = function () {
      t.removeEventListener('ended', done); clearTimeout(t.__guard);
      gcShow(want); requestAnimationFrame(function () { t.classList.remove('is-on'); t.pause(); gc.busy = false; req(); });
    };
    t.addEventListener('playing', function onp() { t.removeEventListener('playing', onp); if (shown) return; shown = true; t.classList.add('is-on'); }, { once: true });
    t.addEventListener('ended', done);
    t.__guard = setTimeout(done, 3200);
    play(t);
  }

  /* ---------- the scroll driver ---------- */
  var secs = $$('.pg-sec');
  var heroRun = $('.pg-hero-run'), heroFr = $('.pg-hero-fr'), parts = $$('.pg-hero-words [data-part]');
  var ixLinks = $$('.pg-ix a'), chs = ixLinks.map(function (a) { return document.getElementById(a.dataset.ix); });
  var phRun = $('.pg-ph-run'), stage = $('.pg-ph-stage'), sig = $('[data-sig]'), desk = $('.pg-ph-desk'), sigFilm = $('[data-sigfilm]'), sides = $$('.pg-phone[data-side]');
  var G = null, raf = 0;
  if (sigFilm) sigFilm.addEventListener('playing', function () { if (sig.__vv) sig.classList.add('is-v'); });
  function geo() {
    var vw = root.clientWidth, vh = innerHeight;
    heroFr.style.transform = 'none';
    var r = heroFr.getBoundingClientRect(), st = heroFr.parentElement.getBoundingClientRect();
    heroFr.style.transform = '';
    // grown: the recording whole under our header, as wide as the screen allows (min(100vw, (100svh - header) x 1.6)), ink beside it
    var fw = r.width, fh = r.height, fcx = r.left + fw / 2, fcy = r.top - st.top + fh / 2, sc = Math.min(vw, (vh - HDR) * 1.6) / fw;
    G = { vw: vw, vh: vh, sc: sc, tx: vw / 2 - fcx, ty: HDR - (fcy - fh * sc / 2), sw: stage ? stage.clientWidth : 0, sh: stage ? stage.clientHeight : 0,
      rest: parts.map(function (p) { p.style.translate = '0 0'; var t = p.getBoundingClientRect().top - st.top; p.style.translate = ''; return t; }) };
  }
  function tick() {
    raf = 0; if (!G) geo();
    var vh = G.vh, mo = root.classList.contains('pg-mo');
    // every section fades out at our header's line
    secs.forEach(function (s) { var r = s.getBoundingClientRect(); set(s, '--st', (r.top < vh && r.bottom > 0 ? Math.round(r.top) : 4000) + 'px'); });
    // 00: the grow over the first 100vh of the run; the words leave straight up first, each gone before it reaches the header's line
    if (mo) {
      var y = -heroRun.getBoundingClientRect().top, g = eShift(clamp(y / vh, 0, 1));
      set(heroFr, '--sc', (1 + (G.sc - 1) * g).toFixed(4)); set(heroFr, '--tx', (G.tx * g).toFixed(1) + 'px'); set(heroFr, '--ty', (G.ty * g).toFixed(1) + 'px');
      set(heroFr, '--hl', (1 - clamp(g * 3, 0, 1)).toFixed(3));
      var d = Math.max(0, y);
      parts.forEach(function (p, i) {
        var k = [1.35, 1.15, 1.0][i] || 1, dy = d * k * .9, room = Math.max(24, G.rest[i] - HDR);
        set(p, '--wy', (-dy).toFixed(1) + 'px'); set(p, '--wo', clamp(1 - dy / (room * .85), 0, 1).toFixed(3));
      });
    }
    // the chapter index: the last chapter whose top has passed 40% of the screen
    var on = -1; chs.forEach(function (c, i) { if (c && c.getBoundingClientRect().top < vh * .4) on = i; });
    ixLinks.forEach(function (a, i) { var is = i === on; if (a.__on !== is) { a.__on = is; a.classList.toggle('is-on', is); if (is) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); } });
    // 04: which stop the scroll is on
    if (gc && gc.run.offsetHeight) {
      var gr = gc.run.getBoundingClientRect(), gL = gc.run.offsetHeight - vh, gp = clamp(-gr.top / gL, 0, .9999);
      gcGo(Math.floor(gp * 4));
    }
    // 05: two frames, never one morphing box. Every picture fills its own frame whole at every moment (no bars, no crop).
    //   .00-.08 the desktop frame at the shared width (--F)
    //   .08-.30 it steps down to the phone's height and aside; then the phone frame rises beside it (.26-.42), one foot line
    //   .42-.54 the two pictures side by side
    //   .54-.62 the desktop leaves to the left; only then (.60-.74) the phone moves to the centre and grows to its final height
    //   .70-.86 the two side phones join on the same top and foot lines; then the recordings play
    if (mo && phRun && sig) {
      var pr = phRun.getBoundingClientRect(), L = phRun.offsetHeight - vh, p = clamp(-pr.top / L, 0, 1);
      var sw = G.sw, sh = G.sh, gap = 32, R = 390 / 844;
      var hEnd = Math.min(vh * .72, sh), wEnd = hEnd * R;
      if (3 * wEnd + 2 * gap > sw) { wEnd = (sw - 2 * gap) / 3; hEnd = wEnd / R; }
      var w0 = Math.min(sw, sh * 1.6), h0 = w0 / 1.6;   // the shared frame width (--F)
      var hp = Math.min(hEnd, (sw - gap) / (1.6 + R)), dwp = hp * 1.6, wp = hp * R;   // the pair: desktop + phone at one height
      var foot = hEnd / 2;                                                            // the shared foot line, from the stage centre
      var pairL = -(dwp + gap + wp) / 2;
      var dxp = pairL + dwp / 2, pxp = pairL + dwp + gap + wp / 2;                    // pair centres
      // desktop
      var a1 = eIO(clamp((p - .08) / .22, 0, 1)), a3 = eIO(clamp((p - .54) / .08, 0, 1));
      var dh = h0 + (hp - h0) * a1, dw = dh * 1.6;
      var dfoot = h0 / 2 + (foot - h0 / 2) * a1;
      var lm = stage.getBoundingClientRect().left + sw / 2 + pairL;                    // the pair's left edge on screen
      var dx = dxp * a1 - Math.max(0, Math.min(96, lm - 16)) * a3;                    // leaves left, never past the screen edge
      set(desk, '--w', dw.toFixed(1) + 'px'); set(desk, '--h', dh.toFixed(1) + 'px');
      set(desk, '--x', dx.toFixed(1) + 'px'); set(desk, '--y', (dfoot - dh / 2).toFixed(1) + 'px'); set(desk, '--o', (1 - a3).toFixed(3));
      desk.style.visibility = a3 >= 1 ? 'hidden' : '';
      // the phone
      var a2 = eIO(clamp((p - .26) / .16, 0, 1)), a4 = eIO(clamp((p - .60) / .14, 0, 1));
      var ph = hp + (hEnd - hp) * a4, pw = ph * R, px = pxp * (1 - a4);
      set(sig, '--w', pw.toFixed(1) + 'px'); set(sig, '--h', ph.toFixed(1) + 'px');
      set(sig, '--x', px.toFixed(1) + 'px'); set(sig, '--y', (foot - ph / 2 + 56 * (1 - a2)).toFixed(1) + 'px'); set(sig, '--o', a2.toFixed(3));
      // settled: the recording takes over from its own first frame (the photograph is that frame), then plays
      var v = p >= .76;
      if (sig.__vv !== v) {
        sig.__vv = v;
        if (v) { load(sigFilm); try { sigFilm.currentTime = 0; } catch (e) {} play(sigFilm); }
        else { sig.classList.remove('is-v'); sigFilm.pause(); }
      }
      // the two side screens arrive at the same size on the same top and foot lines; they start no further out than the free margin
      var s = eIO(clamp((p - .70) / .16, 0, 1)), off = wEnd + gap, free = Math.max(0, (sw - (3 * wEnd + 2 * gap)) / 2), from = Math.min(56, free);
      sides.forEach(function (el, i) { var dir = i === 0 ? -1 : 1; set(el, '--w', wEnd.toFixed(1) + 'px'); set(el, '--h', hEnd.toFixed(1) + 'px'); set(el, '--x', (dir * (off + from * (1 - s))).toFixed(1) + 'px'); set(el, '--y', (foot - hEnd / 2).toFixed(1) + 'px'); set(el, '--o', s.toFixed(3)); });
      var all = s >= 1 && pr.bottom > 0 && pr.top < vh;
      sides.forEach(function (el) { var fv = $('video', el); if (all) { if (fv.paused) { load(fv); play(fv); } } else if (!fv.paused) fv.pause(); });
    }
  }
  function req() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { setMo(); chrome(); G = null; req(); });
  addEventListener('load', function () { chrome(); G = null; req(); });
  if (window.ResizeObserver) new ResizeObserver(function () { G = null; req(); }).observe(document.body);
  req();
})();
