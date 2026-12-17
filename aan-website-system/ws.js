/* All Auto Network — service 05, AAN Web Site System. The scenes step exactly as on the other service pages (wheel,
   keys, swipe, arrows). Idea: a dealer lot is already a modular grid, and AAN's system is the moment the photograph
   becomes the table. This file draws the lot, places the cars and moves the camera over it.
     scene 1  Inventory — close over the lead car, on the diagonal; it glides into bay 05, the corners snap on as it
                          stops, a leader line draws out to its tag;
     scene 2  Control   — the camera rises over the neighbours; a pointer clicks the car and a tick runs through the
                          lot, bay by bay, in grid order ("at the click of a mouse");
     scene 3  Workflow  — the lot turns square to the page; its paint thins to hairlines, the cars step back and each
                          bay becomes a cell of a table: its number and a status, set flush left. Sample data, marked.
   Reduced motion: the camera cuts and every state is shown at rest. Phone: one still of scene 1.
   The cars are drawn stand-ins until the generated top-down photographs arrive. */
(function () {
  'use strict';
  var dx = document.querySelector('.dx');
  var stage = document.querySelector('.ws-stage');
  var lot = document.querySelector('.ws-lot');
  var paint = document.querySelector('.ws-paint');
  var carsBox = document.querySelector('.ws-cars');
  var aim = document.querySelector('.ws-aim');
  var tag = document.querySelector('.ws-tag');
  var bayText = document.querySelector('.ws-bay');
  var marks = document.querySelector('.ws-marks');
  var hand = document.querySelector('.ws-cursor');
  var sum = document.querySelector('.ws-sum');
  var facts = Array.prototype.slice.call(document.querySelectorAll('.dx-facts li'));
  var num = document.querySelector('.dx-num b');
  var steps = Array.prototype.slice.call(document.querySelectorAll('.dx-step'));
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 992px)');
  var scene = 0, last = facts.length - 1, lock = 0;

  /* ---------- the lot, in lot units: two rows of bays, every car nose up, each row's mouth on a lane below it ---------- */
  // the table shows one row of the lot only: row A, bays 03 to 09 (columns 2-8). Everything else fades out there
  // the three design versions lay the table out differently: v2 tilted, nose left (approved); v1 straight, nose left;
  // v3 wide, nose up, running under the text column
  var VER = document.documentElement.hasAttribute('data-v3') ? 3 : document.documentElement.hasAttribute('data-v2') ? 2 : 1;
  var TK0 = 2, TK1 = 8;
  function inTable(r, k) { return true; }      // the one-row table was tried and dropped (2026-12-14): the whole lot is the table
  var BW = 170, BD = 440, LANE = 200, COLS = 10, ROWS = 2;
  var W = BW * COLS, H = ROWS * (BD + LANE);
  var NS = 'http://www.w3.org/2000/svg';
  var CAR_L = 260, CAR_W = 120;
  lot.style.width = W + 'px'; lot.style.height = H + 'px';
  paint.setAttribute('width', W); paint.setAttribute('height', H); paint.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  function top_(row) { return row * (BD + LANE); }
  // a car stands at the back of its bay, leaving the bay's mouth free for its painted number (and later its status)
  function bay(row, col) { return { x: col * BW + BW / 2, y: top_(row) + 24 + CAR_L / 2, a: 0 }; }
  function mouth(row, col) { return { x: col * BW + BW / 2, y: top_(row) + BD - 66 }; }
  function no(row, col) { return ('0' + (row * COLS + col + 1)).slice(-2); }
  (function draw() {
    var r, i, line = function (d, out) { var p = document.createElementNS(NS, 'path'); p.setAttribute('class', 'ln' + (out ? ' is-outside' : '')); p.setAttribute('d', d); paint.appendChild(p); };
    for (r = 0; r < ROWS; r++) {
      for (i = 0; i <= COLS; i++) line('M' + i * BW + ' ' + top_(r) + ' V' + (top_(r) + BD), false);      // the bay lines
      for (i = 0; i < COLS; i++) line('M' + i * BW + ' ' + top_(r) + ' H' + (i + 1) * BW, false);          // the back line
    }
    for (r = 0; r < ROWS; r++) for (i = 0; i < COLS; i++) {
      // the number is painted across the bay's mouth, reading along the row
      var m = mouth(r, i), t = document.createElementNS(NS, 'text');
      t.textContent = no(r, i); t.setAttribute('x', 0); t.setAttribute('y', 0); t.setAttribute('text-anchor', 'middle');
      t.setAttribute('transform', 'translate(' + m.x + ' ' + m.y + ') rotate(90)');
      paint.appendChild(t);
    }
  })();

  /* ---------- the cars: drawn stand-ins until the photographs come ---------- */
  var defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="ws-sheen" x1="0" x2="1" y1="0" y2="0">' +
    '<stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".32" stop-color="#fff" stop-opacity=".12"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs></svg>';
  document.body.insertAdjacentHTML('beforeend', defs);
  var BODY = 'M60 6C83 6 97 15 101 34L104 64C111 68 113 78 111 92L109 168C113 176 113 194 110 210C108 238 95 252 60 254C25 252 12 238 10 210C7 194 7 176 11 168L9 92C7 78 9 68 16 64L19 34C23 15 37 6 60 6Z';
  function carSvg(wing) {
    return '<svg viewBox="0 0 120 260" focusable="false">' +
      '<path class="b" d="' + BODY + '"/><path class="s" d="' + BODY + '"/>' +
      '<path class="g" d="M27 86C42 78 78 78 93 86L87 120C71 115 49 115 33 120Z"/>' +
      '<rect class="b" x="33" y="121" width="54" height="50" rx="10"/>' +
      '<path class="g" d="M33 173C49 178 71 178 87 173L91 196C71 201 49 201 29 196Z"/>' +
      (wing ? '<rect class="k" x="10" y="222" width="100" height="12" rx="3"/>' : '') +
      '</svg>';
  }
  // colour, wing, row, column, sample status. The first is the lead car. Statuses are illustration, not data.
  var CARS = [
    { c: '#edb000', r: 0, k: 4, st: 'Available', img: 'art/lead.webp' },
    { c: '#46494e', r: 1, k: 8, st: 'Available', img: 'art/green.webp', late: 1 },
    { c: '#55595f', r: 0, k: 0, st: 'Available', img: 'art/rsgt.webp' },
    { c: '#1c1e21', r: 0, k: 2, st: 'Sold', img: 'art/g63.webp' },
    { c: '#9ea2a8', r: 0, k: 3, st: 'Pending', img: 'art/911s.webp' },
    { c: '#3a3d42', r: 0, k: 5, st: 'Available', img: 'art/cayenne.webp' },
    { c: '#1f2124', r: 0, k: 7, st: 'Available', img: 'art/m5.webp' },
    { c: '#3a3d42', r: 1, k: 0, st: 'Pending', img: 'art/cayenne.webp' },
    { c: '#1f2a44', r: 1, k: 1, st: 'Sold', img: 'art/m5-blue.webp' },
    { c: '#55595f', r: 1, k: 3, st: 'Available', img: 'art/rsgt.webp' },
    { c: '#c0201a', r: 1, k: 5, st: 'Available', img: 'art/mclaren-red.webp' },
    { c: '#b9bcc0', r: 1, k: 6, st: 'Available', img: 'art/mclaren-silver.webp' },
    // these two are not on the lot yet: they drive in during scene 2
    { c: '#1c1e21', r: 0, k: 8, st: 'Available', img: 'art/g63.webp', late: 1 },
    { c: '#9ea2a8', r: 1, k: 2, st: 'Pending', img: 'art/911s.webp', late: 1 }
  ];
  // only real cars stand on the lot: a bay with no photograph yet stays empty
  CARS = CARS.filter(function (c) { return c.img; });
  /* every picture is cropped to its car (plus a little shadow); each car is drawn at its model's real length, against
     the lead's 4.57 m = 260 lot units: [picture width, picture height, length in metres, picture height / body length] */
  var SIZES = {"lead": [829, 1623, 4.57, 1.0988], "green": [828, 1487, 4.55, 1.099], "g63": [887, 1774, 4.87, 1.085], "m5": [883, 1732, 5.1, 1.0893], "m5-blue": [887, 1757, 5.1, 1.0812], "rsgt": [887, 1754, 4.99, 1.0874], "cayenne": [887, 1774, 4.93, 1.0604], "911s": [834, 1620, 4.53, 1.0991], "mclaren-silver": [887, 1774, 4.57, 1.0616], "mclaren-red": [887, 1727, 4.59, 1.0951]};
  function fit(img, file) {
    var z = SIZES[file]; if (!z) return;
    var h = CAR_L * (z[2] / 4.57) * z[3], w = h * z[0] / z[1];
    [img].concat(Array.prototype.slice.call(img.parentNode.querySelectorAll('.ws-scan, .ws-glow'))).forEach(function (e) {
      e.style.width = w.toFixed(1) + 'px'; e.style.height = h.toFixed(1) + 'px'; e.style.margin = (-h / 2).toFixed(1) + 'px 0 0 ' + (-w / 2).toFixed(1) + 'px';
    });
  }
  var jseed = 29;
  function jit() { jseed = (jseed * 16807) % 2147483647; return (jseed - 1) / 2147483646; }
  function tf(p, s) { return 'translate(' + p.x.toFixed(1) + 'px, ' + p.y.toFixed(1) + 'px) rotate(' + p.a + 'deg) scale(' + s + ')'; }
  function makeCar(car, i) {
    var el = document.createElement('div');
    el.className = 'ws-car' + (i ? '' : ' is-lead') + (car.img ? ' has-img' : ''); el.style.setProperty('--body', car.c); el.setAttribute('data-i', i);
    // a generated top-down photograph where there is one; else the drawn stand-in
    el.innerHTML = car.img ? '<img src="' + car.img + '" alt="" decoding="async">' : carSvg(car.w);
    // the lead car: a scan that runs over its own silhouette, nose to tail, as the system reads it
    if (car.img && !i) { var sc = document.createElement('i'); sc.className = 'ws-scan'; sc.style.setProperty('--img', 'url(' + car.img + ')'); el.appendChild(sc); }
    // and a blue underglow: its own silhouette, larger and blurred, lit on the asphalt under it
    if (car.img && !i) { var gl = document.createElement('i'); gl.className = 'ws-glow'; gl.innerHTML = '<i></i>'; gl.firstChild.style.setProperty('--img', 'url(' + car.img + ')'); el.insertBefore(gl, el.firstChild); }
    if (car.img) fit(el.querySelector('img'), car.img.replace(/^art\/|\.webp$/g, ''));
    carsBox.appendChild(el); car.el = el;
    car.p = bay(car.r, car.k);
    // parked by a person, not by a ruler: a little off the bay's centre and a degree or two off square.
    // The table (scene 3) straightens them again (--at0)
    var j = i ? 1 : 0.4;
    car.j = { x: (jit() - 0.5) * 18 * j, y: (jit() - 0.5) * 26 * j, a: (jit() - 0.5) * 5.5 * j };
    el.style.setProperty('--at', 'translate(' + (car.p.x + car.j.x).toFixed(1) + 'px, ' + (car.p.y + car.j.y).toFixed(1) + 'px) rotate(' + car.j.a.toFixed(2) + 'deg)');
    el.style.setProperty('--at0', 'translate(' + car.p.x + 'px, ' + car.p.y + 'px) rotate(0deg)');
    // its tick (scene 2) and its row of the table (scene 3)
    var m = document.createElement('i'); m.className = 'ws-tick' + (i ? '' : ' is-lead'); m.innerHTML = '<b>ID ' + no(car.r, car.k) + '</b>'; marks.appendChild(m); car.tick = m;
    var c = document.createElement('p'); c.className = 'ws-cell' + (i ? '' : ' is-lead'); c.style.setProperty('--i', i);
    c.innerHTML = '<b>' + no(car.r, car.k) + '</b><span class="is-' + car.st.toLowerCase() + '">' + car.st + '</span>';
    marks.appendChild(c); car.cell = c;
    if (car.late) [el, m, c].forEach(function (x) { x.classList.add('is-away'); });
    car.st0 = car.st;
    if (!inTable(car.r, car.k)) [el, c].forEach(function (x) { x.classList.add('is-outside'); });
  }
  CARS.forEach(makeCar);

  // the table's column heads (one per row of bays) and the count of available cars, from the same sample statuses
  var heads = [0, 1].map(function (r) {
    var e = document.createElement('p'); e.className = 'ws-head'; e.innerHTML = '<span>Bay</span><span>Status</span>'; marks.appendChild(e); return { el: e, r: r };
  });
  // the block over the table: the count of available cars, or — while the pointer is on a car — that car's bay,
  // location and status. All of it sample data, and labelled so
  var sumN = document.querySelector('.ws-sum-n'), sumT = document.querySelector('.ws-sum-t');
  /* sample stock records. A VIN in the real format — maker code by brand, model year, a correct check digit — with
     a random serial, so it belongs to no real car; and the rooftop the car stands at, in towns across the country where
     dealers sell cars like these. No dealer names. All of it shown as sample data */
  var WMI = { lead: 'WP0', '911s': 'WP0', cayenne: 'WP1', green: 'ZHW', g63: 'W1N', m5: 'WBS', 'm5-blue': 'WBS', rsgt: 'WUA', 'mclaren-red': 'SBM', 'mclaren-silver': 'SBM' };
  var TOWNS = ['Schaumburg, IL', 'Scottsdale, AZ', 'Naples, FL', 'Newport Beach, CA', 'Greenwich, CT', 'Austin, TX', 'Bellevue, WA', 'Denver, CO', 'Nashville, TN'];
  var VSEED = 73;
  function vr() { VSEED = (VSEED * 16807) % 2147483647; return (VSEED - 1) / 2147483646; }
  function vin(wmi) {
    var A = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789', V = wmi, i;
    for (i = 0; i < 5; i++) V += A[Math.floor(vr() * A.length)];          // the vehicle's description
    V += '0';                                                                // the check digit, worked out below
    V += 'ST'[Math.floor(vr() * 2)];                                         // model year 2025 or 2026
    V += A[Math.floor(vr() * 23)];                                           // the plant
    for (i = 0; i < 6; i++) V += Math.floor(vr() * 10);                      // the serial
    var T = { A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9 };
    var Wt = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2], sum = 0;
    for (i = 0; i < 17; i++) { var ch = V[i]; sum += (/[0-9]/.test(ch) ? +ch : T[ch]) * Wt[i]; }
    var c = sum % 11; return V.slice(0, 8) + (c === 10 ? 'X' : c) + V.slice(9);
  }
  CARS.forEach(function (car, i) {
    var key = car.img.replace(/^art\/|\.webp$/g, '');
    car.vin = vin(WMI[key] || 'WP0'); car.town = TOWNS[(i * 4 + car.r * 2) % TOWNS.length];
  });
  // over the table, a quiet summary; beside a hovered car, its card
  var card = document.querySelector('.ws-card');
  function tell(car) {
    var n = function (v) { return ('0' + v).slice(-2); };
    // the summary counts exactly what stands in the table now: not a car that has left, nor one still driving in
    var count = function (st) { return CARS.filter(function (c) { return c.st === st && inTable(c.r, c.k) && !c.gone && !c.late && !c.el.classList.contains('is-away') && !c.cell.classList.contains('is-away'); }).length; };
    if (!car) {
      var av = count('Available'), pe = count('Pending'), so = count('Sold');
      sumT.innerHTML = '<div class="ws-cells"><span><em>Pending</em><b>' + n(pe) + '</b></span><span><em>Sold</em><b>' + n(so) + '</b></span>' +
        '<span class="ws-st"><em>Available</em><b>' + n(av) + '</b></span></div>' +
        '<div class="ws-vin"><em>In table</em><code>' + n(av + pe + so) + '</code><em>Sample data</em></div>';
      card.classList.remove('is-on'); sum.classList.remove('is-hidden');
      return;
    }
    var t = car.town.split(', ');
    card.innerHTML =
      '<div class="ws-cells"><span><em>Location</em><strong>' + t[0] + '<br>' + t[1] + '</strong></span>' +
      '<span><em>Bay</em><b>' + 'AB'[car.r] + '&middot;' + no(car.r, car.k) + '</b></span>' +
      '<span class="ws-st is-' + car.st.toLowerCase() + '"><em>Status</em><strong>' + car.st + '</strong></span></div>' +
      '<div class="ws-vin"><em>VIN</em><code>' + car.vin + '</code><em>Sample data</em></div>';
    // the same place for every car: the summary's own slot over the table, at the table's tilt
    card.style.left = sum.style.left; card.style.top = sum.style.top;
    sum.classList.add('is-hidden');
    card.classList.add('is-on');
  }
  tell(null);

  /* ---------- the camera ---------- */
  var cam = { sx: 0, sy: 0, r: 0, s: 1, fx: 0, fy: 0 };
  // the free band of the window: from the end of the headline's words to the scene counter
  function band() {
    var w = window.innerWidth, copy = document.querySelector('.dx-copy'), count = document.querySelector('.dx-count');
    var l = copy.getBoundingClientRect().right;
    Array.prototype.forEach.call(document.querySelectorAll('.dx h1 .ln'), function (ln) { var g = document.createRange(); g.selectNodeContents(ln); l = Math.max(l, g.getBoundingClientRect().right); });
    l += 40;
    var r = count && count.getBoundingClientRect().width ? count.getBoundingClientRect().left - 40 : w - 140;
    if (r - l < w * 0.3) l = r - w * 0.3;
    return { l: l, r: r, c: (l + r) / 2, w: r - l };
  }
  var TILT = -121;
  var TT = 9;           // the table (scene 3) lies at a slight tilt; its text tilts with it      // the board's diagonal: the cars lie about 31° off the horizontal, noses down and to the left
  function shot(n) {
    var w = window.innerWidth, h = window.innerHeight, big = wide.matches, hero = CARS[0].p;
    var a = Math.abs(Math.sin(TILT * Math.PI / 180)), b = Math.abs(Math.cos(TILT * Math.PI / 180));
    var spanX = CAR_L * a + CAR_W * b, spanY = CAR_L * b + CAR_W * a;     // the lead car's box on screen per unit of scale
    if (!big) {
      var box = stage.getBoundingClientRect();
      return { fx: hero.x, fy: hero.y, sx: box.width * 0.52, sy: box.height * 0.5, r: TILT, s: Math.min(box.width * 0.64 / spanX, box.height * 0.62 / spanY) };
    }
    var f = band(), s0 = Math.min(f.w * 0.6 / spanX, h * 0.42 / spanY);
    if (n === 0) return { fx: hero.x, fy: hero.y, sx: f.c - f.w * 0.16, sy: h * 0.56, r: TILT, s: s0 };
    if (n === 1) return { fx: hero.x + BW * 1.4, fy: H / 2 - 60, sx: f.c, sy: h * 0.52, r: TILT + 4, s: s0 * 0.4 };
    // the table: the lot square to the page, its bays as rows, its two rows of bays as two columns
    if (VER === 3) {
      // nose up, the rows across the page, the lot reaching under the text column
      var cnt3 = document.querySelector('.dx-count'), rr = cnt3 && cnt3.getBoundingClientRect().width ? cnt3.getBoundingClientRect().left - 40 : w - 140;
      // the board stands on the kicker plate's top line; the lot starts under it and ends above the footer
      var kt = document.querySelector('.dx-svc-open').getBoundingClientRect().top, top3 = kt + 96 + 44;
      var ll = w * 0.2, s3 = Math.min((rr - ll) / W, (h - 86 - top3) / (2 * BD + LANE));
      return { fx: W / 2, fy: (2 * BD + LANE) / 2, sx: rr - W * s3 / 2, sy: top3 + (2 * BD + LANE) / 2 * s3, r: 0, s: s3 };
    }
    var s2 = Math.min(h * 0.62 / (COLS * BW), f.w * 0.92 / (2 * BD + LANE));
    if (VER === 1) s2 *= 0.88;      // a little smaller: the ledger rail needs the room on its right
    var sx2 = VER === 1 ? f.l + 10 + (2 * BD + LANE) * s2 / 2 : f.c;
    return { fx: BW * 5, fy: (2 * BD + LANE) / 2, sx: sx2, sy: h * 0.6, r: -90 + (VER === 2 ? TT : 0), s: s2 };
  }
  function placeOne(car, k) {
    var m = mouth(car.r, car.k);
    // the marker floats over the car, clear of its roof: half the car's height on screen, plus air
    var ra = Math.abs(Math.sin(k.r * Math.PI / 180)), rb = Math.abs(Math.cos(k.r * Math.PI / 180));
    var lift = (CAR_L * rb + CAR_W * ra) / 2 * k.s + 14;
    car.tick.style.transform = 'translate(' + car.p.x + 'px, ' + car.p.y + 'px) rotate(' + (-k.r) + 'deg) scale(' + (1 / k.s).toFixed(4) + ') translate(0px, ' + (-lift).toFixed(1) + 'px)';
    if (VER === 3) car.cell.style.transform = 'translate(' + (car.k * BW + 12 / k.s).toFixed(1) + 'px, ' + (top_(car.r) + 296) + 'px) scale(' + (1 / k.s).toFixed(4) + ')';
    else car.cell.style.transform = 'translate(' + (m.x + 18 / k.s).toFixed(1) + 'px, ' + (top_(car.r) + 322) + 'px) rotate(90deg) scale(' + (1 / k.s).toFixed(4) + ')';
  }
  function frame(instant) {
    var k = shot(wide.matches ? scene : 0);
    cam = k;
    if (instant) stage.classList.add('is-cut');
    lot.style.transform = 'translate(' + k.sx.toFixed(1) + 'px, ' + k.sy.toFixed(1) + 'px) rotate(' + k.r + 'deg) scale(' + k.s.toFixed(4) + ') translate(' + (-k.fx).toFixed(1) + 'px, ' + (-k.fy).toFixed(1) + 'px)';
    lot.style.setProperty('--k', (1 / k.s).toFixed(4));       // one screen pixel in lot units: corners and hairlines keep their size
    CARS.forEach(function (car) { placeOne(car, k); });
    heads.forEach(function (hd) {
      hd.el.style.transform = 'translate(' + (W + 14 / k.s).toFixed(1) + 'px, ' + (top_(hd.r) + 24) + 'px) rotate(90deg) scale(' + (1 / k.s).toFixed(4) + ')';
    });
    // the count stands over the table, on its left edge (where the table will be once the camera arrives)
    if (wide.matches) {
      var keep = cam; cam = shot(2);
      // square to the page: its left edge on the table's left-most corner; its top on the kicker plate's top line
      var c1 = screen(W, 0), c2 = screen(W, H), c3 = screen(0, 0), c4 = screen(0, H);
      var tx = Math.min(c1.x, c2.x, c3.x, c4.x), s2t = cam.s; cam = keep;
      var kp = document.querySelector('.dx-svc-open').getBoundingClientRect();
      var tw = Math.round((2 * BD + LANE + 300) * s2t);
      var rx = Math.max(c1.x, c2.x, c3.x, c4.x), ty3 = Math.min(c1.y, c2.y, c3.y, c4.y);
      if (VER === 3) {      // the departure board: top line level with the kicker plate, flush with the lot's right edge
        tw = 660; sum.style.left = Math.round(rx - tw) + 'px'; sum.style.top = Math.round(kp.top + 96) + 'px';      // level with the kicker, on the lot's right edge
      } else if (VER === 1) {      // the ledger rail: right of the lot (and its status words), top on the lot's top
        var cnt1 = document.querySelector('.dx-count'), lim1 = cnt1 && cnt1.getBoundingClientRect().width ? cnt1.getBoundingClientRect().left - 24 : window.innerWidth - 24;
        var lx = rx + 96;      // past the status words of the right-hand column
        tw = 260; lx = Math.min(lx, lim1 - tw);      // never over the scene counter
        sum.style.left = Math.round(lx) + 'px'; sum.style.top = Math.round(ty3 + sum.offsetHeight) + 'px';
      } else {
        tw = Math.min(tw, 480);      // compact (Alex, 2026-12-17: "blok s ciframi bolee kompaktnyj"): no longer the table's full width
        // flush with the lot's right edge, so it hangs from something (Alex: "vyrovnjaj, ona u tebja boltaetsja")
        // and its top on the kicker plate's top line ("i po etomu porovnjaj"); the box hangs from its top (translate -100%)
        sum.style.width = tw + 'px';
        sum.style.left = Math.round(rx - tw) + 'px'; sum.style.top = Math.round(kp.top + sum.offsetHeight) + 'px';
      }
      sum.style.width = card.style.width = tw + 'px';      // as wide as the table: its head
    }
    pin();
    if (instant) { void lot.offsetWidth; stage.classList.remove('is-cut'); }
  }

  /* ---------- the lead car's corners and tag ---------- */
  function screen(px, py) {
    var a = cam.r * Math.PI / 180, ddx = px - cam.fx, ddy = py - cam.fy, box = stage.getBoundingClientRect();
    return { x: (wide.matches ? 0 : box.left) + cam.sx + cam.s * (Math.cos(a) * ddx - Math.sin(a) * ddy),
             y: (wide.matches ? 0 : box.top) + cam.sy + cam.s * (Math.sin(a) * ddx + Math.cos(a) * ddy) };
  }
  function pin() {
    var car = CARS[0], b = car.p;
    aim.style.transform = 'translate(' + b.x + 'px, ' + b.y + 'px)';
    bayText.textContent = no(car.r, car.k);
    // the tag hangs off whichever end of the car is higher on the screen, to the right unless the right is short of room
    var ends = [{ x: b.x, y: b.y - CAR_L / 2 + 40 }, { x: b.x, y: b.y + CAR_L / 2 - 40 }];
    var p0 = screen(ends[0].x, ends[0].y), p1 = screen(ends[1].x, ends[1].y), hi = p0.y <= p1.y ? 0 : 1, ph = hi ? p1 : p0;
    var f = wide.matches ? band() : { r: window.innerWidth - 12, l: 12 };
    var need = wide.matches ? 280 : 240, left = f.r - ph.x < need && ph.x - f.l > f.r - ph.x;
    tag.classList.toggle('is-left', left);
    tag.style.transform = 'translate(' + ends[hi].x + 'px, ' + ends[hi].y + 'px) rotate(' + (-cam.r) + 'deg) scale(' + (1 / cam.s).toFixed(4) + ')';
  }

  /* ---------- the beats ---------- */
  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, calm.matches ? 0 : ms)); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  // who nods on the brakes: some cars, the lead car among them, and never two neighbours in the same row
  CARS.slice().sort(function (a, b) { return a.r - b.r || a.k - b.k; }).forEach(function (car) {
    var side = CARS.some(function (o) { return o !== car && o.nod && o.r === car.r && Math.abs(o.k - car.k) === 1; });
    car.nod = !side && (car === CARS[0] || jit() < 0.45);
  });
  if (CARS.some(function (o) { return o.nod && o !== CARS[0] && o.r === CARS[0].r && Math.abs(o.k - CARS[0].k) === 1; })) CARS[0].nod = false;
  /* one car parks: at its own speed; on the brakes it nods forward and settles back; only some leave marks */
  function park(car, delay, f, marks) {
    var path = drivePath(car), dur = (1400 + path.length * 0.55) * f;
    car.el.animate(path.frames, { duration: dur, delay: delay, easing: 'cubic-bezier(.3,.1,.25,1)', fill: 'backwards' }).onfinish = function () { this.cancel(); };
    // the nod: the lead car only just — it is seen close up, so a small dip reads large
    var nd = car === CARS[0] ? [-3.5, 1.2, 900] : [-8, 3, 640];
    if (car.nod) car.el.animate([{ translate: '0 0' }, { translate: '0 ' + nd[0] + 'px', offset: 0.32 }, { translate: '0 ' + nd[1] + 'px', offset: 0.7 }, { translate: '0 0' }],
      { duration: nd[2], delay: delay + dur, easing: 'cubic-bezier(.35,.1,.3,1)' });
    if (marks) skid(path, dur, delay, marks);
    return delay + dur + 620;
  }
  function arrive(drive) {
    // scene 1: the cars arrive one by one and park; the corners snap on as the lead car stops, the line draws out to
    // the tag, and only then do the neighbours soften out of focus
    var lead = CARS[0];
    stage.classList.remove('is-aimed', 'is-tagged', 'is-settled');
    if (drive && !calm.matches && wide.matches) {
      // not in a column: each its own moment and its own speed. The lead car comes early, so its bay is not left
      // empty in front of the camera
      var rest = CARS.slice(1).filter(function (c) { return !c.late; });
      var t = 0, leadEnd = park(lead, 450, 1, 1);
      rest.forEach(function (car) {
        t += 120 + rnd() * 520;
        park(car, t, 0.72 + rnd() * 0.6, rnd() < 0.35 ? 0.55 + rnd() * 0.6 : 0);
      });
      later(function () { stage.classList.add('is-aimed'); }, leadEnd - 500);
      later(function () { stage.classList.add('is-tagged'); }, leadEnd - 150);
      later(function () { stage.classList.add('is-settled'); }, leadEnd + 900);
    } else {
      stage.classList.add('is-settled');
      later(function () { stage.classList.add('is-aimed'); }, 300);
      later(function () { stage.classList.add('is-tagged'); }, 650);
    }
  }

  /* how a car really parks: its rear axle follows the road — straight down the lane, a quarter circle of turning
     radius R into the bay, straight in — and the body always points along the way it is going, so the nose swings
     wide through the turn. Returned as keyframes spaced by distance, so the speed is even along the path */
  function drivePath(car) {
    var RA = CAR_L * 0.3, R = 170, lane = top_(car.r) + BD + LANE / 2, bx = car.p.x;
    var x0 = W + 340, x1 = bx + R, yEnd = car.p.y + RA;            // where the rear axle stops: the car's centre lands on its bay
    var pts = [], i, n;
    var push = function (rx, ry, hx, hy) { pts.push({ x: rx + hx * RA, y: ry + hy * RA, a: Math.atan2(hx, -hy) * 180 / Math.PI }); };
    for (i = 0, n = 10; i <= n; i++) push(x0 + (x1 - x0) * i / n, lane, -1, 0);                         // down the lane
    for (i = 1, n = 18; i <= n; i++) {                                                                    // the turn
      var t = Math.PI / 2 + (Math.PI / 2) * i / n;
      push(x1 + R * Math.cos(t), lane - R + R * Math.sin(t), -Math.sin(t), Math.cos(t));
    }
    for (i = 1, n = 6; i <= n; i++) push(bx, (lane - R) + (yEnd - (lane - R)) * i / n, 0, -1);           // into the bay
    var fin = pts[pts.length - 1]; fin.x += car.j.x; fin.y += car.j.y; fin.a += car.j.a;     // it stops where this driver stops
    var dist = [0], len = 0;
    for (i = 1; i < pts.length; i++) { len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); dist.push(len); }
    return { length: len, pts: pts, dist: dist, frames: pts.map(function (p, k) { return { transform: tf(p, 1), offset: len ? dist[k] / len : 0 }; }),
             turn: { cx: x1, cy: lane - R, r: R, from: dist[10] / len, to: dist[28] / len } };
  }
  // when, in time, the eased drive reaches a given share of its path (the inverse of the easing curve, sampled)
  function timeAt(share) {
    var x1 = 0.3, y1 = 0.1, x2 = 0.25, y2 = 1, k, t, bx, by;
    for (k = 0; k <= 200; k++) {
      t = k / 200; by = 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
      if (by >= share) { bx = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t; return bx; }
    }
    return 1;
  }
  /* a faint mark on the asphalt where the rear tyres turned: two arcs drawn as the car goes through the turn, then
     gone in a couple of seconds. Only the turn leaves one, nothing on the straight */
  var trails = document.createElementNS(NS, 'svg');
  trails.setAttribute('class', 'ws-trails'); trails.setAttribute('width', W); trails.setAttribute('height', H);
  trails.setAttribute('viewBox', '0 0 ' + W + ' ' + H); trails.setAttribute('aria-hidden', 'true');
  lot.insertBefore(trails, carsBox);
  // (the light band over the lot was tried and dropped, 2026-12-14)
  // the lead car's whole bay, lit as a selected cell (scene 2)
  var cell = document.createElement('i'); cell.className = 'ws-baylit'; cell.setAttribute('aria-hidden', 'true');
  lot.insertBefore(cell, carsBox);
  cell.style.left = (CARS[0].k * BW) + 'px'; cell.style.top = top_(CARS[0].r) + 'px'; cell.style.width = BW + 'px'; cell.style.height = BD + 'px';
  // rubber, not a drawn line: noise eats the strokes into broken, grainy streaks of uneven weight
  trails.innerHTML = '<defs><filter id="ws-rub" x="-10%" y="-10%" width="120%" height="120%">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves="3" seed="7" result="n"/>' +
    '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.4 -0.62" result="m"/>' +
    '<feComposite in="SourceGraphic" in2="m" operator="in" result="c"/>' +
    '<feDisplacementMap in="c" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feGaussianBlur in="d" stdDeviation="0.7"/></filter></defs>';
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function skid(path, dur, delay, k) {
    k = k || 1;
    var tn = path.turn, t0 = delay + dur * timeAt(tn.from), t1 = delay + dur * timeAt(tn.to);
    var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'ws-skid-g'); g.setAttribute('filter', 'url(#ws-rub)');
    trails.appendChild(g);
    // each rear tyre leaves a few strands: slightly different radii, weights and lengths, so the mark is uneven
    [-46, 46].forEach(function (off) {
      [[-7, 7, 0.38], [0, 14, 0.62], [8, 5, 0.34], [3, 3, 0.45]].forEach(function (st) {
        var r = tn.r + off + st[0] + (rnd() - 0.5) * 4;
        var a0 = Math.PI / 2 + rnd() * 0.16, a1 = Math.PI - rnd() * 0.22;          // each strand starts and stops on its own
        var x0 = tn.cx + r * Math.cos(a0), y0 = tn.cy + r * Math.sin(a0), x1 = tn.cx + r * Math.cos(a1), y1 = tn.cy + r * Math.sin(a1);
        var arc = document.createElementNS(NS, 'path'), lenA = (a1 - a0) * r;
        arc.setAttribute('d', 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1));
        arc.setAttribute('class', 'ws-skid');
        arc.style.strokeWidth = st[1] * (0.8 + rnd() * 0.5); arc.style.opacity = Math.min(1, st[2] * k);
        arc.style.strokeDasharray = lenA; arc.style.strokeDashoffset = lenA;
        g.appendChild(arc);
        arc.animate([{ strokeDashoffset: lenA }, { strokeDashoffset: 0 }], { duration: Math.max(200, t1 - t0), delay: t0, easing: 'linear', fill: 'forwards' });
      });
    });
    g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 2600, delay: t1 + 600, easing: 'ease-in', fill: 'forwards' })
      .onfinish = function () { g.remove(); };
  }
  function publish() {
    // scene 2: one or two cars still arrive and turn into their bays; then a pointer clicks the lead car, and a tick
    // runs through the lot in grid order from it
    stage.classList.add('is-aimed'); stage.classList.remove('is-tagged');
    CARS.forEach(function (c) { c.tick.classList.remove('is-on'); });
    var late = CARS.filter(function (c) { return c.late; }), wait = 0;
    late.forEach(function (car, i) {
      car.late = 0;
      [car.el, car.tick, car.cell].forEach(function (x) { x.classList.remove('is-away'); });
      if (calm.matches || !wide.matches) return;
      car.parkedAt = park(car, 300 + i * (700 + rnd() * 500), 0.8 + rnd() * 0.45, i ? 0 : 0.9);
      wait = Math.max(wait, car.parkedAt);
    });
    var order = CARS.slice().sort(function (a, b) { return (Math.abs(a.k - 4) + a.r * 0.5) - (Math.abs(b.k - 4) + b.r * 0.5); });
    var t = 1400;      // the click comes as soon as the camera has risen; the late cars keep arriving meanwhile
    // a car still driving in gets its marker only once it has stopped
    var run = function () { order.forEach(function (c, i) { later(function () { c.tick.classList.add('is-on'); }, Math.max(i * 90, (c.parkedAt || 0) - (t + 800))); }); };
    if (calm.matches || !wide.matches) { stage.classList.add('is-pulled'); run(); return; }
    later(function () {
      var r = CARS[0].el.getBoundingClientRect();
      hand.classList.add('is-on');
      hand.style.transform = 'translate(' + (r.left + r.width * 0.5).toFixed(0) + 'px, ' + (r.top + r.height * 0.5).toFixed(0) + 'px)';
    }, t);
    // the click: as if an invisible hand took it, the lead car is drawn to the middle of its lit bay
    later(function () { hand.classList.remove('is-click'); void hand.offsetWidth; hand.classList.add('is-click'); stage.classList.add('is-pulled'); run(); }, t + 800);
    later(function () { hand.classList.remove('is-on'); }, t + 1600);
  }


  /* ---------- the scenes ---------- */
  function go(n, first) {
    n = Math.max(0, Math.min(last, n));
    if (n === scene && !first) return;
    if (scene === 2 && n !== 2 && typeof resetSale === 'function') resetSale();
    if (n === 2 && typeof tell === 'function') tell(null);      // the summary counts the table as it stands now
    stage.classList.remove('is-live'); if (n === 2) setTimeout(function () { if (scene === 2) stage.classList.add('is-live'); }, 2300);
    scene = n;
    clear(); hand.classList.remove('is-on'); stage.classList.remove('is-pulled');
    if (typeof pick === 'function') { pick(null); baylit.style.left = (CARS[0].k * BW) + 'px'; baylit.style.top = top_(CARS[0].r) + 'px'; }
    dx.setAttribute('data-scene', String(n));
    stage.setAttribute('data-scene', String(n));
    facts.forEach(function (li, i) { li.classList.toggle('is-on', i === n); });
    num.textContent = ('0' + (n + 1)).slice(-2);
    steps[0].disabled = n === 0;
    steps[1].disabled = n === last;
    if (n !== 1) CARS.forEach(function (c) { c.tick.classList.remove('is-on'); });
    stage.classList.toggle('is-table', n === 2);
    frame(!!first);
    if (n === 0) arrive(first);
    if (n === 1) publish();
    if (n === 2) { stage.classList.remove('is-tagged'); stage.classList.add('is-aimed'); }
  }
  function step(dir) {
    var now = Date.now();
    if (now < lock) return;
    if (scene + dir < 0 || scene + dir > last) return;
    lock = now + (calm.matches ? 250 : 1400);
    go(scene + dir);
  }
  window.addEventListener('wheel', function (e) {
    if (!wide.matches || Math.abs(e.deltaY) < 8 || document.querySelector('.svc-menu:not([hidden])')) return;
    step(e.deltaY > 0 ? 1 : -1);
  }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); return;
    }
    if (!wide.matches) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') { step(1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { step(-1); e.preventDefault(); }
  });
  steps.forEach(function (b) { b.addEventListener('click', function () { step(Number(b.getAttribute('data-dir'))); }); });
  var ty0 = null;
  window.addEventListener('touchstart', function (e) { ty0 = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (!wide.matches || ty0 === null) return;
    var d = ty0 - e.changedTouches[0].clientY; ty0 = null;
    if (Math.abs(d) > 50) step(d > 0 ? 1 : -1);
  }, { passive: true });

  /* scene 3: the pointer over any car (or its row) picks it — its bay lights, it is drawn to the middle of its bay and
     gets its colour back, and the block above shows its location and status */
  var hot = null, baylit = document.querySelector('.ws-baylit');
  function lotAt(x, y) {
    var a = -cam.r * Math.PI / 180, ddx = (x - cam.sx) / cam.s, ddy = (y - cam.sy) / cam.s;
    return { x: cam.fx + Math.cos(a) * ddx - Math.sin(a) * ddy, y: cam.fy + Math.sin(a) * ddx + Math.cos(a) * ddy };
  }
  function pick(car) {
    if (car === hot) return;
    hot = car;
    CARS.forEach(function (c) { c.el.classList.toggle('is-hot', c === car); c.cell.classList.toggle('is-hot', c === car); });
    stage.classList.toggle('is-picking', !!car);
    if (car) { baylit.style.left = (car.k * BW) + 'px'; baylit.style.top = top_(car.r) + 'px'; }
    tell(car);
    document.body.style.cursor = car ? 'pointer' : '';
  }
  window.addEventListener('pointermove', function (e) {
    if (scene !== 2 || !wide.matches || e.pointerType === 'touch') { if (hot) pick(null); return; }
    var p = lotAt(e.clientX, e.clientY), row = -1, i;
    for (i = 0; i < ROWS; i++) if (p.y >= top_(i) && p.y <= top_(i) + BD + LANE * 0.85) row = i;
    var col = Math.floor(p.x / BW), car = null;
    if (row >= 0 && col >= 0 && col < COLS) car = CARS.filter(function (c) { return inTable(c.r, c.k) && c.r === row && c.k === col && !c.late && !c.gone && !c.leaving; })[0] || null;
    pick(car);
  });
  document.documentElement.addEventListener('pointerleave', function () { pick(null); });

  /* scene 3, a click on a car: it is sold (its status turns Sold) and it drives out of the table, forward. A Row B
     car's way out runs through the Row A bay across the lane: if a car stands there, that car pulls out of the way by
     itself, lets it pass and backs into its bay again. The system keeps the order, not the visitor. A moment later
     a new car drives into the empty bay, Available. Leaving the step puts the table back as it was */
  var N0 = CARS.length, POOL = ['g63', 'm5', 'rsgt', 'cayenne', '911s', 'mclaren-silver', 'm5-blue', 'mclaren-red'], saleTimers = [];
  function TT_(car, dx, dy, a) { return 'translate(' + (car.p.x + car.j.x + dx).toFixed(1) + 'px, ' + (car.p.y + car.j.y + dy).toFixed(1) + 'px) rotate(' + (car.j.a + a).toFixed(2) + 'deg) translate(0px, -6px) scale(0.92)'; }
  function soon(fn, ms) { saleTimers.push(setTimeout(fn, calm.matches ? 0 : ms)); }
  function mark(car, st) {
    car.st = st; var sp = car.cell.querySelector('span'); sp.className = 'is-' + st.toLowerCase(); sp.textContent = st;
    tell(hot && !hot.gone && !hot.leaving ? hot : null);
  }
  function gone(car) {
    car.gone = true; car.leaving = false;
    car.el.getAnimations().forEach(function (a) { a.cancel(); });
    [car.el, car.cell].forEach(function (x) { x.classList.add('is-gone'); });
    tell(hot && !hot.gone && !hot.leaving ? hot : null);
    soon(function () { refill(car.r, car.k); }, 1200);
  }
  function inWay(car) { return car.r === 1 ? CARS.filter(function (c) { return c.r === 0 && c.k === car.k && !c.gone && !c.leaving; })[0] : null; }
  function sell(car) {
    if (car.gone || car.leaving) return;
    car.leaving = true; mark(car, 'Sold');
    if (hot === car) pick(null);
    if (calm.matches) { gone(car); return; }
    var front = inWay(car), wait = 0;
    if (front) {
      // the car in the way pulls forward and swings aside, waits, and backs into its bay again
      var out = [{ transform: TT_(front, 0, 0, 0) }, { transform: TT_(front, 30, -230, 16), offset: 0.55 }, { transform: TT_(front, 190, -430, 38) }];
      front.el.animate(out, { duration: 1000, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'forwards' });
      soon(function () {
        front.el.animate(out.slice().reverse(), { duration: 1100, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'forwards' })
          .onfinish = function () { front.el.getAnimations().forEach(function (a) { a.cancel(); }); };
      }, 2500);
      wait = 650;
    }
    // out it goes, forward: a slow start, then away, fading as it leaves the table
    var far = -(car.p.y + 900);
    car.el.animate([
      { transform: TT_(car, 0, 0, 0), opacity: 1 },
      { transform: TT_(car, 0, -150, 0), opacity: 1, offset: 0.3 },
      { transform: TT_(car, 0, far * 0.8, 0), opacity: 1, offset: 0.82 },
      { transform: TT_(car, 0, far, 0), opacity: 0 }
    ], { duration: car.r ? 2100 : 1600, delay: wait, easing: 'cubic-bezier(.5,0,.75,1)', fill: 'forwards' }).onfinish = function () { gone(car); };
  }
  function refill(r, k) {
    if (scene !== 2 || CARS.some(function (c) { return c.r === r && c.k === k && !c.gone; })) return;
    if (r === 0 && CARS.some(function (c) { return c.r === 1 && c.k === k && c.leaving; })) { soon(function () { refill(r, k); }, 600); return; }
    var near = CARS.filter(function (c) { return !c.gone && c.r === r && Math.abs(c.k - k) <= 1; }).map(function (c) { return c.img; });
    var pool = POOL.filter(function (f) { return near.indexOf('art/' + f + '.webp') < 0; }), f = pool[Math.floor(rnd() * pool.length)];
    var car = { c: '#333', r: r, k: k, st: 'Available', img: 'art/' + f + '.webp', fresh: 1 };
    CARS.push(car); makeCar(car, CARS.length - 1);
    car.j = { x: 0, y: 0, a: 0 }; car.vin = vin(WMI[f] || 'WP0'); car.town = TOWNS[Math.floor(rnd() * TOWNS.length)];
    car.tick.classList.add('is-away'); car.cell.classList.add('is-away');
    placeOne(car, cam);
    if (calm.matches) { car.cell.classList.remove('is-away'); tell(hot); return; }
    var path = drivePath(car), dur = 1300 + path.length * 0.5;
    car.el.animate(path.pts.map(function (p, i) {
      return { transform: 'translate(' + p.x.toFixed(1) + 'px, ' + p.y.toFixed(1) + 'px) rotate(' + p.a + 'deg) translate(0px, -6px) scale(0.92)', offset: path.length ? path.dist[i] / path.length : 0 };
    }), { duration: dur, easing: 'cubic-bezier(.3,.1,.25,1)', fill: 'backwards' }).onfinish = function () {
      this.cancel(); car.cell.classList.remove('is-away'); tell(hot && !hot.gone ? hot : null);
    };
  }
  function resetSale() {
    saleTimers.forEach(clearTimeout); saleTimers = [];
    CARS.splice(N0).forEach(function (c) { [c.el, c.tick, c.cell].forEach(function (x) { x.remove(); }); });
    CARS.forEach(function (c) {
      c.el.getAnimations().forEach(function (a) { a.cancel(); });
      c.gone = c.leaving = false; [c.el, c.cell].forEach(function (x) { x.classList.remove('is-gone'); });
      if (c.st !== c.st0) mark(c, c.st0);
    });
    tell(null);
  }
  document.addEventListener('click', function (e) {
    if (scene !== 2 || !wide.matches || !hot || (e.target.closest && e.target.closest('a, button, .svc-menu'))) return;
    sell(hot);
  });

  // the pointer moves the lot a little, as on the other service pages
  var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  function drift() {
    cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
    dx.style.setProperty('--px', cx.toFixed(2) + 'px');
    dx.style.setProperty('--py', cy.toFixed(2) + 'px');
    raf = (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) ? requestAnimationFrame(drift) : 0;
  }
  window.addEventListener('pointermove', function (e) {
    if (calm.matches || !wide.matches || e.pointerType === 'touch') return;
    tx = (e.clientX / window.innerWidth - 0.5) * -22;
    ty = (e.clientY / window.innerHeight - 0.5) * -12;
    if (!raf) raf = requestAnimationFrame(drift);
  });

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  window.addEventListener('resize', function () { frame(true); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { frame(true); });
  wide.addEventListener('change', function () { if (!wide.matches && scene) go(0); else frame(true); });

  go(0, true);
  setTimeout(function () { document.documentElement.classList.remove('is-intro'); }, 3000);
  window.__detail = { go: go, state: function () { return scene; } };
})();
