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
  } catch (e) { dx.classList.add('no-3d'); return; }
  // a software renderer (office PCs over RDP/VDI, no GPU) cannot hold this scene at speed: keep the still picture
  try {
    const gl = renderer.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    if (/swiftshader|llvmpipe|software|basic render/i.test(name) && !/[?&]gpu=force/.test(location.search)) { renderer.dispose(); host.remove(); dx.classList.add('no-3d'); return; }
  } catch (e) {}
  renderer.domElement.addEventListener('webglcontextlost', function (e) { e.preventDefault(); ready = false; dx.classList.remove('has-3d'); dx.classList.add('no-3d'); host.remove(); });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  // the scene's colours come from the page (CSS custom properties on the stage), so a page can re-colour it
  const tint = function (name, fallback) { const v = getComputedStyle(dx).getPropertyValue(name).trim(); return new THREE.Color(v || fallback); };
  const BLUE = tint('--car-line', '#5f93ff'), PALE = tint('--car-pale', '#a9c6ff'), GOLD = tint('--car-wheel', '#edb000');
  const BODY = tint('--car-body', '#060b1c');
  const num = function (name, fallback) { const v = parseFloat(getComputedStyle(dx).getPropertyValue(name)); return isFinite(v) ? v : fallback; };
  const WHEEL = tint('--wheel-line', '#d6a640'), TYRE = tint('--wheel-dot', '#4e6596');
  // on a light page light cannot be added to the ground: the drawing is laid down as ink instead
  const INK = getComputedStyle(dx).getPropertyValue('--car-blend').trim() === 'normal';
  const BLEND = INK ? THREE.NormalBlending : THREE.AdditiveBlending;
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
  // a page may bring its own views: data-poses on the stage, same fields
  try { const own = JSON.parse(dx.dataset.poses || 'null'); if (own && own.length) { POSES.length = 0; own.forEach(function (p) { POSES.push(p); }); } } catch (e) {}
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


  const lineMats = [], pointMats = [];
  const spinners = [], steerers = [];
  // steering has a reason. At rest the front wheels point at the spot on the ground under the pointer:
  // the car is ready to drive to where you are looking. Between scenes they turn the way the car is
  // turning to show its next side, and straighten as it arrives.
  let steer = 0, turn = 0, hasPointer = false;
  const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2(), hit = new THREE.Vector3(), axle0 = new THREE.Vector3();
  function aim() {
    if (!hasPointer || !steerers.length) return 0;
    ray.setFromCamera(ndc, camera);
    let px0, pz0;
    if (ray.ray.intersectPlane(ground, hit)) { px0 = hit.x; pz0 = hit.z; }
    else { px0 = ray.ray.origin.x + ray.ray.direction.x * 60; pz0 = ray.ray.origin.z + ray.ray.direction.z * 60; }      // above the horizon: aim along the look
    const deg = THREE.MathUtils.radToDeg(Math.atan2(px0 - axle0.x, pz0 - axle0.z));      // 0 is straight ahead, the nose points down +Z
    // a spot behind the car is reached by backing up: the wheels ease back to straight as it goes dead astern
    const fold = Math.abs(deg) > 90 ? Math.sign(deg) * (180 - Math.abs(deg)) : deg;
    return Math.max(-30, Math.min(30, fold));
  }
  const FREE = dx.hasAttribute('data-free');
  let freeAz = null, markAz = 1e9;
  let lastT = 0;
  let pulse0 = 0, lap0 = 0, lapSpin = 0, lapFrom = 0, lapAz = 0, lapK = 0, oneWay = false, away = false;
  const LAP = 3600;
  function dress(geo, opts, parent) {
    parent = parent || car;
    const fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: BODY, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }));
    const lm = new THREE.LineBasicMaterial({ color: opts.line, transparent: true, opacity: 0, blending: BLEND, depthWrite: false });
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(geo, opts.angle), lm);
    const pm = new THREE.PointsMaterial({ color: opts.dot, size: opts.size, sizeAttenuation: false, transparent: true, opacity: 0, blending: BLEND, depthWrite: false });
    const dots = new THREE.Points(geo, pm);
    lm.userData.o = opts.lo; pm.userData.o = opts.po;
    lm.userData.cap = opts.cap || 1;      // how bright the pulse may push this line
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
      // hub turns the wheel left and right (the front pair steers); the axle inside it spins
      const hub = new THREE.Group(), axle = new THREE.Group();
      hub.position.copy(c);
      hub.add(axle);
      axle.userData.r = (w.boundingBox.max.y - w.boundingBox.min.y) / 2;
      car.add(hub);
      spinners.push(axle);
      if (c.z < mid.z) steerers.push(hub);      // the model's nose points down -Z
      dress(w, opts, axle);
    });
  }

  // the ground the car stands on, drawn in one pass: a field of dots, the lane's lines, and a pool of
  // light under the nose. It runs backward under the car, so the car is driving while it stands still.
  // the car's shadow: its own footprint, soft at the rim and darkest where the body sits low, with a
  // tighter, darker patch where each tyre meets the ground
  const SHADOW = [
    'uniform vec4 uBox; uniform vec2 uWh[4]; uniform vec3 uGo;',
    'float carShadow(vec2 p){',
    '  p -= uGo.xy;',
    '  vec2 d = abs(p - uBox.xy) - (uBox.zw - 0.32);',
    '  float sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.32;',
    '  float body = smoothstep(1.05, -0.2, sd);',
    '  body = body * body * (3.0 - 2.0 * body);',
    '  float core = smoothstep(0.1, -0.7, sd);',
    '  float w = 0.0;',
    '  for (int i = 0; i < 4; i++) { vec2 e = (p - uWh[i]) / vec2(0.3, 0.46); w = max(w, smoothstep(1.25, 0.25, length(e))); }',
    '  return clamp(body * 0.66 + core * 0.2 + w * 0.34, 0.0, 1.0) * uGo.z;',
    '}'].join('\n');
  const shadowU = { uGo: { value: new THREE.Vector3(0, 0, 1) }, uBox: { value: new THREE.Vector4(0, 0, 1, 2.3) }, uWh: { value: [new THREE.Vector2(), new THREE.Vector2(), new THREE.Vector2(), new THREE.Vector2()] } };
  const shadowMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uGo: shadowU.uGo, uBox: shadowU.uBox, uWh: shadowU.uWh, uShow: { value: 0 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying vec3 vW; uniform float uShow;\n' + SHADOW + '\nvoid main(){ gl_FragColor = vec4(0.0, 0.01, 0.03, carShadow(vW.xz) * 0.92 * uShow); }'
  });
  const floorMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: BLEND,
    uniforms: { uOff: { value: new THREE.Vector2() }, uDir: { value: new THREE.Vector2(0, 1) }, uGo: shadowU.uGo, uBox: shadowU.uBox, uWh: shadowU.uWh, uT: { value: 0 }, uWave: { value: 0 }, uShow: { value: 0 }, uNose: { value: new THREE.Vector2(0, 1.6) },
      uDot: { value: tint('--floor-dot', '#8fb2ff') }, uGlow: { value: tint('--floor-glow', '#3f7dff') } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: [
      'varying vec3 vW; uniform float uT, uShow, uWave; uniform vec2 uOff, uDir; uniform vec2 uNose; uniform vec3 uDot, uGlow;',
      SHADOW,
      'float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
      'void main(){',
      '  vec2 p = vW.xz; float r = length(p);',
      '  float fade = smoothstep(17.0, 2.5, r);',
      '  vec2 rd = p + uOff;',      // the ground has moved this far under the car; the wheels decide which way
      '  float ax = fwidth(p.x);',
      '  float lane = smoothstep(0.03 + ax, 0.03 - ax, abs(abs(p.x) - 3.3));',
      '  float road = 0.0;',
      // the radar: rings leave the car one after another, a beam goes round and lights them as it passes
      '  {',
      '    float k = r * 0.85 - uT * 0.32; float fk = fwidth(k) + 0.0001;',
      '    float rings = smoothstep(fk * 1.6, 0.0, abs(fract(k) - 0.5)) * smoothstep(0.5, 0.08, fk);',
      '    float a = atan(p.y, p.x) / 6.2831853;',
      '    float beam = pow(fract(a - uT * 0.07), 7.0);',
      '    float sp = abs(fract(a * 12.0 + 0.5) - 0.5); float fs = fwidth(a * 12.0) + 0.0001;',
      '    float spoke = smoothstep(fs * 1.5, 0.0, sp) * step(1.6, r) * step(fs, 0.5);',
      // a fine field of dots runs under it all with the road; the beam lifts the dots it passes over
      '    vec2 q = rd / 0.068; float fq = fwidth(q.x) + fwidth(q.y);',
      '    float qa = max(fq * 0.6, 0.02);',
      // an even field sliding along itself cannot be seen to move. So no two dots are alike: each has its own
      // brightness and a few burn bright; each is drawn out a little along the road; and bands of light run
      // back through the field faster than the road itself. The eye follows them, and the ground is going.
      '    vec2 qi = floor(q); vec2 qf = fract(q) - 0.5;',
      '    float rn = h21(mod(qi, 512.0));',
      '    float lit = 0.3 + 0.7 * rn + step(0.93, rn) * 1.9;',
      '    float flow = pow(0.5 + 0.5 * sin((dot(p, uDir) + uT * 2.6) * 1.15), 3.0);',
      '    float dots = smoothstep(0.06 + qa, 0.06 - qa, length(vec2(qf.x, qf.y * 0.5))) * smoothstep(1.3, 0.2, fq) * lit * (0.55 + 0.9 * flow);',
      '    road = rings * (0.16 + beam * 0.75) + beam * 0.09 + spoke * 0.07 + dots * (0.36 + beam * 0.6);',
      '  }',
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
      '  vec3 c = (uDot * ((road + lane * 0.14) * fade + (ring * 0.15 + tick * 0.26 + arc * 0.24) * smoothstep(13.0, 4.0, r) + wave) + uGlow * glow * 0.36) * uShow;',
      '  c *= 1.0 - carShadow(p) * 0.9;',      // no light on the ground where the car stands over it
      '  float a = clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0);',
      '  gl_FragColor = vec4(c / max(a, 0.0001), a);',      // only the light is laid down: the page shows through the dark
      '}'].join('\n')
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), floorMat);
  floor.renderOrder = -1;
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(14, 14).rotateX(-Math.PI / 2), shadowMat);
  shade.renderOrder = -2;
  scene.add(shade, floor);

  new GLTFLoader().load(new URL('gt3r.glb', import.meta.url).href, function (gltf) {
    gltf.scene.updateMatrixWorld(true);
    let tris = 0;
    gltf.scene.traverse(function (o) {
      if (!o.isMesh) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      o.geometry.applyMatrix4(o.matrixWorld);
      sample(o.geometry);
      // the wheels: the rim is the one gold drawing on the car; the tyre's dense cloud of points is a dim tone of
      // the scheme, like dark rubber. (All gold, the points stacked up into acid yellow.)
      if (o.name === 'wheels') wheels(o.geometry, { line: WHEEL, dot: TYRE, angle: 24, size: num('--wheel-size', 1), lo: num('--wheel-lo', 0.45), po: num('--wheel-po', 0.12), cap: 0.6 });
      else if (o.name === 'glass') dress(o.geometry, { line: PALE, dot: PALE, angle: 20, size: 1, lo: 0.3, po: 0.12 });
      else dress(o.geometry, { line: BLUE, dot: PALE, angle: 16, size: 1.25, lo: 0.62, po: 0.34 });
    });
    if (hudTris) hudTris.textContent = Math.round(tris).toLocaleString('en-US');
    // stand the ground under the tyres, and the light under the nose
    car.updateMatrixWorld(true);
    let lowY = Infinity, noseZ = -Infinity, x0 = Infinity, x1 = -Infinity, z0 = Infinity;
    samples.forEach(function (sp) { v.copy(sp).applyMatrix4(car.matrixWorld); if (v.y < lowY) lowY = v.y; if (v.z > noseZ) noseZ = v.z; if (v.z < z0) z0 = v.z; if (v.x < x0) x0 = v.x; if (v.x > x1) x1 = v.x; });
    floor.position.y = lowY - 0.005;
    shade.position.y = lowY - 0.008;
    ground.constant = -floor.position.y;
    axle0.set(0, 0, 0); steerers.forEach(function (h) { v.setFromMatrixPosition(h.matrixWorld); axle0.add(v); }); if (steerers.length) axle0.multiplyScalar(1 / steerers.length);
    shadowU.uBox.value.set((x0 + x1) / 2, (z0 + noseZ) / 2, (x1 - x0) / 2 * 0.94, (noseZ - z0) / 2 * 0.97);
    spinners.forEach(function (a, i) { if (i < 4) { v.setFromMatrixPosition(a.matrixWorld); shadowU.uWh.value[i].set(v.x, v.z); } });
    floorMat.uniforms.uNose.value.set(0, noseZ - 0.9);
    ready = true;
    dx.classList.add('has-3d');
    size();
    kick();
  }, undefined, function () { host.remove(); dx.classList.add('no-3d'); });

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
    const top = (mast ? mast.getBoundingClientRect().bottom + 8 : h * 0.12) - hr.top;
    const floor = (hint ? hint.getBoundingClientRect().top : foot ? foot.getBoundingClientRect().top : h * 0.9) - hr.top - gap * 0.6;
    // or the page marks the car's place itself: an element with data-car-zone
    const zone = dx.querySelector('[data-car-zone]');
    let zl = left, zr = right, zt = top, zb = floor, bias = 0.56;
    if (zone) { const r = zone.getBoundingClientRect(); zl = r.left - hr.left; zr = r.right - hr.left; zt = r.top - hr.top; zb = r.bottom - hr.top; bias = 0.5; }
    car.updateMatrixWorld(true);
    probe.aspect = w / h; probe.updateProjectionMatrix();
    B = { zl: zl, zr: zr, zt: zt, zb: zb, bias: bias, w: w, h: h };
    POSES.forEach(function (p, n) { fitPose(p, FIT[n]); });
    if (FREE) fitTurntable(FIT[0]);
    mark();
  }
  // free turning (a page with data-free): one size and one place for every side of the car. The fit is
  // taken over everything the car covers as it goes all the way round (and as the pointer tips the
  // camera), so turning it never makes it grow, shrink or slide.
  function fitTurntable(f) {
    const p = POSES[0], w = B.w, h = B.h;
    const sw = Math.max(120, B.zr - B.zl), sh = Math.max(90, B.zb - B.zt);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    [Math.max(2.5, p.el - 6.5), p.el, p.el + 6.5].forEach(function (eld) {
      const el = THREE.MathUtils.degToRad(eld), c = Math.cos(el);
      for (let a = 0; a < 360; a += 12) {
        const az = THREE.MathUtils.degToRad(a);
        probe.position.set(p.t[0] + Math.sin(az) * c * p.d, p.t[1] + Math.sin(el) * p.d, p.t[2] + Math.cos(az) * c * p.d);
        probe.lookAt(p.t[0], p.t[1], p.t[2]);
        probe.updateMatrixWorld(true);
        for (let i = 0; i < samples.length; i += 2) {
          v.copy(samples[i]).applyMatrix4(car.matrixWorld).project(probe);
          const X = (v.x + 1) * 0.5 * w, Y = (1 - v.y) * 0.5 * h;
          if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
        }
      }
    });
    const bw = x1 - x0, bh = y1 - y0, z = Math.min(sw / bw, sh / bh);
    const cx = w / 2 + ((x0 + x1) / 2 - w / 2) * z, cy = h / 2 + ((y0 + y1) / 2 - h / 2) * z;
    const gx = B.zl + sw / 2, gy = B.zt + sh / 2;
    f.z = z; f.ox = cx - gx; f.oy = cy - gy;
    hug(f);
  }
  // the instrument frame keeps to the side of the car that is showing (the car itself keeps its size)
  function hug(f) {
    const p = POSES[0], w = B.w, h = B.h;
    const az = THREE.MathUtils.degToRad(cur.az), el = THREE.MathUtils.degToRad(p.el), c = Math.cos(el);
    probe.position.set(p.t[0] + Math.sin(az) * c * p.d, p.t[1] + Math.sin(el) * p.d, p.t[2] + Math.cos(az) * c * p.d);
    probe.lookAt(p.t[0], p.t[1], p.t[2]);
    probe.updateMatrixWorld(true);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < samples.length; i += 2) {
      v.copy(samples[i]).applyMatrix4(car.matrixWorld).project(probe);
      const X = (v.x + 1) * 0.5 * w, Y = (1 - v.y) * 0.5 * h;
      if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
    }
    f.cx = w / 2 + ((x0 + x1) / 2 - w / 2) * f.z - f.ox; f.cy = h / 2 + ((y0 + y1) / 2 - h / 2) * f.z - f.oy;
    f.w = (x1 - x0) * f.z; f.h = (y1 - y0) * f.z;
  }
  // where one view of the car has to sit, and how large, to stand in the free part of the screen
  let B = null;
  function fitPose(p, f) {
    if (!B) return;
    const zl = B.zl, zr = B.zr, zt = B.zt, zb = B.zb, bias = B.bias, w = B.w, h = B.h;
    {
      const sw = Math.max(120, zr - zl), sh = Math.max(90, zb - zt);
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
      const gx = zl + sw / 2, gy = zt + (sh - bh * z) * bias + bh * z / 2;
      f.z = z; f.ox = cx - gx; f.oy = cy - gy;
      f.cx = gx; f.cy = gy; f.w = bw * z; f.h = bh * z;
    }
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
    const azd = cur.az + px * 40 * (1 - lapK), eld = Math.max(2.5, cur.el - py * 13 * (1 - lapK));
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
    floorMat.uniforms.uShow.value = reveal; shadowMat.uniforms.uShow.value = reveal;
    if (FREE && ready && !lap0) {
      if (freeAz !== null && !drag && !moving) {
        const gapAz = freeAz - cur.az;
        if (Math.abs(gapAz) > 0.03) { cur.az += gapAz * (calm.matches ? 1 : 0.085); busy = true; } else cur.az = freeAz;
      }
      POSES[0].az = cur.az;      // wherever it is left is its view now; its size and place stay as fitted (fitTurntable)
      const kf = calm.matches ? 1 : 0.14;
      cur.z += (FIT[0].z - cur.z) * kf; cur.ox += (FIT[0].ox - cur.ox) * kf; cur.oy += (FIT[0].oy - cur.oy) * kf;
      if (Math.abs(FIT[0].z - cur.z) > 0.0005) busy = true;
      if (Math.abs(cur.az - markAz) > 2) { markAz = cur.az; hug(FIT[0]); mark(); }
    }
    // the lap (click the car). First the camera lines up with the car — dead behind it, or dead ahead, whichever
    // is nearer — so the drive runs straight up or down the screen, in the car's own column and clear of the type.
    // Then it goes: away to the horizon growing small, or at you growing large; and it comes back in from behind.
    if (lap0) {
      let k = Math.min(1, (now - lap0) / LAP);
      if (oneWay && k >= 0.5) { k = 0.5; away = true; }      // gone, and staying gone until it is called back
      const s3 = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
      const lineUp = s3(k / 0.2) * (1 - s3((k - 0.8) / 0.2));
      cur.az = lapFrom + (lapAz - lapFrom) * lineUp;
      lapK = lineUp;
      let dist = 0, vis = 1;
      if (k > 0.14 && k <= 0.5) { const u = (k - 0.14) / 0.36, e = u * u * u; dist = e * 34; vis = 1 - Math.pow(u, 4); }
      else if (k > 0.5 && k < 0.86) { const u = (k - 0.5) / 0.36, e = 1 - Math.pow(1 - u, 3); dist = -(1 - e) * 30; vis = Math.min(1, u * 2.5); }
      car.position.set(0, 0, dist);
      lineMats.forEach(function (m) { m.opacity = m.userData.o * reveal * vis; });
      pointMats.forEach(function (m) { m.opacity = m.userData.o * reveal * vis; });
      shadowU.uGo.value.set(0, dist, vis);
      lapSpin += 0.12 + Math.min(0.6, Math.abs(dist) * 0.05);
      if (k >= 1) { lap0 = 0; lapK = 0; cur.az = to.az; dx.classList.remove('is-lap'); car.position.set(0, 0, 0); shadowU.uGo.value.set(0, 0, 1); pulse0 = now; }
      busy = true;
    }
    let lock;
    if (lap0) lock = 0;      // it drives straight
    else if (drag) lock = Math.max(-30, Math.min(30, drag.v * 2.4));      // dragged round: the wheels turn with the turn
    else if (FREE && freeAz !== null && Math.abs(freeAz - cur.az) > 0.6) lock = Math.max(-30, Math.min(30, -(freeAz - cur.az) * 1.6));      // turning on the wheel: the wheels lead the turn
    else if (moving) lock = -turn * 30 * Math.sin(Math.min(1, (now - t0) / DUR) * Math.PI);      // turning to the next scene
    else lock = aim();      // at rest: look at the pointer
    if (calm.matches) steer = lock; else { steer += (lock - steer) * 0.1; if (Math.abs(lock - steer) > 0.05) busy = true; }
    steerers.forEach(function (h) { h.rotation.y = THREE.MathUtils.degToRad(steer); });
    // the pulse on a change of scene: the car's lines flare and settle, a ring of light runs out over the ground
    if (pulse0 && now < pulse0) busy = true;
    else if (pulse0) {
      const k = Math.min(1, (now - pulse0) / 1100), flare = Math.pow(1 - k, 2) * (0.6 + 0.4 * Math.cos(k * 18));
      floorMat.uniforms.uWave.value = k < 1 ? Math.max(0.002, 1 - Math.pow(1 - k, 2.2)) : 0;
      lineMats.forEach(function (m) { m.opacity = Math.min(m.userData.cap, m.userData.o * reveal * (1 + flare * 1.5)); });
      pointMats.forEach(function (m) { m.opacity = Math.min(1, m.userData.o * reveal * (1 + flare * 2.2)); });
      if (k < 1) busy = true; else pulse0 = 0;
    }
    if (!calm.matches) {      // the road keeps running, and the wheels turn at the road's speed
      floorMat.uniforms.uT.value = now / 1000 * SPEED; busy = true;
      // the car goes where its front wheels point, so the ground runs back along that line, not straight astern
      const dt = Math.min(0.05, (now - (lastT || now)) / 1000); lastT = now;
      const head = THREE.MathUtils.degToRad(steer) * 0.85;
      const dirX = Math.sin(head), dirZ = Math.cos(head);
      floorMat.uniforms.uDir.value.set(dirX, dirZ);
      floorMat.uniforms.uOff.value.x += dirX * SPEED * dt; floorMat.uniforms.uOff.value.y += dirZ * SPEED * dt;
      spinners.forEach(function (a) { a.rotation.x = -(now / 1000 * SPEED / (a.userData.r || 0.34) + lapSpin) % (Math.PI * 2); });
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
    if (lap0) { Object.assign(cur, { el: to.el, d: to.d, t: to.t.slice() }); return; }
    if (!calm.matches) { pulse0 = performance.now() + (drag ? 0 : 520); }      // when the camera travels, the pulse lands as it arrives
    if (drag) return;      // the hand has the car: the words follow, the camera stays with the hand
    if (calm.matches) { Object.assign(cur, to, { t: to.t.slice() }, { z: FIT[n].z, ox: FIT[n].ox, oy: FIT[n].oy }); moving = false; }
    else { t0 = performance.now(); moving = true; turn = Math.sign(to.az - from.az) || 0; }
    kick();
  }).observe(dx, { attributes: true, attributeFilter: ['data-scene'] });

  addEventListener('pointermove', function (e) {
    if (calm.matches || e.pointerType === 'touch') return;
    tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
    const hr = host.getBoundingClientRect();
    ndc.set((e.clientX - hr.left) / hr.width * 2 - 1, -((e.clientY - hr.top) / hr.height * 2 - 1)); hasPointer = true;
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
    else { t0 = performance.now(); moving = true; turn = Math.sign(to.az - from.az) || 0; }
    kick();
  }
  dx.addEventListener('pointerdown', function (e) {
    if (e.button || !over(e)) return;
    if (lap0) return;
    drag = { x: e.clientX, az: cur.az, id: e.pointerId, lx: e.clientX, v: 0, far: 0, at: performance.now() };
    moving = false;
    try { dx.setPointerCapture(e.pointerId); } catch (err) {}
    dx.classList.add('is-drag', 'has-turned');
    e.preventDefault();
  });
  dx.addEventListener('pointermove', function (e) {
    if (!drag) { dx.classList.toggle('can-drag', over(e)); return; }
    if (e.pointerId !== drag.id) return;
    drag.far = Math.max(drag.far, Math.abs(e.clientX - drag.x));
    cur.az = drag.az - (e.clientX - drag.x) * 0.32;
    drag.v = drag.v * 0.7 + (e.clientX - drag.lx) * 0.3; drag.lx = e.clientX;
    let best = 0, bd = 1e9;
    POSES.forEach(function (p, n) { const d = Math.abs(wrap(cur.az - p.az)); if (d < bd) { bd = d; best = n; } });
    if (best !== idx && window.__detail) window.__detail.go(best, true);
    kick();
  });
  function drop(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const click = drag.far < 6 && performance.now() - drag.at < 450 && e.type === 'pointerup';
    drag = null;
    dx.classList.remove('is-drag');
    if (FREE) { freeAz = cur.az; POSES[0].az = cur.az; }
    settle();
    if (click && !calm.matches && !lap0) startLap(false);
  }
  function startLap(one) {
    if (lap0 || !ready || calm.matches) return false;
    moving = false;      // the lap takes the camera from where it is now
    lapFrom = to.az + wrap(cur.az - to.az);
    lapAz = Math.abs(wrap(lapFrom)) > 90 ? lapFrom + wrap(180 - lapFrom) : lapFrom + wrap(0 - lapFrom);
    oneWay = one; away = false;
    lap0 = performance.now(); pulse0 = lap0; dx.classList.add('is-lap'); kick();
    return true;
  }
  dx.addEventListener('pointerup', drop);
  dx.addEventListener('pointercancel', drop);

  window.__car3d = { poses: POSES, fit: FIT,
    turn: function (deg) { if (!FREE || !ready || lap0) return; if (freeAz === null) freeAz = cur.az; freeAz += deg; kick(); },      // free turning
    leave: function () { return startLap(true); },                                              // drive off and stay away
    back: function () { if (away) { oneWay = false; away = false; lap0 = performance.now() - LAP * 0.5; kick(); } },      // and return
    pulse: function () { if (!calm.matches && ready) { pulse0 = performance.now(); kick(); } }, state: function () { return { steer: steer, ready: ready, reveal: reveal, moving: moving, cur: cur }; } };
}
