/* All Auto Network — service 02: an old arcade racer, seen from above, as a picture of what SEO does.
   Your car is the gold one, the client's site. Search results are places in a race.
   One event carries the page: THE OVERTAKE. Four cars stand in their places; the gold one goes from
   fourth to first. Only while it passes does the picture break up (seo.js cuts it into slices on a pulse);
   then it is clean again, and the result stays on screen: P01, and the kind of search it was won in.
     · each scroll scene — one kind of search (organic, contextual, Google my Business): the race is run again;
     · mouse ← →        — you steer. Nobody makes way: a car straight ahead holds you up until you find the gap
                          beside it. Left alone for a moment, the car finds the gap itself, so the race always ends;
     · click on the screen   — the same race once more.
   Reduced motion, phone: the finished race as a still. No WebGL: the still picture stays. */
import * as THREE from 'three';

const dx = document.querySelector('.dx');
const win = document.querySelector('.sx-win');
const stage = document.querySelector('.sx-stage');
const posOut = document.querySelector('.sx-pos b');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const wide = window.matchMedia('(min-width: 992px)');

const VERGE = 0x15171c, ASPHALT = 0x34353c, PAINT = 0xf2f2ee, GOLD = 0xedb000;
const FIELD = ['#2f6bff', '#e9e9e4', '#d8241a', '#19a35a', '#ff7a1a', '#29c5d6'];      // the field, leader first: flat colours, as on an old machine
const STRIPE = ['#e9e9e4', '#d8241a', '#f2f2ee', '#f2f2ee', '#141416', '#141416'];
const RW = 132;                               // the old screen is this many dots wide; the picture is drawn at that size and no finer
const Z0 = 2.5, Z1 = -1.6;                    // your car's place on the road: on the grid, and when it leads
const GAP = 5.6;                              // a place is this far from the next
const LANES = [0, -1.9, 1.9, 0, 1.9, -1.9];   // the lane of each car, leader first: a different gap each time
const N = LANES.length;                       // how many cars you have to pass
const WIDE = 2.1;                             // side to side, two cars need this much between their middles
const LONG = 4.75;                            // nose to tail, this much
const LEG = 0.58;                             // seconds for each place taken, on a clear road

let kerbs;
let renderer, scene, camera, rivals = [], dashes, startLine, finish, ready = false;
let px = 0, pz = Z0, aim = 0, hand = false, road = 0, last = 0, raf = 0, shown = 0;
let place = N + 1, prog = 0, racing = false, speed = 8, wait = 0, waitFrom = 0, holdUntil = 0;      // prog: 0 on the grid … 3 when the last car is passed
let held = 0, moved = 0, wasHeld = false;
let rush = false;      // the joke: a click, and the gold car simply drives through. Everyone gets out of its way; the lights flash red
const hint = document.querySelector('.sx-hint');
const spot = new THREE.Vector3();

/* ---------- the arcade readout: a strip of pixel type under the road, drawn dot by dot from our own 5×7 letters ---------- */
const DOTS = {
  '0': '01110100011001110101110011000101110', '1': '00100011000010000100001000010001110', '2': '01110100010000100010001000100011111',
  '3': '11110000010000101110000010000111110', '4': '00010001100101010010111110001000010', '5': '11111100001111000001000011000101110',
  '6': '00110010001000011110100011000101110', '7': '11111000010001000100010000100001000', '8': '01110100011000101110100011000101110',
  '9': '01110100011000101111000010001001100', 'P': '11110100011000111110100001000010000', 'O': '01110100011000110001100011000101110',
  'S': '01111100001000001110000010000111110', 'T': '11111001000010000100001000010000100', 'I': '01110001000010000100001000010001110',
  'M': '10001110111010110101100011000110001', 'E': '11111100001000011110100001000011111', 'B': '11110100011000111110100011000111110',
  'D': '11110100011000110001100011000111110', 'K': '10001100101010011000101001001010001', 'H': '10001100011000111111100011000110001',
  'A': '01110100011000111111100011000110001', 'R': '11110100011000111110101001001010001', 'G': '01110100011000010111100011000101111',
  'Y': '10001100010101000100001000010000100', '/': '00001000010001000100010001000010000', '.': '00000000000000000000000000110001100',
  'N': '10001110011010110011100011000110001', 'C': '01110100011000010000100001000101110', 'X': '10001100010101000100010101000110001',
  'U': '10001100011000110001100011000101110', 'L': '10000100001000010000100001000011111',
  '-': '00000000000000011111000000000000000', '!': '00100001000010000100001000000000100'
};
const HH = 25;                                 // the strip of figures, in dots
const frame = document.createElement('canvas');   // the whole old screen: the road, the tags, the strip of figures
const pen = frame.getContext('2d');
let clock = 0, best = 0;
function type(text, x, y, color, n) {
  n = n || 1;
  pen.fillStyle = color;
  for (let c = 0; c < text.length; c++) {
    const g = DOTS[text[c]];
    if (g) for (let k = 0; k < 35; k++) if (g[k] === '1') pen.fillRect(x + (c * 6 + k % 5) * n, y + Math.floor(k / 5) * n, n, n);
  }
}
// the car, our own, nose up: B body · L the stripe · D glass and wing · K tyre · R tail lamp. Each mark is two dots square
const CAR = ['...BBB...', '..BBLBB..', '.KBBLBBK.', 'KKBBLBBKK', 'KKBBLBBKK', '.KBBLBBK.', '..BBLBB..', '..BDDDB..', '..DDDDD..', '..DDDDD..',
  '..BDDDB..', '..BBLBB..', '.KBBLBBK.', 'KKBBLBBKK', 'KKBBLBBKK', '.KBBLBBK.', '..BBLBB..', 'DDDDDDDDD', '..RBBBR..'];
function sprite(cx, cy, body, stripe) {
  const ink = { B: body, L: stripe, D: '#15171c', K: '#050506', R: '#ff3b30' }, x0 = cx - 9, y0 = cy - 19;
  for (let row = 0; row < CAR.length; row++) for (let col = 0; col < 9; col++) {
    const m = CAR[row][col]; if (m === '.') continue;
    pen.fillStyle = ink[m]; pen.fillRect(x0 + col * 2, y0 + row * 2, 2, 2);
  }
}
// the player's marker, as on an old machine: four corners of dots round your car, blinking. Search has found this one.
// Held up behind another car, they turn red and blink faster
function lock(cx, cy) {
  const t = performance.now(), fast = !!held;
  if (!still() && Math.floor(t / (fast ? 140 : 420)) % 2 === 1 && (fast || racing)) return;
  pen.fillStyle = fast ? '#ff3b30' : '#edb000';
  const x0 = cx - 14, x1 = cx + 13, y0 = cy - 24, y1 = cy + 23, n = 5;
  [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(function (c) {
    pen.fillRect(c[2] > 0 ? c[0] : c[0] - n + 1, c[1], n, 1);
    pen.fillRect(c[0], c[3] > 0 ? c[1] : c[1] - n + 1, 1, n);
  });
}
function secs(t) { return t ? (t < 10 ? '0' : '') + t.toFixed(1) : '--.-'; }
// The page's big figure goes on inside the screen: the same glyphs, in the same place, but painted on the road in dots.
// Its place is read from the page each frame, so the two halves stay together while the figure changes.
const probe = document.createElement('span'); probe.style.cssText = 'display:inline-block;width:0;height:0';
function paint(W, H) {
  if (!wide.matches) return;
  const p = document.querySelectorAll('.sx-fig--solid p')[Number(dx.getAttribute('data-scene')) || 0], b = p && p.querySelector('b');
  if (!b) return;
  const cs = getComputedStyle(b), a = Number(getComputedStyle(p).opacity);
  if (a < 0.02) return;
  const box = win.getBoundingClientRect(), k = W / box.width, size = parseFloat(cs.fontSize);
  b.appendChild(probe); const base = probe.getBoundingClientRect().bottom; b.removeChild(probe);
  const range = document.createRange(); range.selectNodeContents(b); const left = range.getBoundingClientRect().left;
  pen.save();
  pen.font = cs.fontWeight + ' ' + (size * k).toFixed(2) + 'px ' + cs.fontFamily;
  if ('letterSpacing' in pen) pen.letterSpacing = (parseFloat(cs.letterSpacing) * k || 0).toFixed(2) + 'px';
  pen.textBaseline = 'alphabetic'; pen.textAlign = 'left';
  pen.globalAlpha = 0.6 * a; pen.fillStyle = '#f2f2ee';
  pen.fillText(b.textContent.toUpperCase(), (left - box.left) * k, (base - box.top) * (H / box.height));
  pen.restore();
}
// the frame, dot for dot: the road as three.js drew it, a place tag beside each car, the figures along the foot
function compose() {
  const W = frame.width, H = frame.height, y0 = H - HH;
  pen.imageSmoothingEnabled = false;
  pen.drawImage(renderer.domElement, 0, 0, W, H);
  paint(W, H);
  const order = rivals.map(function (r, i) { return { z: r.z, x: r.x, me: false, i: i }; }).concat([{ z: pz, x: px, me: true }]).sort(function (a, b) { return a.z - b.z; });
  order.forEach(function (c, rank) {
    spot.set(c.x + (c.me || still() ? 0 : Math.sin(performance.now() / 620 + c.i * 1.7) * 0.11), 0, c.z).project(camera);      // the field weaves a little in its lanes
    const cx = Math.round((spot.x + 1) / 2 * W), cy = Math.round((1 - spot.y) / 2 * H);
    const quiet = landOn;      // on the emerald ground the field is secondary, so the gold car is the one colour on the road
    sprite(cx, cy, c.me ? '#edb000' : (quiet ? FIELD_Q : FIELD)[c.i], c.me ? '#141416' : (quiet ? '#24272d' : STRIPE[c.i]));
    if (c.me) lock(cx, cy);
    const x = cx + 12, y = cy - 3;
    if (y > 2 && y < y0 - 9 && x < W - 12) type('P' + (rank + 1), x, y, c.me ? '#edb000' : '#f2f2ee');
    if (c.me && rank + 1 !== shown && posOut) { shown = rank + 1; posOut.textContent = 'P0' + shown; }
  });
  if (!lights) {      // no room for the start lights (a phone): the old words say it
    if (wait && !racing) type('GET READY', Math.round(W / 2) - 27, Math.round(y0 * 0.42), '#edb000');
    else if (racing && clock < 0.6) type('GO!', Math.round(W / 2) - 9, Math.round(y0 * 0.42), '#edb000');
  }
  // the result, in the screen's own dots: the place large, the kind of search under it. It blinks in, then holds
  if (isWon) {
    const since = performance.now() - wonAt, on = still() || since > 700 || Math.floor(since / 115) % 2 === 0;
    const kind = KIND[Number(dx.getAttribute('data-scene')) || 0];
    if (on) {
      pen.fillStyle = 'rgba(8, 8, 10, 0.78)'; pen.fillRect(0, 5, W, 39);
      type('P01', 9, 9, '#edb000', 3);
      type(kind, 9, 34, '#f2f2ee');
    }
  }
  pen.fillStyle = '#08080a'; pen.fillRect(0, y0, W, HH);
  const kmh = ('00' + Math.round(speed * 14)).slice(-3);
  type('POS', 4, y0 + 3, '#fff'); type(place + '/' + (N + 1), 28, y0 + 3, '#edb000');
  type('TIME', W - 58, y0 + 3, '#fff'); type(secs(clock), W - 28, y0 + 3, '#edb000');
  type(kmh, 4, y0 + 14, '#edb000'); type('KM/H', 28, y0 + 14, '#fff');
  type('BEST', W - 58, y0 + 14, '#fff'); type(secs(best), W - 28, y0 + 14, '#edb000');
}

function line(points, color, opacity) {
  const g = new THREE.BufferGeometry().setFromPoints(points.map(function (p) { return new THREE.Vector3(p[0], 0.01, p[1]); }));
  return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: color, transparent: opacity < 1, opacity: opacity }));
}
function slab(w, d, x, z, color) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: color }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.005, z); return m;
}
function chequer(z) {
  const g = new THREE.Group();
  for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) if ((i + r) % 2 === 0) g.add(slab(0.66, 0.45, -4.95 + i * 0.66, r * 0.45, PAINT));
  g.position.z = z; return g;
}

/* ---------- the ground (v2 only): the same race, outside the old screen, drawn dot by dot at the screen's own scale.
   Deep emerald in squares that are barely told apart, a few trees at the page's edges, and one pit board held out beside
   the screen that names the three kinds of search. There is no road on the page: the screen is the only place the race is
   seen. The ground is the same in every scene. Nothing here moves.
   (Four other ways of joining screen and road were tried and dropped; they are kept in _checkpoints/.) ---------- */
const landOn = document.documentElement.hasAttribute('data-v2') && !document.documentElement.hasAttribute('data-v3');
const FIELD_Q = ['#5f6f8c', '#8d9199', '#80605c', '#5a7564', '#86735c', '#5d7d84'];      // the field is secondary there: muted bodies
const GROUND = { g1: '#0a1c14', g2: '#0b1e16' };      // one ground for every scene: it does not change as the page is scrolled
let land = null, lights = null;
/* The start lights: a post of three lamps beside the screen, one for each kind of search. They are the scene's switch
   and the race's start in one: before a race they come on red from the top down, go green as it starts, and then the
   lamp of this scene's kind of search stays lit, in gold, with its name under the post. It flashes once as P01 is taken. */
const LABEL = [['ORGANIC'], ['CONTEXTUAL'], ['GOOGLE MY', 'BUSINESS']];
const DISC = ['..XXXXX..', '.XXXXXXX.', 'XXXXXXXXX', 'XXXXXXXXX', 'XXXXXXXXX', 'XXXXXXXXX', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..'];
function drawLights() {
  if (!land || !lights) return;
  const g = land.getContext('2d'), x = lights.x, y = lights.y, now = performance.now(), scene = Number(dx.getAttribute('data-scene')) || 0;
  const frameRect = function (x0, y0, w, h) { g.fillStyle = '#050506'; g.fillRect(x0, y0, w, h); g.fillStyle = '#3d4149'; g.fillRect(x0, y0, w, 1); g.fillRect(x0, y0 + h - 1, w, 1); g.fillRect(x0, y0, 1, h); g.fillRect(x0 + w - 1, y0, 1, h); };
  g.fillStyle = '#2b3138'; g.fillRect(x - 4, y + 9, 4, 2); g.fillRect(x + 5, y + 40, 3, 3);
  frameRect(x, y, 13, 40);
  for (let i = 0; i < 3; i++) {
    let col = '#23262c';
    if (rush) col = Math.floor(now / 110) % 2 ? '#e2241a' : '#3a1411';      // jumped the lights: all three flash red
    else
    if (wait && !racing) { if ((now - waitFrom) / Math.max(1, wait - waitFrom) > (i + 0.4) / 3.4) col = '#e2241a'; }
    else if (racing && clock < 0.45) col = '#2fd15a';
    else if (i === scene) col = isWon && now - wonAt < 700 && Math.floor((now - wonAt) / 115) % 2 ? '#fff6d0' : '#edb000';
    g.fillStyle = col;
    for (let row = 0; row < 9; row++) { const a = DISC[row].indexOf('X'), b = DISC[row].lastIndexOf('X'); g.fillRect(x + 2 + a, y + 3 + i * 12 + row, b - a + 1, 1); }
    if (col !== '#23262c') { g.fillStyle = 'rgba(255, 255, 255, 0.45)'; g.fillRect(x + 4, y + 5 + i * 12, 2, 1); g.fillRect(x + 4, y + 6 + i * 12, 1, 1); }
  }
  frameRect(x, y + 43, 65, 19);
  const lines = LABEL[scene];
  g.fillStyle = '#edb000';
  lines.forEach(function (t, row) { for (let q = 0; q < t.length; q++) { const d = DOTS[t[q]]; if (d) for (let k = 0; k < 35; k++) if (d[k] === '1') g.fillRect(x + 3 + q * 6 + k % 5, y + (lines.length === 1 ? 49 : 45) + row * 8 + Math.floor(k / 5), 1, 1); } });
}
function landscape() {
  if (!landOn) return;
  if (!land) { land = document.createElement('canvas'); land.className = 'sx-land'; stage.insertBefore(land, stage.firstChild); }
  const sb = stage.getBoundingClientRect(), wb = win.getBoundingClientRect();
  if (!wb.width) return;
  const c = GROUND;
  const dot = wb.width / RW, W = Math.ceil(sb.width / dot), H = Math.ceil(sb.height / dot);
  land.width = W; land.height = H;
  const g = land.getContext('2d');
  const X = function (v) { return Math.round((v - sb.left) / dot); }, Y = function (v) { return Math.round((v - sb.top) / dot); };
  const box = function (sel) { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? { l: X(r.left), r: X(r.right), t: Y(r.top), b: Y(r.bottom) } : null; };
  for (let y = 0; y < H; y += 12) for (let x = 0; x < W; x += 12) { g.fillStyle = ((x + y) / 12) % 2 ? c.g2 : c.g1; g.fillRect(x, y, 12, 12); }
  const l = X(wb.left), rr = X(wb.right), count = box('.dx-count'), copy = box('.dx-copy');
  g.globalAlpha = 0.42;      // everything that stands on the ground is held well back: it is scenery, the screen is the subject
  // The figure meets the screen on purpose. Its last part (90|% · 3|:1 · SE|O) begins exactly at the screen's edge, so the
  // edge falls between two glyphs: the first part is print, the rest is the screen's own dots, and the whole still reads
  Array.prototype.forEach.call(document.querySelectorAll('.sx-fig p'), function (pp) {
    pp.style.left = ''; pp.style.right = '';
    const sp = pp.querySelector('b span'), note = pp.querySelector('i');
    if (note) { note.style.left = ''; note.style.right = ''; note.style.textAlign = ''; }
    if (!wide.matches || !sp) return;
    const pr = pp.getBoundingClientRect(), off = sp.getBoundingClientRect().left - pr.left;
    pp.style.right = 'auto'; pp.style.left = (wb.left - sb.left - off + 9) + 'px';
    if (note) { note.style.left = 'auto'; note.style.right = (pr.width - off + 22) + 'px'; note.style.textAlign = 'right'; }      // the note ends before the screen
  });
  const keep = ['.dx-copy', '.dx-count', '.foot-row'].map(box).filter(Boolean);
  keep.push({ l: (copy ? copy.l : l) - 8, r: rr + 4, t: 0, b: H });      // from the text column to the screen: plain ground
  // the start lights stand at the screen's top right corner, with the scene counter under them on one line
  lights = null;
  if (wide.matches) { const x = rr + 5, y = Y(wb.top); if (x + 65 <= W - 1) { lights = { x: x, y: y }; keep.push({ l: x, r: x + 65, t: y, b: y + 62 }); } }
  // a few trees at the page's edges, placed by a fixed rule so they stand in the same places every time
  const top = Math.round(150 / dot);
  const free = function (x, y, ww, hh) { if (x < 2 || y < top || x + ww > W - 1 || y + hh > H - 2) return false; return keep.every(function (k) { return x + ww < k.l - 4 || x > k.r + 4 || y + hh < k.t - 4 || y > k.b + 4; }); };
  const TREE = ['....DDDD....', '..DDDDLDDD..', '.DDLLDDDDDD.', 'DDDLDDDDDLDD', 'DDDDDDDLDDDD', 'DDLDDDDDDDDD', '.DDDDDLDDDD.', '..DDDDDDDD..', '....DTTD....', '.....TT.....', '.....TT.....'];
  /* The trackside, in the same dots (our own drawing; the mood board gave the list, not the pictures): patches of sand,
     parasols seen from above with their shadows, hay bales. They stand in
     the two margins, left of the text column and right of the scene counter; only the sand may run a little under the text.
     Colours are held down for the night ground, so the screen stays the brightest thing on the page. */
  const h2 = function (x, y) { const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return n - Math.floor(n); };
  const sand = function (cx, cy, a, b) {
    for (let y = Math.floor(cy - b - 2); y <= cy + b + 2; y++) for (let x = Math.floor(cx - a - 2); x <= cx + a + 2; x++) {
      if (y < top || x < 0 || x >= W || y >= H) continue;
      const d = Math.pow((x - cx) / a, 2) + Math.pow((y - cy) / b, 2) + (h2(Math.floor(x / 3), Math.floor(y / 3)) - 0.5) * 0.22;
      if (d > 1) continue;
      const n = h2(x, y);
      g.fillStyle = d > 0.86 ? '#2a2c1a' : (n > 0.93 ? '#55492a' : (n < 0.06 ? '#2c2716' : '#3d351f')); g.fillRect(x, y, 1, 1);
    }
  };
  const parasol = function (cx, cy, R, c1) {
    const inside = function (dx_, dy_, r) { const ax = Math.abs(dx_), ay = Math.abs(dy_); return Math.max(ax, ay, (ax + ay) * 0.7071) <= r; };
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (inside(x, y, R) && cy + y + 4 >= top) { g.fillStyle = 'rgba(0, 0, 0, 0.42)'; g.fillRect(cx + x + 4, cy + y + 4, 1, 1); }
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
      if (!inside(x, y, R) || cy + y < top) continue;
      const seg = Math.floor((Math.atan2(y, x) + Math.PI + Math.PI / 8) / (Math.PI / 4)) % 2, lit = x + y < -R * 0.25, dim = x + y > R * 0.55;
      g.fillStyle = seg ? (lit ? c1[1] : (dim ? c1[2] : c1[0])) : (lit ? '#c9ccc6' : (dim ? '#70746f' : '#9da19b'));
      g.fillRect(cx + x, cy + y, 1, 1);
    }
    g.fillStyle = '#16191a'; g.fillRect(cx - 1, cy - 1, 2, 2);
    keep.push({ l: cx - R, r: cx + R + 4, t: cy - R, b: cy + R + 4 });
  };
  const RED = ['#a32a20', '#cf3a2d', '#6c1a14'], BLUE = ['#2456a8', '#3672d6', '#17376d'];
  const bale = function (x, y) {
    if (y < top) return;
    g.fillStyle = 'rgba(0, 0, 0, 0.4)'; g.fillRect(x + 2, y + 2, 10, 10);
    g.fillStyle = '#7a6328'; g.fillRect(x + 1, y, 8, 10); g.fillRect(x, y + 1, 10, 8);
    g.fillStyle = '#9a7f38'; g.fillRect(x + 1, y + 1, 8, 1); g.fillRect(x + 1, y + 1, 1, 7);
    g.fillStyle = '#4f3f18'; g.fillRect(x + 3, y, 1, 10); g.fillRect(x + 6, y, 1, 10); g.fillRect(x, y + 5, 10, 1);
    keep.push({ l: x, r: x + 12, t: y, b: y + 12 });
  };
  if (wide.matches) {
    const L = Math.max(18, (copy ? copy.l : Math.round(W * 0.12)) - 7), R0 = (count ? count.r : rr) + 9, Rw = Math.max(18, W - R0);
    // left margin: sand, a big red parasol above, three bales, a small blue parasol low down
    sand(Math.round(L * 0.9), H, Math.round(L * 0.92), Math.round(H * 0.2));      // at the foot of the page, half of it below the edge
    parasol(Math.round(L * 0.3), Math.round(H * 0.31), 13, RED);
    [0, 1, 2].forEach(function (n) { bale(Math.round(L * 0.66), Math.round(H * 0.67) + n * 13); });
    parasol(Math.round(L * 0.24), Math.round(H * 0.62), 9, BLUE);
    // right margin: a blue parasol, sand at the foot with two bales, a red parasol cut by the page's corner
    sand(R0 + Math.round(Rw * 0.5), Math.round(H * 0.84), Math.round(Rw * 0.42), Math.round(H * 0.09));
    parasol(R0 + Math.round(Rw * 0.36), Math.round(H * 0.56), 13, BLUE);
    [0, 1].forEach(function (n) { bale(R0 + Math.round(Rw * 0.2) + n * 13, Math.round(H * 0.8)); });
    parasol(W - 5, Math.round(H * 0.4), 10, RED);
  }
  // three small stands, each set by hand: top left, bottom left, bottom right. Given as shares of the page
  [[0.018, 0.2], [0.05, 0.255], [0.012, 0.33], [0.03, 0.74], [0.066, 0.8], [0.02, 0.87], [0.925, 0.7], [0.962, 0.76], [0.94, 0.85]].forEach(function (q) {
    const x = Math.round(q[0] * W), y = Math.round(q[1] * H);
    if (!free(x, y, 12, 11)) return;
    for (let row = 0; row < TREE.length; row++) for (let col = 0; col < 12; col++) {
      const t = TREE[row][col]; if (t === '.') continue;
      g.fillStyle = t === 'D' ? '#05110b' : (t === 'L' ? '#113222' : '#2a1d12'); g.fillRect(x + col, y + row, 1, 1);
    }
    keep.push({ l: x, r: x + 12, t: y, b: y + 11 });
  });
  g.globalAlpha = 1;
  drawLights();
}

function build() {
  renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  renderer.setClearColor(VERGE, 1);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(28, 0.74, 1, 200);
  camera.up.set(0, 0, -1);
  camera.position.set(0, 36, 3.2); camera.lookAt(0, 0, -0.4);

  const tarmac = slab(10.74, 80, 0, 0, ASPHALT); tarmac.position.y = -0.02; scene.add(tarmac);
  // kerbs: red and white, running with the road
  kerbs = new THREE.Group();
  for (let z = -31.2; z < 31; z += 1.2) { const red = Math.round(z / 1.2) % 2 === 0; kerbs.add(slab(0.5, 1.2, -5.62, z, red ? 0xd8241a : PAINT)); kerbs.add(slab(0.5, 1.2, 5.62, z, red ? 0xd8241a : PAINT)); }
  scene.add(kerbs);
  dashes = new THREE.Group();
  for (let z = -31.2; z < 31; z += 2.4) { dashes.add(slab(0.16, 1.1, -1.75, z, PAINT)); dashes.add(slab(0.16, 1.1, 1.75, z, PAINT)); }
  scene.add(dashes);
  startLine = slab(10.6, 0.4, 0, 60, PAINT); scene.add(startLine);
  finish = chequer(-40); scene.add(finish);

  LANES.forEach(function (x) { rivals.push({ x: x, z: 0 }); });      // rival i holds place i + 1 while it is ahead of you

  ready = true;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(landscape);
  win.classList.add('has-grid');
  try { best = Number(sessionStorage.getItem('aan-seo-best')) || 0; } catch (err) { best = 0; }
  resize();
  if (landOn) { document.documentElement.setAttribute('data-sx-var', 'plain'); landscape(); }
  window.__seo.use(frame, null, true);
  if (still()) { finishStill(); draw(); } else { grid(); draw(); waitFrom = performance.now(); wait = waitFrom + 1500; }
  new MutationObserver(function () { if (still()) { finishStill(); draw(); } else start(); }).observe(dx, { attributes: true, attributeFilter: ['data-scene'] });
  window.addEventListener('resize', function () { resize(); draw(); landscape(); });
  new MutationObserver(landscape).observe(dx, { attributes: true, attributeFilter: ['data-scene'] });
  // you steer only with the pointer on the screen itself; off it, the car drives on its own
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || still()) return;
    const r = win.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { hand = false; return; }
    hand = true; moved = performance.now(); aim = Math.max(-3.3, Math.min(3.3, ((e.clientX - r.left) / r.width - 0.5) * 2 * 4.1));
  });
  document.documentElement.addEventListener('pointerleave', function () { hand = false; });
  // the race again: a click on the screen itself
  document.addEventListener('click', function (e) {
    if (still() || !e.target.closest) return;
    const r = win.getBoundingClientRect();
    if (e.target.closest('a, button, input') || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    // the click: no waiting for the lights. The car goes, straight through the field
    if (isWon || (!racing && !wait)) grid();
    wait = 0; racing = true; rush = true; window.__seo.pulse(0.5); run();
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) run(); });
  const mode = function () { if (still()) { finishStill(); draw(); } else { start(); } };
  if (calm.addEventListener) calm.addEventListener('change', mode);
  wide.addEventListener('change', mode);
  window.__race = { rush: function () { return rush; }, rivals: rivals, me: function () { return px; }, at: function () { return pz; }, place: function () { return place; }, held: function () { return !!held; } };
  run();
}

function still() { return calm.matches || !wide.matches; }
// where rival i is, nose to tail, measured from your car: ahead is negative. Third is passed first, the leader last
// Each car has its own third of the race: within it, it goes from clear ahead to clear behind; outside it, it keeps a
// place's distance. So only one car is ever alongside you, and there is always a way past it.
const CLEAR = LONG * 1.15;
function rel(i, at) {
  const u = at - (N - 1 - i) - 0.5;
  return Math.abs(u) <= 0.5 ? u * 2 * CLEAR : (u < 0 ? -1 : 1) * (CLEAR + (Math.abs(u) - 0.5) * GAP);
}
function climb(at) { const p = at / N; return Z0 + (Z1 - Z0) * (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2); }
function lay() { pz = climb(prog); rivals.forEach(function (r, i) { r.x = LANES[i] + (r.off || 0); r.z = pz + rel(i, prog); }); place = 1 + rivals.filter(function (r) { return r.z < pz; }).length; }
let isWon = false, wonAt = 0;
const KIND = ['ORGANIC POSITION', 'CONTEXTUAL POSITION', 'GOOGLE MY BUSINESS'];
function won(on) { if (on && !isWon) wonAt = performance.now(); isWon = on; stage.classList.toggle('is-won', on); }
function tell(on) { if (hint) hint.classList.toggle('is-on', on); }
// on the grid: fourth, the start line just ahead
function grid() {
  rush = false; rivals.forEach(function (r) { r.off = 0; });
  prog = 0; racing = false; speed = 0; road = 0; held = 0; wasHeld = false; clock = 0; if (!hand) px = aim = 0;
  lay(); startLine.position.z = pz - 3.2; finish.position.z = -40;
  won(false); tell(false);
}
// the result as a still: first, the field behind
function finishStill() {
  rush = false; rivals.forEach(function (r) { r.off = 0; });
  prog = N; racing = false; px = aim = 0; speed = 0; lay();
  startLine.position.z = 60; finish.position.z = pz + 3.4;
  won(true); tell(false);
}
function start() { grid(); waitFrom = performance.now(); wait = waitFrom + 1100; draw(); run(); }

function resize() {
  const r = win.getBoundingClientRect(), RH = Math.max(40, Math.round(RW * r.height / Math.max(1, r.width)));
  renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
  frame.width = RW; frame.height = RH;
  camera.aspect = r.width / r.height;
  camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(0.1845 / camera.aspect));      // the road is always the same number of dots wide, so cars never crowd
  camera.updateProjectionMatrix();
}
function draw() {
  if (!ready) return;
  dashes.position.z = road % 2.4; kerbs.position.z = road % 2.4;
  camera.updateMatrixWorld(true);            // the still frame is the first frame: the camera must be current before it is used
  spot.set(px, 0.6, pz).project(camera);
  window.__seo.band((1 - spot.y) / 2);
  renderer.render(scene, camera);
  compose();
  drawLights();
  window.__seo.dirty();
}
function run() { if (ready && !raf && !still() && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } }
function tick(now) {
  raf = 0;
  if (still() || document.hidden) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (wait && now >= wait) { wait = 0; racing = true; }                     // lights out
  // steering. Alongside another car you cannot move into it: your car slides along its side
  if (!hand || (held && now - held > 1700 && now - moved > 1300)) {          // nobody is steering: the car finds the gap itself
    const front = rivals.filter(function (r) { return r.z < pz && pz - r.z < GAP * 1.6 && Math.abs(r.x - px) < WIDE + 0.3; })[0];
    aim = front ? front.x + (front.x > 0.5 ? -1 : 1) * (WIDE + 0.35) : (hand ? aim : px * 0.98);
  }
  let nx = px + (aim - px) * Math.min(1, dt * 5.5);
  rivals.forEach(function (r) {
    if (Math.abs(r.z - pz) < LONG && Math.abs(r.x - nx) < WIDE) nx = r.x + (px >= r.x ? WIDE : -WIDE);
  });
  px = nx;
  let target = 0, blocked = false;
  if (racing) {
    // the race moves on only while the road ahead of your nose is clear
    // in a rush nobody holds you up: whoever is near pulls over, to whichever side has room
    rivals.forEach(function (r, i) {
      let want = 0;
      if (rush && Math.abs(r.z - pz) < 9 && Math.abs(LANES[i] - px) < 2.9) {
        let side = LANES[i] - px > 0.05 ? 1 : (LANES[i] - px < -0.05 ? -1 : (i % 2 ? 1 : -1));
        if (Math.abs(px + side * 2.9) > 4.2) side = -side;
        want = px + side * 2.9 - LANES[i];
      }
      r.off = (r.off || 0) + (want - (r.off || 0)) * Math.min(1, dt * (rush ? 12 : 4));
      if (rush && Math.abs(r.z - pz) < LONG && Math.abs(LANES[i] + r.off - px) < WIDE) r.off = px + (LANES[i] + r.off >= px ? WIDE : -WIDE) - LANES[i];
    });
    let step = dt / LEG * (rush ? 1.7 : 1);
    rivals.forEach(function (r, i) {
      const now_ = rel(i, prog), next = rel(i, prog + step);
      if (!rush && now_ <= -LONG && next > -LONG && Math.abs(r.x - px) < WIDE) { step = Math.max(0, (-LONG - now_) / (2 * CLEAR) - 0.0005); blocked = true; }
    });
    prog = Math.min(N, prog + step);
    target = blocked ? 9 : 17;
    const before = place; lay();
    if (rush) rivals.forEach(function (r, i) {      // and once more with everyone in their new places: never closer than a car's width
      if (Math.abs(r.z - pz) < LONG + 0.4 && Math.abs(r.x - px) < WIDE) { r.x = px + (r.x >= px ? WIDE : -WIDE); r.off = r.x - LANES[i]; }
    });
    if (place < before) window.__seo.pulse(place === 1 ? 0.95 : 0.6);       // a place taken: the picture breaks up, once
    clock += dt;
    if (prog >= N) {
      racing = false; rush = false; finish.position.z = -14; won(true);
      holdUntil = now + 600; speed = 0;      // P01 is held for a moment: the road stops dead, then rolls on calmly
      if (!best || clock < best) { best = clock; try { sessionStorage.setItem('aan-seo-best', String(best)); } catch (err) { /* private mode: the best time lasts for this page only */ } }
    }
  } else { lay(); target = prog >= N ? (now < holdUntil ? 0 : 10) : 0; }
  if (blocked && !wasHeld) { held = now; window.__seo.pulse(0.3); }
  if (!blocked) held = 0;
  wasHeld = blocked; tell(blocked && now - held > 500);
  speed += (target - speed) * Math.min(1, dt * 3);
  road += speed * dt;
  startLine.position.z += speed * dt;
  if (finish.position.z > -39) finish.position.z = finish.position.z > 22 ? -40 : finish.position.z + speed * dt;
  draw();
  raf = requestAnimationFrame(tick);
}

if (window.__seo) { try { build(); } catch (err) { win.classList.remove('has-grid'); } }
