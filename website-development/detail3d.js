/* All Auto Network — the service page's car, in three dimensions. A 911 GT3 R drawn as a study:
   feature edges and vertices over a dark body that hides what is behind it. Each scene is a camera
   position; the camera travels between them and leans a little with the pointer.
   Desktop only. If anything here fails, the page keeps its flat picture of the car. */
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/three/loaders/GLTFLoader.js';

const dx = document.querySelector('.dx');
const host = document.querySelector('.dx-car3d');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 992px)');

if (dx && host && wide.matches) start();

function start() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const car = new THREE.Group();
  car.rotation.y = Math.PI;      // the model's nose points down -Z; turn it to face the camera's side
  scene.add(car);

  // where the camera stands in each scene: azimuth and elevation in degrees, distance, and what it looks at
  const POSES = [
    { az: 40, el: 10, d: 8.8, t: [0, 0.55, 0] },         // the whole car, three-quarter front
    { az: 16, el: 5, d: 5.9, t: [0, 0.5, 1.3] },        // in on the nose
    { az: 148, el: 14, d: 7.6, t: [0, 0.6, -0.9] }      // round to the tail and the wing
  ];
  const cur = Object.assign({}, POSES[0], { t: POSES[0].t.slice() });
  let from = null, to = POSES[0], t0 = 0, moving = false;
  const DUR = 1500, SPEED = 1.5;
  let px = 0, py = 0, tx = 0, ty = 0, reveal = 0, ready = false, raf = 0;
  // the framing: for each scene, how far to zoom and where to slide the picture so the whole car
  // stands in the free part of the screen — right of the headline, left of the counter, above the caption
  const FIT = POSES.map(function () { return { z: 1, ox: 0, oy: 0 }; });
  const probe = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const samples = [];
  const v = new THREE.Vector3();
  let idx = 0, fromFit = FIT[0];
  cur.z = 1; cur.ox = 0; cur.oy = 0;

  const BLUE = new THREE.Color('#5f93ff'), PALE = new THREE.Color('#a9c6ff'), GOLD = new THREE.Color('#edb000');
  const lineMats = [], pointMats = [];
  const spinners = [];
  let pulse0 = 0;
  function dress(geo, opts, parent) {
    parent = parent || car;
    const fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x060b1c, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }));
    const lm = new THREE.LineBasicMaterial({ color: opts.line, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(geo, opts.angle), lm);
    const pm = new THREE.PointsMaterial({ color: opts.dot, size: opts.size, sizeAttenuation: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const dots = new THREE.Points(geo, pm);
    lm.userData.o = opts.lo; pm.userData.o = opts.po;
    lineMats.push(lm); pointMats.push(pm);
    parent.add(fill, lines, dots);
  }
  function sample(geo) {
    const pos = geo.attributes.position, step = Math.max(1, Math.ceil(pos.count / 1500));
    for (let i = 0; i < pos.count; i += step) samples.push(new THREE.Vector3().fromBufferAttribute(pos, i));
  }
  // the four wheels come as one mesh: part it by corner, hang each on its own axle, so they can turn
  function wheels(geo, opts) {
    const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position.array;
    g.computeBoundingBox();
    const mid = g.boundingBox.getCenter(new THREE.Vector3());
    const parts = [[], [], [], []];
    for (let i = 0; i < p.length; i += 9) {
      const cx = (p[i] + p[i + 3] + p[i + 6]) / 3, cz = (p[i + 2] + p[i + 5] + p[i + 8]) / 3;
      const part = parts[(cx > mid.x ? 1 : 0) + (cz > mid.z ? 2 : 0)];
      for (let k = 0; k < 9; k++) part.push(p[i + k]);
    }
    parts.forEach(function (arr) {
      if (!arr.length) return;
      const w = new THREE.BufferGeometry();
      w.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      w.computeBoundingBox();
      const c = w.boundingBox.getCenter(new THREE.Vector3());
      w.translate(-c.x, -c.y, -c.z);
      const axle = new THREE.Group();
      axle.position.copy(c);
      axle.userData.r = (w.boundingBox.max.y - w.boundingBox.min.y) / 2;
      car.add(axle);
      spinners.push(axle);
      dress(w, opts, axle);
    });
  }

  // the ground the car stands on, drawn in one pass: a field of dots, the lane's lines, and a pool of
  // light under the nose. It runs backward under the car, so the car is driving while it stands still.
  const floorMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uWave: { value: 0 }, uShow: { value: 0 }, uNose: { value: new THREE.Vector2(0, 1.6) },
      uDot: { value: new THREE.Color('#8fb2ff') }, uGlow: { value: new THREE.Color('#3f7dff') } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: [
      'varying vec3 vW; uniform float uT, uShow, uWave; uniform vec2 uNose; uniform vec3 uDot, uGlow;',
      'void main(){',
      '  vec2 p = vW.xz; float r = length(p);',
      '  float fade = smoothstep(17.0, 2.5, r);',
      // the road: a fine field of dots, a wider survey grid with a cross at each crossing — all of it running
      '  vec2 rd = vec2(p.x, p.y + uT);',
      '  vec2 q = rd / 0.24;',
      '  float fw = fwidth(q.x) + fwidth(q.y);',
      '  float aa = max(fw * 0.6, 0.02);',
      '  float dots = smoothstep(0.07 + aa, 0.07 - aa, length(fract(q) - 0.5)) * smoothstep(0.9, 0.15, fw);',
      '  vec2 q2 = rd / 2.4; vec2 f2 = abs(fract(q2 - 0.5) - 0.5); vec2 w2 = fwidth(q2);',
      '  vec2 l2 = smoothstep(w2 * 1.4, w2 * 0.4, f2);',
      '  float grid = max(l2.x, l2.y) * 0.5;',
      '  float cross = max(l2.x * step(f2.y, 0.07), l2.y * step(f2.x, 0.07));',
      '  float ax = fwidth(p.x);',
      '  float lane = smoothstep(0.035 + ax, 0.035 - ax, abs(abs(p.x) - 3.3));',
      '  float dash = smoothstep(0.06 + ax, 0.06 - ax, abs(abs(p.x) - 7.2)) * step(fract(rd.y / 5.5), 0.42);',
      '  float mid = smoothstep(0.03 + ax, 0.03 - ax, abs(p.x)) * step(fract(rd.y / 2.2), 0.3) * step(2.9, abs(p.y));',
      // the platform: a dial round the car that does not run with the road — a tick each 5 degrees, longer each 15, longest each 45
      '  float ar = fwidth(r) + 0.0001;',
      '  float ring = smoothstep(0.012 + ar, 0.012 - ar, abs(r - 3.55)) + 0.6 * smoothstep(0.01 + ar, 0.01 - ar, abs(r - 4.9));',
      '  float an = atan(p.y, p.x) / 6.2831853 * 72.0; float fa = abs(fract(an + 0.5) - 0.5); float wa = fwidth(an) + 0.0001;',
      '  float idx = floor(an + 0.5);',
      '  float len = mod(idx, 9.0) == 0.0 ? 0.42 : (mod(idx, 3.0) == 0.0 ? 0.24 : 0.12);',
      '  float tick = smoothstep(0.05 + wa, 0.05 - wa, fa) * step(3.55, r) * step(r, 3.55 + len) * step(wa, 0.6);',
      '  float arc = smoothstep(0.02 + ar, 0.02 - ar, abs(r - 4.9)) * step(fract(an / 18.0 + 0.02), 0.16);',
      '  float wr = 1.2 + uWave * 10.0;',
      '  float wave = (smoothstep(0.9, 0.0, abs(r - wr)) * 0.5 + smoothstep(0.05 + ar, 0.05 - ar, abs(r - wr)) * 0.9) * (1.0 - uWave) * step(0.001, uWave);',
      '  vec2 g = (p - uNose) / vec2(3.1, 2.1);',
      '  float glow = exp(-dot(g, g) * 1.6);',
      '  glow *= 1.0 + (1.0 - uWave) * step(0.001, uWave) * 1.6;',
      '  vec3 c = (uDot * ((dots * 0.34 + grid * 0.1 + cross * 0.45 + lane * 0.13 + dash * 0.16 + mid * 0.14) * fade + (ring * 0.15 + tick * 0.26 + arc * 0.24) * smoothstep(13.0, 4.0, r) + wave) + uGlow * glow * 0.36) * uShow;',
      '  float a = clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0);',
      '  gl_FragColor = vec4(c / max(a, 0.0001), a);',      // only the light is laid down: the page shows through the dark
      '}'].join('\n')
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), floorMat);
  floor.renderOrder = -1;
  scene.add(floor);

  new GLTFLoader().load('gt3r.glb', function (gltf) {
    gltf.scene.updateMatrixWorld(true);
    let tris = 0;
    gltf.scene.traverse(function (o) {
      if (!o.isMesh) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      o.geometry.applyMatrix4(o.matrixWorld);
      sample(o.geometry);
      if (o.name === 'wheels') wheels(o.geometry, { line: GOLD, dot: GOLD, angle: 24, size: 1.2, lo: 0.5, po: 0.28 });
      else if (o.name === 'glass') dress(o.geometry, { line: PALE, dot: PALE, angle: 20, size: 1, lo: 0.3, po: 0.12 });
      else dress(o.geometry, { line: BLUE, dot: PALE, angle: 16, size: 1.25, lo: 0.62, po: 0.34 });
    });
    if (hudTris) hudTris.textContent = Math.round(tris).toLocaleString('en-US');
    // stand the ground under the tyres, and the light under the nose
    car.updateMatrixWorld(true);
    let lowY = Infinity, noseZ = -Infinity;
    samples.forEach(function (sp) { v.copy(sp).applyMatrix4(car.matrixWorld); if (v.y < lowY) lowY = v.y; if (v.z > noseZ) noseZ = v.z; });
    floor.position.y = lowY - 0.005;
    floorMat.uniforms.uNose.value.set(0, noseZ - 0.9);
    ready = true;
    dx.classList.add('has-3d');
    size();
    kick();
  }, undefined, function () { host.remove(); });

  function size() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    fit(w, h);
    if (!moving) { cur.z = FIT[idx].z; cur.ox = FIT[idx].ox; cur.oy = FIT[idx].oy; }
  }
  addEventListener('resize', function () { size(); kick(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); kick(); });

  function textRight(el) {
    const r = document.createRange(); r.selectNodeContents(el);
    return el.getBoundingClientRect().left + r.getBoundingClientRect().width;
  }
  function fit(w, h) {
    if (!samples.length) return;
    const hr = host.getBoundingClientRect();
    const gap = Math.max(28, w * 0.03);
    const mast = document.querySelector('.mast'), count = dx.querySelector('.dx-count'), copy = dx.querySelector('.dx-copy');
    const foot = dx.querySelector('.foot'), hint = dx.querySelector('.dx-hint');
    const lines = dx.querySelectorAll('.dx-copy h1 .ln');
    let left = copy ? copy.getBoundingClientRect().right : 0;
    lines.forEach(function (l) { left = Math.max(left, textRight(l)); });
    left = (left || w * 0.36) - hr.left + gap;
    const right = (count ? count.getBoundingClientRect().left : w * 0.94) - hr.left - gap;
    const tag = dx.querySelector('.dx-ghost span');      // the fact's label stays readable above the roof
    const top = (tag ? tag.getBoundingClientRect().bottom + 14 : mast ? mast.getBoundingClientRect().bottom + 8 : h * 0.12) - hr.top;
    const floor = (hint ? hint.getBoundingClientRect().top : foot ? foot.getBoundingClientRect().top : h * 0.9) - hr.top - gap * 0.6;
    car.updateMatrixWorld(true);
    probe.aspect = w / h; probe.updateProjectionMatrix();
    POSES.forEach(function (p, n) {
      const sw = Math.max(120, right - left), sh = Math.max(90, floor - top);
      const az = THREE.MathUtils.degToRad(p.az), el = THREE.MathUtils.degToRad(p.el), c = Math.cos(el);
      probe.position.set(p.t[0] + Math.sin(az) * c * p.d, p.t[1] + Math.sin(el) * p.d, p.t[2] + Math.cos(az) * c * p.d);
      probe.lookAt(p.t[0], p.t[1], p.t[2]);
      probe.updateMatrixWorld(true);
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (let i = 0; i < samples.length; i++) {
        v.copy(samples[i]).applyMatrix4(car.matrixWorld).project(probe);
        const X = (v.x + 1) * 0.5 * w, Y = (1 - v.y) * 0.5 * h;
        if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
      }
      const bw = x1 - x0, bh = y1 - y0;
      const z = Math.min(sw / bw, sh / bh);
      const cx = w / 2 + ((x0 + x1) / 2 - w / 2) * z, cy = h / 2 + ((y0 + y1) / 2 - h / 2) * z;
      const gx = left + sw / 2, gy = top + (sh - bh * z) * 0.56 + bh * z / 2;
      const f = FIT[n];
      f.z = z; f.ox = cx - gx; f.oy = cy - gy;
      f.cx = gx; f.cy = gy; f.w = bw * z; f.h = bh * z;
    });
    mark();
  }

  // the instrument frame round the car follows the scene; its readouts are the camera's own numbers
  const hudAz = dx.querySelector('[data-hud="az"]'), hudEl = dx.querySelector('[data-hud="el"]'), hudTris = dx.querySelector('[data-hud="tris"]');
  let lastAz = null, lastEl = null;
  function mark() {
    const f = FIT[idx];
    if (!f.w) return;
    dx.style.setProperty('--c3x', f.cx.toFixed(1) + 'px'); dx.style.setProperty('--c3y', f.cy.toFixed(1) + 'px');
    dx.style.setProperty('--c3w', f.w.toFixed(1) + 'px'); dx.style.setProperty('--c3h', f.h.toFixed(1) + 'px');
  }
  function readout(az, el) {
    const a = ((Math.round(az) % 360) + 360) % 360, e = Math.round(el);
    if (hudAz && a !== lastAz) { lastAz = a; hudAz.textContent = ('00' + a).slice(-3) + '\u00b0'; }
    if (hudEl && e !== lastEl) { lastEl = e; hudEl.textContent = ('0' + e).slice(-2) + '\u00b0'; }
  }

  function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function place() {
    // the pointer swings the camera round the car and over it, with a lag: the whole scene answers, not a layer
    const azd = cur.az + px * 40, eld = Math.max(2.5, cur.el - py * 13);
    readout(azd, eld);
    const az = THREE.MathUtils.degToRad(azd), el = THREE.MathUtils.degToRad(eld);
    const c = Math.cos(el);
    camera.position.set(cur.t[0] + Math.sin(az) * c * cur.d, cur.t[1] + Math.sin(el) * cur.d, cur.t[2] + Math.cos(az) * c * cur.d);
    camera.lookAt(cur.t[0], cur.t[1], cur.t[2]);
  }
  function frame(now) {
    raf = 0;
    let busy = false;
    if (moving) {
      const k = Math.min(1, (now - t0) / DUR), e = ease(k);
      cur.az = from.az + (to.az - from.az) * e;
      cur.el = from.el + (to.el - from.el) * e;
      cur.d = from.d + (to.d - from.d) * e - Math.sin(k * Math.PI) * 0.5;      // a breath outward on the way round
      for (let i = 0; i < 3; i++) cur.t[i] = from.t[i] + (to.t[i] - from.t[i]) * e;
      const g = FIT[idx];
      cur.z = fromFit.z + (g.z - fromFit.z) * e; cur.ox = fromFit.ox + (g.ox - fromFit.ox) * e; cur.oy = fromFit.oy + (g.oy - fromFit.oy) * e;
      if (k < 1) busy = true; else moving = false;
    }
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    dx.style.setProperty('--tx', px.toFixed(3)); dx.style.setProperty('--ty', py.toFixed(3));
    if (Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002) busy = true;
    if (reveal < 1) {
      reveal = calm.matches ? 1 : Math.min(1, reveal + 0.012);
      lineMats.forEach(function (m) { m.opacity = m.userData.o * reveal; });
      pointMats.forEach(function (m) { m.opacity = m.userData.o * reveal; });
      if (reveal < 1) busy = true;
    }
    floorMat.uniforms.uShow.value = reveal;
    // the pulse on a change of scene: the car's lines flare and settle, a ring of light runs out over the ground
    if (pulse0 && now < pulse0) busy = true;
    else if (pulse0) {
      const k = Math.min(1, (now - pulse0) / 1100), flare = Math.pow(1 - k, 2) * (0.6 + 0.4 * Math.cos(k * 18));
      floorMat.uniforms.uWave.value = k < 1 ? Math.max(0.002, 1 - Math.pow(1 - k, 2.2)) : 0;
      lineMats.forEach(function (m) { m.opacity = Math.min(1, m.userData.o * reveal * (1 + flare * 1.5)); });
      pointMats.forEach(function (m) { m.opacity = Math.min(1, m.userData.o * reveal * (1 + flare * 2.2)); });
      if (k < 1) busy = true; else pulse0 = 0;
    }
    if (!calm.matches) {      // the road keeps running, and the wheels turn at the road's speed
      floorMat.uniforms.uT.value = (now / 1000 * SPEED) % 22; busy = true;
      spinners.forEach(function (a) { a.rotation.x = -(now / 1000 * SPEED / (a.userData.r || 0.34)) % (Math.PI * 2); });
    }
    place();
    camera.zoom = cur.z;
    camera.setViewOffset(host.clientWidth, host.clientHeight, cur.ox, cur.oy, host.clientWidth, host.clientHeight);
    renderer.render(scene, camera);
    if (busy) raf = requestAnimationFrame(frame);
  }
  function kick() { if (ready && !raf) raf = requestAnimationFrame(frame); }

  new MutationObserver(function () {
    const n = Number(dx.getAttribute('data-scene')) || 0;
    if (POSES[n] === to) return;
    from = { az: cur.az, el: cur.el, d: cur.d, t: cur.t.slice() };
    to = POSES[n];
    fromFit = { z: cur.z, ox: cur.ox, oy: cur.oy };
    idx = n; mark();
    if (!calm.matches) { pulse0 = performance.now() + (drag ? 0 : 520); }      // when the camera travels, the pulse lands as it arrives
    if (drag) return;      // the hand has the car: the words follow, the camera stays with the hand
    if (calm.matches) { Object.assign(cur, to, { t: to.t.slice() }, { z: FIT[n].z, ox: FIT[n].ox, oy: FIT[n].oy }); moving = false; }
    else { t0 = performance.now(); moving = true; }
    kick();
  }).observe(dx, { attributes: true, attributeFilter: ['data-scene'] });

  addEventListener('pointermove', function (e) {
    if (calm.matches || e.pointerType === 'touch') return;
    tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
    kick();
  });

  // ---------- the car turns in the hand. Dragging swings the camera round it; whichever scene's
  // view is nearest takes the words, and on letting go the camera settles into that view.
  let drag = null;
  function wrap(a) { return ((a + 180) % 360 + 360) % 360 - 180; }
  function over(e) {
    const f = FIT[idx], r = host.getBoundingClientRect();
    if (!ready || !f.w || e.target.closest('a, button, .dx-copy')) return false;
    const x = e.clientX - r.left, y = e.clientY - r.top;
    return Math.abs(x - f.cx) < f.w / 2 + 30 && Math.abs(y - f.cy) < f.h / 2 + 30;
  }
  function settle() {
    from = { az: to.az + wrap(cur.az - to.az), el: cur.el, d: cur.d, t: cur.t.slice() };
    fromFit = { z: cur.z, ox: cur.ox, oy: cur.oy };
    if (calm.matches) { Object.assign(cur, to, { t: to.t.slice() }, { z: FIT[idx].z, ox: FIT[idx].ox, oy: FIT[idx].oy }); moving = false; }
    else { t0 = performance.now(); moving = true; }
    kick();
  }
  dx.addEventListener('pointerdown', function (e) {
    if (e.button || !over(e)) return;
    drag = { x: e.clientX, az: cur.az, id: e.pointerId };
    moving = false;
    try { dx.setPointerCapture(e.pointerId); } catch (err) {}
    dx.classList.add('is-drag', 'has-turned');
    e.preventDefault();
  });
  dx.addEventListener('pointermove', function (e) {
    if (!drag) { dx.classList.toggle('can-drag', over(e)); return; }
    if (e.pointerId !== drag.id) return;
    cur.az = drag.az - (e.clientX - drag.x) * 0.32;
    let best = 0, bd = 1e9;
    POSES.forEach(function (p, n) { const d = Math.abs(wrap(cur.az - p.az)); if (d < bd) { bd = d; best = n; } });
    if (best !== idx && window.__detail) window.__detail.go(best, true);
    kick();
  });
  function drop(e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    dx.classList.remove('is-drag');
    settle();
  }
  dx.addEventListener('pointerup', drop);
  dx.addEventListener('pointercancel', drop);

  window.__car3d = { poses: POSES, fit: FIT, state: function () { return { ready: ready, reveal: reveal, moving: moving, cur: cur }; } };
}
