/* Ferrari Genuine Store, case page, round 2 (plan: portfolio/_src/fgs/PLAN.md, "Round 2").
   Pinned runs whose states are TRIGGERED at scroll stops (a timed change, never scrubbed); the table of 02 laid out from
   objects.json at one scale; films that play only on screen. Lenis comes from fx/mobile-chrome.js. */
(function () {
  'use strict';
  var root = document.documentElement;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var desk = matchMedia('(min-width: 992px)');
  root.classList.add('fg-js');
  if (!RM) root.classList.add('fg-anim', 'fg-mo');
  var MO = !RM;
  var MEDIA = 'media/case/ferrari-genuine-store/';

  /* ---------- our header's line ---------- */
  var mast = $('.mast'), HDR = 64;
  function chrome() {
    HDR = mast ? Math.round(mast.getBoundingClientRect().height) : 64;
    root.style.setProperty('--hdr', HDR + 'px');
    if (typeof fit === 'function') fit();
  }
  var SVH = function () { return innerHeight / 100; };

  /* ---------- below 992 the pinned 00 and 01 fit one screen: the store's picture gives way, never the words ---------- */
  function fit() {
    var ph = innerWidth <= 960, c0c = $('.c0-case'), c1w = $('.c1-words');
    if (c0c) {
      if (ph && MO) {
        var avail = innerHeight - 24 - (HDR + 64) - c0c.offsetHeight;
        root.style.setProperty('--c0img', Math.max(180, Math.min(innerWidth * .75, avail)).toFixed(0) + 'px');
      } else root.style.removeProperty('--c0img');
    }
    if (c1w) {
      if (innerWidth < 992 && MO) root.style.setProperty('--c1w', c1w.offsetHeight + 'px'); else root.style.removeProperty('--c1w');
    }
  }

  /* ---------- runs ---------- */
  var runs = {};
  $$('[data-run]').forEach(function (r) { r.style.setProperty('--len', r.dataset.len); runs[r.dataset.run] = r; });
  function runD(r) { return -r.getBoundingClientRect().top / SVH(); }           // scrolled into the run, in svh
  function scrollToRun(r, at) {
    var y = scrollY + r.getBoundingClientRect().top + at * SVH();
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 }); else scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
  }

  /* ---------- films: only on screen; a click pauses, a second click plays ---------- */
  $$('video[data-film]').forEach(function (v) {
    if (v.hasAttribute('data-desk') && !desk.matches) return;
    v.__user = false;
    v.addEventListener('click', function () { if (v.paused) { v.__user = false; v.play().catch(function () {}); } else { v.__user = true; v.pause(); } });
    v.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); v.click(); } });
    if (RM) return;   // reduced motion: posters only
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { if (!v.src) { v.src = v.dataset.src; v.preload = 'auto'; } if (!v.__user) v.play().catch(function () {}); }
        else v.pause();
      });
    }, { threshold: .25 }).observe(v);
  });

  /* ---------- words: in from their side, out the way they came ---------- */
  var says = $$('[data-say]');
  if (MO && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('in', e.isIntersecting); }); },
      { rootMargin: '-' + (HDR + 8) + 'px 0px -8% 0px' });
    says.forEach(function (el) { io.observe(el); });
  } else says.forEach(function (el) { el.classList.add('in'); });

  /* ============================================================ 00 */
  var c0 = $('.c0');
  function tick0() { if (MO && c0) c0.classList.toggle('is-1', runD(runs.c0) > 12); }

  /* ============================================================ 02 + 03, the table (round 3: one department at a time) */
  var c2 = $('.c2'), table = $('[data-table]'), top2 = $('.c2-top'), pdp = $('[data-pdp]'), OBJ = null, title2 = $('.c2-title');
  var NAMES = {
    suspension: ['Parts', 'Front suspension corner, take-off'], duffle: ['Accessories', 'Waxed leather duffle bag'],
    pillow: ['Accessories', 'Ferrari Pillow Bag in Glossy Leather'], keyring: ['Accessories', 'Smooth Leather Keyring'],
    charm: ['Accessories', 'Leather Cap Charm with Prancing Horse'], jacket: ['Apparel', 'Quilted Hooded Down Jacket'],
    polo: ['Apparel', 'Cotton piqué polo shirt with Prancing Horse'], tshirt: ['Apparel', 'Cotton T-shirt with the Prancing Horse of Maranello'],
    cap: ['Apparel', 'Baseball cap with metal Prancing Horse'],
    taschen: ['Collectibles', 'Ferrari TASCHEN XL Edition'], yearbook: ['Collectibles', 'Ferrari 2001 Yearbook'], helmet: ['Collectibles', 'Mini Leclerc Replica 2026 helmet, 1:2 scale']
  };
  // four stops, as the store's chips work (one lit at a time). Parts has its own chapter (04, the parts desk), so its chip takes
  // the visitor there. Apparel comes last so its jacket can stay for 03. Desktop rows hold three or four objects at one scale;
  // the phone holds the stop's lead object and its companion only while the pair still draws the tallest at 40% of the screen
  // or more; otherwise the lead stands alone
  var ROW_D = { A: ['suspension', 'duffle', 'jacket', 'taschen'], C: ['duffle', 'pillow'], L: ['taschen', 'yearbook', 'helmet'], F: ['jacket', 'polo', 'tshirt'] };
  var ROW_M = { A: ['suspension', 'taschen'], C: ['pillow', 'duffle'], L: ['taschen', 'yearbook'], F: ['jacket', 'cap'] };
  var KEY_OF = ['A', 'C', 'L', 'F', 'F', 'F', 'F'];
  var TITLE_OF = ['All products', 'Accessories', 'Collectibles', 'Apparel'];
  var CHIP_OF = [1, 3, 4, 5, 5, 5, 5];
  var STATE_OF_CHIP = { 1: 0, 3: 1, 4: 2, 5: 3 };
  // states 0-3 the four stops (60 svh each), 4 the jacket's page (03), 5 Add to bag: the store's drawer, 6 closed again
  var STOPS = [0, 60, 120, 180, 245, 305, 390];
  var PDP = 4, BAG = 5;
  var its = {}, state = -1, jacketBox = null;
  var asp = function (o) { return ((o.obj[2] - o.obj[0]) * o.w) / ((o.obj[3] - o.obj[1]) * o.h); };
  // the cells of a row at scale k: each object's own width, never narrower than its name needs
  var cellsAt = function (ws, k, minc) { return ws.map(function (w, i) { return Math.max(w * k, minc[i]); }); };
  var fitK = function (ws, kCap, W, G, minc) {
    var span = function (k) { return cellsAt(ws, k, minc).reduce(function (a, b) { return a + b; }, 0) + G * (ws.length - 1); };
    if (span(kCap) <= W) return kCap;
    var lo = 0, hi = kCap; for (var i = 0; i < 40; i++) { var m = (lo + hi) / 2; if (span(m) <= W) lo = m; else hi = m; }
    return lo;
  };

  var CAPH = 0;
  function layout(again) {
    if (!OBJ || !MO || !table) return;
    if (!again) CAPH = 0;
    var ph = !desk.matches, small = innerWidth < 600, ROWS = ph ? ROW_M : ROW_D;
    var L = top2.offsetLeft, W = top2.offsetWidth, topB = top2.offsetTop + top2.offsetHeight, vh = innerHeight;
    // one gap: 32 on a phone, 64 from 768 up; a name never gets a cell narrower than 104 (phone) or 160 px
    var foot = ph ? 24 : 48, G = small ? 32 : 64, capEst = CAPH || (ph ? 40 : 44);
    // each name's cell: wide enough to set it in two lines at most (one on a wide screen), never under 96 / 160 px
    var probe = document.createElement('p'); probe.className = 'c2-cap'; probe.innerHTML = '<span class="tile__name">x</span>'; table.appendChild(probe);
    var ctx = document.createElement('canvas').getContext('2d'); ctx.font = getComputedStyle(probe.firstChild).font; probe.remove();
    var minOf = function (id) { var tw = ctx.measureText(NAMES[id][1]).width; return Math.ceil(Math.min(W * (ph ? .56 : .3), Math.max(ph ? 96 : 120, tw / 2 + (ph ? 40 : 24)))); };
    var T0 = topB + (ph ? 32 : 48), floor = vh - foot - capEst - 12, maxH = floor - T0;
    table.textContent = ''; its = {}; jacketBox = null;
    var all = [], plan = {};
    Object.keys(ROWS).forEach(function (key) {
      var ids = ROWS[key].slice();
      var calc = function () {
        var ws = ids.map(function (id) { return OBJ[id].cm * asp(OBJ[id]); }), maxCm = Math.max.apply(null, ids.map(function (id) { return OBJ[id].cm; }));
        var mc = ids.map(minOf);
        var k = fitK(ws, Math.min((ph ? .5 : .58) * vh / maxCm, maxH / maxCm), W, G, mc);
        return { ids: ids, ws: ws, k: k, h: k * maxCm, mc: mc };
      };
      var p = calc();
      // All on a narrower desktop: four would draw the tallest under 56% of the screen; the fourth (the book) gives way
      if (!ph && key === 'A' && p.h < .56 * vh) { ids.pop(); p = calc(); }
      if (ph && ids.length > 1 && p.h < .4 * vh) { ids.length = 1; p = calc(); }
      while (ids.length > 1 && p.h < .3 * vh) { ids.pop(); p = calc(); }   // a narrow window: the last object gives way before the row shrinks
      plan[key] = p;
    });
    if (ph) {
      // the phone: every stop on one floor line, the tallest row standing in the middle of the free height
      var tallest = 0; Object.keys(plan).forEach(function (key) { tallest = Math.max(tallest, plan[key].h); });
      floor = Math.round(T0 + (maxH + tallest) / 2);
    }
    Object.keys(plan).forEach(function (key) {
      var p = plan[key], cells = cellsAt(p.ws, p.k, p.mc), span = cells.reduce(function (a, b) { return a + b; }, 0) + G * (cells.length - 1);
      var x = L + (W - span) / 2;   // the row's cells centred on the column: its centre never drifts
      p.ids.forEach(function (id, i) {
        var o = OBJ[id], oh = o.cm * p.k, ow = p.ws[i] * p.k, ih = oh / (o.obj[3] - o.obj[1]), iw = ih * o.w / o.h;
        var left = x + (cells[i] - ow) / 2;
        var it = document.createElement('div'); it.className = 'c2-it';
        it.style.cssText = 'left:' + left.toFixed(1) + 'px;top:' + (floor - oh).toFixed(1) + 'px;width:' + ow.toFixed(1) + 'px;height:' + oh.toFixed(1) + 'px';
        it.style.setProperty('--i', i);
        var sh = document.createElement('div'); sh.className = 'c2-sh'; it.appendChild(sh);
        var b = document.createElement('div'); b.className = 'c2-ob';
        b.style.cssText = 'left:' + (-o.obj[0] * iw).toFixed(1) + 'px;top:' + (-o.obj[1] * ih).toFixed(1) + 'px;width:' + iw.toFixed(1) + 'px;height:' + ih.toFixed(1) + 'px';
        var im = new Image(); im.src = MEDIA + 'g-obj/' + id + '.webp?v=4'; im.alt = ''; im.decoding = 'async'; b.appendChild(im); it.appendChild(b);
        var c = document.createElement('p'); c.className = 'c2-cap';
        var nm = NAMES[id];
        c.innerHTML = (key === 'A' && !ph ? '<span class="tile__cat">' + nm[0] + '</span>' : '') + '<span class="tile__name">' + nm[1] + '</span>';
        // the name takes its cell, centred under its object
        c.style.left = (x - left).toFixed(1) + 'px'; c.style.width = cells[i].toFixed(1) + 'px';
        it.appendChild(c);
        table.appendChild(it); its[key + ':' + id] = it; all.push(it);
        if (key === 'F' && id === 'jacket') { jacketBox = { l: left, r: left + ow, t: floor - oh, b: floor }; it.classList.add('is-jk'); }
        x += cells[i] + G;
      });
    });
    var capH = 0; all.forEach(function (it) { capH = Math.max(capH, it.querySelector('.c2-cap').offsetHeight); });
    if (!again && Math.abs(capH - capEst) > 1) { CAPH = capH; return layout(true); }
    // 03: the buy column beside the jacket (desktop, as before) or the store's phone product page (phone)
    var lb3 = $('.c2-lb--3'), pi = pdp ? pdp.querySelector('.pdp__info') : null;
    if (pdp && jacketBox) {
      var jit = its['F:jacket'];
      if (!ph) {
        var pl = Math.max(jacketBox.r + 64, L + W * .5), pw = Math.min(520, L + W - pl);
        if (lb3) lb3.style.maxWidth = Math.max(280, Math.min(pl - L - 48, innerWidth - 480 - L - 48)) + 'px';
        var top = HDR + 48;
        if (lb3) top = Math.max(top, top2.offsetTop + lb3.offsetTop + lb3.offsetHeight + 32);
        if (lb3 && pl > L + lb3.offsetWidth + 32) top = HDR + 48;
        pdp.style.cssText = 'left:' + pl + 'px;width:' + pw + 'px;top:' + top + 'px;bottom:48px;display:flex;align-items:center';
        pdp.classList.remove('is-short', 'is-shorter');
        var room = vh - 48 - top;
        if (pi && pi.offsetHeight > room) pdp.classList.add('is-short');
        if (pi && pi.offsetHeight > room) pdp.classList.add('is-shorter');
        if (pi && pi.offsetHeight > room) pdp.style.alignItems = 'flex-start';
        jit.style.removeProperty('--jx'); jit.style.removeProperty('--jy'); jit.style.removeProperty('--js');
        if (pi) pi.style.cssText = '';
      } else {
        // phone: our line, then the store's product page: the jacket, its name, Add to bag at the thumb
        if (lb3) lb3.style.maxWidth = '';
        var t0 = top2.offsetTop + (lb3 ? lb3.offsetTop + lb3.offsetHeight : 0) + 24;
        pdp.style.cssText = 'left:' + L + 'px;width:' + W + 'px;top:0;bottom:0';
        var infoH = pi ? pi.offsetHeight : 64, bar = 56;
        var jw = jacketBox.r - jacketBox.l, jh = jacketBox.b - jacketBox.t;
        var room2 = vh - 24 - bar - 24 - infoH - 16 - t0, sc = Math.min(2.2, room2 / jh);
        var tl = L + (W - jw * sc) / 2;
        jit.style.setProperty('--jx', (tl - jacketBox.l).toFixed(1) + 'px');
        jit.style.setProperty('--jy', (t0 - jacketBox.t).toFixed(1) + 'px');
        jit.style.setProperty('--js', sc.toFixed(4));
        if (pi) { pi.style.position = 'absolute'; pi.style.left = '0'; pi.style.right = '0'; pi.style.top = (t0 + jh * sc + 16) + 'px'; }
      }
    }
    var s = state; state = -1; apply(s < 0 ? stateAt() : s, true);
  }

  function stateAt() {
    var d = runD(runs.c2), s = 0;
    for (var i = 0; i < STOPS.length; i++) if (d >= STOPS[i]) s = i;
    return s;
  }
  var pressT = 0, titleT = 0;
  function apply(s, instant) {
    if (s === state || !OBJ) return;
    var prev = state; state = s;
    var key = KEY_OF[s];
    var leaving = Object.keys(its).some(function (id) { return its[id].classList.contains('up') && id.indexOf(key + ':') !== 0; });
    Object.keys(its).forEach(function (id) {
      var it = its[id], on = id.indexOf(key + ':') === 0 && (s < PDP || id === 'F:jacket');
      // the outgoing row fades and sinks 8 px in .25 s; the new one rises 12 px after it, 60 ms apart left to right
      it.style.setProperty('--d', (leaving && !instant ? .22 : 0) + .06 * (+it.style.getPropertyValue('--i') || 0) + 's');
      it.classList.toggle('up', on);
      it.setAttribute('aria-hidden', on && s < PDP ? 'false' : 'true');
    });
    c2.classList.toggle('is-3', s >= PDP);
    c2.classList.toggle('is-pdp', s >= PDP);
    var t = TITLE_OF[Math.min(s, 3)];
    if (title2 && title2.textContent !== t) {
      clearTimeout(titleT);
      if (instant) title2.textContent = t;
      else { title2.classList.add('is-swap'); titleT = setTimeout(function () { title2.textContent = t; title2.classList.remove('is-swap'); }, 220); }
    }
    var litChip = null;
    $$('.c2-chips .chip').forEach(function (ch) { var on = +ch.dataset.st === CHIP_OF[s]; ch.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on) litChip = ch; });
    // the phone's chips scroll sideways: the lit one is brought into the row's middle, as the store's own phone row does
    var row = $('.c2-chips');
    if (row && litChip && row.scrollWidth > row.clientWidth + 1) {
      row.scrollTo({ left: Math.max(0, litChip.offsetLeft - row.offsetLeft - (row.clientWidth - litChip.offsetWidth) / 2), behavior: instant ? 'auto' : 'smooth' });
    }
    var add = $$('[data-add]', pdp);
    clearTimeout(pressT);
    if (s === BAG && prev === PDP && !instant) {
      add.forEach(function (b) { b.classList.add('is-press'); });
      pressT = setTimeout(function () { add.forEach(function (b) { b.classList.remove('is-press'); }); c2.classList.add('is-bag'); }, 200);
    } else { add.forEach(function (b) { b.classList.remove('is-press'); }); c2.classList.toggle('is-bag', s === BAG); }
  }
  if (table && !MO) table.remove();   // reduced motion: the still rows are the table
  if (table && MO) {
    fetch(MEDIA + 'g-obj/objects.json?v=4').then(function (r) { return r.json(); }).then(function (j) {
      OBJ = {}; j.forEach(function (o) { OBJ[o.id] = o; }); layout();
    }).catch(function (e) { console.error('fg table', e); root.classList.remove('fg-mo'); });
  }
  $$('.c2-chips .chip').forEach(function (ch) {
    ch.addEventListener('click', function () {
      if (!MO) return;
      if (+ch.dataset.st === 2) { if (runs.c4) scrollToRun(runs.c4, 0); return; }   // Parts: its own chapter, the parts desk
      scrollToRun(runs.c2, STOPS[STATE_OF_CHIP[+ch.dataset.st]] + 4);
    });
  });
  $$('[data-go-state]').forEach(function (a) {
    a.addEventListener('click', function (e) { if (!MO) return; e.preventDefault(); scrollToRun(runs.c2, STOPS[STATE_OF_CHIP[+a.dataset.goState]] + 4); });
  });

  /* ============================================================ 04, the parts desk */
  var photos = $$('.c4-photos img'), mcaps = $$('.c4-cap'), model = 0, desk4 = $('.c4-desk');
  var STEP4 = 15;
  function showModel(m) {
    if (m === model) return; model = m;
    photos.forEach(function (p, i) { p.classList.toggle('is-on', i === m); });
    mcaps.forEach(function (p, i) { p.classList.toggle('is-on', i === m); });
  }
  function tick4() {
    if (!MO || !runs.c4) return; var d = runD(runs.c4);
    showModel(Math.max(0, Math.min(5, Math.floor(d / STEP4))));
    if (desk4) { var on = d >= 6 * STEP4 + 5; desk4.classList.toggle('is-on', on); desk4.setAttribute('aria-hidden', on ? 'false' : 'true'); }
  }

  /* ---------- words leave before our header's line: each fades out over the 16 px above it (a label pinned 32 px under the line stays whole), so none is ever cut by it ---------- */
  var hx = MO ? $$('.fg-sec h1, .fg-sec h2, .fg-sec p, .fg-sec li, .fg-sec .c4-cap > *, .fg-sec dl, .fg-sec .pbuy, .fg-sec .pbar, .fg-sec .chips, .fg-sec .link').filter(function (e) {
    if (e.closest('.c3-bag, .c2-table, .c4-desk, [data-say] [data-say]') || e.hasAttribute('data-say')) return false;
    var tp = getComputedStyle(e).transitionProperty; return !/opacity|all/.test(tp) || getComputedStyle(e).transitionDuration === '0s';
  }) : [];
  function tickHx() {
    for (var i = 0; i < hx.length; i++) {
      var e = hx[i], t = e.getBoundingClientRect().top, x = Math.max(0, Math.min(1, (t - HDR - 4) / 16));
      if (x < 1) e.style.opacity = x.toFixed(3); else if (e.style.opacity) e.style.opacity = '';
    }
  }

  /* ============================================================ the frame loop */
  var secs = $$('.fg-sec');
  function tick() {
    tickHx();
    secs.forEach(function (s) { var t = s.getBoundingClientRect().top; if (t < innerHeight && s.getBoundingClientRect().bottom > 0) s.style.setProperty('--st', t.toFixed(1) + 'px'); });
    tick0();
    if (MO && OBJ) apply(stateAt());
    tick4();
  }
  var raf = 0;
  function req() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; tick(); }); }
  addEventListener('scroll', req, { passive: true });
  var rz;
  addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { chrome(); layout(); req(); }, 120); });
  chrome(); req();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { chrome(); layout(); req(); });
  addEventListener('load', function () { chrome(); layout(); req(); });
})();
