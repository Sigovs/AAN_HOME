<script>
/* G 04-08, rounds 2 + 3 (PLAN-finish-2.md R1, Round 3 amendment): ONE held stage cut by the wheel. Every chapter has a fixed scroll distance per
   change (the gear, x0.75 below 992 px); a change is a straight cut to stills that are already decoded (img.decode() first,
   so a cut never shows a blank). Any cut fires at most 3 times a second (WCAG 2.3.1): a faster wheel jumps straight to the
   state it asks for once the 333 ms have passed, never through the ones between, so a flick shows no strobe.
   07's chase is the one moving picture: it starts at 0 on its cut, plays once to its last frame and holds it, and plays
   only while it is the state on screen.
   Also here: the phone masks under the fixed header (the finish and 02) and 02's phone window (2.5x). */
(function () {
  'use strict';
  var root = document.documentElement, RM = root.classList.contains('rm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var NARROW = matchMedia('(max-width: 991px)'), SQ = matchMedia('(max-width: 600px)'), TINY = matchMedia('(max-width: 399px)');
  // DNA79: under reduced motion nothing is hidden. The parts that only exist for motion (the opening's timer line, its
  // second line that replaces the name as the doors open, 03's scroll stage) are not made at all, so the still page is whole.
  if (RM) $$('.gx-kt, .gx-top2, .g3-run').forEach(function (n) { n.parentNode.removeChild(n); });
  function set(el, k, v) { if (el.__c === undefined) el.__c = {}; if (el.__c[k] !== v) { el.__c[k] = v; el.style.setProperty(k, v); } }
  function tf(el, v) { if (el.__tf !== v) { el.__tf = v; el.style.transform = v; } }

  var fin = $('.gfin'), run = fin && $('.gfin-run', fin), FC = {};
  if (fin) $$('.fc', fin).forEach(function (f) { FC[f.getAttribute('data-ch')] = f; });
  var foot = fin && $('.f8-ft', fin), after = fin && $('.gfin-after', fin), w8 = fin && $('.f8-w', fin);
  var band = fin && $('.f7-b', fin), vid = band && $('.f7-v', band), pp = band && $('.f7-pp', band);
  var STAGE = !!fin && !RM;
  if (STAGE) root.classList.add('gfin-on');

  // ---------- which file each still wants at this width (07: square crops up to 600 px; 08: the phone captures below 992 px)
  function want(im) { return (NARROW.matches && (im.getAttribute('data-src-s') || im.getAttribute('data-src-m'))) || im.getAttribute('data-src') || im.getAttribute('src'); }
  function ensure(im) {
    if (im.tagName === 'PICTURE') im = im.querySelector('img');
    if (!im || im.tagName !== 'IMG') return true;
    if (NARROW.matches && im.classList.contains('f7-ns')) return true;   // 07's build stills the 9:16 crops leave out
    var w = want(im);
    if (im.__w !== w) { im.__w = w; im.__ok = 0; if (im.getAttribute('src') !== w) im.src = w; im.loading = 'eager';
      var done = function () { if (im.__w === w) { im.__ok = 1; req(); } };
      if (im.decode) im.decode().then(done, done); else if (im.complete) done(); else im.addEventListener('load', done, { once: true }); }
    return !!im.__ok;
  }
  // 08's foot: in the stage on the desktop, after it below 992 px (and without the stage)
  function placeFoot() { if (!foot) return; var inStage = !NARROW.matches && !!w8; var to = inStage ? w8 : after; if (foot.parentNode !== to) to.appendChild(foot); }
  placeFoot();

  // ---------- the gears
  function rep(n, v) { var a = []; for (var i = 0; i < n; i++) a.push(v); return a; }
  var L = [], total = 0, CH = [];
  function build() {
    // R3.2 gears, px per change at 1:1 (timed at 324 px/s, the 3-a-second cap never binds); below 992 px x 0.75
    var m = NARROW.matches, k = m ? .75 : 1, sq = SQ.matches, i;
    var s6 = [], l6 = [], PG = [0, 0, 1, 1, 2, 2];
    if (m) { for (i = 0; i < 9; i++) { s6.push([i, i]); l6.push((i % 3 === 2 ? 320 : 160) * k); } }
    else for (i = 0; i < 6; i++) { s6.push([i, PG[i], PG[i]]); l6.push(160); }
    var b7 = m ? [0, 2] : [0, 1, 2, 3], s7 = b7.map(function (n) { return [n]; }).concat([[4], [5]]);
    var s5 = [[0], [1], [2], [3]];
    CH = [
      { ch: '4', slots: ['.f4-s'], st: [[0], [1], [2], [3]], len: rep(4, 520 * k) },
      { ch: '5', slots: ['.f5-wn'], st: s5, len: rep(s5.length, 260 * k) },
      { ch: '6', slots: m ? ['.f6-m', '.f6-mt .slot'] : ['.f6-t', '.f6-p', '.f6-c .slot'], st: s6, len: l6 },
      { ch: '7', slots: ['.f7-i'], st: s7, len: rep(b7.length, 110 * k).concat([940 * k, 1800 * k]), chase: b7.length + 1 },
      { ch: '8', slots: ['.f8-c'], st: [[0], [1], [2], [3], [4]], len: rep(5, 260 * k) }
    ];
    L = []; total = 0;
    CH.forEach(function (c, ci) {
      var f = FC[c.ch]; c.el = f; c.sl = c.slots.map(function (s) { return [].slice.call($(s, f).children); });
      c.st.forEach(function (st, si) { L.push({ c: ci, s: si, a: total, b: total + c.len[si] }); total += c.len[si]; });
    });
    set(fin, '--run', Math.round(total) + 'px');
    fin.__L = L.map(function (e) { return [CH[e.c].ch, e.s, e.a, e.b]; });   // read by the QA scripts
  }
  function ready(i) { var e = L[i], c = CH[e.c], ok = true; c.st[e.s].forEach(function (k, j) { var el = c.sl[j][k]; if (el && !ensure(el)) ok = false; }); return ok; }
  function preload(ci) { for (var j = Math.max(0, ci - 1); j <= Math.min(CH.length - 1, ci + 2); j++) CH[j].sl.forEach(function (a) { a.forEach(ensure); });
    if (vid && ci >= 1 && ci <= 4) { var w = (NARROW.matches && vid.getAttribute('data-v-s')) || vid.getAttribute('data-v'); if (vid.__w !== w) { vid.__w = w; vid.src = w; vid.preload = 'auto'; } } }

  // ---------- 07's chase: plays only while it is the state on screen; a click on the band (or the focus-only button) pauses it
  var chase = false;
  function play() { if (!vid || vid.__user) return; if (!vid.__w) preload(3); var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
  function label() { if (!pp) return; var on = vid && !vid.paused && !vid.ended; pp.textContent = on ? 'Pause the film' : 'Play the film'; pp.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' the XX Programme film'); }
  if (vid) {
    vid.addEventListener('playing', function () { if (chase || RM) band.classList.add('vp'); label(); });
    vid.addEventListener('ended', label);
    vid.addEventListener('pause', label);
    var toggle = function (e) { if (e) e.stopPropagation(); if (!chase && !RM) return;
      if (vid.paused) { vid.__user = 0; if (vid.ended) try { vid.currentTime = 0; } catch (x) {} if (!vid.__w) { vid.__w = (NARROW.matches && vid.getAttribute('data-v-s')) || vid.getAttribute('data-v'); vid.src = vid.__w; } var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
      else { vid.__user = 1; vid.pause(); } };
    band.addEventListener('click', toggle); pp.addEventListener('click', toggle); label();
  }
  function words(fc, on) { $$('.fw', fc).forEach(function (w) { if (!on) { w.classList.remove('in'); return; } w.classList.remove('in'); void w.offsetWidth; w.classList.add('in'); }); }

  // ---------- 08's pointer: the buyer's ring travels to the row each state is about (its place is in the capture's CSS px)
  var rg = fin && $('.f8-ring', fin), cc8 = fin && $('.f8-c', fin);
  function ring(el) {
    if (!rg || !el) return; var im = el.tagName === 'PICTURE' ? el.querySelector('img') : el;
    var d = (NARROW.matches ? im.getAttribute('data-ring-m') : im.getAttribute('data-ring')) || ''; d = d.split(',').map(Number);
    var nw = NARROW.matches ? 390 : 1000, nh = NARROW.matches ? 520 : 900, bw = cc8.offsetWidth, bh = cc8.offsetHeight;
    var s = Math.min(bw / nw, bh / nh), ox = cc8.offsetLeft + (bw - nw * s) / 2, oy = cc8.offsetTop;
    // between the date and the name the ring keeps clear of both: its size is the gap less 6 px a side (44 px at most)
    var dm = d[2] ? Math.max(28, Math.min(44, d[2] * s - 12)) : 44; rg.style.width = rg.style.height = dm + 'px'; rg.style.margin = (22 - dm / 2) + 'px 0 0 ' + (22 - dm / 2) + 'px';
    rg.style.transform = 'translate3d(' + (ox + d[0] * s).toFixed(1) + 'px,' + (oy + d[1] * s).toFixed(1) + 'px,0)';
  }
  // ---------- apply a state: chapter cut in place, then one still per slot
  var C = -1, last = 0, wait = 0;
  function apply(i) {
    var e = L[i], c = CH[e.c], p = C >= 0 ? L[C] : null, pc = p ? CH[p.c] : null;
    if (!p || p.c !== e.c) {
      if (pc) pc.el.classList.remove('on');
      c.el.classList.add('on');
      words(c.el, true);
    }
    c.st[e.s].forEach(function (k, j) { c.sl[j].forEach(function (el, n) { el.classList.toggle('on', n === k); }); });
    if (c.win) c.el.classList.toggle('m-win', !!c.win[e.s]); else c.el.classList.remove('m-win');
    var now7 = c.ch === '7' && e.s === c.chase;
    if (now7 && !chase) { chase = true; FC['7'].classList.add('chase'); if (vid) { vid.__user = 0; try { vid.currentTime = 0; } catch (x) {} play(); } }
    else if (!now7 && chase) { chase = false; FC['7'].classList.remove('chase'); if (vid) { vid.pause(); band.classList.remove('vp'); } }
    if (c.ch === '8') ring(c.sl[0][c.st[e.s][0]]);
    C = i; last = performance.now();
  }
  function stage(force) {
    var vh = innerHeight, r = run.getBoundingClientRect();
    if (!force && (r.top > vh * 3 || r.bottom < -vh)) { if (chase && vid && !vid.paused) vid.pause(); return; }
    var top = NARROW.matches ? (parseFloat(getComputedStyle($('.gfin-st', fin)).top) || 0) : 0, p = top - r.top, T = 0;
    for (var i = 0; i < L.length; i++) { T = i; if (p < L[i].b) break; }
    preload(L[T].c);
    if (T === C) { if (chase && vid && vid.paused && !vid.ended && !vid.__user && r.bottom > 0) play(); return; }
    if (force || C < 0) { ready(T); apply(T); return; }      // the first state (and after a resize) is shown at once
    if (!ready(T)) return;                                   // ensure() re-ticks when its decode lands
    var dt = performance.now() - last;
    if (C >= 0 && dt < 333) { if (!wait) wait = setTimeout(function () { wait = 0; req(); }, 334 - dt); return; }
    apply(T);
  }

  // ---------- below 992 px the header is fixed with no plate: the finish and 02 fade out under its foot line
  var mq = NARROW, mcols = [fin, $('.g2')].filter(Boolean), mast = $('.mast');
  function masks() { if (!mq.matches) return; var mr = mast && $('.mast-row', mast), hb = mr ? mr.getBoundingClientRect().bottom : 64;
    mcols.forEach(function (c) { var r = c.getBoundingClientRect(), v = (r.top < hb + 24 && r.bottom > 0) ? (hb - r.top) + 'px' : '-100px'; set(c, '--mt', v); }); }

  // ---------- 02 on the phone: the long capture runs in a window under the header at 2.5x the scroll
  var g2 = $('.g2'), mrun = g2 && $('.g2-mrun', g2), mst = mrun && $('.g2-mst', mrun), flat = mst && $('.g2-flat', mst), phq = matchMedia('(max-width: 767px)');
  function phone2() {
    if (!flat) return; var on = phq.matches && !RM;
    root.classList.toggle('g2-run', on);
    if (!on) { tf(flat, ''); mrun.style.height = ''; return; }
    var wh = mst.offsetHeight, fh = flat.offsetHeight, travel = Math.max(0, fh - wh), runH = Math.round(wh + travel / 2.5);
    if (mrun.__h !== runH) { mrun.__h = runH; mrun.style.height = runH + 'px'; }
    var r = mrun.getBoundingClientRect(), top = parseFloat(getComputedStyle(mst).top) || 0, p = clamp((top - r.top) / Math.max(1, runH - wh), 0, 1);
    tf(flat, 'translate3d(0,' + (-p * travel).toFixed(1) + 'px,0)');
  }

  // the paint's name keeps the width of the longest name without a hidden copy lying under it
  var pz = $('.gx-pz');
  if (pz) (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { var w = pz.offsetWidth; if (w) { pz.parentNode.style.minWidth = w + 'px'; pz.style.display = 'none'; } });

  // ---------- 03 on the phone: a step the next one has slid over hides its caption (the cover is opaque, but its words
  // would still sit under the next step's)
  var g3s = $$('.g3-flat > .g3-s'), ph3 = matchMedia('(max-width: 600px)');
  function cover3() { for (var i = 0; i < g3s.length; i++) { var cap = $('.g3-cap', g3s[i]); if (!cap) continue;
    var nx = g3s[i + 1], hide = !!(ph3.matches && !RM && nx && nx.getBoundingClientRect().top < cap.getBoundingClientRect().bottom + 8);
    if (cap.__h !== hide) { cap.__h = hide; cap.style.visibility = hide ? 'hidden' : ''; } } }

  var raf = 0;
  function tick() { raf = 0; if (STAGE) stage(); masks(); phone2(); cover3(); }
  function req() { if (!raf) raf = requestAnimationFrame(tick); }
  var mode = '';
  function remode() { var m = (NARROW.matches ? 'n' : 'd') + (SQ.matches ? 's' : '') + (TINY.matches ? 't' : ''); placeFoot(); if (m === mode) return; mode = m;
    if (STAGE) { var keep = C >= 0 ? L[C] : null; build(); if (keep) { CH.forEach(function (c) { c.el.classList.remove('on'); }); C = -1; chase = false; FC['7'].classList.remove('chase'); if (vid) { vid.pause(); band.classList.remove('vp'); } } stage(true); }
    else $$('img[data-src-m], img[data-src-s]', fin || document).forEach(function (im) { if (im.classList.contains('fk')) { var w = want(im); if (im.getAttribute('src') !== w) im.src = w; } }); }
  remode();
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { remode(); if (C >= 0 && CH[L[C].c].ch === '8') ring(CH[L[C].c].sl[0][CH[L[C].c].st[L[C].s][0]]); req(); });
  addEventListener('load', req);
  if (flat) $$('img', flat).forEach(function (im) { if (phq.matches && !RM) im.loading = 'eager'; im.addEventListener('load', req); });
  req();
})();
</script>
