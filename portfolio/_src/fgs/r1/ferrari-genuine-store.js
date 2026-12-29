/* Ferrari Genuine Store, case page driver, direction "Grigio" (2026-12-28). Vanilla, one rAF loop that reads the scroll and writes
   classes and CSS variables; CSS draws and times the moves.
   html.fg-anim: script on, motion allowed. html.fg-mo: also the pinned runs (02 at every width, 03 and 06 from 992 px).
   The signature (data-sig): the frame's object area (.fg-ob, clipped from the store's own still) stands alone on the grey; .is-ui
   brings the interface (.fg-ui, the same still with the object knocked out) around it; .is-v lets the recording take over in the
   same rect once the interface has settled. 00 runs it on load, 03 and 06 when the run passes its mark, 02 after the catalogue's
   still life has broken into the shop. Recordings play only on screen; a click (or Enter / Space) pauses or plays one.
   Reduced motion: no pins and no moves; every frame shows the store's still, the peak's still life stands above the shop, a click
   plays a recording. Lenis is built by fx/mobile-chrome.js. */
(function () {
  'use strict';
  var root = document.documentElement, RM = root.classList.contains('rm');
  var phone = matchMedia('(max-width: 600px)'), desk = matchMedia('(min-width: 992px)');
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lin = function (v, a, b) { return clamp((v - a) / (b - a), 0, 1); };
  var ioC = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var outC = function (t) { return 1 - Math.pow(1 - t, 3); };
  var play = function (v) { var r = v.play(); if (r && r.catch) r.catch(function () {}); };
  var MEDIA = 'media/case/ferrari-genuine-store/';
  if (!RM) root.classList.add('fg-anim', 'fg-mo');
  var PH = phone.matches;

  /* ---------- our header's line and the footer's height ---------- */
  var mast = $('.mast'), foot = $('.foot'), HDR = 64;
  function chrome() {
    HDR = mast ? Math.round(mast.getBoundingClientRect().height) : 64;
    root.style.setProperty('--hdr', HDR + 'px');
    if (foot) root.style.setProperty('--foot-h', foot.offsetHeight + 'px');
    var f = $('.fg-s3 .fg-fr') || $('.fg-fr'); if (f) root.style.setProperty('--Fh', Math.round(f.getBoundingClientRect().height) + 'px');
    var r5 = $('.fg-s5 .fg-row'), f5 = $('.fg-s5 .fg-fr');
    if (r5 && f5 && f5.offsetHeight) {
      // the phone stands under the words, on the frame's foot line, its left edge on the words' edge, never nearer the text than --s-7
      var w5 = $('.fg-words--5'), t5 = w5.offsetTop + w5.offsetHeight + 48, foot5 = f5.offsetTop + f5.offsetHeight;
      var ph = Math.round(Math.min(f5.offsetHeight * .52, foot5 - t5));
      r5.classList.toggle('no-ph', ph < 280);
      r5.style.setProperty('--p5h', ph + 'px');
      r5.style.setProperty('--p5y', (foot5 - ph) + 'px');
      r5.style.setProperty('--p5x', w5.offsetLeft + 'px');
      root.classList.add('fg-p5');
    }
  }

  /* ---------- the phone's own pictures and recordings below 601 px ---------- */
  if (PH) {
    $$('img[data-m]').forEach(function (i) { i.src = i.dataset.m; i.width = 780; i.height = 1688; });
    $$('video[data-poster-m]').forEach(function (v) { v.poster = v.dataset.posterM; });
  }

  /* ---------- films ---------- */
  var films = $$('video[data-film]');
  function src(v) { return PH && v.dataset.srcM ? v.dataset.srcM : v.dataset.src; }
  function load(v) { if (!v.__src) { v.__src = src(v); v.src = v.__src; v.preload = 'auto'; } }
  films.forEach(function (v) {
    var fr = v.closest('[data-sig]');
    var toggle = function () {
      load(v); v.__user = true;
      if (fr) fr.classList.add('is-v', 'is-ui');
      if (v.paused) { v.__userPlay = true; play(v); } else { v.__userPlay = false; v.pause(); }
    };
    v.addEventListener('click', toggle);
    v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });
  if ('IntersectionObserver' in window) {
    var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); near.unobserve(e.target); } }); }, { rootMargin: '120% 0px' });
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target, fr = v.closest('[data-sig]'); v.__on = e.isIntersecting;
        if (!e.isIntersecting) { if (!v.paused) v.pause(); return; }
        if (RM && !v.__userPlay) return;
        if (v.__user && !v.__userPlay) return;
        if (!fr || fr.classList.contains('is-v')) play(v);
      });
    }, { threshold: .2 });
    films.forEach(function (v) { if (!v.hasAttribute('data-desk') || desk.matches) { near.observe(v); seen.observe(v); } });
  } else films.forEach(load);

  /* ---------- the signature frames ---------- */
  var sigs = {};
  $$('[data-sig]').forEach(function (fr) {
    var n = fr.dataset.sig, isPh = fr.hasAttribute('data-phone'), key = (PH && !isPh ? n + '-m' : n);
    var s = sigs[n] = { el: fr, v: $('.fg-v', fr), ui: false, vOn: false, t: 0, rects: null };
    fetch(MEDIA + 'g-' + key + '.json?v=1').then(function (r) { return r.json(); }).then(function (j) {
      s.rects = j.rects;
      var r = j.rects[0];   // the object's area: t r b l as insets of the frame
      if (n !== 'shop') fr.style.setProperty('--clip', 'inset(' + (r[1] * 100).toFixed(3) + '% ' + ((1 - r[0] - r[2]) * 100).toFixed(3) + '% ' + ((1 - r[1] - r[3]) * 100).toFixed(3) + '% ' + (r[0] * 100).toFixed(3) + '%)');
      else fr.style.setProperty('--clip', 'inset(50%)');
      if (n === 'shop') layoutLife();
    }).catch(function () {});
  });
  function sigUI(s, on) {
    if (s.ui === on) return; s.ui = on; s.el.classList.toggle('is-ui', on);
    clearTimeout(s.t);
    if (on) s.t = setTimeout(function () { sigV(s, true); }, 1500);
    else sigV(s, false);
  }
  function sigV(s, on) {
    if (s.vOn === on) return; s.vOn = on;
    var v = s.v; if (!v) return;
    if (on) {
      load(v);
      var go = function () { if (!s.vOn) return; try { v.currentTime = 0; } catch (e) {} play(v); s.el.classList.add('is-v'); if (s.onV) s.onV(true); };
      if (v.readyState >= 2) go(); else v.addEventListener('loadeddata', function f() { v.removeEventListener('loadeddata', f); go(); });
    } else { s.el.classList.remove('is-v'); v.pause(); if (s.onV) s.onV(false); }
  }

  /* ---------- 02: the catalogue's still life ---------- */
  var life = $('.fg-life'), stage2 = life && life.parentNode, fr2 = $('[data-sig="shop"]'), words2 = $('.fg-words--2'), OBJ = null, imgs = {}, depts = [], leads = [];
  var DEPT = { parts: 'Parts', accessories: 'Accessories', apparel: 'Apparel', collectibles: 'Collectibles' };
  var ROWS_D = [
    [[['suspension', 'studs', 'battery'], ['duffle', 'pillow', 'trifold', 'carbon', 'keyring', 'charm']], [['jacket', 'polo', 'tshirt', 'cap', 'beanie'], ['taschen', 'yearbook', 'helmet', 'enzo']]],
    [[['suspension', 'studs', 'battery'], ['taschen', 'yearbook', 'helmet', 'enzo']], [['duffle', 'pillow', 'trifold', 'carbon', 'keyring', 'charm']], [['jacket', 'polo', 'tshirt', 'cap', 'beanie']]]
  ];
  var ROWS_M = [[[['suspension', 'studs']], [['duffle', 'pillow', 'keyring']], [['jacket', 'cap', 'beanie']], [['taschen', 'enzo']]]];
  var LEADS_D = ['suspension', 'pillow', 'cap', 'taschen'], LEADS_M = ['suspension', 'pillow'];
  if (life) fetch(MEDIA + 'g-obj/objects.json?v=1').then(function (r) { return r.json(); }).then(function (j) {
    OBJ = {}; j.forEach(function (o) { OBJ[o.id] = o; });
    Object.keys(OBJ).forEach(function (id) { var i = new Image(); i.src = MEDIA + 'g-obj/' + id + '.webp?v=1'; i.alt = ''; i.decoding = 'async'; i.dataset.o = id; imgs[id] = i; });
    Object.keys(DEPT).forEach(function (d) { var l = document.createElement('span'); l.className = 'fg-dept'; l.textContent = DEPT[d]; l.dataset.d = d; depts.push(l); });
    root.classList.add('fg-life-on');
    layoutLife();
  }).catch(function () {});

  function layoutLife() {
    if (!OBJ || !life) return;
    var mob = PH, rowsets = mob ? ROWS_M : ROWS_D, P = .6;
    var g1 = mob ? 12 : 24, g2 = mob ? 24 : 64, lab = 18 + 12, rg = mob ? 24 : 32;
    var w0 = $('.fg-w', stage2) || stage2, sr = stage2.getBoundingClientRect(), wr = w0.getBoundingClientRect();
    var W, H, L, T;
    if (!root.classList.contains('fg-mo')) {   // reduced motion: a block above the shop
      W = wr.width; H = Math.min(innerHeight * .7, W * .62); L = 0; T = 0;
      root.style.setProperty('--life-w', W + 'px'); root.style.setProperty('--life-h', H + 'px');
    } else if (desk.matches) {
      L = wr.left - sr.left; W = wr.width; T = HDR + 48; H = innerHeight - HDR - 96;
    } else {
      var wb = words2 ? words2.getBoundingClientRect() : null;
      L = wr.left - sr.left; W = wr.width; T = (wb ? wb.bottom - sr.top : HDR + 120) + 32; H = innerHeight - T - 32;
      if (W > 560) { L += (W - 560) / 2; W = 560; }
    }
    life.style.cssText = root.classList.contains('fg-mo') ? 'left:' + L + 'px;top:' + T + 'px;width:' + W + 'px;height:' + H + 'px' : '';
    var asp = function (id) { var o = OBJ[id]; return ((o.obj[2] - o.obj[0]) * o.w) / ((o.obj[3] - o.obj[1]) * o.h); };
    var hu = function (id) { return Math.pow(OBJ[id].cm, P); };
    var best = null;
    rowsets.forEach(function (rows) {
      var k = Infinity, fixedH = rows.length * lab + (rows.length - 1) * rg, sumMax = 0;
      rows.forEach(function (groups) {
        var n = 0, s = 0; groups.forEach(function (g) { n += g.length; g.forEach(function (id) { s += hu(id) * asp(id); }); });
        var avail = W - (n - groups.length) * g1 - (groups.length - 1) * g2;
        k = Math.min(k, avail / s);
        sumMax += Math.max.apply(null, groups.map(function (g) { return Math.max.apply(null, g.map(hu)); }));
      });
      k = Math.min(k, (H - fixedH) / sumMax);
      if (!best || k > best.k) best = { k: k, rows: rows, sumMax: sumMax, fixedH: fixedH };
    });
    var k = best.k, rows = best.rows, used = best.sumMax * k + best.fixedH, y = Math.max(0, (H - used) / 2);
    life.textContent = '';
    var place = {};
    rows.forEach(function (groups) {
      var rowH = k * Math.max.apply(null, groups.map(function (g) { return Math.max.apply(null, g.map(hu)); }));
      var floor = y + rowH, widths = groups.map(function (g) { return g.reduce(function (a, id) { return a + hu(id) * k * asp(id); }, 0) + (g.length - 1) * g1; });
      // every row spans the same width (the content edges): the spare width goes into the gaps, a third of it between groups
      var total = widths.reduce(function (a, b) { return a + b; }, 0) + (groups.length - 1) * g2, extra = Math.max(0, W - total);
      var nIn = groups.reduce(function (a, g) { return a + g.length - 1; }, 0), nG = groups.length - 1;
      var exIn = nIn ? extra * (nG ? .6 : 1) / nIn : 0, gx = nG ? extra * (nIn ? .4 : 1) / nG : 0, x = (nIn || nG) ? 0 : (W - total) / 2;
      var gI = g1 + exIn;
      groups.forEach(function (g, gi) {
        var gl = x;
        g.forEach(function (id) {
          var o = OBJ[id], oh = hu(id) * k, ow = oh * asp(id), ch = oh / (o.obj[3] - o.obj[1]), cw = ch * o.w / o.h;
          var cl = x - o.obj[0] * cw, ct = floor - o.obj[3] * ch;
          var im = imgs[id]; im.style.width = cw + 'px'; im.style.height = ch + 'px';
          place[id] = { l: cl, t: ct, w: cw, h: ch }; im.__p = place[id];
          if (!root.classList.contains('fg-mo')) { im.style.transform = 'translate3d(' + cl.toFixed(2) + 'px,' + ct.toFixed(2) + 'px,0)'; im.style.opacity = ''; }
          life.appendChild(im); x += ow + gI;
        });
        x += -gI + g2 + gx;
        var lb = depts.filter(function (d) { return d.dataset.d === OBJ[g[0]].dept; })[0];
        if (lb) { lb.style.left = gl + 'px'; lb.style.top = (floor + 12) + 'px'; life.appendChild(lb); }
      });
      y = floor + lab + rg;
    });
    // the landing: each lead object's crop box on its tile in the shop's still (the frame shows the whole captured screen)
    leads = [];
    var s = sigs.shop;
    if (s && s.rects && fr2) {
      var fb = fr2.getBoundingClientRect(), lr = life.getBoundingClientRect(), fx = fb.left - lr.left, fy = fb.top - lr.top;
      (mob ? LEADS_M : LEADS_D).forEach(function (id, i) {
        var r = s.rects[i], o = OBJ[id], p = place[id]; if (!r || !p) return;
        var tl = fx + r[0] * fb.width, tt = fy + r[1] * fb.height, tw = r[2] * fb.width, th = (r[2] * fb.width) / .78;
        var tx = tl + o.tile[0] * tw, ty = tt + o.tile[1] * th, sc = ((o.tile[2] - o.tile[0]) * tw) / p.w;
        leads.push({ id: id, im: imgs[id], dx: tx - p.l, dy: ty - p.t, sc: sc, i: i });
      });
    }
    lifeP = -1; tick();
  }

  var lifeP = -1, lifeHidden = false;
  function drawLife(p) {
    if (!OBJ || p === lifeP) return; lifeP = p;
    var fade = lin(p, .2, .34), mob = !desk.matches;
    Object.keys(imgs).forEach(function (id) {
      var im = imgs[id], pl = im.__p; if (!pl) return;
      var L = null; leads.forEach(function (l) { if (l.id === id) L = l; });
      if (L) {
        var e = ioC(lin(p, .26 + L.i * .03, .52 + L.i * .03)), sc = 1 + (L.sc - 1) * e;
        im.style.transform = 'translate3d(' + (pl.l + L.dx * e).toFixed(2) + 'px,' + (pl.t + L.dy * e).toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
        im.style.opacity = '';
      } else {
        im.style.transform = 'translate3d(' + pl.l.toFixed(2) + 'px,' + (pl.t + 16 * outC(fade)).toFixed(2) + 'px,0)';
        im.style.opacity = (1 - fade).toFixed(3);
      }
    });
    depts.forEach(function (d) { d.style.opacity = (1 - lin(p, .18, .28)).toFixed(3); });
    // the words: on the desktop they come with the shop (from the left), on a phone they stand over the still life and leave at the break
    if (words2) {
      var wi, wx;
      if (!mob) { wi = lin(p, .56, .66) * (1 - lin(p, .93, 1)); wx = -32 * (1 - outC(lin(p, .56, .66))) - 32 * lin(p, .93, 1); }
      else { wi = 1 - lin(p, .16, .26); wx = -32 * lin(p, .16, .26); }
      words2.style.setProperty('--wo', wi.toFixed(3)); words2.style.setProperty('--wx', wx.toFixed(1) + 'px');
    }
    var s = sigs.shop;
    if (s) {
      sigUI(s, p >= .58);
    }
  }
  if (sigs.shop) sigs.shop.onV = function (on) { setTimeout(function () { if (life) life.style.visibility = (on && sigs.shop.vOn) ? 'hidden' : ''; }, on ? 450 : 0); };

  /* ---------- 04: light the car you choose ---------- */
  var cars = $$('.fg-car');
  cars.forEach(function (b) { b.addEventListener('click', function () { cars.forEach(function (c) { var on = c === b; c.classList.toggle('is-lit', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }); });

  /* ---------- timed entrances, once ---------- */
  if (!RM && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
    $$('[data-say]').forEach(function (el) { io.observe(el); });
  } else $$('[data-say]').forEach(function (el) { el.classList.add('in'); });

  /* 00: the signature on load, once the still is decoded (or after 1.2 s at most) */
  var s0 = sigs.home;
  if (s0) {
    if (RM) { s0.el.classList.add('is-ui'); }
    else {
      var started = false, go0 = function () { if (started) return; started = true; setTimeout(function () { sigUI(s0, true); }, 500); };
      var ob0 = $('.fg-ob', s0.el); if (ob0.complete) go0(); else { ob0.addEventListener('load', go0); ob0.addEventListener('error', go0); } setTimeout(go0, 1200);
    }
  }
  if (RM) Object.keys(sigs).forEach(function (n) { sigs[n].el.classList.add('is-ui'); });

  /* ---------- the scroll driver ---------- */
  var secs = $$('.fg-sec'), runs = { 2: $('.fg-run--2'), 3: $('.fg-run--3'), 6: $('.fg-run--6') }, raf = 0;
  var sideWords = { 3: $('.fg-s3 [data-side]'), 6: $('.fg-s6 [data-side]') };
  function prog(run) { var r = run.getBoundingClientRect(), len = r.height - innerHeight; return len > 0 ? clamp(-r.top / len, 0, 1) : (r.top < innerHeight * .4 ? 1 : 0); }
  function tick() {
    raf = 0;
    var vh = innerHeight;
    secs.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.bottom > -50 && r.top < vh + 50) s.style.setProperty('--st', Math.round(r.top) + 'px'); });
    if (!root.classList.contains('fg-mo')) return;
    if (runs[2]) drawLife(prog(runs[2]));
    [3, 6].forEach(function (n) {
      var run = runs[n], s = sigs[n === 3 ? 'pdp' : 'journey']; if (!run || !s) return;
      var pinned = desk.matches;
      if (pinned) {
        var p = prog(run), w = sideWords[n];
        sigUI(s, p >= .2);
        if (w) { var r0 = run.getBoundingClientRect(), e = outC(clamp(1 - r0.top / (vh * .6), 0, 1)), x = lin(p, .9, 1); w.style.setProperty('--wo', (e * (1 - x)).toFixed(3)); w.style.setProperty('--wx', (-32 * (1 - e) - 32 * x).toFixed(1) + 'px'); }
      } else {
        var fb = s.el.getBoundingClientRect();
        if (fb.top < vh * .55 && fb.bottom > vh * .3) sigUI(s, true); else if (fb.top > vh) sigUI(s, false);
      }
    });
  }
  function req() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', req, { passive: true });
  var rz = 0;
  addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { chrome(); layoutLife(); req(); }, 120); });
  chrome(); req();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { chrome(); layoutLife(); req(); });
  addEventListener('load', function () { chrome(); layoutLife(); req(); });
})();
