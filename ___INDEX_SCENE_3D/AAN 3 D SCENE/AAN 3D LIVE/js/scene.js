// AAN home hero, live. The night pit lane is a Cycles render (AAN 3D CYCLES/bake_live.py): an equirect panorama seen
// from the lens's own point, so whatever way the camera turns it shows exactly what Cycles drew - the light, the wet
// ground's reflections, the sky. Live on top: the car (Manthey GT3 RS in the white and blue #5 livery), box 12's door,
// rain, drips off the canopy, lightning (a flash pass of the panorama faded in), the dying tube over box 14, and the
// car's own mirror image, lamps and shadow on the wet ground. A depth-only copy of the nearby geometry (proxy.glb)
// lets the building hide the car where it should.
// Coordinates: Blender's (x, y, z) are three's (x, z, -y): the boxes face +z, box 12 is at x = 0, the lane runs along x.
// The whole thing loops (no scroll yet). Mouse: drag to look round, wheel to zoom, double click to reset.
// URL switches: ?at=<s> a still at that time; ?leave=1 leave as soon as parked; ?flash=1 hold a flash; ?static=1
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/three/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../vendor/three/libs/meshopt_decoder.module.js';

const Q = new URLSearchParams(location.search);
// where media/ lives when the scene is loaded by a page outside this folder (index_v2_3d.html sets body data-root)
const ROOT = document.body.dataset.root || '';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches || Q.get('static') === '1';
const B2T = function (x, y, z) { return new THREE.Vector3(x, z || 0, -y); };           // Blender -> three
const REFL = 1;                                         // the layer the mirror camera sees
const FPS = 24;                                                                          // the Blender timeline's rate
const BAY = 6.2, DOOR_W = 4.6, DOOR_H = 4.4, PANEL = DOOR_H / 5, CAN_Z = 5.4, CAN_D = 3.6;

// ---------- renderer, scene, camera ----------
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.autoClear = true;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 2000);
const HFOV = 73.74;                                     // the Cycles camera: 24 mm on a 36 mm back
// the view switcher: ?view=B..H loads that viewpoint's panorama (media/bake/views/B/...); A is the main one
// the scroll page (scroll.html, body data-mode="scroll"): three shots A -> D -> F, the drive away scrubbed by the scroll
const SCROLL = document.body.dataset.mode === 'scroll';
// the home hero (index_v2.html, body data-mode="hero"): one screen, shot A only. The drive runs on its own clock (the
// loop), the camera moves on its own (a slow push in, follows the car out). The page's first scroll is the SIGNAL that
// sends the car (never a slider); the hero holds through a short pin stop, then goes up, and out of sight nothing is drawn
const HERO = document.body.dataset.mode === 'hero';
const DBG = !!Q.get('dbg');
const VIEW = !SCROLL && !HERO && /^[B-H]$/.test(Q.get('view') || '') ? Q.get('view') : 'A';
const BAKE = VIEW === 'A' ? ROOT + 'media/bake/' : ROOT + 'media/bake/views/' + VIEW + '/';
let AIM0 = B2T(-5.0, -5.0, 2.3);

const meta = await (await fetch(BAKE + 'pano.json')).json();
if (meta.pano.aim) AIM0 = B2T(meta.pano.aim[0], meta.pano.aim[1], meta.pano.aim[2]);
const C0 = new THREE.Vector3(meta.pano.c0[0], meta.pano.c0[2], -meta.pano.c0[1]);
camera.position.copy(C0);

// ---------- the panorama: base, flash, box 12 shut, tube 14 out ----------
const texL = new THREE.TextureLoader();
const maxAniso = renderer.capabilities.getMaxAnisotropy();
function pano(name) {
  const t = texL.load(BAKE + name);
  t.colorSpace = THREE.NoColorSpace;                    // display values as Cycles wrote them (AgX already applied)
  t.anisotropy = Math.min(8, maxAniso); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}
// a panorama loaded only when asked (the hero's flash pass: not needed for the first frames, 5 MB that would compete
// with the ones that are)
function panoLater(name) {
  const t = new THREE.Texture(); t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = Math.min(8, maxAniso); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.userData.src = BAKE + name; return t;
}
function loadLater(t) {
  if (!t.userData.src || t.userData.asked) return; t.userData.asked = true;
  new THREE.ImageLoader().load(t.userData.src, function (img) { t.image = img; t.needsUpdate = true; });
}
const crop = function (b) { return new THREE.Vector4(b[0], b[1], b[2], b[3]); };
const U = {
  tBase: { value: pano('base.jpg') }, tFlash: { value: HERO ? panoLater('flash.jpg') : pano('flash.jpg') },
  tClosed: { value: pano('closed.jpg') }, tTube: { value: pano('tube.jpg') },
  cClosed: { value: crop(meta.closed) }, cTube: { value: crop(meta.tube) },
  uC0: { value: C0 }, uPano: { value: new THREE.Vector4(meta.pano.az0, meta.pano.lon, meta.pano.lat_min, meta.pano.lat_max) },
  uInvVP: { value: new THREE.Matrix4() },
  uFlash: { value: 0 }, uOpen: { value: 0 }, uTube: { value: 1 },
  tSky: { value: null }, tClouds: { value: null }, uFlashDir: { value: new THREE.Vector3(-0.6, 0.35, -0.7).normalize() }, uTime: { value: 0 }
};
// where the panorama is open sky (Cycles' alpha; white = sky): there the sky is drawn live
U.tSky.value = texL.load(BAKE + 'sky.jpg'); U.tSky.value.colorSpace = THREE.NoColorSpace;
// ---------- the scroll's shots: each its own panorama set baked from its own lens point ----------
function shotOf(m, dir, tex) {
  return { pano: m.pano, closed: crop(m.closed), tube: crop(m.tube), c0: new THREE.Vector3(m.pano.c0[0], m.pano.c0[2], -m.pano.c0[1]),
    aim: m.pano.aim ? B2T(m.pano.aim[0], m.pano.aim[1], m.pano.aim[2]) : AIM0.clone(), tex: tex };
}
const SHOTS = [shotOf(meta, BAKE, { base: U.tBase.value, flash: U.tFlash.value, closed: U.tClosed.value, tube: U.tTube.value, sky: U.tSky.value })];
if (SCROLL) for (const k of ['D', 'F']) {
  const dir = ROOT + 'media/bake/views/' + k + '/', m = await (await fetch(dir + 'pano.json')).json();
  const ld = function (n) { const t = texL.load(dir + n); t.colorSpace = THREE.NoColorSpace; t.anisotropy = Math.min(8, maxAniso); return t; };
  SHOTS.push(shotOf(m, dir, { base: ld('base.jpg'), flash: ld('flash.jpg'), closed: ld('closed.jpg'), tube: ld('tube.jpg'), sky: ld('sky.jpg') }));
}
SHOTS.forEach(function (sh) { Object.values(sh.tex).forEach(function (t) { renderer.initTexture(t); }); });
// the cloud deck: the upper half of a real overcast sky (Poly Haven overcast_soil_puresky, CC0), graded to night here
U.tClouds.value = texL.load(ROOT + 'media/clouds.jpg'); U.tClouds.value.colorSpace = THREE.NoColorSpace;
U.tClouds.value.wrapS = THREE.RepeatWrapping; U.tClouds.value.anisotropy = 8;
const PANO_GLSL = [
  'uniform vec4 uPano; uniform vec3 uC0;',
  'vec2 panoUV(vec3 d){',                               // three direction -> the panorama's (u, v), v up from the bottom
  '  vec3 b = vec3(d.x, -d.z, d.y);',
  '  float az = degrees(atan(b.y, b.x)); float lon = mod(az - uPano.x + 540.0, 360.0) - 180.0;',
  '  float lat = degrees(atan(b.z, length(b.xy)));',
  '  return vec2((uPano.y - lon) / (2.0 * uPano.y), (lat - uPano.z) / (uPano.w - uPano.z)); }',
  'bool inCrop(vec2 uv, vec4 c){ return uv.x > c.x && uv.x < c.y && uv.y > c.z && uv.y < c.w; }',
  'vec2 cropUV(vec2 uv, vec4 c){ return vec2((uv.x - c.x) / (c.y - c.x), (uv.y - c.z) / (c.w - c.z)); }'
].join('\n');
const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: U, depthTest: false, depthWrite: false, toneMapped: false,
  vertexShader: 'varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }',
  fragmentShader: [
    'uniform sampler2D tBase, tFlash, tClosed, tTube; uniform vec4 cClosed, cTube; uniform mat4 uInvVP;',
    'uniform float uFlash, uOpen, uTube, uTime; uniform sampler2D tSky, tClouds; uniform vec3 uFlashDir; varying vec2 vN;', PANO_GLSL,
    // the storm sky: a real cloud deck, dark, drifting; city and floodlight glow under it at the horizon; a flash lights
    // the clouds from inside, brightest round where it strikes
    'vec3 liveSky(vec3 d){',
    '  float latd = degrees(asin(clamp(d.y, -1.0, 1.0)));',
    '  float azd = degrees(atan(-d.z, d.x));',
    '  vec2 cuv = vec2(mod(azd + 90.0, 360.0) / 360.0 + uTime * 0.0011, clamp(latd / 90.0, 0.004, 0.996));',
    '  vec3 t = texture2D(tClouds, cuv).rgb; float L = pow(dot(t, vec3(0.2126, 0.7152, 0.0722)), 2.8);',
    '  float L2 = pow(dot(texture2D(tClouds, cuv * vec2(1.0, 0.92) + vec2(uTime * 0.0019 + 0.37, 0.03)).rgb, vec3(0.333)), 2.8);',
    '  L = mix(L, L2, 0.35);',
    '  vec3 col = vec3(0.105, 0.115, 0.145) * (0.2 + 2.2 * L);',
    '  float hz = exp(-max(latd, 0.0) / 11.0); col += vec3(0.10, 0.072, 0.052) * hz * (0.45 + 1.3 * L);',
    '  float g = max(dot(d, uFlashDir), 0.0);',
    '  float glow = pow(g, 40.0) * 0.8 + pow(g, 8.0) * 0.32 + 0.05;',
    '  col += vec3(0.62, 0.70, 0.95) * uFlash * glow * (0.2 + 1.8 * L);',
    '  return col; }',
    'void main(){',
    '  vec4 w = uInvVP * vec4(vN, 1.0, 1.0); vec3 d = normalize(w.xyz / w.w - uC0);',
    '  vec2 uv = panoUV(d);',
    '  vec3 base = texture2D(tBase, uv).rgb, c = base;',
    '  if (inCrop(uv, cTube)) { vec3 off = texture2D(tTube, cropUV(uv, cTube)).rgb; c = off + (c - off) * uTube; }',
    // box 12: through the doorway the open render always (the live door covers it while shut); round it the light
    // that spills out of the box comes up with the door
    '  if (inCrop(uv, cClosed)) {',
    '    float t = -uC0.z / d.z; vec3 h = uC0 + d * t;',
    '    bool hole = d.z < 0.0 && abs(h.x) < 2.3 && h.y > 0.0 && h.y < 4.42;',
    '    if (!hole) c = mix(texture2D(tClosed, cropUV(uv, cClosed)).rgb, c, uOpen); }',
    '  float sm = smoothstep(0.2, 0.8, texture2D(tSky, uv).r);',
    '  c += max(vec3(0.0), texture2D(tFlash, uv).rgb - base) * uFlash * (1.0 - sm);',
    '  c = mix(c, liveSky(d), sm);',
    '  if (uv.x < 0.0 || uv.x > 1.0) c = vec3(0.0); else if (uv.y > 1.0) c = liveSky(d);',
    '  gl_FragColor = vec4(c, 1.0); }'
  ].join('\n')
}));
bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

// ---------- depth-only copy of the static geometry near the car ----------
const gltfL = new GLTFLoader(); gltfL.setMeshoptDecoder(MeshoptDecoder);
gltfL.load(ROOT + 'media/bake/proxy.glb', function (g) {
  // without the floors (the ground is drawn on its own): then it also hides the car's mirror image where walls stand
  const m = new THREE.MeshBasicMaterial({ colorWrite: false });
  g.scene.updateMatrixWorld(true);
  g.scene.traverse(function (o) {
    if (!o.isMesh) return;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); geo.applyMatrix4(o.matrixWorld);
    const p = geo.attributes.position.array, keep = [];
    for (let i = 0; i < p.length; i += 9) if (Math.max(p[i + 1], p[i + 4], p[i + 7]) > 0.03) for (let k = 0; k < 9; k++) keep.push(p[i + k]);
    const ng = new THREE.BufferGeometry(); ng.setAttribute('position', new THREE.Float32BufferAttribute(keep, 3));
    const pm = new THREE.Mesh(ng, m); pm.renderOrder = -5; pm.layers.enable(REFL); scene.add(pm);
  });
});

// ---------- box 12's door: five panels on their tracks, painted from the shut render as seen from the lens ----------
const door = new THREE.Group(); scene.add(door);
const doorMat = new THREE.ShaderMaterial({
  uniforms: { tClosed: U.tClosed, cClosed: U.cClosed, uPano: U.uPano, uC0: U.uC0, uOpen: U.uOpen },
  toneMapped: false,
  vertexShader: 'attribute vec3 aRest; varying vec3 vRest; varying float vTip; uniform float uTip;' +
    'void main(){ vRest = aRest; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: ['uniform sampler2D tClosed; uniform vec4 cClosed; varying vec3 vRest;', PANO_GLSL,
    'void main(){ vec2 uv = panoUV(normalize(vRest - uC0)); vec3 c = texture2D(tClosed, cropUV(uv, cClosed)).rgb;',
    '  gl_FragColor = vec4(c, 1.0); }'].join('\n')
});
const panels = [], depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false });
for (let i = 0; i < 5; i++) {
  const g = new THREE.BoxGeometry(DOOR_W, PANEL - 0.008, 0.045);
  const rest = new THREE.Vector3(0, PANEL * i + PANEL / 2, -0.06);
  const p = g.attributes.position, a = new Float32Array(p.count * 3);
  for (let k = 0; k < p.count; k++) { a[k * 3] = p.getX(k) + rest.x; a[k * 3 + 1] = p.getY(k) + rest.y; a[k * 3 + 2] = -0.06 + 0.0225; }
  g.setAttribute('aRest', new THREE.BufferAttribute(a, 3));
  const m = new THREE.Mesh(g, doorMat); m.position.copy(rest); m.renderOrder = -4; door.add(m); panels.push(m);
  const occ = new THREE.Mesh(g, depthOnly); occ.layers.set(REFL); m.add(occ);      // hides the car's mirror image, adds none
}
function doorRun(o) {
  // the Blender door's track: up the door's height, a short radius, then back under the box's ceiling
  const R = 0.35;
  const track = function (s) {
    if (s <= DOOR_H) return [0.06, s];
    const a = s - DOOR_H;
    if (a < R * Math.PI / 2) { const t = a / R; return [0.06 + R * (1 - Math.cos(t)), DOOR_H + R * Math.sin(t)]; }
    return [0.06 + R + (a - R * Math.PI / 2), DOOR_H + R];
  };
  panels.forEach(function (p, i) {
    const s = PANEL * i + o, c0 = track(s), c1 = track(s + PANEL);
    const my = (c0[0] + c1[0]) / 2, mz = (c0[1] + c1[1]) / 2, ang = Math.atan2(c1[0] - c0[0], c1[1] - c0[1]);
    p.position.set(0, mz, -my); p.rotation.x = -ang;
  });
}
doorRun(0);

// ---------- the car ----------
const car = new THREE.Group(); scene.add(car);              // on the ground, turned to its heading
const pivot = new THREE.Group(); pivot.position.y = 0.5; car.add(pivot);   // the body rocks about here
const body = new THREE.Group(); body.position.y = -0.5; pivot.add(body);
const HUBS = { FL: [-0.81, 1.2], FR: [0.8, 1.2], RL: [-0.78, -1.25], RR: [0.77, -1.25] };
const hubs = {};
Object.keys(HUBS).forEach(function (k) {
  const h = new THREE.Group(); h.name = 'hub_' + k; h.position.set(HUBS[k][0], 0.38, HUBS[k][1]); car.add(h);
  const s = new THREE.Group(); s.name = 'spin_' + k; h.add(s); hubs[k] = { hub: h, spin: s, front: k[0] === 'F' };
});
const lamps = { head: [], tail: [] };

function decalTex(name) { const t = texL.load(ROOT + 'media/' + name); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function livery() {
  // the Blender livery (build_scene.py livery_mat), drawn from the car's own coordinates: X across, Y nose to tail
  // (Blender's), Z up; white, a blue band over the middle with a pinstripe, the flanks' lower rear blue under a rising
  // line with a navy accent above it, the #5 roundels on the doors and the bonnet, the name along the sills
  const m = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 });
  m.onBeforeCompile = function (sh) {
    sh.uniforms.tRound = { value: decalTex('roundel.png') }; sh.uniforms.tSill = { value: decalTex('sill.png') };
    // ?livery=aan08 (2026-12-30): AAN's own livery on the 997 RSR (3D AAN CAR/updated/unnamed.jpg, 3D AAN CAR's
    // aan texture.psd): a white car, the rear quarter blue breaking into a checker towards the door, the big AAN logo on the
    // door (AA grey, N and the name blue), a black 5 ahead of it. Partner logos left out (no sponsor logos).
    const A08 = Q.get('livery') === 'aan08';
    sh.uniforms.tLogo = { value: decalTex(A08 ? 'logo-a08.png' : 'roundel.png') };
    sh.uniforms.tFive = { value: decalTex(A08 ? 'five-a08.png' : 'roundel.png') };
    sh.uniforms.tPart = { value: decalTex(A08 ? 'partners-a08.png' : 'roundel.png') };
    sh.uniforms.tFront = { value: decalTex(A08 ? 'front-a08.png' : 'roundel.png') };
    if (A08) { sh.defines = sh.defines || {}; sh.defines.A08 = 1; }
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCar;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCar = vec3(position.x, -position.z, position.y);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', [
      '#include <common>', 'varying vec3 vCar; uniform sampler2D tRound, tSill, tLogo, tFive, tPart, tFront;',
      'vec4 dec(sampler2D t, vec2 uv){ if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0); return texture2D(t, uv); }'
    ].join('\n')).replace('#include <color_fragment>', [
      '#include <color_fragment>',
      '{ float X = vCar.x, Y = vCar.y, Z = vCar.z, ax = abs(X), sx = sign(X);',
      '  vec3 white = vec3(0.86, 0.86, 0.85), blue = vec3(0.02, 0.09, 0.45), navy = vec3(0.006, 0.02, 0.09);',
      '  float band = 1.0 - smoothstep(0.29, 0.30, ax);',
      '  float pin = smoothstep(0.335, 0.345, ax) * (1.0 - smoothstep(0.365, 0.375, ax));',
      '  vec3 c = mix(white, blue, max(band, pin));',
      '  float side = smoothstep(0.6, 0.72, ax);',
      '  float dz = Z - (0.30 + (Y + 1.0) * 0.27);',
      '  c = mix(c, blue, side * (1.0 - smoothstep(-0.005, 0.005, dz)));',
      '  c = mix(c, navy, side * smoothstep(0.05, 0.058, dz) * (1.0 - smoothstep(0.082, 0.09, dz)));',
      '  vec4 t = dec(tRound, vec2(sx * (Y + 0.15) / 0.56 + 0.5, (Z - 0.62) / 0.56 + 0.5)); c = mix(c, t.rgb, t.a * side);',
      '  t = dec(tRound, vec2(X / 0.6 + 0.5, (Y + 1.45) / 0.6 + 0.5)); c = mix(c, t.rgb, t.a * smoothstep(0.6, 0.7, Z));',
      '  t = dec(tSill, vec2(sx * (Y + 0.2) / 1.4 + 0.5, (Z - 0.3) / (1.4 * 192.0 / 2048.0) + 0.5)); c = mix(c, t.rgb, t.a * side);',
      '#ifdef A08',
      '  { float d = Y - (0.68 + (Z - 0.38) * 0.72);',
      // the 2008 checker: big squares (about the stroke of the 5) in a band some five columns wide along the whole diagonal,
      // thinning out column by column towards the door; each square decided at its centre, so it is whole, never a ragged edge
      '    const float CS = 0.105; vec2 cell = floor(vec2(Y, Z) / CS); float par = mod(cell.x + cell.y, 2.0);',
      '    vec2 cc = (cell + 0.5) * CS; float dc = cc.x - (0.68 + (cc.y - 0.38) * 0.72);',
      '    float rnd = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);',
      '    float chk = par * step(rnd, 1.15 * smoothstep(-0.56, -0.02, dc)) * step(dc, 0.0) * step(-0.56, dc);',
      '    c = mix(white, blue, max(step(0.0, d), chk));',
      '    vec4 L = dec(tLogo, vec2(sx * (Y - 0.12) / 0.86 + 0.5, (Z - 0.72) / (0.86 * 704.0 / 2048.0) + 0.5)); c = mix(c, L.rgb, L.a * side);',
      '    L = dec(tFive, vec2(sx * (Y + 0.52) / 0.21 + 0.5, (Z - 0.62) / 0.2625 + 0.5)); c = mix(c, L.rgb, L.a * side);',
      // the partners as printed in 2008 (white-ground strips from the psd, multiplied onto the paint)
      '    vec2 u = vec2(sx * (Y - 0.08) / 1.45 + 0.5, (Z - 0.31) / (1.45 * 38.0 / 408.0) + 0.5);',
      '    if (u.x > 0.0 && u.x < 1.0 && u.y > 0.0 && u.y < 1.0) c *= mix(vec3(1.0), texture2D(tPart, u).rgb, side);',
      '    u = vec2(sx * (Y + 0.78) / 0.13 + 0.5, (Z - 0.74) / (0.13 * 82.0 / 66.0) + 0.5);',
      '    if (u.x > 0.0 && u.x < 1.0 && u.y > 0.0 && u.y < 1.0) c *= mix(vec3(1.0), texture2D(tFront, u).rgb, side); }',
      '#endif',
      '  diffuseColor.rgb = c; }'
    ].join('\n'));
  };
  return m;
}
const MAT = {
  livery: livery(),
  navy: new THREE.MeshPhysicalMaterial({ color: new THREE.Color().setRGB(0.008, 0.03, 0.14, THREE.LinearSRGBColorSpace), roughness: 0.3, metalness: 0.6, clearcoat: 1, clearcoatRoughness: 0.05 }),
  head: new THREE.MeshStandardMaterial({ color: 0xe6e9ef, roughness: 0.05, emissive: 0xfff6ea, emissiveIntensity: 0 }),
  tail: new THREE.MeshStandardMaterial({ color: 0x400000, roughness: 0.1, emissive: 0xff0602, emissiveIntensity: 0 })
};
let envTex = null, carReady = false;
const WHEEL_M = ['Wheel1A', 'Wheel2A', 'Wheel_metal', 'Wheel_Plastic', 'disc_s', 'disc_ma'];
// the web car's attributes come quantized (normalized ints, KHR_mesh_quantization): back to plain floats before the
// geometry is moved into the car's frame, or applyMatrix4 would clamp them to -1..1
function toFloat(g) {
  Object.keys(g.attributes).forEach(function (k) {
    const a = g.attributes[k];
    if (!a.isInterleavedBufferAttribute && a.array instanceof Float32Array && !a.normalized) return;
    const n = a.count, s = a.itemSize, f = new Float32Array(n * s), get = ['getX', 'getY', 'getZ', 'getW'];
    for (let i = 0; i < n; i++) for (let j = 0; j < s; j++) f[i * s + j] = a[get[j]](i);
    g.setAttribute(k, new THREE.BufferAttribute(f, s));
  });
  return g;
}
// the car for the web (2026-12-23): the same model through gltf-transform (dedup, prune, meshopt, WebP textures, weld,
// a sub-millimetre simplify, no meshes joined: the code finds wheels, lamps and calipers by mesh). 47 MB -> 7 MB.
// ?car=orig loads the original for comparison
// the hero asks for the car (and its reflections) only once the backdrop's panoramas are in, so on a slow line they do
// not share it (backReady())
function loadCar() {
gltfL.load(ROOT + 'media/models/' + (Q.get('car') === 'orig' ? 'manthey_gt3rs.glb' : 'manthey_gt3rs_web.glb'), function (gltf) {
  const root = gltf.scene; root.updateMatrixWorld(true);
  const meshes = []; root.traverse(function (o) { if (o.isMesh) meshes.push(o); });
  const headPts = [], tailPts = [];
  meshes.forEach(function (o) {
    const g = toFloat(o.geometry.clone()); g.applyMatrix4(o.matrixWorld); g.computeBoundingBox();
    const c = g.boundingBox.getCenter(new THREE.Vector3());
    let mat = o.material; const mn = mat.name || '';
    if (mn.indexOf('Material.005') === 0) mat = MAT.livery;
    // aan08: the Manthey's own decal meshes (GT3 RS script, bonnet and bumper stripes) take the body's livery, so only the
    // 2008 design shows
    else if (Q.get('livery') === 'aan08' && (mn.indexOf('Coloured') >= 0 || mn.indexOf('Paint_Material') >= 0)) mat = MAT.livery;
    else if (mn.indexOf('Coloured') >= 0 || mn.indexOf('Paint_Material') >= 0) mat = MAT.navy;
    else if (mn.indexOf('LightA') >= 0) {
      if (c.z < -1.5) { mat = MAT.tail; tailPts.push(c); } else if (c.z > 1.4) { mat = MAT.head; headPts.push(c); }
    }
    const key = (c.z > 0 ? 'F' : 'R') + (c.x < 0 ? 'L' : 'R');
    let parent = body, off = null;
    if (WHEEL_M.some(function (w) { return mn.indexOf(w) >= 0; }) && Math.abs(c.y - 0.38) < 0.1 && Math.abs(Math.abs(c.z) - 1.22) < 0.12) {
      parent = hubs[key].spin; off = hubs[key].hub.position;
    } else if (mn.indexOf('caliper') >= 0) { parent = hubs[key].hub; off = hubs[key].hub.position; }
    if (off) g.translate(-off.x, -off.y, -off.z);
    else g.translate(0, 0.5 - 0.5, 0);
    const m = new THREE.Mesh(g, mat); m.castShadow = true; m.layers.enable(REFL);
    parent.add(m);
  });
  // glows at the lamps (a camera sees a halo round a bright lamp in the rain); both sides
  const glowT = new THREE.CanvasTexture((function () { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.15, 'rgba(255,255,255,0.5)'); r.addColorStop(0.45, 'rgba(255,255,255,0.08)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return c; })());
  const side = function (pts, s) { const p = pts.filter(function (q) { return Math.sign(q.x) === s; }); const v = new THREE.Vector3(); p.forEach(function (q) { v.add(q); }); return p.length ? v.divideScalar(p.length) : null; };
  [-1, 1].forEach(function (s) {
    const h = side(headPts, s), t = side(tailPts, s);
    if (h) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xfff3e2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); sp.position.copy(h).add(new THREE.Vector3(0, 0, 0.12)); sp.scale.setScalar(1.3); sp.layers.enable(REFL); body.add(sp); lamps.head.push(sp); }
    if (t) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: 0xff1206, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 })); sp.position.copy(t).add(new THREE.Vector3(0, 0, -0.1)); sp.scale.setScalar(0.9); sp.layers.enable(REFL); body.add(sp); lamps.tail.push(sp); }
  });
  lamps.headPos = [side(headPts, -1), side(headPts, 1)].filter(Boolean);
  lamps.tailPos = [side(tailPts, -1), side(tailPts, 1)].filter(Boolean);
  let minZ = 0; body.children.forEach(function (m) { if (m.isMesh && m.geometry.boundingBox) minZ = Math.min(minZ, m.geometry.boundingBox.min.z); });
  exhaust = new THREE.Vector3(0, 0.42, minZ + 0.1);      // the tailpipes, in the car's own frame
  buildService();
  if (envTex) applyEnv();
  carReady = true; loadLater(U.tFlash.value);
  console.log('car meshes', meshes.length, 'head', headPts.length, 'tail', tailPts.length);
}, undefined, function (e) { console.error('car', e); });
}

// the car's reflections: Cycles' linear HDR sphere from where it parks (half floats, rows bottom first)
const pmrem = new THREE.PMREMGenerator(renderer);
function loadEnv() {
fetch(ROOT + 'media/bake/env.bin').then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
  const w = meta.env.size[0], h = meta.env.size[1];
  const t = new THREE.DataTexture(new Uint16Array(buf), w, h, THREE.RGBAFormat, THREE.HalfFloatType);
  t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.LinearSRGBColorSpace; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  envTex = pmrem.fromEquirectangular(t).texture; t.dispose();
  if (carReady) applyEnv();
});
}
if (!HERO) { loadCar(); loadEnv(); }
const ENV_K = parseFloat(Q.get('env') || '1.6');
function applyEnv() {
  [car, svc].forEach(function (g) { if (g) g.traverse(function (o) { if (o.isMesh && o.material.isMeshStandardMaterial) { o.material.envMap = envTex; o.material.envMapIntensity = ENV_K; o.material.needsUpdate = true; } }); });
}

// lights for the car only (the backdrop is already lit): a canopy lamp behind it, the box's ceiling panels inside
const canopyLamp = new THREE.SpotLight(0xffe6c4, 160, 30, 0.75, 0.6, 2);
canopyLamp.position.set(-3, 5.2, 3.3); canopyLamp.target.position.set(-3, 0, 9);
canopyLamp.castShadow = true; canopyLamp.shadow.mapSize.set(2048, 2048); canopyLamp.shadow.bias = -0.0004; canopyLamp.shadow.normalBias = 0.02; canopyLamp.shadow.radius = 6;
canopyLamp.layers.enable(REFL); scene.add(canopyLamp, canopyLamp.target);
const fill = new THREE.HemisphereLight(0x8899bb, 0x111111, 0.25); fill.layers.enable(REFL); scene.add(fill);
const boxLights = [-6, -2.5].map(function (z) { const l = new THREE.PointLight(0xf2f4ff, 0, 9, 2); l.position.set(0, 4.6, z); l.layers.enable(REFL); scene.add(l); return l; });
// the tow truck's amber beacon light: in the scene from the start, at 0 while the truck is away. Added later (with the
// truck) it changed the light count after the car had compiled and recompiled every material: a 4.6 s freeze on a
// first visit (front-end consult, 2026-12-24)
const beaconLight = new THREE.PointLight(0xff8a14, 0, 22, 1.6); beaconLight.position.set(999, -50, 0); beaconLight.layers.enable(REFL); scene.add(beaconLight);
const flashLight = new THREE.DirectionalLight(0xbfd0ff, 0); flashLight.position.set(-60, 80, -40); flashLight.layers.enable(REFL); scene.add(flashLight);

// ---------- the wet ground: the car's mirror image, its lamps' light, its shadow ----------
const mirrorRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
const mirrorCam = new THREE.PerspectiveCamera(); mirrorCam.layers.set(REFL);
const texMat = new THREE.Matrix4();
const G = {
  tMirror: { value: mirrorRT.texture }, uTexMat: { value: texMat }, uTime: { value: 0 },
  uHead: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uHeadDir: { value: new THREE.Vector3(0, 0, 1) },
  uTail: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uLamp: { value: 0 }, uBrake: { value: 1 }, uFlash: U.uFlash
};
G.uBeacon = { value: new THREE.Vector4(0, 0, 0, 0) }; G.uSvc = { value: new THREE.Vector4(0, 0, 0, 0) };
const ground = new THREE.Mesh(new THREE.PlaneGeometry(520, 60).rotateX(-Math.PI / 2).translate(-200, 0.004, 14), new THREE.ShaderMaterial({
  uniforms: G, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
  blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  vertexShader: 'uniform mat4 uTexMat; varying vec4 vM; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vM = uTexMat * w; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: [
    'uniform vec4 uBeacon, uSvc; uniform vec4 uWake[24]; uniform sampler2D tMirror; uniform float uTime, uLamp, uBrake, uFlash; uniform vec3 uHead[2]; uniform vec3 uHeadDir; uniform vec3 uTail[2];',
    'varying vec4 vM; varying vec3 vW;',
    'float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }',
    '#include <common>',
    'void main(){',
    '  float n = vn(vW.xz * 0.45) * 0.65 + vn(vW.xz * 1.7) * 0.35;',
    // how wet: the lane soaked, the apron in puddles, the box's floor dry
    '  float wet = vW.z > 10.3 ? mix(0.55, 1.0, smoothstep(0.35, 0.6, n)) : (vW.z > 0.0 ? mix(0.12, 1.0, smoothstep(0.42, 0.62, n)) : 0.08);',
    '  vec3 V = normalize(cameraPosition - vW); float fr = 0.03 + 0.97 * pow(1.0 - max(V.y, 0.0), 5.0);',
    // the mirror image, smeared down the screen as on wet tarmac, the rain shaking it
    '  float wr = 0.0; for (int i = 0; i < 24; i++) { vec4 w = uWake[i]; if (w.z > 3.0) continue; float d = distance(vW.xz, w.xy); float r = 0.25 + w.z * 1.1;',
    '    wr += sin((d - r) * 38.0) * exp(-pow((d - r) / 0.18, 2.0)) * exp(-w.z * 1.8) * w.w * 0.5; }',
    '  vec2 uv = vM.xy / vM.w + vec2(wr * 0.012, wr * 0.006); vec2 rip = vec2(vn(vW.xz * 6.0 + uTime * 1.3) - 0.5, vn(vW.zx * 6.0 - uTime * 1.1) - 0.5) * 0.006;',
    '  vec4 m = vec4(0.0); float sw = 0.0;',
    '  for (int i = 0; i < 9; i++) { float k = float(i) / 8.0; float wgt = 1.0 - k * 0.6; m += texture2D(tMirror, uv + rip * (0.5 + k) + vec2((h21(vW.xz + k) - 0.5) * 0.004, -k * 0.05 * (1.3 - wet))) * wgt; sw += wgt; }',
    '  m /= sw; m *= step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0) * step(0.0, vM.w);',
    '  float kk = clamp(fr * wet * 0.9, 0.0, 0.55);',
    '  vec3 c = m.rgb * kk; float a = m.a * kk;',
    // the headlamps' light thrown on the ground ahead, the tail lamps' red behind
    '  vec3 add = vec3(0.0);',
    '  for (int i = 0; i < 2; i++) { vec3 v = vW - uHead[i]; float d = length(v); float cs = dot(v / d, uHeadDir);',
    '    add += vec3(1.0, 0.95, 0.86) * smoothstep(0.93, 0.99, cs) * 0.45 / (1.0 + d * d * 0.5) * (0.3 + 0.7 * wet); ',
    '    vec3 t = vW - uTail[i]; add += vec3(1.0, 0.03, 0.01) * uBrake * 0.35 / (1.0 + dot(t, t) * 2.5); }',
    '  c += add * uLamp + vec3(0.35, 0.36, 0.4) * max(wr, 0.0) * 0.05 * wet;',
    '  { vec3 q = vW - uBeacon.xyz; c += vec3(1.0, 0.42, 0.02) * uBeacon.w * 0.6 * step(23.9, vW.z) * (0.4 + wet * fr * 1.5) / (1.0 + dot(q, q) * 0.12); }',
    // the service truck's headlamps on the track ahead of it
    '  { vec3 v = vW - uSvc.xyz; float d = length(v); c += vec3(1.0, 0.95, 0.86) * uSvc.w * step(23.9, vW.z) * smoothstep(0.82, 0.97, v.x / d) * 1.4 / (1.0 + d * d * 0.03) * (0.3 + 0.7 * wet); }',
    '  gl_FragColor = vec4(c, a);',
    '  #include <tonemapping_fragment>',
    '  #include <colorspace_fragment>',
    '}'
  ].join('\n')
}));
ground.renderOrder = 1; scene.add(ground);
// the shadow of the canopy lamp, and the dark under the car where no light gets
const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(80, 40).rotateX(-Math.PI / 2).translate(-10, 0.006, 4), new THREE.ShadowMaterial({ opacity: 0.55, depthWrite: false }));
shadowPlane.receiveShadow = true; shadowPlane.renderOrder = 2; scene.add(shadowPlane);
const aoT = new THREE.CanvasTexture((function () {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 128, 256); g.filter = 'blur(14px)'; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(26, 26, 76, 204, 30); g.fill(); return c;
})());
const ao = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 5.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }));
ao.material.alphaMap = aoT; ao.position.y = 0.008; ao.renderOrder = 3; car.add(ao);

// ---------- lightning ----------
// A strike: a channel built by midpoint displacement (jagged at every scale, as real ones are) from inside the cloud deck
// to the ground somewhere beyond the boxes, with branches that thin and fade; ribbons turned to the lens, a blue glow
// round them. It shows only through open sky (the building hides its foot), and comes out of the cloud base. Each flash
// is two to four strokes; the clouds light up round it (the sky shader), the scene with the Cycles flash pass.
const flash = { v: 0, next: 3 + Math.random() * 4, seq: [], t: 0 };
let bolt = null, halo = null;
function boltMaterial(hex, base) {
  return new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(hex) }, opacity: { value: 0 }, tSky: U.tSky, uPano: U.uPano, uC0: U.uC0, uBase: { value: base } },
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide, toneMapped: false,
    vertexShader: 'attribute float aK; varying float vK; varying vec3 vW; void main(){ vK = aK; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: ['uniform vec3 color; uniform float opacity, uBase; uniform sampler2D tSky; varying float vK; varying vec3 vW;', PANO_GLSL,
      'void main(){ float sky = smoothstep(0.3, 0.9, texture2D(tSky, panoUV(normalize(vW - uC0))).r);',
      '  float cloud = 1.0 - smoothstep(uBase - 60.0, uBase + 25.0, vW.y);',
      '  gl_FragColor = vec4(color * opacity * vK * sky * (0.25 + 0.75 * cloud), 1.0); }'].join('\n')
  });
}
const CLOUD_BASE = 260;
const boltMat = boltMaterial(0xf2f5ff, CLOUD_BASE), boltHalo = boltMaterial(0x6f86ff, CLOUD_BASE);
function channel(a, b, depth, rough) {
  // midpoint displacement between a and b, sideways and in depth, less at each level
  let pts = [a, b], amp = a.distanceTo(b) * rough;
  for (let l = 0; l < depth; l++) {
    const nx = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const m = pts[i - 1].clone().add(pts[i]).multiplyScalar(0.5);
      m.x += (Math.random() - 0.5) * amp; m.z += (Math.random() - 0.5) * amp; m.y += (Math.random() - 0.5) * amp * 0.35;
      nx.push(m, pts[i]);
    }
    pts = nx; amp *= 0.55;
  }
  return pts;
}
function makeBolt(dir, dist) {
  [bolt, halo].forEach(function (m) { if (m) { scene.remove(m); m.geometry.dispose(); } });
  const foot = C0.clone().addScaledVector(dir, dist); foot.y = -5;
  const top = foot.clone().add(new THREE.Vector3((Math.random() - 0.5) * 120, 0, (Math.random() - 0.5) * 120)); top.y = CLOUD_BASE + 140;
  const P = [], K = [], HP = [], HK = [];
  const ribbon = function (pts, w0, w1, k0, k1) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], u = i / pts.length, w = w0 + (w1 - w0) * u, k = k0 + (k1 - k0) * u;
      const seg = b.clone().sub(a), view = a.clone().sub(C0), side = seg.clone().cross(view).normalize();
      const put = function (out, ko, ww, kk) {
        const a1 = a.clone().addScaledVector(side, -ww), a2 = a.clone().addScaledVector(side, ww), b1 = b.clone().addScaledVector(side, -ww), b2 = b.clone().addScaledVector(side, ww);
        out.push(a1.x, a1.y, a1.z, a2.x, a2.y, a2.z, b2.x, b2.y, b2.z, a1.x, a1.y, a1.z, b2.x, b2.y, b2.z, b1.x, b1.y, b1.z);
        for (let j = 0; j < 6; j++) ko.push(kk);
      };
      put(P, K, w, k); put(HP, HK, w * 4, k);
    }
  };
  const main = channel(top, foot, 8, 0.22);
  ribbon(main, 1.3, 0.9, 1.0, 1.0);
  // branches off the upper two thirds, heading down and out; a few fork again
  const nb = 5 + Math.floor(Math.random() * 6);
  for (let n = 0; n < nb; n++) {
    const i = Math.floor(main.length * (0.05 + Math.random() * 0.6)), s0 = main[i];
    const len = 40 + Math.random() * 140, out = new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize();
    const end = s0.clone().addScaledVector(out, len * 0.7); end.y -= len * (0.5 + Math.random() * 0.5);
    const br = channel(s0, end, 6, 0.3); const k = 0.25 + Math.random() * 0.4;
    ribbon(br, 0.7, 0.15, k, 0.0);
    if (Math.random() < 0.5) { const j = Math.floor(br.length * (0.2 + Math.random() * 0.5)), e2 = br[j].clone().addScaledVector(out, 30).add(new THREE.Vector3((Math.random() - 0.5) * 40, -40 - Math.random() * 40, (Math.random() - 0.5) * 40)); ribbon(channel(br[j], e2, 5, 0.3), 0.4, 0.1, k * 0.6, 0); }
  }
  const mk = function (arr, ks, mat) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(ks, 1));
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = -6; scene.add(m); return m;
  };
  bolt = mk(P, K, boltMat); halo = mk(HP, HK, boltHalo);
  U.uFlashDir.value.copy(top.clone().lerp(foot, 0.35).sub(C0).normalize());
}
function boltDir() {
  // somewhere in the sky beyond the row of boxes (Blender azimuth from the lens, 60-200 degrees)
  const az = THREE.MathUtils.degToRad(60 + Math.random() * 140);
  return new THREE.Vector3(Math.cos(az), 0, -Math.sin(az));
}
function lightning(dt) {
  if (!U.tFlash.value.image) return;                     // no storm until the flash pass is in
  flash.next -= dt;
  if (flash.next <= 0 && !REDUCED) {
    flash.next = 6 + Math.random() * 10;
    // strokes: a dim leader, the return stroke, then one to three re-strikes down the same channel
    const n = 1 + Math.floor(Math.random() * 3); let t = 0; flash.seq = [{ at: 0, k: 0.25 }]; t = 0.04 + Math.random() * 0.05;
    for (let i = 0; i <= n; i++) { flash.seq.push({ at: t, k: i === 0 ? 1 : 0.45 + Math.random() * 0.45 }); t += 0.05 + Math.random() * 0.14; }
    flash.t = 0;
    if (Math.random() < 0.65) makeBolt(boltDir(), 350 + Math.random() * 450);
    else { if (bolt) bolt.visible = halo.visible = false; const d = boltDir(); d.y = 0.25 + Math.random() * 0.3; U.uFlashDir.value.copy(d.normalize()); }   // in the cloud only
  }
  let v = 0;
  if (flash.seq.length) {
    flash.t += dt;
    flash.seq.forEach(function (f) { const u = flash.t - f.at; if (u >= 0) v = Math.max(v, f.k * Math.exp(-u * 16)); });
    if (flash.t > 1.5) flash.seq = [];
  }
  if (Q.get('flash') === '1') { if (!bolt) makeBolt(new THREE.Vector3(Math.cos(2.3), 0, -Math.sin(2.3)), 520); v = 1; }
  flash.v = v; U.uFlash.value = v * 0.8; flashLight.intensity = v * 2.4;
  boltMat.uniforms.opacity.value = Math.min(1.5, v * 1.8); boltHalo.uniforms.opacity.value = Math.min(1, v) * 0.14;
}

// ---------- rain, drips off the canopy edge, splashes; the dying tube over box 14 ----------
const life = { gust: 0, tgt: 0.1, next: 3 };
const wx = { uTime: { value: 0 }, uFlash: U.uFlash, uGust: { value: 0 }, uBay: { value: BAY }, uH: { value: CAN_Z - 0.25 } };
{
  const N = 9000, rp = new Float32Array(N * 6), rs = new Float32Array(N * 2), re = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) {
    const x = -45 + Math.random() * 60, y = Math.random() * 30, z = CAN_D + 0.2 + Math.random() * 22, sd = Math.random();
    for (let e = 0; e < 2; e++) { const j = i * 2 + e; rp[j * 3] = x; rp[j * 3 + 1] = y; rp[j * 3 + 2] = z; rs[j] = sd; re[j] = e; }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(rp, 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(rs, 1)); g.setAttribute('aEnd', new THREE.BufferAttribute(re, 1));
  const rain = new THREE.LineSegments(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: wx, toneMapped: false,
    vertexShader: [
      'attribute float aSeed, aEnd; uniform float uTime, uGust, uFlash, uBay; varying float vA;',
      'void main(){ vec3 p = position; float sp = 11.0 + aSeed * 5.0;',
      '  float y = mod(p.y - uTime * sp, 30.0);',
      '  p.x += (30.0 - y) * (0.12 + uGust * 0.32) + sin(aSeed * 40.0 + uTime * 0.7) * 0.3; p.y = y;',
      '  p += vec3(0.12 + uGust * 0.32, -1.0, 0.0) * aEnd * (0.32 + aSeed * 0.25);',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;',
      '  float d = -mv.z; vA = smoothstep(1.5, 6.0, d) * smoothstep(55.0, 16.0, d) * (0.45 + aSeed * 0.55) * (1.0 - aEnd * 0.6);',
      '  float sheet = 0.5 + 0.5 * sin(p.x * 0.11 + p.z * 0.04 - uTime * (1.7 + uGust * 2.2));',
      '  vA *= (0.55 + 0.95 * smoothstep(0.35, 1.0, sheet)) * (0.85 + uGust * 0.6);',
      '  float lit = smoothstep(9.0, 1.5, abs(p.z - 4.5)) * smoothstep(7.0, 0.0, p.y) * (0.5 + 0.5 * smoothstep(2.6, 0.5, abs(fract(p.x / uBay + 0.5) - 0.5) * uBay));',
      '  vA *= mix(0.3 + 1.6 * lit, 1.0, min(1.0, uFlash * 2.0)); }'
    ].join('\n'),
    fragmentShader: 'uniform float uFlash; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.62, 0.68, 0.8) * vA * (0.24 + uFlash * 0.5), 1.0); }'
  }));
  rain.frustumCulled = false; rain.visible = !REDUCED; rain.renderOrder = 5; scene.add(rain);

  const DR = 2600, x0 = -70, x1 = 30, CZ = CAN_D + 0.05, dp = new Float32Array(DR * 6), dsd = new Float32Array(DR * 2), den = new Float32Array(DR * 2);
  for (let i = 0; i < DR; i++) {
    const x = x0 + Math.random() * (x1 - x0), z = CZ + Math.random() * 0.12, sd = Math.random();
    for (let e = 0; e < 2; e++) { const j = i * 2 + e; dp[j * 3] = x; dp[j * 3 + 2] = z; dsd[j] = sd; den[j] = e; }
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('aSeed', new THREE.BufferAttribute(dsd, 1)); dg.setAttribute('aEnd', new THREE.BufferAttribute(den, 1));
  const drips = new THREE.LineSegments(dg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: wx, toneMapped: false,
    vertexShader: [
      'attribute float aSeed, aEnd; uniform float uTime, uGust, uBay, uH; varying float vA;',
      'void main(){ vec3 p = position; float cyc = 0.9 + aSeed * 1.4; float t = fract(uTime / cyc + aSeed * 7.13);',
      '  float y = uH - t * cyc * 9.0; float on = step(0.0, y);',
      '  p.y = max(y, 0.0) + aEnd * (0.28 + aSeed * 0.3); p.x += (uH - p.y) * uGust * 0.35; p.z += (uH - p.y) * 0.03;',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;',
      '  float lampX = abs(fract(position.x / uBay + 0.5) - 0.5) * uBay;',
      '  vA = on * (smoothstep(1.9, 0.6, lampX) * 0.9 + 0.12) * (0.5 + aSeed * 0.5) * (1.0 - aEnd * 0.7) * smoothstep(90.0, 20.0, -mv.z); }'
    ].join('\n'),
    fragmentShader: 'uniform float uFlash; varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0, 0.9, 0.74) * vA * (0.42 + uFlash * 0.8), 1.0); }'
  }));
  drips.frustumCulled = false; drips.visible = !REDUCED; drips.renderOrder = 5; scene.add(drips);
  const SPL = 900, spp = new Float32Array(SPL * 3), sps = new Float32Array(SPL);
  for (let i = 0; i < SPL; i++) { spp[i * 3] = x0 + Math.random() * (x1 - x0); spp[i * 3 + 1] = 0.04; spp[i * 3 + 2] = CZ + 0.1 + Math.random() * 0.35; sps[i] = Math.random(); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(spp, 3)); sg.setAttribute('aSeed', new THREE.BufferAttribute(sps, 1));
  const splash = new THREE.Points(sg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: wx, toneMapped: false,
    vertexShader: [
      'attribute float aSeed; uniform float uTime, uBay; varying float vA;',
      'void main(){ float t = fract(uTime * (1.2 + aSeed) + aSeed * 13.7); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;',
      '  gl_PointSize = clamp(260.0 / -mv.z, 1.0, 6.0) * (0.6 + t);',
      '  float lampX = abs(fract(position.x / uBay + 0.5) - 0.5) * uBay;',
      '  vA = step(t, 0.18) * (1.0 - t / 0.18) * (smoothstep(1.9, 0.6, lampX) + 0.15) * smoothstep(90.0, 20.0, -mv.z); }'
    ].join('\n'),
    fragmentShader: 'varying float vA; void main(){ vec2 c = gl_PointCoord - 0.5; float r = smoothstep(0.5, 0.1, length(c)); gl_FragColor = vec4(vec3(1.0, 0.92, 0.8) * vA * r * 0.5, 1.0); }'
  }));
  splash.frustumCulled = false; splash.visible = !REDUCED; splash.renderOrder = 5; scene.add(splash);
}
const sick = { burst: 0, next: 4 + Math.random() * 3, hold: 0, level: 1, target: 1 };
function weather(dt) {
  wx.uTime.value += dt; G.uTime.value = wx.uTime.value;
  life.next -= dt;
  if (life.next <= 0) { const big = Math.random() < 0.38; life.tgt = big ? 0.6 + Math.random() * 0.4 : 0.05 + Math.random() * 0.22; life.next = big ? 2 + Math.random() * 3 : 4 + Math.random() * 7; }
  life.gust += (life.tgt - life.gust) * Math.min(1, dt * (life.tgt > life.gust ? 1.4 : 0.45));
  wx.uGust.value = life.gust;
  // the dying tube: steady, then now and then a fit of short drop-outs, each re-strike a little overbright
  sick.next -= dt;
  if (sick.next <= 0 && sick.burst <= 0) { sick.burst = 0.8 + Math.random() * 1.8; sick.next = 6 + Math.random() * 10; sick.hold = 0; }
  if (sick.burst > 0) {
    sick.burst -= dt; sick.hold -= dt;
    if (sick.hold <= 0) { const out = sick.target > 0.5; sick.target = out ? 0.04 + Math.random() * 0.1 : 1.08; sick.hold = out ? 0.04 + Math.random() * 0.16 : 0.03 + Math.random() * 0.35; }
  } else sick.target = 1;
  const tau = sick.target > sick.level ? 0.012 : 0.03;
  sick.level += (sick.target - sick.level) * (1 - Math.exp(-dt / tau));
  if (sick.target > 1 && sick.level > 1.04) sick.target = 1;
  U.uTube.value = REDUCED ? 1 : sick.level;
}

// ---------- water off the tyres, a little exhaust smoke, rings in the puddles behind the wheels ----------
// Drops flung up and back from the rear tyres (a rooster tail at speed), a fine mist that hangs and drifts, a thin
// grey haze from the tailpipes when it pulls away; all lit a little red by the tail lamps. Drawn as soft points.
const SPN = 2400;
const SPR = { pos: new Float32Array(SPN * 3), vel: new Float32Array(SPN * 3), age: new Float32Array(SPN), life: new Float32Array(SPN), s0: new Float32Array(SPN), s1: new Float32Array(SPN), a0: new Float32Array(SPN), kind: new Float32Array(SPN), next: 0, acc: [0, 0, 0] };
const spSize = new Float32Array(SPN), spAlpha = new Float32Array(SPN);
const spG = new THREE.BufferGeometry();
spG.setAttribute('position', new THREE.BufferAttribute(SPR.pos, 3)); spG.setAttribute('aSize', new THREE.BufferAttribute(spSize, 1));
spG.setAttribute('aAlpha', new THREE.BufferAttribute(spAlpha, 1)); spG.setAttribute('aKind', new THREE.BufferAttribute(SPR.kind, 1));
const spU = { uDrop: { value: HERO ? 1 : 0 }, uScale: { value: 1 }, uTail: G.uTail, uBrake: G.uBrake, uLamp: G.uLamp, uFlash: U.uFlash };
const sprayPts = new THREE.Points(spG, new THREE.ShaderMaterial({
  uniforms: spU, transparent: true, depthWrite: false, toneMapped: false,
  vertexShader: [
    'attribute float aSize, aAlpha, aKind; uniform float uScale, uDrop; varying float vA, vKind; varying vec3 vW;',
    'void main(){ vA = aAlpha; vKind = aKind; vW = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;',
    '  gl_PointSize = clamp(aSize * uScale / -mv.z, 1.0, 256.0);',
    // the hero: the drops thrown off the tyres are fine beads of water, never flakes (Alex, 2026-12-23: "kak budto po snegu edet")
    '  if (uDrop > 0.5 && aKind < 0.5) { gl_PointSize = clamp(gl_PointSize * 0.25, 1.0, 3.0); vA *= 0.6; }',
    '  if (aAlpha <= 0.0) gl_PointSize = 0.0; }'].join('\n'),
  fragmentShader: [
    'uniform vec3 uTail[2]; uniform float uBrake, uLamp, uFlash; varying float vA, vKind; varying vec3 vW;',
    'void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard;',
    '  float sh = vKind < 0.5 ? smoothstep(1.0, 0.3, r) : pow(1.0 - r, 2.0);',
    '  vec3 c = vKind < 0.5 ? vec3(0.85, 0.88, 0.92) : (vKind < 1.5 ? vec3(0.42, 0.45, 0.5) : vec3(0.26, 0.26, 0.27));',
    '  float t = 0.0; for (int i = 0; i < 2; i++) { vec3 q = vW - uTail[i]; t += 1.0 / (1.0 + dot(q, q) * 1.2); }',
    '  c += vec3(0.9, 0.05, 0.02) * t * uLamp * (0.35 + 0.25 * uBrake);',
    '  c *= 1.0 + uFlash * 2.0;',
    '  gl_FragColor = vec4(c, vA * sh); }'].join('\n')
}));
sprayPts.frustumCulled = false; sprayPts.renderOrder = 6; scene.add(sprayPts);
function emit(kind, p, v, life, s0, s1, a0) {
  const i = SPR.next; SPR.next = (SPR.next + 1) % SPN;
  SPR.pos.set([p.x, p.y, p.z], i * 3); SPR.vel.set([v.x, v.y, v.z], i * 3);
  SPR.age[i] = 0; SPR.life[i] = life; SPR.s0[i] = s0; SPR.s1[i] = s1; SPR.a0[i] = a0; SPR.kind[i] = kind;
}
const wake = []; let wakeT = 0;
G.uWake = { value: Array.from({ length: 24 }, function () { return new THREE.Vector4(0, 0, 99, 0); }) };
const _w = new THREE.Vector3(), _f = new THREE.Vector3(), _sd = new THREE.Vector3(), _v = new THREE.Vector3();
let exhaust = null, puffed = false;
function spray(dt) {
  if (REDUCED || !carReady) return;
  car.updateMatrixWorld();
  const sp = st.v, f = st.t * FPS + 1;
  _f.set(Math.sin(car.rotation.y), 0, Math.cos(car.rotation.y)); _sd.set(_f.z, 0, -_f.x);
  const wet = car.position.z < 0.3 ? 0 : (car.position.z > 10.3 ? 1 : 0.55);
  // the rear tyres: drops and mist, more with speed and with the throttle
  // far down the lane the spray is out of sight: none is thrown (it cost frames as the camera came home)
  if (sp > 0.6 && wet > 0 && car.position.distanceTo(camera.position) < 70) {
    const thr = Math.max(0, st.aL) / 4;
    ['RL', 'RR'].forEach(function (k, j) {
      hubs[k].hub.getWorldPosition(_w); _w.y = 0.06; _w.addScaledVector(_f, -0.3);
      SPR.acc[j] += dt * wet * Math.min(420, sp * 32 * (1 + thr));
      while (SPR.acc[j] >= 1) {
        SPR.acc[j] -= 1;
        const p = _w.clone().addScaledVector(_sd, (Math.random() - 0.5) * 0.28);
        _v.copy(_f).multiplyScalar(sp * (0.1 + Math.random() * 0.3)).addScaledVector(_sd, (Math.random() - 0.5) * 1.6);
        _v.y = 0.8 + Math.random() * (1.0 + Math.min(sp, 20) * 0.16);
        emit(0, p, _v, 0.35 + Math.random() * 0.45, 0.04 + Math.random() * 0.05, 0.05, 0.8);
        if (Math.random() < 0.2) {
          _v.copy(_f).multiplyScalar(sp * 0.55).addScaledVector(_sd, (Math.random() - 0.5) * 0.8); _v.y = 0.3 + Math.random() * 0.7;
          emit(1, p.clone().setY(0.25), _v, 0.9 + Math.random() * 0.9, 0.35, 1.6 + Math.min(sp, 15) * 0.06, 0.18 * wet);
        }
      }
    });
    wakeT -= dt;
    if (wakeT <= 0) {
      wakeT = 0.07;
      ['FL', 'FR', 'RL', 'RR'].forEach(function (k) { hubs[k].hub.getWorldPosition(_w); wake.push({ x: _w.x, z: _w.z, t: st.t, k: Math.min(1, sp / 6) * wet }); });
      while (wake.length > 24) wake.shift();
    }
  }
  // the exhaust: a short puff as the engine fires, a thin haze while it pulls away
  if (exhaust) {
    const ex = exhaust.clone().applyMatrix4(body.matrixWorld);
    const puff = !puffed && f > 60; if (puff) puffed = true;
    const rate = (puff ? 40 : 0) + (st.leaveAt >= 0 && st.t - st.leaveAt < 3 ? 14 * Math.max(0, 1 - (st.t - st.leaveAt) / 3) : 0) + 1.2;
    SPR.acc[2] += dt * rate + (puff ? 14 : 0);
    while (SPR.acc[2] >= 1) {
      SPR.acc[2] -= 1;
      _v.copy(_f).multiplyScalar(-0.9 - Math.random() * 0.8).add(_f.clone().multiplyScalar(sp * 0.6)); _v.y = 0.15 + Math.random() * 0.35; _v.addScaledVector(_sd, (Math.random() - 0.5) * 0.4);
      emit(2, ex.clone().addScaledVector(_sd, (Math.random() - 0.5) * 0.3), _v, 1.4 + Math.random() * 1.2, 0.18, 1.3, 0.07);
    }
  }
  // move them: drops fall, mist and smoke drag and spread, all fade
  for (let i = 0; i < SPN; i++) {
    if (SPR.age[i] >= SPR.life[i]) { spAlpha[i] = 0; continue; }
    SPR.age[i] += dt; const u = SPR.age[i] / SPR.life[i], k = SPR.kind[i];
    if (k === 0) SPR.vel[i * 3 + 1] -= 9.8 * dt; else { const dr = Math.exp(-dt * (k === 1 ? 1.8 : 1.2)); SPR.vel[i * 3] *= dr; SPR.vel[i * 3 + 2] *= dr; SPR.vel[i * 3 + 1] = SPR.vel[i * 3 + 1] * dr + dt * 0.15; }
    SPR.pos[i * 3] += SPR.vel[i * 3] * dt; SPR.pos[i * 3 + 1] += SPR.vel[i * 3 + 1] * dt; SPR.pos[i * 3 + 2] += SPR.vel[i * 3 + 2] * dt;
    if (k === 0 && SPR.pos[i * 3 + 1] < 0) SPR.age[i] = SPR.life[i];
    spSize[i] = SPR.s0[i] + (SPR.s1[i] - SPR.s0[i]) * Math.sqrt(u);
    spAlpha[i] = SPR.a0[i] * (k === 0 ? 1 - u : Math.sin(Math.PI * Math.min(1, u * 1.6 + 0.0)) * (1 - u));
  }
  spG.attributes.position.needsUpdate = spG.attributes.aSize.needsUpdate = spG.attributes.aAlpha.needsUpdate = spG.attributes.aKind.needsUpdate = true;
  for (let i = 0; i < 24; i++) { const w = wake[i]; if (w) G.uWake.value[i].set(w.x, w.z, st.t - w.t, w.k); else G.uWake.value[i].set(0, 0, 99, 0); }
}

// ---------- the service car: a recovery truck (Lightbody '90 tow truck by Daniel Zhabotinsky, CC BY 4.0) with an amber
// light bar on the cab and hazards going, running the near side of the track towards the lens now and then ----------
let svc = null;
const SVC = { x: 999, next: 9999, beacons: [], hazards: [], hubs: [] };
function buildService() {
  const glowT = lamps.head.length ? lamps.head[0].material.map : null;
  gltfL.load(ROOT + 'media/models/' + (Q.get('car') === 'orig' ? 'tow_truck.glb' : 'tow_truck_web.glb'),   // web copy: 8.5 -> 1.9 MB
 function (gltf) {
    const root = gltf.scene; root.updateMatrixWorld(true);
    svc = new THREE.Group(); svc.visible = false; scene.add(svc);
    const meshes = []; root.traverse(function (o) { if (o.isMesh) meshes.push(o); });
    const mk = function (col, k) { return new THREE.MeshStandardMaterial({ color: 0x111111, emissive: col, emissiveIntensity: k }); };
    const headM = mk(0xfff1dc, 30), brakeM = mk(0xff1408, 5), blinkM = mk(0xff8a10, 0);
    meshes.forEach(function (o) {
      const g = toFloat(o.geometry.clone()); g.applyMatrix4(o.matrixWorld); g.computeBoundingBox();
      const nm = o.name; let mat = o.material, parent = svc;
      if (/_Headlights_UCB/.test(nm)) mat = headM;
      else if (/Brakelights|Taillights_Glass/.test(nm)) mat = brakeM;
      else if (/Blinkers/.test(nm)) mat = blinkM;
      else if (/Reverse/.test(nm)) mat = mk(0xffffff, 0);
      else if (mat.isMeshStandardMaterial) { mat = mat.clone(); mat.roughness = Math.min(mat.roughness, 0.45); }
      const w = nm.match(/WheelStock_(FL|FR|RL|RR)/);
      if (w) {      // a wheel: spun about its own centre
        const c = g.boundingBox.getCenter(new THREE.Vector3()); g.translate(-c.x, -c.y, -c.z);
        parent = new THREE.Group(); parent.position.copy(c); svc.add(parent); SVC.hubs.push(parent);
      }
      const m = new THREE.Mesh(g, mat); m.castShadow = true; m.layers.enable(REFL); parent.add(m);
    });
    const halo = function (col, s, x, y, z) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9 })); sp.position.set(x, y, z); sp.scale.setScalar(s); sp.layers.enable(REFL); svc.add(sp); return sp; };
    if (glowT) {
      [-0.6, 0.6].forEach(function (z) { halo(0xfff3e2, 2.2, 2.75, 0.87, z); halo(0xff1206, 0.9, -2.45, 0.6, z); });
      [-0.75, 0.75].forEach(function (z) { SVC.hazards.push(halo(0xff8a10, 1.1, 2.7, 0.88, z * 1.07), halo(0xff8a10, 1.1, -2.42, 0.6, z * 1.07)); });
    }
    // the light bar across the cab roof: a dark base, four amber lenses flashing in pairs, big halos, and an amber light
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 1.5), new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.5 }));
    base.position.set(0.75, 1.73, 0); base.layers.enable(REFL); svc.add(base);
    for (let i = 0; i < 4; i++) {
      const z = -0.56 + i * 0.373, mat = mk(0xff7a08, 0);
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.32), mat); lens.position.set(0.75, 1.83, z); lens.layers.enable(REFL); svc.add(lens);
      SVC.beacons.push({ mat: mat, sp: glowT ? halo(0xff8410, 4.2, 0.75, 1.86, z) : null, ph: i % 2 ? 0.5 : 0 });
    }
    SVC.beaconLight = beaconLight;
    // the beacon's light lives in the scene for good (at 0 while the truck is away): a light that came and went with the
    // truck changed the scene's light count and recompiled every material the moment the truck appeared, a half-second
    // freeze just as the car left the apron (Alex, 2026-12-23: "malen'kaja ostanovka ... kakoj-to bag")
    SVC.headM = headM; SVC.blinkM = blinkM;
    // the truck marks the stencil; the pit wall's wire mesh is drawn again only there, so the truck is behind it
    svc.traverse(function (o) { if (o.isMesh) { o.material.stencilWrite = true; o.material.stencilRef = 1; o.material.stencilFunc = THREE.AlwaysStencilFunc; o.material.stencilZPass = THREE.ReplaceStencilOp; } });
    if (envTex) applyEnv();
    // its programs (screen, mirror, shadow) are built by drawing it for real in the first frames under the black
    // (frame(): svcWarm); a compile() alone left a 0.5 s freeze on D3D just as the car reached the lane
    svc.traverse(function (o) { const m = o.material; if (!m) return; ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap'].forEach(function (k) { if (m[k]) renderer.initTexture(m[k]); }); });
  }, undefined, function (e) { console.error('tow truck', e); });
}
// the wire mesh on the pit wall (Blender: x -242..46, y -23.78, z 1.2..3.45, 1800 x 14 cells), over the truck only
const meshFence = new THREE.Mesh(new THREE.PlaneGeometry(288, 2.25).translate(-98, 2.325, 0), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc, stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.KeepStencilOp,
  vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: [
    'varying vec3 vW;',
    'float wire(float u, float cell){ float f = abs(fract(u / cell + 0.5) - 0.5) * cell; float aa = fwidth(u) * 0.75; return 1.0 - smoothstep(0.012 - aa, 0.012 + aa, f); }',
    'void main(){ float a = max(wire(vW.x + 242.0, 0.16), wire(vW.y - 1.2, 2.25 / 14.0)); gl_FragColor = vec4(vec3(0.36, 0.37, 0.39), a * 0.95); }'
  ].join('\n')
}));
meshFence.position.z = 23.78; meshFence.renderOrder = 20; meshFence.frustumCulled = false; scene.add(meshFence);
const SVC_Z = 26.4, SVC_V = 17, SVC_X0 = -170, SVC_X1 = 70;   // the track's near side by the pit wall (Blender y -26.4), 61 km/h towards the lens
function service(dt) {
  if (SVC.beaconLight) SVC.beaconLight.intensity = 0;   // dark unless the truck is out (set again below)
  if (!svc || REDUCED) return;
  if (SCROLL) {
    // the scroll's last shot: the tow truck comes up the track towards the lens, its place set by the scroll
    const u = (scr.p - 0.62) / 0.36;
    if (u <= 0 || u >= 1) { SVC.x = 999; svc.visible = false; G.uBeacon.value.w = 0; G.uSvc.value.w = 0; return; }
    const x = -150 + 190 * u; dt = SVC.x > 900 ? 0 : x - SVC.x; SVC.x = x; dt /= SVC_V;
  } else {
  // first run just after the car pulls away (the camera is looking down there then), then every 30-45 s
  if (st.leaveAt >= 0 && SVC.next > 9000) SVC.next = st.t + 0.2;
  if (SVC.x > 900 && st.t >= SVC.next) { SVC.x = SVC_X0; SVC.next = st.t + 30 + Math.random() * 15; }
  if (SVC.x > 900) { svc.visible = false; G.uBeacon.value.w = 0; G.uSvc.value.w = 0; return; }
  SVC.x += SVC_V * dt;
  if (SVC.x > SVC_X1) { SVC.x = 999; svc.visible = false; G.uBeacon.value.w = 0; G.uSvc.value.w = 0; return; }
  }
  svc.visible = true; svc.position.set(SVC.x, 0, SVC_Z); svc.rotation.y = 0;
  SVC.hubs.forEach(function (h) { h.rotation.z -= SVC_V * dt / 0.355; });
  // the bar: each pair double-flashes, the pairs alternate; the hazards blink at 1.5 Hz
  const on = function (p) { return (p < 0.09 || (p > 0.17 && p < 0.26)) ? 1 : 0; };
  let sum = 0;
  SVC.beacons.forEach(function (bk) { const k = on((st.t * 1.5 + bk.ph) % 1); sum += k; bk.mat.emissiveIntensity = 60 * k; if (bk.sp) { bk.sp.material.opacity = k; bk.sp.scale.setScalar(3.6 + 1.2 * k); } });
  const hz = ((st.t * 1.5) % 1) < 0.5 ? 1 : 0;
  SVC.blinkM.emissiveIntensity = 25 * hz; SVC.hazards.forEach(function (sp) { sp.material.opacity = 0.95 * hz; });
  SVC.beaconLight.intensity = 60 * sum / 2; SVC.beaconLight.position.set(svc.position.x + 0.75, 2.3, svc.position.z);
  G.uBeacon.value.set(SVC.x + 0.75, 1.8, SVC_Z, sum / 2);
  G.uSvc.value.set(SVC.x + 2.7, 0.87, SVC_Z, 1);
  if (Q.get('dbg') && Math.random() < 0.05) { const n = svc.position.clone().setY(0.8).project(camera); console.log('svc', SVC.x.toFixed(1), svc.visible, 'ndc', n.x.toFixed(2), n.y.toFixed(2), n.z.toFixed(3), 't', st.t.toFixed(2)); }
}

// ---------- the drive: the Blender timeline's paths and timing ----------
function bez(p0, p1, p2, p3, t) { const u = 1 - t; return p0.clone().multiplyScalar(u * u * u).addScaledVector(p1, 3 * u * u * t).addScaledVector(p2, 3 * u * t * t).addScaledVector(p3, t * t * t); }
function Path(segs) {
  const pts = [];
  segs.forEach(function (s) {
    if (s.length === 2) for (let i = 0; i <= 40; i++) pts.push(s[0].clone().lerp(s[1], i / 40));
    else for (let i = 0; i <= 80; i++) pts.push(bez(s[0], s[1], s[2], s[3], i / 80));
  });
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
  this.pts = pts; this.cum = cum; this.L = cum[cum.length - 1];
}
Path.prototype.at = function (s) {
  const pts = this.pts, cum = this.cum; s = Math.max(0, s);
  if (s >= this.L) { const d = pts[pts.length - 1].clone().sub(pts[pts.length - 2]).normalize(); return [pts[pts.length - 1].clone().addScaledVector(d, s - this.L), d]; }
  let lo = 0, hi = cum.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] < s) lo = mid; else hi = mid; }
  const t = (s - cum[lo]) / Math.max(1e-9, cum[hi] - cum[lo]);
  return [pts[lo].clone().lerp(pts[hi], t), pts[hi].clone().sub(pts[lo]).normalize()];
};
const P = function (x, y) { return B2T(x, y, 0); };
const PARK = P(-3, -9);
const EXIT = new Path([[P(0, 4.6), P(0, -1)], [P(0, -1), P(0, -4.6), P(-3, -5.4), PARK]]);
const AWAY = new Path([[PARK, P(-3, -13), P(-6, -16.6), P(-11, -16.6)], [P(-11, -16.6), P(-400, -16.6)]]);
// the hero's drive: out of the box and away down the lane in ONE run, no stop on the apron (Alex, 2026-12-23: "mashina
// uezzhaet iz garazha bez ostanovki")
// (Alex, 2026-12-23: "ochen' rezko daet v bok"): straight out of the box onto the apron, then ONE wide left arc (a quarter
// circle of 12.6 m) into the lane, no sideways jog
const THRU = new Path([[P(0, 4.6), P(0, -4)], [P(0, -4), P(0, -10.96), P(-5.64, -16.6), P(-12.6, -16.6)], [P(-12.6, -16.6), P(-400, -16.6)]]);
const THRU_OUT = 12;   // m along it: off the apron, gone from the box
function thruS(u) { u = Math.max(0, u); return 0.5 * 1.6 * u * u + 0.5 * 2.4 * Math.pow(Math.max(0, u - 3), 2); }
function restToRest(u, a, d) { u = Math.min(1, Math.max(0, u)); const v = 1 / (1 - a / 2 - d / 2); if (u < a) return v * u * u / (2 * a); if (u < 1 - d) return v * (u - a / 2); return 1 - v * (1 - u) * (1 - u) / (2 * d); }
const F_DOOR0 = 12, F_DOOR1 = 100, F_GO = 84, F_STOP = 196;
const AT = Q.get('at') ? parseFloat(Q.get('at')) : -1;        // a still: run up to this time and hold
const st = { s: 0, t: AT >= 0 ? Math.max(0, AT - 2) : parseFloat(Q.get('t') || '0'), leaveAt: -1, wantLeave: Q.get('leave') === '1', prev: null, spin: 0, steer: 0, v: 0, aL: 0, aY: 0, p: 0, pv: 0, r: 0, rv: 0 };
if (REDUCED) st.t = HERO ? 4.2 : 12;   // the hero's still: the door up, the car lit in the box
// ---------- the loop (no scroll yet): out of the box, wait, away down the lane, the service car, fade, again ----------
const WAIT = 4.0, CYCLE = 14.0;                          // s parked before it goes; s from going to the restart
const fadeEl = document.getElementById('fade');
function resetCycle() {
  Object.assign(st, { t: 0, leaveAt: -1, prev: null, v: 0, aL: 0, aY: 0, p: 0, pv: 0, r: 0, rv: 0, steer: 0 });
  puffed = false; SVC.x = 999; SVC.next = 9999; wake.length = 0;
}
// THE HERO'S LOOP closes on its own first frame, no fade (Alex, 2026-12-23: "nenravitsja vikljuchenije v temnotu ... dolzhen
// bitj loop polnocenij"): the car goes, box 12's door shuts behind it (H_SHUT), the camera comes back to the shut box,
// and that is the start of the next turn: the door opens on the next car
// the turn, about 22 s (art director, 2026-12-23): the door rises (0.5-4 s), the car rolls out and parks (3.5-8 s), it waits
// idling in the rain (to 14 s), goes (14-17 s), the door comes down behind it (17-19 s), the shut box with its lamp
// (19-22 s), and the door starts again: the first frame
const H_SHUT = [3.0, 5.2], H_AGAIN = 8.0, H_WAIT = 5.4;   // s after it goes: the door shuts over this; the turn restarts here
let heroFirst = true;
// THE INTRO (Alex, 2026-12-23: "kamera pod'ezzhaet iz dal'nego rakursa, priletaet k etomu garazhu, v etot moment mashina
// vyezzhaet"): the first turn opens looking far down the pit lane, wide and up into the storm, and over INTRO_S the camera
// swings in and closes on box 12 as its door rises and the car rolls out. The scene comes up out of the dark inside that
// move (no poster, no cut). The panorama is seen from one lens point, so this is a turn and a push in, not a flight
// THE INTRO IS THE SCROLL (Alex, 2026-12-23: "intro nachat' so skrolla ... kamera sverhu, skrollim i podletaem k garazham,
// skrollim dal'she, mashina uezzhaet iz garazha bez ostanovki"): at the top the camera looks down from up in the storm,
// the first part of the pin stop brings it down and in to box 12 (ap 0..1), and as it lands the door rises and the car
// drives out and away in one run on its own clock; the rest of the pin turns the camera after it down the lane (heroQ).
// One lens point, so "from above" is a tilt down out of the sky and a push in, not a flight. Phones (no pin) play the
// approach on a clock instead
// THE CAR IS SEEN AT ONCE (Alex, 2026-12-23: "kogda zahodit chelovek on dazhe ne vidit mashiny"): the first frame already
// holds box 12, a little wider and higher; its door rises by itself on arrival and the car waits inside with its lamps on
// (H_READY); the scroll brings the camera in and sends it
const H_READY = (F_GO - 3) / FPS;
const INTRO_S = 5.2, INTRO_YAW = 5, INTRO_PITCH = -3, INTRO_FOV = 0.2, AP_LEN = 0.7, Q_LEN = 0.8, AP_GO = 0.55;
const NOPIN = matchMedia('(max-width: 991px)');
let ap = HERO && AT < 0 && !REDUCED ? 0 : 1, apClock = 0;    // the approach, 0 = up in the sky, 1 = on the box
// THE FIRST TURN PLAYS BY ITSELF (Alex, 2026-12-23): on arrival the door opens and the car drives out and away on its
// own; the camera comes back to the shut box, the door opens again, and every later turn plays by itself too (loop())
let heroGo = true, heroTurn = 0;                                // the car's clock runs (the door, the drive); turns so far
let heroReadyAt = -1;                                           // when the waiting car was ready in the box
function loop() {
  if (HERO) {
    if (heroFirst) { if (!backReady()) return; heroFirst = false; fadeEl.style.transition = 'opacity 1.6s ease-out'; } fadeEl.style.opacity = 0;
    // the turn ends with the door shut behind the car; the next one starts once the camera is back on the box
    if (st.leaveAt >= 0 && st.t - st.leaveAt > H_AGAIN) {
      Object.assign(st, { t: 0, leaveAt: -1, wantLeave: false, prev: null, v: 0, aL: 0, aY: 0, p: 0, pv: 0, r: 0, rv: 0, steer: 0 }); puffed = false; heroGo = false; heroTurn++;
      wake.length = 0;   // the last drive's tyre marks belong to the old clock: left in, they misfired on the new turn
    }
    // EVERY TURN PLAYS BY ITSELF (Alex, 2026-12-24: a car sent by the scroll drove off while the page was already going
    // down, "togda voobshche smysla netu"): the next car waits in the lit box for 1.5 s and goes; the scroll sends nothing
    if (!heroGo && st.t >= H_READY - 1e-3) { if (heroReadyAt < 0) heroReadyAt = performance.now(); if (performance.now() - heroReadyAt > 1500) heroGo = true; }
    if (heroGo) heroReadyAt = -1;
    return;
  }
  if (SCROLL) { fadeEl.style.opacity = Math.max(0, 1 - st.t * 1.5); return; }
  if (st.leaveAt < 0) { fadeEl.style.opacity = Math.max(0, 1 - st.t * 1.5); return; }
  const u = st.t - st.leaveAt;
  fadeEl.style.opacity = Math.min(1, Math.max(0, u - (CYCLE - 1)));
  if (u > CYCLE + 0.3) resetCycle();
}

// ---------- the mouse: drag to look round, wheel to zoom, double click to reset ----------
const user = { yaw: 0, pitch: 0, zoom: 1, drag: null };
if (SCROLL || HERO) {
  canvas.style.touchAction = 'auto';
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { user.tx = (e.clientX / innerWidth - 0.5) * -3; user.ty = (e.clientY / innerHeight - 0.5) * -1.6; user.moveAt = performance.now(); } });
} else {
canvas.style.cursor = 'grab';
canvas.addEventListener('pointerdown', function (e) { user.drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
canvas.addEventListener('pointermove', function (e) {
  if (!user.drag) return;
  const k = camera.fov / innerHeight;                  // degrees per pixel: the scene stays under the cursor
  user.yaw += (e.clientX - user.drag[0]) * k; user.pitch += (e.clientY - user.drag[1]) * k; user.drag = [e.clientX, e.clientY];
});
const endDrag = function () { user.drag = null; canvas.style.cursor = 'grab'; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('wheel', function (e) { e.preventDefault(); user.zoom = Math.min(1.5, Math.max(0.25, user.zoom * Math.exp(e.deltaY * 0.0012))); }, { passive: false });
canvas.addEventListener('dblclick', function () { user.yaw = user.pitch = 0; user.zoom = 1; });
}
// ---------- the scroll: progress 0..1 down the page, eased; the shot it shows; a crossfade on a cut ----------
const scr = { p: Q.get('p') ? parseFloat(Q.get('p')) : 0, shot: 0, xf: 0 };
const CUTS = [0.3, 0.62];                                  // A until 0.3, then D, from 0.62 F
function rawP() { const h = document.documentElement.scrollHeight - innerHeight; return h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0; }
if (SCROLL && !Q.get('p')) scr.p = rawP();
// metres down the lane for a scroll position: a little in shot A, through D, the rest under the gantry in F
function awayOf(p) { const u = Math.min(1, Math.max(0, (p - 0.05) / 0.93)); return 135 * Math.pow(u, 1.35); }
function shotFor(p) { return p < CUTS[0] ? 0 : (p < CUTS[1] ? 1 : 2); }
const xfade = document.getElementById('xfade'), xctx = xfade ? xfade.getContext('2d') : null;
function applyShot(i) {
  const sh = SHOTS[i]; scr.shot = i;
  U.tBase.value = sh.tex.base; U.tFlash.value = sh.tex.flash; U.tClosed.value = sh.tex.closed; U.tTube.value = sh.tex.tube; U.tSky.value = sh.tex.sky;
  U.cClosed.value.copy(sh.closed); U.cTube.value.copy(sh.tube);
  C0.copy(sh.c0); camera.position.copy(C0); meta.pano = sh.pano;
  U.uPano.value.set(sh.pano.az0, sh.pano.lon, sh.pano.lat_min, sh.pano.lat_max);
  AIM0 = sh.aim.clone(); aim.copy(AIM0); user.yaw = user.pitch = 0;
}
function scrollTick(dt) {
  if (!SCROLL) return;
  if (!scr.init) { scr.init = true; applyShot(shotFor(scr.p)); }
  if (!Q.get('p')) scr.p += (rawP() - scr.p) * Math.min(1, dt * 4);
  // the words: each block fades in and out over its own stretch of the scroll
  document.querySelectorAll('[data-in]').forEach(function (el) {
    const a = +el.dataset.in, b = +el.dataset.out, w = 0.05, p = scr.p;
    const o = Math.min(sm((p - a) / w + 1), 1 - sm((p - b) / w)); el.style.opacity = o.toFixed(3);
    el.style.transform = 'translateY(' + ((1 - o) * (p < a + 0.01 ? 24 : -24)).toFixed(1) + 'px)'; el.style.visibility = o > 0.005 ? 'visible' : 'hidden';
  });
  if (xfade) { scr.xf = Math.max(0, scr.xf - dt / 0.7); xfade.style.opacity = sm(scr.xf).toFixed(3); xfade.style.transform = 'scale(' + (1 + 0.035 * (1 - scr.xf)).toFixed(4) + ')'; }
}
// after a frame is drawn: if the scroll has crossed a cut, keep that frame on the overlay and fade it off the new shot
function cutAfterRender() {
  if (!SCROLL) return;
  const want = shotFor(scr.p);
  if (want === scr.shot) return;
  if (xctx) { xfade.width = canvas.width; xfade.height = canvas.height; xctx.drawImage(canvas, 0, 0); scr.xf = 1; }
  applyShot(want);
}

function easeInOut(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
function sm(u) { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); }
function carAt(t) {
  const f = t * FPS + 1;
  if (HERO) return THRU.at(thruS(t - (F_GO - 1) / FPS));
  if (SCROLL && st.leaveAt >= 0) return AWAY.at(st.s);
  if (st.leaveAt >= 0) { const u = t - st.leaveAt; return AWAY.at(0.5 * 2.6 * u * u + 0.5 * 2.4 * Math.pow(Math.max(0, u - 1.2), 2)); }
  if (f < F_GO) return EXIT.at(0);
  return EXIT.at(EXIT.L * restToRest((f - F_GO) / (F_STOP - F_GO), 0.3, 0.32));
}
function step(dt) {
  // the hero: sent while it is still rolling out, the roll-out quickens (1.6x) so it goes sooner
  if (HERO && !warmed) dt = 0;
  else if (HERO && !heroGo) dt = Math.min(dt, Math.max(0, H_READY - st.t));   // the door opens by itself, the car waits for the scroll
  else if (HERO && heroTurn > 0 && st.t * FPS < F_GO) dt *= 1.8;            // the door rises quicker than in the loop
  // THE SCROLL NEVER WAITS (Alex, 2026-12-24: "ne nravitsja chto v nachale nado zhdat'"): on the first turn the page
  // scrolls freely; a scroll that is ahead hurries only the PRELUDE (the door, the car still at rest, up to 3x), and the
  // hurry has eased off before the car moves, so the drive itself always keeps its own pace (Alex: "pritormazhivaet"
  // when the drive itself was hurried and then let go)
  else if (HERO && heroTurn === 0 && !NOPIN.matches && !REDUCED && AT < 0) {
    const go = F_GO / FPS, want = go * Math.min(1, scrollY / (AP_LEN * innerHeight));
    if (st.t < go && st.t < want) dt *= 1 + 2 * sm((want - st.t) / 0.8) * (1 - sm((st.t - (go - 0.6)) / 0.6));
  }
  st.t += dt; if (AT >= 0 && st.t > AT) { st.t = AT; dt = 0; }
  const t = st.t, f = t * FPS + 1;
  if (SCROLL) {
    // parked: from here the scroll drives it (at most 40 m/s, so a jump in the scroll is still a drive)
    if (st.leaveAt < 0 && f >= F_STOP + 12) st.leaveAt = t;
    if (st.leaveAt >= 0) { const ds0 = awayOf(scr.p) - st.s; st.s += Math.max(-40 * dt, Math.min(40 * dt, ds0)); }
  } else {
    // the hero: the first turn of the wheel sends it as soon as it is parked (the drive itself keeps its own pace)
    if (HERO) { if (st.leaveAt < 0 && thruS(t - (F_GO - 1) / FPS) >= THRU_OUT) st.leaveAt = t; }   // off the apron = gone
    else if (st.leaveAt < 0 && (f >= F_STOP + 12 + (HERO ? H_WAIT : WAIT) * FPS || (st.wantLeave && f >= F_STOP + 12))) st.leaveAt = t;
  }
  // box 12's door (in the hero it shuts again behind the car, which closes the loop)
  let u = sm((f - F_DOOR0) / (F_DOOR1 - F_DOOR0));
  if (HERO && st.leaveAt >= 0) u *= 1 - sm((t - st.leaveAt - H_SHUT[0]) / (H_SHUT[1] - H_SHUT[0]));
  doorRun(DOOR_H * 1.02 * u); U.uOpen.value = u;
  // the car on its path
  const pd = carAt(t), pos = pd[0], d = pd[1];
  const yaw = Math.atan2(d.x, d.z);
  car.position.copy(pos); car.rotation.y = yaw;
  let ds = 0, dyaw = 0;
  if (DBG && HERO) (window.__roll = window.__roll || []).push([+st.t.toFixed(3), +(st.r * 57.3).toFixed(2), +(st.p * 57.3).toFixed(2), +st.v.toFixed(2), Math.round(performance.now()), +dt.toFixed(4)]);
  if (st.prev) { ds = pos.distanceTo(st.prev[0]); dyaw = Math.atan2(Math.sin(yaw - st.prev[1]), Math.cos(yaw - st.prev[1])); }
  st.prev = [pos.clone(), yaw];
  Object.keys(hubs).forEach(function (k) { hubs[k].spin.rotation.x += ds / 0.37; });
  const turn = ds > 1e-4 ? Math.atan(2.6 * dyaw / ds) : 0;
  st.steer += (Math.max(-0.5, Math.min(0.5, turn)) - st.steer) * Math.min(1, dt * 5);
  Object.keys(hubs).forEach(function (k) { if (hubs[k].front) hubs[k].hub.rotation.y = st.steer; });
  // the body on its springs (as in the Blender build): squat, dive, the rock after the stop, the lean, the idle tremble
  const v = dt > 0 ? ds / dt : 0, acc = dt > 0 ? Math.max(-8, Math.min(8, (v - st.v) / dt)) : 0; st.v = v;
  st.aL += (acc - st.aL) * Math.min(1, dt * 10); st.aY += ((dt > 0 ? v * dyaw / dt : 0) - st.aY) * Math.min(1, dt * (HERO ? 3 : 10));
  const w0 = 2 * Math.PI * (HERO ? 1.6 : 1.25), z0 = HERO ? 1.0 : 0.3,   // the hero: a firm race car, critically damped, no rocking (Alex: "ona ne tak ezdit")
   n = Math.max(1, Math.ceil(dt / (1 / 240))), h = dt / n;
  for (let i = 0; i < n; i++) {
    st.pv += (-w0 * w0 * (st.p + (HERO ? 0.003 : 0.012) * st.aL) - 2 * z0 * w0 * st.pv) * h; st.p += st.pv * h;
    st.rv += (-w0 * w0 * (st.r + (HERO ? 0.0007 : 0.01) * st.aY) - 2 * z0 * w0 * st.rv) * h; st.r += st.rv * h;
  }
  const on = f > 58 ? 1 : 0, idle = on * (Math.sin(t * 43) + 0.6 * Math.sin(t * 71)) * 0.0004;
  pivot.rotation.x = st.p + idle; pivot.rotation.z = -(st.r + idle * 0.7); pivot.position.y = 0.5 + idle * 0.8;
  // lamps: a stutter as they wake, the tail lamps brighter while it brakes to the stop
  let k = 0; [[56, 0], [58, 1], [59, 0.2], [61, 1], [62, 0.6], [64, 1]].forEach(function (q) { if (f >= q[0]) k = q[1]; });
  let br = 1; if (!HERO && st.leaveAt < 0 && f > 170 && f < 204) br = f < 176 ? 1 + 2 * (f - 170) / 6 : (f < 196 ? 3 : 3 - 2 * (f - 196) / 8);
  // driving away the tail lamps are what we see: brighter, and their glow in the rain holds its size with distance
  const away = st.leaveAt < 0 ? 0 : (SCROLL ? sm(st.s / 3) : sm((st.t - st.leaveAt) / 0.8));
  const tailK = br * (1 + 1.2 * away), dist = camera.position.distanceTo(car.position);
  const HL = HERO ? 2.2 : 1, TL = HERO ? 2.6 : 1;   // the hero: lamps that read (Alex, 2026-12-23: "mne nuzhen svet")
  MAT.head.emissiveIntensity = 40 * k * HL; MAT.tail.emissiveIntensity = 6 * k * tailK * TL;
  lamps.head.forEach(function (s) { s.material.opacity = Math.min(1, 0.9 * k * HL); s.scale.setScalar(HERO ? 1.5 : 1.3); });
  // seen from behind (the car's back to the lens) the glow is drawn over the body and the spray: the lamps face us
  const back = new THREE.Vector3(0, 0, -1).applyQuaternion(car.quaternion), toCam = camera.position.clone().sub(car.position).normalize();
  const facing = sm((back.dot(toCam) + 0.1) / 0.45);
  lamps.tail.forEach(function (s) { s.material.depthTest = facing < 0.5; s.material.opacity = Math.min(1, (0.35 + 0.45 * away) * k * tailK * TL * (0.25 + 0.75 * facing)); s.scale.setScalar((HERO ? 1.25 : 0.9) + away * (0.6 + dist * 0.035)); s.renderOrder = 30; });
  G.uLamp.value = k * (HERO ? 1.8 : 1); G.uBrake.value = br * (HERO ? 1.6 : 1);
  // inside the box its ceiling panels light the car; out on the apron the canopy lamp does
  const inside = sm((-pos.z + 1.5) / 3);
  boxLights.forEach(function (l) { l.intensity = 60 * inside; });
  canopyLamp.target.position.set(pos.x, 0, pos.z);
  canopyLamp.position.set(Math.round(pos.x / BAY) * BAY, 5.2, 3.3);
  canopyLamp.intensity = 160 * (1 - inside) * sm((14 - (pos.z)) / 4);
}

// ---------- the camera: the Cycles lens's point, turning to follow the car when it goes ----------
const aim = AIM0.clone();
// the camera doesn't follow the car for now (Alex is choosing the angle by hand): ?auto=1 brings the follow back.
// The view is shown bottom left: azimuth, elevation, vertical fov in degrees
const AUTO_CAM = Q.get('auto') === '1' || (HERO && Q.get('auto') !== '0');
const hud = document.createElement('div');
hud.style.cssText = 'position:fixed;left:12px;bottom:16px;font:12px/1.3 ui-monospace,monospace;color:rgba(255,255,255,0.75);background:rgba(0,0,0,0.45);padding:4px 8px;border-radius:4px;z-index:3;pointer-events:none';
if ((!SCROLL && !HERO) || DBG) document.body.appendChild(hud);
const vbar = document.createElement('div');
vbar.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:16px;display:flex;gap:4px;z-index:5';
'ABCDEFGH'.split('').forEach(function (k) {
  const b = document.createElement('a'); b.textContent = k; b.href = '?view=' + k;
  b.style.cssText = 'font:600 13px/1 system-ui,sans-serif;padding:7px 10px;border-radius:4px;text-decoration:none;color:#fff;background:' + (k === VIEW ? 'rgba(40,110,255,0.85)' : 'rgba(0,0,0,0.5)');
  vbar.appendChild(b);
});
if (!SCROLL && !HERO) document.body.appendChild(vbar);
function aimCamera(dt) {
  let tgt = AIM0.clone(), fovK = 1;
  if (HERO) {
    // the hero's camera runs on its own clock (the scroll owns nothing in it): when the car goes it follows it out,
    // then comes back to the box as the door shuts, so the restart is on the very frame the turn began with
    // THE SCROLL TURNS THE CAMERA (Alex, 2026-12-23: "oblet na scroll ... mashina uezzhaet i sajt nachinaet spuskat'sja"):
    // through the hero's pin stop the scroll swings the camera down the pit lane after the car and closes in; the car
    // keeps its own clock. Unscrolled, the camera follows the car out on its own and comes home before the restart
    const q = sm(heroQ()), mv = (st.t * FPS - F_GO) / FPS;
    // on its own the camera looks after the car as it rolls out and comes home by the restart; the scroll holds it on
    // the car and further down the lane
    // NEVER A STARE AT AN EMPTY LANE (Alex, 2026-12-24: "mashina uehala i ekran visit smotri v dal'"): once the car has
    // gone into the distance (about 6.5 s into the drive, when it is far down the lane) the camera comes home to the box
    // over 3 s, scrolled or not, and sees the door come down behind it. Never earlier: turning home while the car was
    // still in the frame swung the view there and back ("dergaetsja")
    const home = sm((mv - 6.5) / 3);
    // the scroll keeps the camera on the car only while it drives: with the car back in the box (a new turn) it did not
    // ask for a sudden swing to the box just before the door opened (Alex, 2026-12-24: "dergaet ... pered sleduyushchim
    // otkrytiem garazha")
    const follow = mv < 0 ? 0 : sm(mv / 2.4) * (1 - home), qh = mv < 0 ? 0 : q * sm(mv / 1.2) * (1 - home);
    const cp = car.position.clone(); cp.y = 0.9; if (cp.x < -60) cp.x = -60;
    tgt.lerp(cp, Math.max(follow, qh) * 0.72);   // a calm pan: the car leads it a little (it whipped at 35 deg/s)
    fovK = (1 - 0.08 * follow) * (1 - 0.1 * qh);   // only a touch closer (Alex: "ne nado slishkom blizkij zum k mashine")
  } else if (AUTO_CAM && st.leaveAt >= 0) {
    // look after it down the lane, and close in a little
    const u = sm((st.t - st.leaveAt) / 3.2);
    const cp = car.position.clone(); cp.y = 0.9;
    tgt.lerp(cp, u * 0.85); fovK = 1 - 0.3 * sm((st.t - st.leaveAt - 1.5) / 4);
  }
  aim.lerp(tgt, Math.min(1, dt * (HERO ? 1.5 : 2.5)));
  if (SCROLL) {
    const a = scr.shot === 0 ? 0 : CUTS[scr.shot - 1], b = scr.shot === 2 ? 1 : CUTS[scr.shot];
    fovK = 1 - 0.08 * sm((scr.p - a) / (b - a));
    user.yaw += ((user.tx || 0) - user.yaw) * Math.min(1, dt * 2); user.pitch += ((user.ty || 0) - user.pitch) * Math.min(1, dt * 2);
  }
  if (HERO) {
    // a hand on the camera: it breathes (slow, never still), closes in a little over the parked wait, the mouse leans it
    const T = U.uTime.value, lu = st.leaveAt >= 0 ? st.t - st.leaveAt : 0;
    fovK *= 1 - 0.05 * sm(st.t / 9) * (1 - sm(lu / 3));
    // the intro: from far down the lane and up, in to the box (an ease that keeps moving till it lands)
    if (HERO && AT < 0 && !REDUCED) {
      if (!heroFirst) apClock += dt;
      const want = NOPIN.matches ? Math.min(1, apClock / INTRO_S) : Math.min(1, Math.max(0, scrollY / (AP_LEN * innerHeight)));
      ap += (want - ap) * Math.min(1, dt * 3);                 // the wheel's steps glide
      if (Math.abs(want - ap) < 1e-4) ap = want;
    }
    const k = 1 - easeInOut(ap), iy = INTRO_YAW * k, ip = INTRO_PITCH * k; fovK *= 1 + INTRO_FOV * k;
    const bx = 0.6 * Math.sin(T * 0.21) + 0.25 * Math.sin(T * 0.53 + 1.3), by = 0.3 * Math.sin(T * 0.17 + 0.7);
    // the approach owns the camera; the mouse joins once it has landed
    // LOOK ROUND WITH THE MOUSE (Alex, 2026-12-23: "posmotret' po storonam, vrashchaja myshkoj"): the pointer across the
    // screen turns the view about 22 deg either way and 7 up or down, with a soft lag. IN MOTION TOO, AND IT LETS GO
    // (Alex, 2026-12-24: "posmotret' v raznye storony na move, no kamera potom vse ravno sama vozvrashchaet kuda nado"):
    // the mouse turns the view at any moment of the drive; a second after it stops, the camera eases back onto its
    // own course over two seconds
    const look = 1 - sm((performance.now() - (user.moveAt || -1e9) - 1000) / 2000);
    user.lx = (user.lx || 0) + ((user.tx || 0) * 15 * look - (user.lx || 0)) * Math.min(1, dt * 1.6);
    user.ly = (user.ly || 0) + ((user.ty || 0) * 9 * look - (user.ly || 0)) * Math.min(1, dt * 1.6);
    user.yaw += (user.lx + bx + iy - user.yaw) * Math.min(1, dt * 4);
    user.pitch += (user.ly + by + ip - user.pitch) * Math.min(1, dt * 4);
  }
  const asp = innerWidth / innerHeight;
  let vf = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(HFOV / 2)) / asp) * 180 / Math.PI;
  vf = Math.min(vf, 78) * fovK * user.zoom;
  if (Math.abs(camera.fov - vf) > 0.01) { camera.fov = vf; camera.updateProjectionMatrix(); }
  // the direction: the automatic aim turned by the mouse, kept inside what the panorama covers
  const d = aim.clone().sub(C0);
  let az = Math.atan2(-d.z, d.x) * 180 / Math.PI + user.yaw, el = Math.atan2(d.y, Math.hypot(d.x, d.z)) * 180 / Math.PI + user.pitch;
  const hf = Math.atan(Math.tan(THREE.MathUtils.degToRad(vf / 2)) * asp) * 180 / Math.PI;
  const lo = meta.pano.az0 - meta.pano.lon + hf + 1, hi = meta.pano.az0 + meta.pano.lon - hf - 1;
  const az2 = Math.min(hi, Math.max(lo, az)), el2 = Math.min(70, Math.max(meta.pano.lat_min + vf / 2 + 1, el));
  user.yaw += az2 - az; user.pitch += el2 - el;          // the mouse can't push past the edge
  const r = THREE.MathUtils.degToRad;
  camera.lookAt(C0.x + Math.cos(r(el2)) * Math.cos(r(az2)), C0.y + Math.sin(r(el2)), C0.z - Math.cos(r(el2)) * Math.sin(r(az2)));
  hud.textContent = 'az ' + az2.toFixed(1) + '°   el ' + el2.toFixed(1) + '°   fov ' + vf.toFixed(1) + '°';
  if (DBG && HERO) { camera.updateMatrixWorld(); const n = car.position.clone().setY(0.6).project(camera); (window.__cam = window.__cam || []).push([Math.round(performance.now()), +az2.toFixed(3), +el2.toFixed(3), +vf.toFixed(3), +n.x.toFixed(4), +n.y.toFixed(4), Math.round(scrollY)]); }
}

// the hero's scroll: 0 at the top, 1 at the end of its pin stop (one screen of scroll turns the camera, then the page goes up)
// The page used to wait for the car (a cap on the scroll for the first 5.5 s of the drive); since 2026-12-24 it never
// does: step() hurries the car instead. HOLD_S is still the drive the pin is matched to
const HOLD_S = 5.5;
function heroQ() { return NOPIN.matches ? 0 : Math.min(1, Math.max(0, (scrollY - AP_LEN * innerHeight) / Math.max(1, Q_LEN * innerHeight))); }

// ---------- the mirror image of the car on the ground plane ----------
const RM = new THREE.Matrix4().makeScale(1, -1, 1);
function renderMirror() {
  camera.updateMatrixWorld();
  mirrorCam.copy(camera); mirrorCam.layers.set(REFL);
  mirrorCam.matrixWorld.multiplyMatrices(RM, camera.matrixWorld);
  mirrorCam.matrixWorld.decompose(mirrorCam.position, mirrorCam.quaternion, mirrorCam.scale);
  // a reflection flips handedness: rebuild it as a normal camera at the mirrored point, looking at the mirrored aim
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  fwd.y = -fwd.y; up.y = -up.y;
  mirrorCam.position.set(camera.position.x, -camera.position.y, camera.position.z); mirrorCam.scale.set(1, 1, 1);
  mirrorCam.up.copy(up); mirrorCam.lookAt(mirrorCam.position.clone().add(fwd));
  mirrorCam.updateMatrixWorld(); mirrorCam.projectionMatrix.copy(camera.projectionMatrix);
  texMat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  texMat.multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
  const oldClear = renderer.getClearAlpha(), oc = new THREE.Color(); renderer.getClearColor(oc);
  renderer.setClearColor(0x000000, 0);
  ground.visible = false; shadowPlane.visible = false; ao.visible = false;
  renderer.setRenderTarget(mirrorRT); renderer.clear(); renderer.render(scene, mirrorCam); renderer.setRenderTarget(null);
  ground.visible = true; shadowPlane.visible = true; ao.visible = true;
  renderer.setClearColor(oc, oldClear);
}

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  const pr = renderer.getPixelRatio();
  mirrorRT.setSize(Math.ceil(innerWidth * pr / 2), Math.ceil(innerHeight * pr / 2));
}
addEventListener('resize', resize); resize();

// NOTHING CROSSES THE HEADER: as the hero goes up, its words fade out at the header's foot line instead of running
// over the logo and the menu (desktop; the phone header has its own scrim)
const heroBox = HERO ? document.querySelector('.home-banner-car') : null, heroText = heroBox ? heroBox.querySelector('.banner-section') : null;
const siteHead = document.querySelector('header.fixed-top, header.mast, header');
let heroLift = -1;
function heroWords() {
  if (!heroText || NOPIN.matches) { if (heroLift !== -1 && heroText) { heroText.style.webkitMaskImage = heroText.style.maskImage = ''; heroLift = -1; } return; }
  const lift = Math.max(0, innerHeight - heroBox.getBoundingClientRect().bottom);
  if (lift === heroLift) return; heroLift = lift;
  if (lift <= 0) { heroText.style.webkitMaskImage = heroText.style.maskImage = ''; return; }
  const hb = siteHead ? siteHead.getBoundingClientRect().bottom : 88;
  const m = 'linear-gradient(180deg, transparent ' + (lift + hb).toFixed(0) + 'px, #000 ' + (lift + hb + 48).toFixed(0) + 'px)';
  heroText.style.webkitMaskImage = heroText.style.maskImage = m;
}
let last = performance.now(), svcWarm = 0;
// ---------- THE FIRST VISIT (Alex, 2026-12-24: "chernij ekran ne dolzhen bitj") ----------
// On a cold first visit Windows (D3D) builds each of the car's and the truck's ~70 shader programs the first time it is
// drawn, and the first frame drew them all at once: about 10 s of black. Now they are built a few per frame: each
// material not yet drawn is drawn into ONE corner pixel of the screen and of the mirror (scissored), its program builds
// there, and the frame goes on; nothing on screen changes. They are first compiled in the background where the browser
// can (KHR_parallel_shader_compile). The car's clock and box 12's door wait until the last one is built
let warmQ = null, warmed = !HERO, warmHold = false, warmT0 = 0;
if (HERO) car.visible = false;                                  // not drawn at all until its programs are built
// the scene comes up out of the dark as soon as the backdrop's panoramas are on the GPU and the heavy uploads and
// parsing are behind the black (the car and the truck have arrived); on a slow line it does not wait for them longer
// than 2.5 s. The car itself waits behind box 12's shut door until its programs are built (warmStep)
const FIRST = [U.tBase.value, U.tClosed.value, U.tTube.value, U.tSky.value, U.tClouds.value];
let backAt = -1;
function backReady() {
  if (backAt < 0 && FIRST.every(function (t) { return t.image && t.image.width; })) { backAt = performance.now(); loadCar(); loadEnv(); }
  if (backAt < 0) return false;
  const k = performance.now() - backAt;
  const ok = k > 150 && (warmQ !== null || warmed || k > 2500);
  if (ok && DBG) console.log('revealed', Math.round(performance.now()));
  return ok;
}
function warmStart() {
  if (warmQ || warmed || !carReady || !svc || !envTex) return;
  warmT0 = performance.now();
  const groups = new Map();
  [car, svc].forEach(function (g) { g.traverse(function (o) {
    if (!o.isMesh && !o.isSprite) return;
    const k = o.material.uuid + '|' + Object.keys(o.geometry.attributes).sort().join(',') + '|' + o.layers.mask;
    if (!groups.has(k)) groups.set(k, []); groups.get(k).push(o);
  }); });
  warmQ = Array.from(groups.values());
  warmQ.forEach(function (l) { l.forEach(function (o) { o.userData.warmVis = o.visible; o.visible = false; }); });
  if (Q.get('warm') !== 'sync' && renderer.extensions.has('KHR_parallel_shader_compile')) {
    warmQ.forEach(function (l) { l.forEach(function (o) { o.visible = true; }); });
    ground.visible = shadowPlane.visible = ao.visible = false;
    renderer.setRenderTarget(mirrorRT);
    const a = renderer.compileAsync(car, mirrorCam, scene), b = renderer.compileAsync(svc, mirrorCam, scene);
    renderer.setRenderTarget(null);
    const c = renderer.compileAsync(car, camera, scene), d = renderer.compileAsync(svc, camera, scene);
    ground.visible = shadowPlane.visible = ao.visible = true;
    warmQ.forEach(function (l) { l.forEach(function (o) { o.visible = false; }); });
    warmHold = true; Promise.all([a, b, c, d]).then(function () { warmHold = false; if (DBG) console.log('warm compiled', Math.round(performance.now() - warmT0)); });
  }
}
function warmStep() {
  if (warmed || !warmQ || warmHold) return;
  const t0 = performance.now(), sv = svc.visible;
  svc.visible = true; car.visible = true;
  while (warmQ.length && performance.now() - t0 < 8) {
    const l = warmQ.shift();
    l.forEach(function (o) { o.visible = true; o.userData.warmFC = o.frustumCulled; o.frustumCulled = false; });
    renderer.setScissorTest(true); renderer.setScissor(0, 0, 1, 1);
    renderer.render(scene, camera);
    renderer.setScissorTest(false);
    ground.visible = shadowPlane.visible = ao.visible = false;
    mirrorRT.scissor.set(0, 0, 1, 1); mirrorRT.scissorTest = true;
    renderer.setRenderTarget(mirrorRT); renderer.render(scene, mirrorCam); renderer.setRenderTarget(null);
    mirrorRT.scissorTest = false;
    ground.visible = shadowPlane.visible = ao.visible = true;
    l.forEach(function (o) { o.visible = false; o.frustumCulled = o.userData.warmFC; o.userData.warmL = true; });
  }
  svc.visible = sv;
  if (warmQ.length) { car.visible = false; return; }
  [car, svc].forEach(function (g) { g.traverse(function (o) { if (o.userData.warmL) o.visible = o.userData.warmVis; }); });
  warmed = true;
  if (DBG) console.log('warmed', Math.round(performance.now() - warmT0));
}
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  heroWords();
  if (HERO && scrollY > 2.6 * innerHeight) {   // the hero is out of sight: draw nothing
    // scrolled past before the first car had gone: that turn is over, so coming back up finds the shut box (the loop's
    // own first frame), never a drive frozen half way
    if (heroTurn === 0 && carReady && st.leaveAt < 0) { st.t = (F_GO - 1) / FPS + 30; st.leaveAt = st.t - H_AGAIN - 1; st.prev = null; }
    requestAnimationFrame(frame); return;
  }
  scrollTick(dt);
  if (AT >= 0 && !st.pre && carReady && svc) {      // a still: play the drive (and the spray) up to just before it
    st.pre = true; st.t = 0; st.prev = null; st.leaveAt = -1; st.v = st.aL = st.aY = st.p = st.pv = st.r = st.rv = 0; puffed = false;
    SVC.x = 999; SVC.next = 9999; if (SCROLL) applyShot(shotFor(scr.p));
    while (st.t < AT - 0.05) { step(1 / 60); car.updateMatrixWorld(); spray(1 / 60); service(1 / 60); aimCamera(1 / 60); }
  }
  step(REDUCED ? 0 : dt); if (AT < 0) loop(); else fadeEl.style.opacity = 0; weather(dt); lightning(dt); aimCamera(REDUCED ? 1 : dt); spray(REDUCED ? 0 : dt); service(REDUCED ? 0 : dt);
  if (!HERO && svc && carReady && svcWarm < 1) { svc.visible = true; svc.position.set(-3, 0, 8); svcWarm++; }   // on the apron, under the black
  if (HERO) warmStart();
  U.uTime.value += dt; spU.uScale.value = innerHeight * renderer.getPixelRatio() * camera.projectionMatrix.elements[5] * 0.5;
  // the lamp spots on the ground follow the car
  if (lamps.headPos) {
    car.updateMatrixWorld();
    for (let i = 0; i < 2; i++) {
      const hp = lamps.headPos[i] || lamps.headPos[0], tp = lamps.tailPos[i] || lamps.tailPos[0];
      if (hp) G.uHead.value[i].copy(hp).applyMatrix4(body.matrixWorld);
      if (tp) G.uTail.value[i].copy(tp).applyMatrix4(body.matrixWorld);
    }
    G.uHeadDir.value.set(0, -0.16, 1).normalize().applyQuaternion(car.quaternion);
  }
  camera.updateMatrixWorld();
  U.uInvVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).invert();
  renderMirror();
  renderer.render(scene, camera);
  if (HERO) warmStep();
  cutAfterRender();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
