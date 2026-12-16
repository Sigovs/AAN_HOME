/* All Auto Network — Dealer Login, V2 variant Y: FROM THE ROOF. A block model, drawn live in the browser, nothing
   generated: the pit building as rough boxes (the type of building in home-bg.jpg: a row of boxes with roll-up
   doors, a canopy with strip lamps, a glazed upper floor), the apron and the pit lane, at night in a storm.
   The camera stands at roof height (about 7 m), tilted 10 degrees down, so the storm sky is in the frame.
   Story: on arrival one box opens and the warm light falls out onto the wet apron; Porsche #5 (the GT3 R model of
   the service page, in grey clay) waits inside. Sign in: the headlights snap on, the engine blips (a puff of vapour,
   lit red by the tail lights), the car rocks on its springs, bites, rolls out, turns and drives away up the lane.
   Lightning: its own layer, never baked in — all the time and every strike different (a bolt, a small far one, or the
   cloud lighting up from inside; one to three pulses), never more than one flash a second. Wet ground: a mirror pass of the whole scene, blurred and streaked, strongest in the
   puddles. Reduced motion: one still frame, door open, lights on, no lightning.
   REVIEW: ?cam=px,py,pz,yawOffsetDeg,tiltDeg,fov moves the camera. */
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/three/loaders/GLTFLoader.js';

const film = document.querySelector('.le-3d');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Q = new URLSearchParams(location.search);
// REVIEW: ?loop=1 runs the approved 32 s cycle (out, a lap, back, pushed in by the crew, door down and up again) on
// its own, so the free camera (?orbit=...) can look at it from anywhere. Never with reduced motion
const LOOP = Q.get('loop') === '1' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const LT0 = +(Q.get('lt') || 0) || 0;      // REVIEW: start the loop at this second (e.g. lt=20: the push)
if (film) start();

function start() {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { film.classList.add('no-3d'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.className = 'le-gl';
  film.querySelector('.le-still').after(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', function (e) { e.preventDefault(); film.classList.add('no-3d'); });

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x070a12, 0.0065);
  const W = new THREE.Group();            // everything but the ground: mirrored for the wet reflection
  scene.add(W);
  const camera = new THREE.PerspectiveCamera(37.8, 1, 0.1, 2000);   // a 35 mm lens
  const CAM = (Q.get('cam') || '').split(',').map(Number);
  // the camera: about 50 m from the open box, beyond the pit wall, 52 degrees off the facade, 10.5 m up (just over the roof), 12 degrees down, a 37 mm lens; the box sits a little right of centre so the lane keeps going into the frame on the left and the car shrinks as it leaves
  // the default frame (Alex, 2026-12-15): 36 m up, 24 degrees down, a 37 mm lens, 88 m from the open box, from the
  // tower's side looking along the row of boxes. Kept as target + azimuth + elevation + distance
  const DEF = { t: new THREE.Vector3(0, 1, 4), az: 55 * Math.PI / 180, el: 23.6 * Math.PI / 180, r: innerWidth < 992 ? 52 : 88 };      // a phone shows the scene as a short band: closer, so the box still reads
  const defPos = new THREE.Vector3(DEF.t.x + DEF.r * Math.cos(DEF.el) * Math.sin(DEF.az), DEF.t.y + DEF.r * Math.sin(DEF.el), DEF.t.z + DEF.r * Math.cos(DEF.el) * Math.cos(DEF.az));
  const camPos = CAM.length >= 3 ? new THREE.Vector3(CAM[0], CAM[1], CAM[2]) : defPos.clone();
  const camYaw = (CAM[3] == null || isNaN(CAM[3]) ? 4.2 : CAM[3]) * Math.PI / 180, camPitch = -(CAM[4] || 12) * Math.PI / 180;
  camera.fov = CAM[5] || 36;
  camera.rotation.order = 'YXZ';

  // ---------- textures drawn here ----------
  function canvasTex(w, h, draw, srgb) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    if (srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  const radial = canvasTex(128, 128, function (g, w) {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.45)');
    r.addColorStop(0.6, 'rgba(255,255,255,.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const smoke = canvasTex(128, 128, function (g, w) {
    for (let i = 0; i < 14; i++) {
      const x = w / 2 + (Math.random() - 0.5) * w * 0.4, y = w / 2 + (Math.random() - 0.5) * w * 0.4, rr = w * (0.18 + Math.random() * 0.2);
      const r = g.createRadialGradient(x, y, 0, x, y, rr);
      r.addColorStop(0, 'rgba(255,255,255,.22)'); r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r; g.fillRect(0, 0, w, w);
    }
  });
  // water thrown off a tyre: not a cloud but a fan of fine drops and short wet streaks, dense at the core, thin at
  // the edge, with only a faint haze behind them (Alex, 2026-12-15: the cloud read as smoke)
  const sprayTex = canvasTex(128, 128, function (g, w) {
    const h = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    h.addColorStop(0, 'rgba(255,255,255,.07)'); h.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = h; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 260; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.pow(Math.random(), 0.7) * w * 0.46;
      const x = w / 2 + Math.cos(a) * r * 1.15, y = w / 2 + Math.sin(a) * r * 0.75, f = 1 - r / (w * 0.5);
      g.fillStyle = 'rgba(255,255,255,' + (0.25 + Math.random() * 0.6) * f + ')';
      if (Math.random() < 0.3) g.fillRect(x, y, 3 + Math.random() * 7, 1);      // a streak, drawn out by speed
      else { g.beginPath(); g.arc(x, y, 0.5 + Math.random() * 1.3, 0, 7); g.fill(); }
    }
  });
  // a sectional roll-up door: light panels, grooves, one row of small dark windows (as in the photo)
  const doorTex = canvasTex(512, 410, function (g, w, h) {
    g.fillStyle = '#d4d3cf'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 13) { g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, y + 2, w, 1); }
    for (let y = 0; y < h; y += 82) { g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, y, w, 3); }
    g.fillStyle = '#23262b';
    for (let i = 0; i < 4; i++) g.fillRect(70 + i * 105, 150, 60, 26);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h - 6, w, 6);
  });
  // hazard stripes, on the two pillars of the open box only
  const hazard = canvasTex(64, 256, function (g, w, h) {
    g.fillStyle = '#e8b400'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#16171a';
    for (let y = -w; y < h + w; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y - 28); g.lineTo(w, y - 8); g.lineTo(0, y + 20); g.fill(); }
  });

  // ---------- materials ----------
  const M = {
    concrete: new THREE.MeshStandardMaterial({ color: 0xb4afa2, roughness: 0.88 }),
    under: new THREE.MeshStandardMaterial({ color: 0x8c887e, roughness: 0.9 }),
    door: new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.45, metalness: 0.25 }),
    hazard: new THREE.MeshStandardMaterial({ map: hazard, roughness: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x0b1018, roughness: 0.15, metalness: 0.6 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.5, metalness: 0.6 }),
    inside: new THREE.MeshStandardMaterial({ color: 0x7a766e, roughness: 0.8 }),
    cabinet: new THREE.MeshStandardMaterial({ color: 0x9b1c1c, roughness: 0.5, metalness: 0.3 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x121214, roughness: 0.85 }),
    barrier: new THREE.MeshStandardMaterial({ color: 0x77746c, roughness: 0.9 }),
    tree: new THREE.MeshStandardMaterial({ color: 0x05080a, roughness: 1 }),
    lamp: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.93, 0.78).multiplyScalar(6), toneMapped: true }),
    window: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.86, 0.6).multiplyScalar(0.35) })
  };
  // DRESSED walls (Alex, 2026-12-15): a photographed concrete, mapped in world space from all three sides (so a box of
  // any size takes it without stretching), normalised by its mean so each material keeps its tone, then the weather on
  // top: dark rain streaks running down from the top edges and a splash band at the foot. k = how much photo, g = grime
  const wallTX = {
    tWD: { value: (function () { const t = new THREE.TextureLoader().load('media/tex/concrete_wall_008_diff_1k.jpg'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })() },
    tWR: { value: (function () { const t = new THREE.TextureLoader().load('media/tex/concrete_wall_008_arm_1k.jpg'); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })() }
  };
  function dress(mat, k, g, scale) {
    mat.onBeforeCompile = function (sh) {
      Object.assign(sh.uniforms, wallTX);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWd; varying vec3 vNd;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvWd = (modelMatrix * vec4(transformed, 1.0)).xyz; vNd = normalize(mat3(modelMatrix) * objectNormal);');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWd; varying vec3 vNd; uniform sampler2D tWD, tWR; float dR;\n' +
        'float dh(vec2 p){ p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 19.19); return fract(p.x * p.y); }\n' +
        'float dn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(dh(i), dh(i + vec2(1, 0)), f.x), mix(dh(i + vec2(0, 1)), dh(i + vec2(1, 1)), f.x), f.y); }')
        .replace('#include <color_fragment>', '#include <color_fragment>\n{ vec3 bw = pow(abs(vNd), vec3(4.0)); bw /= (bw.x + bw.y + bw.z);\n' +
          '  vec3 P = vWd / ' + scale.toFixed(2) + ';\n' +
          '  vec3 t = texture(tWD, P.zy).rgb * bw.x + texture(tWD, P.xz).rgb * bw.y + texture(tWD, P.xy).rgb * bw.z;\n' +
          '  dR = texture(tWR, P.zy).g * bw.x + texture(tWR, P.xz).g * bw.y + texture(tWR, P.xy).g * bw.z;\n' +
          '  diffuseColor.rgb *= mix(vec3(1.0), clamp(t / 0.265, 0.0, 2.2), ' + k.toFixed(2) + ');\n' +
          '  float side = 1.0 - bw.y; vec2 hz = vec2(dot(vWd.xz, vec2(abs(vNd.z), abs(vNd.x))), vWd.y);\n' +
          '  float streak = smoothstep(0.45, 0.85, dn(vec2(hz.x * 3.1, hz.y * 0.18))) * smoothstep(0.2, 0.75, dn(vec2(hz.x * 0.7, 3.0)));\n' +
          '  float foot = 1.0 - smoothstep(0.0, 0.55 + 0.3 * dn(vec2(hz.x * 2.0, 1.0)), vWd.y);\n' +
          '  diffuseColor.rgb *= 1.0 - ' + g.toFixed(2) + ' * side * clamp(streak * 0.55 + foot * 0.5, 0.0, 0.8); }')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor * (0.75 + dR * 0.4), 0.05, 1.0);');
    };
    mat.customProgramCacheKey = function () { return 'dress' + k + '_' + g + '_' + scale; };
    return mat;
  }
  dress(M.concrete, 0.85, 0.7, 2.4); dress(M.under, 0.75, 0.6, 2.4); dress(M.inside, 0.5, 0.25, 2.0); dress(M.barrier, 0.8, 0.6, 1.6);
  dress(M.door, 0.25, 0.55, 2.0);
  function box(w, h, d, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    (parent || W).add(m); return m;
  }
  function glow(color, sx, sy, x, y, z, parent, opacity) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial, color: color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: opacity == null ? 1 : opacity, fog: false }));
    s.scale.set(sx, sy, 1); s.position.set(x, y, z); (parent || W).add(s); return s;
  }

  // ---------- the building ----------
  // bays along x; the facade faces +z; the open box is the bay at x = 0
  const BAY = 6.4, OPEN = 0, KMIN = -16, KMAX = 3, DOOR_W = 5.4, DOOR_H = 4.4, H1 = 5.2;
  const x0 = KMIN * BAY - BAY / 2, x1 = KMAX * BAY + BAY / 2;
  for (let k = KMIN; k <= KMAX + 1; k++) {
    const px = k * BAY - BAY / 2, near = k === OPEN || k === OPEN + 1;
    box(1.0, H1, 0.9, M.concrete, px, H1 / 2, -0.45);
    if (near) {   // the stripes on the pillars either side of the open box
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 2.2), M.hazard);
      s.position.set(px, 1.3, 0.011); W.add(s);
    }
  }
  box(x1 - x0, H1 - DOOR_H, 0.9, M.concrete, (x0 + x1) / 2, DOOR_H + (H1 - DOOR_H) / 2, -0.45);    // lintel band
  const doors = {};
  for (let k = KMIN; k <= KMAX; k++) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(DOOR_W, DOOR_H), M.door);
    d.position.set(k * BAY, DOOR_H / 2, -0.3); d.receiveShadow = true; W.add(d); doors[k] = d;
  }
  // the two moving doors get their own copy of the panel texture, so each can show only its lower part as it winds up
  [OPEN, -1].forEach(function (k) {
    const t = doorTex.clone(); t.needsUpdate = true;
    doors[k].material = new THREE.MeshStandardMaterial({ map: t, roughness: 0.45, metalness: 0.25 });
  });
  function drum(x) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, DOOR_W - 0.1, 24), M.steel);
    // just inside the box, under its ceiling
    d.rotation.z = Math.PI / 2; d.position.set(x, DOOR_H - 0.2, -0.95); d.castShadow = true; W.add(d); d.userData.cls = 'building'; return d;
  }
  const drumOpen = drum(OPEN * BAY), drumNext = drum(-1 * BAY);
  function rollUp(door, open, dr) {
    const left = Math.max(0.02, 1 - Math.min(1, open));             // the share of the curtain still hanging
    door.scale.y = left; door.position.y = DOOR_H - DOOR_H * left / 2;
    door.material.map.repeat.set(1, left); door.material.map.offset.set(0, 0);
    const r = 0.12 + 0.16 * Math.sqrt(1 - left);                     // the wound roll: thicker the more is on it
    dr.scale.set(r, 1, r);
  }

  // canopy slab over the apron, with the strip lamps under its edge
  box(x1 - x0, 0.45, 15.6, M.under, (x0 + x1) / 2, H1 + 0.22, -6.2);
  const lamps = [];
  for (let k = KMIN; k <= KMAX; k++) {
    const lx = k * BAY;
    box(2.6, 0.08, 0.22, M.lamp, lx, H1 - 0.04, 1.0).castShadow = false;
    lamps.push(glow(0xfff0d0, 3.6, 0.9, lx, H1 - 0.15, 1.05, W, 0.55));
  }
  // ---------- the building in more detail (after the photo: home-bg.jpg) ----------
  const plateTex = {};
  function numTex(n) {
    if (plateTex[n]) return plateTex[n];
    return (plateTex[n] = canvasTex(128, 128, function (g, w) {
      g.fillStyle = '#efefe9'; g.fillRect(0, 0, w, w); g.strokeStyle = '#2a2a2a'; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, w - 12);
      g.fillStyle = '#151515'; g.font = 'bold 74px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), w / 2, w / 2 + 4);
    }));
  }
  const railM = new THREE.MeshStandardMaterial({ color: 0x8d9095, roughness: 0.4, metalness: 0.8 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.9 });
  const pipe = new THREE.MeshStandardMaterial({ color: 0x9a978f, roughness: 0.6, metalness: 0.4 });
  const grate = canvasTex(128, 32, function (g, w, h) {
    g.fillStyle = '#1b1c1e'; g.fillRect(0, 0, w, h); g.fillStyle = '#55575b';
    for (let x = 2; x < w; x += 6) g.fillRect(x, 3, 3, h - 6);
  });
  const grateM = new THREE.MeshStandardMaterial({ map: grate, roughness: 0.5, metalness: 0.6 });
  const stripeM = new THREE.MeshStandardMaterial({ map: hazard, roughness: 0.6 });
  for (let k = KMIN; k <= KMAX; k++) {
    const bx = k * BAY, num = 12 - k;
    // door guide rails, a rubber seal along the bottom, a handle
    box(0.12, DOOR_H, 0.14, railM, bx - DOOR_W / 2 + 0.06, DOOR_H / 2, -0.22);
    box(0.12, DOOR_H, 0.14, railM, bx + DOOR_W / 2 - 0.06, DOOR_H / 2, -0.22);
    // the drum housing over the door
    box(DOOR_W, 0.42, 0.2, railM, bx, DOOR_H - 0.21, -0.12);
    // a drain grate in front of every door
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.36).rotateX(-Math.PI / 2), grateM);
    gr.position.set(bx + 1.4, 0.006, 2.2); gr.receiveShadow = true; W.add(gr);
    // the box number on the pillar (as in the photo: white plate, black figure)
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshStandardMaterial({ map: numTex(num), roughness: 0.6 }));
    pl.position.set(bx + BAY / 2, 3.4, 0.012); W.add(pl);
    // a conduit down the pillar, a small alarm box at the top
    box(0.06, H1 - 0.4, 0.06, pipe, bx + BAY / 2 + 0.36, (H1 - 0.4) / 2, 0.05).castShadow = false;
    box(0.2, 0.26, 0.1, pipe, bx + BAY / 2 + 0.36, H1 - 0.75, 0.08);
    // a U-shaped steel bollard guarding the pillar's corner
    const bo = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 8, 20, Math.PI), railM);
    bo.position.set(bx + BAY / 2 - 0.2, 0.62, 0.55); bo.rotation.y = Math.PI / 2; bo.castShadow = true; W.add(bo);
    [-0.28, 0.28].forEach(function (dz) { box(0.07, 0.62, 0.07, railM, bx + BAY / 2 - 0.2, 0.31, 0.55 + dz); });
    // stripes on the lower part of every other pillar
    if (k % 2 === 0 && k !== OPEN && k !== OPEN + 1) {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.2), stripeM); st.position.set(bx + BAY / 2, 0.75, 0.011); W.add(st);
    }
    // the canopy's underside: a rib between every box, and the lamp housings
    box(0.3, 0.35, 15.2, M.under, bx + BAY / 2, H1 - 0.15, -6.0);
    box(2.8, 0.12, 0.34, railM, bx, H1 + 0.03, 1.0);
  }
  // the canopy's front edge: a fascia band
  box(x1 - x0, 0.6, 0.12, M.concrete, (x0 + x1) / 2, H1 + 0.2, 1.62);
  // inside the open box: a painted bay line, a tool board on the back wall
  const ylw = new THREE.MeshBasicMaterial({ color: 0xc9a000 });
  [-1.35, 1.35].forEach(function (lx) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 9).rotateX(-Math.PI / 2), ylw); l.position.set(lx, 0.007, -6.5); W.add(l); });
  const board = canvasTex(256, 128, function (g, w, h) {
    g.fillStyle = '#7d7a73'; g.fillRect(0, 0, w, h); g.fillStyle = '#5c5a55';
    for (let y = 6; y < h; y += 10) for (let x = 6; x < w; x += 10) g.fillRect(x, y, 2, 2);
    g.fillStyle = '#2a2b2e';
    for (let i = 0; i < 14; i++) { const x = 12 + i * 17, hh = 30 + Math.random() * 50; g.fillRect(x, 18, 5 + Math.random() * 4, hh); }
  });
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshStandardMaterial({ map: board, roughness: 0.8 }));
  bd.position.set(0, 2.1, -12 + 0.16); W.add(bd);
  // upper floor: glazed, set back, a railing on the canopy edge and T-shaped light poles on the roof
  box(x1 - x0, 3.1, 11, M.under, (x0 + x1) / 2, H1 + 0.45 + 1.55, -8.2);
  box(x1 - x0 - 1, 1.5, 0.1, M.glass, (x0 + x1) / 2, H1 + 0.45 + 1.7, -2.66);
  box(x1 - x0, 0.35, 12, M.under, (x0 + x1) / 2, H1 + 0.45 + 3.27, -8.2);
  const rail = new THREE.Group(); W.add(rail);
  box(x1 - x0, 0.06, 0.06, M.steel, (x0 + x1) / 2, H1 + 1.5, 1.3, rail);
  box(x1 - x0, 0.05, 0.05, M.steel, (x0 + x1) / 2, H1 + 0.95, 1.3, rail);
  for (let px = x0; px <= x1; px += 1.6) box(0.05, 1.05, 0.05, M.steel, px, H1 + 0.97, 1.3, rail);
  for (let px = x0 + 3; px <= x1; px += BAY * 1.5) {
    box(0.12, 4.2, 0.12, M.steel, px, H1 + 0.45 + 3.3 + 2.1, -2.9);
    box(2.2, 0.1, 0.1, M.steel, px, H1 + 0.45 + 3.3 + 4.2, -2.9);
  }
  box(0.9, H1 + 3.8, 16, M.concrete, x1 + 0.45, (H1 + 3.8) / 2, -6.6);      // the end wall nearest the camera

  // the open box: walls, ceiling lamps, a few rough boxes of a working garage
  const inner = new THREE.Group(); W.add(inner);
  const ID = 12;
  box(DOOR_W + 0.2, H1, 0.3, M.inside, 0, H1 / 2, -ID, inner);
  box(0.3, H1, ID, M.inside, -(DOOR_W / 2 + 0.25), H1 / 2, -ID / 2, inner);
  box(0.3, H1, ID, M.inside, DOOR_W / 2 + 0.25, H1 / 2, -ID / 2, inner);
  box(DOOR_W + 0.8, 0.2, ID, M.inside, 0, H1 - 0.6, -ID / 2, inner);
  for (let z = -2.5; z > -ID; z -= 3.2) box(0.18, 0.06, 2.2, M.lamp, 0, H1 - 0.72, z, inner).castShadow = false;
  box(0.7, 1.1, 2.6, M.cabinet, -(DOOR_W / 2 - 0.3), 0.55, -8.5, inner);
  box(0.7, 1.1, 1.6, M.cabinet, DOOR_W / 2 - 0.3, 0.55, -9.6, inner);
  for (let i = 0; i < 4; i++) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.3, 20), M.tyre);
    t.position.set(DOOR_W / 2 - 0.55, 0.15 + i * 0.31, -5.6); t.castShadow = t.receiveShadow = true; inner.add(t);
  }
  const leak = glow(0xffd9a0, 5.4, 0.5, 0, 0.05, 0.05, W, 0.9);      // light under the closed door

  // ---------- props on the apron (Alex, 2026-12-14): tyre stacks and a tool cart, kept clear of the car's way out ----------
  // racing slicks lying flat: a lathe of the tyre's section (tread, rounded shoulders, the bead hole)
  const tyreGeo = new THREE.LatheGeometry([
    [0.2, 0], [0.31, 0], [0.335, 0.025], [0.345, 0.15], [0.335, 0.275], [0.31, 0.3], [0.2, 0.3], [0.2, 0]
  ].map(function (q) { return new THREE.Vector2(q[0], q[1]); }), 36);
  const slick = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.55, metalness: 0.05 });
  const wrap = new THREE.MeshStandardMaterial({ color: 0x1d3f8f, roughness: 0.7 });       // a tyre warmer, AAN blue
  function stack(x, z, n, warm) {
    for (let i = 0; i < n; i++) {
      const t = new THREE.Mesh(tyreGeo, warm && i === n - 1 ? wrap : slick);
      t.position.set(x + (Math.random() - 0.5) * 0.06, i * 0.3, z + (Math.random() - 0.5) * 0.06);
      t.rotation.y = Math.random() * Math.PI;
      t.castShadow = t.receiveShadow = true; W.add(t);
    }
  }
  stack(-3.75, 0.85, 4, false);
  stack(-4.4, 1.55, 3, true);
  stack(-3.6, 1.75, 2, false);
  const lean = new THREE.Mesh(tyreGeo, slick);       // one leaning on the stack
  lean.position.set(-3.05, 0.34, 1.3); lean.rotation.set(Math.PI / 2 - 0.32, 0, 0.5);
  lean.castShadow = lean.receiveShadow = true; W.add(lean);

  // a rolling tool cart: red chest, drawer lines, a tray on top, handle, four casters; a little askew
  const cart = new THREE.Group(); W.add(cart);
  const red = new THREE.MeshStandardMaterial({ color: 0xa31818, roughness: 0.38, metalness: 0.35 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1b1e, roughness: 0.6, metalness: 0.4 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, roughness: 0.2, metalness: 1 });
  box(0.86, 0.86, 0.5, red, 0, 0.55, 0, cart);
  for (let i = 0; i < 5; i++) box(0.82, 0.012, 0.01, dark, 0, 0.3 + i * 0.16, 0.256, cart).castShadow = false;
  for (let i = 0; i < 5; i++) box(0.36, 0.02, 0.025, chrome, 0, 0.36 + i * 0.16, 0.265, cart).castShadow = false;
  box(0.9, 0.05, 0.54, dark, 0, 1.005, 0, cart);
  box(0.9, 0.07, 0.03, red, 0, 1.06, 0.255, cart); box(0.9, 0.07, 0.03, red, 0, 1.06, -0.255, cart);
  box(0.03, 0.07, 0.54, red, 0.435, 1.06, 0, cart); box(0.03, 0.07, 0.54, red, -0.435, 1.06, 0, cart);
  box(0.03, 0.03, 0.46, chrome, 0.52, 0.9, 0, cart);
  box(0.09, 0.03, 0.03, chrome, 0.475, 0.9, 0.2, cart); box(0.09, 0.03, 0.03, chrome, 0.475, 0.9, -0.2, cart);
  [[-0.36, -0.2], [0.36, -0.2], [-0.36, 0.2], [0.36, 0.2]].forEach(function (c) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 14), dark);
    w.rotation.x = Math.PI / 2; w.position.set(c[0], 0.06, c[1]); w.castShadow = true; cart.add(w);
    box(0.04, 0.06, 0.04, chrome, c[0], 0.12, c[1], cart);
  });
  // a few things lying in the tray: a wrench case, a torque wrench, a spray can
  box(0.34, 0.06, 0.2, dark, -0.18, 1.06, -0.05, cart);
  box(0.42, 0.025, 0.04, chrome, 0.16, 1.045, 0.1, cart).rotation.y = 0.4;
  const can = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 12), new THREE.MeshStandardMaterial({ color: 0xedb000, roughness: 0.4, metalness: 0.5 }));
  can.position.set(0.25, 1.13, -0.12); can.castShadow = true; cart.add(can);
  cart.position.set(3.75, 0, 1.4); cart.rotation.y = -0.38;

  // ---------- more life in the box (Alex: "I want everything now") ----------
  const steel2 = new THREE.MeshStandardMaterial({ color: 0x4a4d53, roughness: 0.45, metalness: 0.7 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xe2a400, roughness: 0.45 });
  // a low trolley jack in front of the car's nose, handle up
  const jack = new THREE.Group(); W.add(jack);
  box(0.36, 0.12, 0.95, red, 0, 0.11, 0, jack);
  box(0.24, 0.05, 0.22, steel2, 0, 0.2, 0.46, jack);
  const jh = box(0.035, 0.035, 1.25, chrome, 0, 0.62, -0.92, jack); jh.rotation.x = -0.78;
  [[-0.17, -0.38], [0.17, -0.38], [-0.13, 0.36], [0.13, 0.36]].forEach(function (c) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), dark); w.rotation.z = Math.PI / 2;
    w.position.set(c[0], 0.05, c[1]); jack.add(w);
  });
  jack.position.set(1.85, 0, -0.6); jack.rotation.y = 0.5;
  // an air hose from a reel on the wall, coiled loose on the floor
  box(0.5, 0.5, 0.18, red, DOOR_W / 2 - 0.08, 1.6, -3.2, inner).rotation.y = -Math.PI / 2;
  const hosePts = [];
  for (let i = 0; i <= 60; i++) {
    const a = i / 60, ang = a * Math.PI * 3.2;
    const rr = 0.55 + a * 0.25;
    hosePts.push(new THREE.Vector3(1.9 + Math.cos(ang) * rr, 0.03, -3.0 + Math.sin(ang) * rr * 0.8));
  }
  hosePts.unshift(new THREE.Vector3(DOOR_W / 2 - 0.2, 1.4, -3.2), new THREE.Vector3(DOOR_W / 2 - 0.35, 0.4, -3.15));
  const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hosePts), 220, 0.022, 8), yellow);
  hose.castShadow = true; W.add(hose);
  // a timing screen on a stand by the wall: light, no figures
  // the screens in the box carry the dealership's own name (creative director, 2026-12-15): once the system knows who
  // is signing in, window.__roofDealer('Name') writes it there. Until then a placeholder, marked as a sample
  const scrRows = []; for (let i = 0; i < 6; i++) scrRows.push(40 + Math.random() * 170);
  function drawScr(g, w, h, name) {
    g.fillStyle = '#06101f'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#edb000'; g.font = '700 22px Arial, sans-serif'; g.textBaseline = 'top';
    g.fillText(String(name).toUpperCase().slice(0, 18), 14, 12);
    g.fillStyle = 'rgba(160,190,255,.6)'; g.font = '400 13px Arial, sans-serif'; g.fillText(name === 'Your dealership' ? 'SAMPLE' : 'AAN SYSTEM', 14, 40);
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(120,170,255,.55)'; g.fillRect(14, 66 + i * 14, scrRows[i], 6); }
  }
  const scr = canvasTex(256, 160, function (g, w, h) { drawScr(g, w, h, 'Your dealership'); });
  window.__roofDealer = function (name) { const c = scr.image; drawScr(c.getContext('2d'), c.width, c.height, name || 'Your dealership'); scr.needsUpdate = true; };
  box(0.06, 1.3, 0.06, steel2, -(DOOR_W / 2 - 0.55), 0.65, -4.6, inner);
  box(0.5, 0.04, 0.5, steel2, -(DOOR_W / 2 - 0.55), 0.02, -4.6, inner);
  const mon = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.56, 0.05), [dark, dark, dark, dark, new THREE.MeshBasicMaterial({ map: scr, color: 0x9fb6ff }), dark]);
  mon.position.set(-(DOOR_W / 2 - 0.55), 1.5, -4.6); mon.rotation.y = Math.PI / 2 - 0.5; inner.add(mon);
  const monL = new THREE.PointLight(0x7fa6ff, 3, 4, 2); monL.position.set(-(DOOR_W / 2 - 0.9), 1.5, -4.3); W.add(monL);
  // a fire extinguisher on the pillar, as in the photo
  const ext = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.55, 14), new THREE.MeshStandardMaterial({ color: 0xc01414, roughness: 0.35, metalness: 0.2 }));
  ext.position.set(BAY / 2 + 0.05, 1.05, 0.12); ext.castShadow = true; W.add(ext);
  box(0.36, 0.48, 0.02, new THREE.MeshStandardMaterial({ color: 0xd8d8d0, roughness: 0.7 }), BAY / 2 + 0.05, 1.85, 0.005);
  // cones on the lane edge, a few knocked out of line
  const coneMat = new THREE.MeshStandardMaterial({ color: 0xff5a12, roughness: 0.55 });
  const band = new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: 0.4 });
  [-9, -15, -21, -27.5, -34, -41].forEach(function (x, i) {
    const c = new THREE.Group(); W.add(c);
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.7, 16), coneMat); body.position.y = 0.38; c.add(body);
    const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.1, 16), band); b2.position.y = 0.45; c.add(b2);
    box(0.4, 0.04, 0.4, coneMat, 0, 0.02, 0, c);
    c.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
    c.position.set(x + (i % 2) * 0.4, 0, 14.6 + (i === 3 ? 0.5 : 0)); c.rotation.y = i * 0.7;
    if (i === 4) { c.rotation.set(0, 0.3, Math.PI / 2); c.position.y = 0.17; }
  });
  // the next box to the left is half open: warm light under the door, a car under a cover inside
  const NB = -1, nx = NB * BAY;
  box(DOOR_W + 0.2, H1, 0.3, M.inside, nx, H1 / 2, -ID);
  box(0.3, H1, ID, M.inside, nx - (DOOR_W / 2 + 0.25), H1 / 2, -ID / 2);
  box(0.3, H1, ID, M.inside, nx + (DOOR_W / 2 + 0.25), H1 / 2, -ID / 2);
  box(DOOR_W + 0.8, 0.2, ID, M.inside, nx, H1 - 0.6, -ID / 2);
  const coverM = new THREE.MeshStandardMaterial({ color: 0x5a5e66, roughness: 0.95 });
  const cover = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), coverM);
  cover.scale.set(1.0, 0.62, 2.3); cover.position.set(nx + 0.2, 0.32, -4.6); cover.castShadow = cover.receiveShadow = true; W.add(cover);
  const nbL = new THREE.PointLight(0xffd6a0, 22, 12, 1.6); nbL.position.set(nx, 3.6, -3.5); W.add(nbL);
  // two mechanics in AAN blue (rough figures, dressed later with everything else). Their story: they wait inside the
  // closed box; when the door is up they walk out to their places, one to the cart, one to the tyres, and turn to
  // the car; when it leaves, they turn and watch it go.
  const suit = new THREE.MeshStandardMaterial({ color: 0x1b3a86, roughness: 0.75 });
  const skin = new THREE.MeshStandardMaterial({ color: 0x8a6a55, roughness: 0.7 });
  const crew = [];
  // a figure with joints: hips, knees and ankles; shoulders and elbows; the pelvis turns and sways, the torso
  // counter-turns, so the walk reads as a person and not a wooden doll. Each one walks in their own way
  function limb(parent, len, r, mat) {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 10), mat); m.position.y = -len / 2 - r * 0.4; parent.add(m);
    const j = new THREE.Group(); j.position.y = -len - r * 0.8; parent.add(j); return j;
  }
  function person(path, delay, lean, style) {
    const g = new THREE.Group(), hips = new THREE.Group(), up = new THREE.Group();
    hips.position.y = 0.9; g.add(hips); hips.add(up);
    const legs = [-0.11, 0.11].map(function (lx) {
      const hip = new THREE.Group(); hip.position.set(lx, 0, 0); hips.add(hip);
      const knee = limb(hip, 0.34, 0.078, suit);
      const ankle = limb(knee, 0.32, 0.065, suit);
      box(0.12, 0.08, 0.25, dark, 0, -0.02, 0.05, ankle);
      return { hip: hip, knee: knee, ankle: ankle };
    });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.42, 4, 12), suit); torso.position.y = 0.3; up.add(torso);
    const arms = [-1, 1].map(function (sd) {
      const sh = new THREE.Group(); sh.position.set(sd * 0.25, 0.52, 0); up.add(sh);
      const el = limb(sh, 0.24, 0.055, suit);
      const wr = limb(el, 0.22, 0.05, suit);
      wr.add(new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), skin));
      sh.rotation.z = sd * 0.08; return { sh: sh, el: el, sd: sd };
    });
    const head = new THREE.Group(); head.position.y = 0.74; up.add(head);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), skin));
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), dark); cap.position.y = 0.03; head.add(cap);
    box(0.16, 0.02, 0.1, dark, 0, 0.04, 0.1, head);
    g.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    W.add(g); cls(g, 'person');
    const pts = path.map(function (q) { return new THREE.Vector3(q[0], 0, q[1]); });
    let len = 0; for (let i = 1; i < pts.length; i++) len += pts[i].distanceTo(pts[i - 1]);
    const sy = Object.assign({ speed: 1.4, stride: 1.3, arm: 0.45, sway: 1, slouch: 0.05, knee: 1, bounce: 1 }, style || {});
    const c = { g: g, hips: hips, up: up, legs: legs, arms: arms, head: head, pts: pts, len: len, d: 0, v: 0, delay: delay, lean: lean || 0, ph: Math.random() * 6, yaw: 0, walk: 0, sy: sy, push: 0 };
    g.position.copy(pts[0]);
    c.yaw = Math.atan2(pts[1].x - pts[0].x, pts[1].z - pts[0].z); g.rotation.y = c.yaw;
    crew.push(c);
    return c;
  }
  // from beside the car, out through the door, to their places
  person([[1.75, -5.2], [2.0, -1.2], [2.25, 0.8], [3.05, 2.35]], 0, 0.05, { speed: 1.55, stride: 1.42, arm: 0.55, sway: 0.8, slouch: 0.03, knee: 1.1, bounce: 1.2 });
  person([[-1.8, -4.4], [-2.0, -1.0], [-2.2, 0.9], [-2.65, 2.6]], 0.6, 0.1, { speed: 1.15, stride: 1.12, arm: 0.28, sway: 1.6, slouch: 0.11, knee: 0.8, bounce: 0.7 });
  function crewAt(c, d) {        // a point along the walk
    let rest = d;
    for (let i = 1; i < c.pts.length; i++) {
      const seg = c.pts[i].distanceTo(c.pts[i - 1]);
      if (rest <= seg) return { p: c.pts[i - 1].clone().lerp(c.pts[i], rest / seg), dir: c.pts[i].clone().sub(c.pts[i - 1]) };
      rest -= seg;
    }
    const n = c.pts.length; return { p: c.pts[n - 1].clone(), dir: c.pts[n - 1].clone().sub(c.pts[n - 2]) };
  }
  const crewT = { out: REDUCED ? 99 : -1 };
  function crewStep(dt, time) {
    if (crewT.out < 0 && st.door > 0.5) crewT.out = 0;
    if (crewT.out >= 0) crewT.out += dt;
    crew.forEach(function (c, ci) {
      const t = crewT.out - c.delay, sy = c.sy;
      const LP = LOOP ? loopCrew(ci, loopC.t) : null;
      // speed: a step or two to get going, a slowing at the end, never a constant glide
      const left = c.len - c.d, target = t > 0 && left > 0.01 ? sy.speed * Math.min(1, left / 0.7 + 0.15) : 0;
      if (LP) { const dd = LP.p.distanceTo(c.g.position); c.v = dd < 3 && dt > 0 ? dd / dt : 0; c.d += dd < 3 ? dd : 0; c.push += ((LP.push ? 1 : 0) - c.push) * Math.min(1, dt * 4); }
      else {
      c.v += (target - c.v) * Math.min(1, dt * 3.2);
      if (t > 0) c.d = Math.min(c.len, c.d + c.v * dt);
      if (REDUCED) { c.d = c.len; c.v = 0; }
      }
      const moving = c.v > 0.08;
      const at = LP ? { p: LP.p, dir: LP.face } : crewAt(c, c.d);
      // where to look: along the walk; then at the car; when it leaves, after it
      let want;
      if (moving || (LP && LP.push)) want = Math.atan2(at.dir.x, at.dir.z);
      else { const cp = car.visible ? car.position : new THREE.Vector3(-60, 0, 19.2); want = Math.atan2(cp.x - at.p.x, cp.z - at.p.z); }
      let dy = want - c.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      c.yaw += dy * Math.min(1, dt * (moving ? 5 : 1.8));
      c.g.rotation.y = c.yaw;
      c.walk += dt * (moving ? 1 : -1) * 3; c.walk = Math.min(1, Math.max(0, c.walk));
      const w = c.walk, ph = c.d / sy.stride * Math.PI * 2, br = Math.sin(time * 1.3 + c.ph);
      // the legs: the thigh swings, the knee folds as the foot comes through, the ankle keeps the foot to the ground
      c.legs.forEach(function (L, i) {
        const q = ph + i * Math.PI, sw = Math.sin(q);
        L.hip.rotation.x = -sw * 0.42 * w * (0.85 + 0.15 * sy.stride);
        const kn = Math.max(0, Math.sin(q - 0.9)) * 0.95 * sy.knee * w + 0.06;
        L.knee.rotation.x = kn + (1 - w) * (i === 0 ? 0.02 : 0.08 + 0.04 * Math.sin(time * 0.4 + c.ph));      // standing: weight on one leg
        L.ankle.rotation.x = -(L.hip.rotation.x + kn) * 0.55;
      });
      // the arms swing against the legs, elbows bent more on the forward swing
      c.arms.forEach(function (A, i) {
        const q = ph + (i === 0 ? Math.PI : 0), sw = Math.sin(q);
        A.sh.rotation.x = (sw * sy.arm * w + (1 - w) * 0.05) * (1 - c.push) - 1.15 * c.push;      // pushing: arms out to the nose
        A.el.rotation.x = -(0.2 + Math.max(0, sw) * 0.45 * w) * (0.6 + sy.arm);
      });
      // the pelvis turns and sways, the chest turns the other way, the body bobs twice a stride
      c.hips.rotation.y = Math.sin(ph) * 0.11 * w * sy.sway;
      c.hips.rotation.z = Math.cos(ph) * 0.045 * w * sy.sway + (1 - w) * Math.sin(time * 0.4 + c.ph) * 0.03;
      c.hips.position.x = Math.cos(ph) * 0.025 * w * sy.sway;
      c.up.rotation.y = -c.hips.rotation.y * 0.85;
      c.up.rotation.x = c.lean * (1 - w) + (0.05 + sy.slouch) * w + br * 0.012 * (1 - w) + 0.32 * c.push;
      c.hips.position.y = 0.9 - (1 - Math.cos(ph * 2)) * 0.018 * w * sy.bounce + br * 0.004 * (1 - w);
      c.head.rotation.x = -c.up.rotation.x * 0.6;
      c.head.rotation.y = (1 - w) * Math.sin(time * 0.31 + c.ph) * 0.18;      // standing, the head moves a little
      c.g.position.copy(at.p);
    });
  }


  // the far side: pit wall and fence, trees
  box(x1 - x0 + 120, 1.0, 0.6, M.barrier, (x0 + x1) / 2 - 40, 0.5, 25.3);
  for (let px = x0 - 100; px <= x1 + 20; px += 3) box(0.06, 2.6, 0.06, M.steel, px, 2.3, 25.3).castShadow = false;
  box(x1 - x0 + 120, 0.05, 0.05, M.steel, (x0 + x1) / 2 - 40, 3.55, 25.3).castShadow = false;
  for (let i = 0; i < 70; i++) {
    const h = 6 + Math.random() * 9, w = 4 + Math.random() * 7;
    box(w, h, w, M.tree, -220 + i * 4.4 + Math.random() * 3, h / 2, 96 + Math.random() * 30).castShadow = false;      // beyond the grandstand
  }
  for (let i = 0; i < 26; i++) {
    const h = 6 + Math.random() * 10, w = 5 + Math.random() * 8;
    box(w, h, w, M.tree, -170 - Math.random() * 40, h / 2, -80 + i * 2.2).castShadow = false;      // behind the paddock, clear of the lanes
  }

  function cls(o, name) { o.traverse(function (c) { if (!c.userData.cls) c.userData.cls = name; }); return o; }
  // ---------- 2026-12-15: the circuit around the pits, for the camera coming down from above ----------
  // (the main straight's surface, its lines and grid are painted in the ground shader; here what stands on it)
  const C = new THREE.Group(); W.add(C);
  const asphaltM = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.22, metalness: 0.1 });
  const gravelM = new THREE.MeshStandardMaterial({ color: 0x4b473f, roughness: 1 });
  const kerbR = new THREE.MeshStandardMaterial({ color: 0x5a1512, roughness: 0.5 }), kerbW = new THREE.MeshStandardMaterial({ color: 0x8a8a87, roughness: 0.5 });
  const wallM = new THREE.MeshStandardMaterial({ color: 0x8f8c84, roughness: 0.9 });
  const seatM = new THREE.MeshStandardMaterial({ color: 0x23262d, roughness: 0.9 });
  const fenceTex = canvasTex(64, 64, function (g, w) {
    g.clearRect(0, 0, w, w); g.strokeStyle = 'rgba(200,205,215,.55)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(w, w); g.moveTo(w, 0); g.lineTo(0, w); g.stroke();
  });
  fenceTex.wrapS = fenceTex.wrapT = THREE.RepeatWrapping;
  function fenceMat(rx, ry) { const t = fenceTex.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.22 }); }

  // the start gantry over the straight, its red lights on
  const gan = new THREE.Group(); C.add(gan);
  box(0.5, 7.2, 0.5, M.steel, 0, 3.6, 26.7, gan); box(0.5, 7.2, 0.5, M.steel, 0, 3.6, 41.3, gan);
  box(0.8, 1.1, 14.6, M.steel, 0, 6.9, 34, gan);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) glow(0xff1e10, 0.9, 0.9, 0.5, 7.15 - j * 0.5, 31.6 + i * 1.2, gan, 0.95);
  gan.position.x = -30.7; cls(gan, 'track-structure');
  // the pit wall's team stands, roofed, a screen glowing in each
  for (let px = -100; px <= 14; px += 12.8) {
    const g = new THREE.Group(); C.add(g);
    box(3.2, 0.12, 2.0, M.steel, 0, 2.7, 0, g); box(0.1, 2.7, 0.1, M.steel, -1.5, 1.35, -0.9, g); box(0.1, 2.7, 0.1, M.steel, 1.5, 1.35, -0.9, g);
    box(3.0, 0.5, 0.06, dark, 0, 1.6, 0.5, g);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.4), new THREE.MeshBasicMaterial({ color: 0x7fa6ff }));
    sc.position.set(0, 1.62, 0.47); sc.rotation.y = Math.PI; g.add(sc);
    g.position.set(px, 0, 24.3); cls(g, 'track-structure');
  }
  // across the straight: a low run-off, a concrete wall with debris fence, and the grandstand
  box(560, 1.0, 0.6, wallM, -190, 0.5, 43.8, C).castShadow = false;
  const fA = new THREE.Mesh(new THREE.PlaneGeometry(560, 4.2), fenceMat(1400, 10)); fA.position.set(-190, 3.1, 43.8); C.add(fA);
  for (let px = -460; px <= 46; px += 4) box(0.08, 4.4, 0.08, M.steel, px, 3.2, 43.8, C).castShadow = false;
  const gs = new THREE.Group(); C.add(gs);
  for (let t = 0; t < 10; t++) box(150, 1.4, 2.6, t % 2 ? seatM : M.under, -70, 0.7 + t * 1.4, 48 + t * 2.6, gs).castShadow = false;
  box(150, 16, 3, M.under, -70, 8, 74.5, gs).castShadow = false;
  for (let c = -140; c <= 0; c += 14) box(0.5, 17, 0.5, M.steel, c, 8.5, 72, gs).castShadow = false;
  const gRoof = box(156, 0.5, 30, M.under, -70, 17.4, 60, gs); gRoof.rotation.x = -0.08; gRoof.castShadow = false;
  for (let c = -140; c <= 0; c += 7) glow(0xfff0d0, 4.2, 0.8, c, 16.6, 47.5, gs, 0.55);       // strip lights under the roof edge
  for (let c = -140; c <= 0; c += 25) glow(0xffffff, 1.8, 0.7, c, 2.8, 47.2, gs, 0.35);         // the screens on its front
  cls(gs, 'grandstand');
  // floodlight masts along the straight's far side
  [-150, -95, -40, 15].forEach(function (mx) {
    box(0.6, 26, 0.6, M.steel, mx, 13, 45.5, C).castShadow = false;
    box(4, 1.6, 0.4, M.steel, mx, 26.4, 45.3, C).castShadow = false;
    for (let i = 0; i < 3; i++) glow(0xe8eeff, 2.2, 2.2, mx - 1.3 + i * 1.3, 26.4, 45.0, C, 0.85);
    glow(0xaab8dc, 18, 14, mx, 25, 44, C, 0.12);
  });
  // no lamps that light the whole scene (they turned the night into day): only soft pools of light on the wet
  // asphalt under each mast and on the grandstand front, and the road paint catching the light (ground shader)
  [-150, -95, -40, 15].forEach(function (mx) {
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: radial, color: 0x8f9ab8, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }));
    pool.scale.set(40, 1, 26); pool.position.set(mx, 0.02, 36); C.add(pool); pool.userData.cls = 'light';
  });

  // turn one, at the end of the straight: the track swings away round the grandstand's end. Kerbs on both edges,
  // a gravel trap outside, a tyre wall and the debris fence behind it
  const T1 = new THREE.Vector3(46, 0, 74), R0 = 33, R1 = 47;
  function arc(r0, r1, mat, y) {
    const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 64, 1, 0, Math.PI / 2).rotateX(-Math.PI / 2), mat);
    m.position.set(T1.x, y, T1.z); m.receiveShadow = true; C.add(m); return m;
  }
  cls(arc(R0, R1, asphaltM, 0.004), 'track');
  cls(arc(R1 + 1.0, R1 + 17, gravelM, 0.003), 'run-off');
  [[R0 - 0.5, 0.9], [R1 + 0.45, 0.9]].forEach(function (k) {
    const n = Math.floor(k[0] * Math.PI / 2 / 1.1);
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n * Math.PI / 2, kb = new THREE.Mesh(new THREE.BoxGeometry(k[1], 0.06, 1.1), i % 2 ? kerbW : kerbR);
      kb.position.set(T1.x + Math.cos(a) * k[0], 0.03, T1.z - Math.sin(a) * k[0]); kb.rotation.y = a; C.add(kb); kb.userData.cls = 'kerb';
    }
  });
  const tyreN = 120, tyres = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.33, 0.33, 0.28, 10), M.tyre, tyreN * 3);
  const tm = new THREE.Matrix4(), tq = new THREE.Quaternion(), tv = new THREE.Vector3(), ts = new THREE.Vector3(1, 1, 1);
  for (let i = 0, n = 0; i < tyreN; i++) for (let h = 0; h < 3; h++) {
    const a = i / tyreN * Math.PI / 2, r = R1 + 17.6;
    tv.set(T1.x + Math.cos(a) * r, 0.14 + h * 0.29, T1.z - Math.sin(a) * r); tm.compose(tv, tq, ts); tyres.setMatrixAt(n++, tm);
  }
  tyres.userData.cls = 'barrier'; C.add(tyres);
  const fT = new THREE.Mesh(new THREE.CylinderGeometry(R1 + 18.4, R1 + 18.4, 4.2, 64, 1, true, Math.PI / 2, Math.PI / 2), fenceMat(260, 10));
  fT.position.set(T1.x, 2.6, T1.z); C.add(fT);
  // the straight's kerbs at the turn-in are painted in the ground shader

  // the paddock behind the boxes: team transporters in a row, cab towards the building, an awning lit under each;
  // hospitality tents, tyre storage, and race control's tower at the end of the pit building
  const livery = [0x1b2a4a, 0xe8e8e4, 0x15161a, 0x7a1414, 0x23303a, 0xd9d9d4, 0x101d3c, 0x2b2b30, 0x8a8f96, 0x14181e];
  for (let i = 0; i < 10; i++) {
    const tx = -98 + i * 11.6, g = new THREE.Group(); C.add(g);
    const tm2 = new THREE.MeshStandardMaterial({ color: livery[i], roughness: 0.4, metalness: 0.35 });
    box(2.6, 4.0, 14.5, tm2, 0, 2.2, -8.5, g);
    box(2.5, 3.0, 2.4, tm2, 0, 1.7, -0.4, g);
    box(2.3, 0.9, 0.05, M.glass, 0, 2.5, 0.82, g);
    const aw = box(4.6, 0.08, 12, M.under, 3.6, 3.8, -8.5, g); aw.castShadow = false;
    glow(0xffe2b8, 6.5, 2.2, 3.6, 3.6, -8.5, g, 0.35);
    g.position.set(tx, 0, -16.5); cls(g, 'paddock-vehicle');
  }
  [[-80, -56], [-40, -58], [0, -56]].forEach(function (p) {
    const g = new THREE.Group(); C.add(g);
    box(16, 3.6, 10, new THREE.MeshStandardMaterial({ color: 0xdedcd6, roughness: 0.8 }), 0, 1.8, 0, g).castShadow = false;
    const rf = new THREE.Mesh(new THREE.ConeGeometry(9.6, 2.4, 4, 1), new THREE.MeshStandardMaterial({ color: 0xe8e6e0, roughness: 0.7 }));
    rf.rotation.y = Math.PI / 4; rf.scale.set(1.15, 1, 0.72); rf.position.y = 4.8; g.add(rf);
    for (let i = 0; i < 5; i++) glow(0xffe0b0, 1.6, 0.9, -6 + i * 3, 1.8, 5.05, g, 0.45);
    g.position.set(p[0], 0, p[1]); cls(g, 'hospitality');
  });
  const tyreStore = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.34, 0.34, 0.3, 12), M.tyre, 6 * 8 * 5);
  for (let i = 0, n = 0; i < 6; i++) for (let j = 0; j < 8; j++) for (let h = 0; h < 5; h++) {
    tv.set(16 + i * 0.9, 0.15 + h * 0.31, -44 + j * 0.9); tm.compose(tv, tq, ts); tyreStore.setMatrixAt(n++, tm);
  }
  tyreStore.userData.cls = 'tyres'; C.add(tyreStore);
  const tower = new THREE.Group(); C.add(tower);
  box(6, 22, 6, M.concrete, 0, 11, 0, tower);
  box(9.5, 4.2, 9.5, M.glass, 0, 24.1, 0, tower);
  const towerGlow = new THREE.Mesh(new THREE.BoxGeometry(9.3, 3.2, 9.3), M.window); towerGlow.position.y = 24.1; tower.add(towerGlow);
  box(10.5, 0.4, 10.5, M.steel, 0, 26.4, 0, tower);
  tower.position.set(36, 0, -6); cls(tower, 'building');
  // a service road round the paddock, painted in the ground shader too

  // the rest of the circuit, far off: only its lights, two strings following its edges through the rain
  const ringPts = [], LN = 260;
  for (let i = 0; i < LN; i++) {
    const a = i / LN * Math.PI * 2, wob = 1 + 0.18 * Math.sin(a * 3) + 0.08 * Math.sin(a * 7 + 1);
    const cx = -90 + Math.cos(a) * 420 * wob, cz = 250 + Math.sin(a) * 150 * wob;
    [-7, 7].forEach(function (e) { ringPts.push(cx + Math.cos(a) * e, 0.6, cz + Math.sin(a) * e); });
  }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(ringPts, 3));
  const lights = new THREE.Points(lg, new THREE.PointsMaterial({ map: radial, size: 2.6, sizeAttenuation: true, color: 0xffe6c0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  lights.userData.cls = 'background'; C.add(lights);
  cls(C, 'circuit');

  // ---------- 2026-12-15: blinking lights of the technical kit behind the boxes (Alex) ----------
  // red aviation lights on masts, antennas and the tower breathe slowly; amber beacons on a service truck and a
  // recovery truck turn fast; small status lamps on the rooftop units blink, each in its own rhythm
  const blink = [];
  function blinker(color, size, x, y, z, kind, period, phase, parent) {
    const g = glow(color, size, size, x, y, z, parent || C, 0);
    blink.push({ g: g, kind: kind, p: period, ph: phase == null ? Math.random() : phase, max: 1 });
    return g;
  }
  const kit = new THREE.Group(); C.add(kit);
  // rooftop plant on the pit building: air-handling units, electrical boxes, two antenna masts
  const roofY = H1 + 0.45 + 3.45;
  [[-92, -9], [-71, -11], [-50, -8.5], [-27, -10.5], [-6, -9], [12, -11.5]].forEach(function (p, i) {
    box(3.2, 1.4, 2.2, M.steel, p[0], roofY + 0.7, p[1], kit);
    box(0.6, 0.6, 0.3, dark, p[0] + 1.9, roofY + 0.4, p[1] + 0.9, kit);
    blinker(i % 2 ? 0xffb020 : 0xff2a1a, 0.35 + Math.random() * 0.25, p[0] + 1.9, roofY + 0.75, p[1] + 1.1, 'blink', 0.6 + Math.random() * 1.6);
  });
  [[-60, -12], [8, -13]].forEach(function (p) {
    box(0.18, 9, 0.18, M.steel, p[0], roofY + 4.5, p[1], kit);
    box(1.4, 0.08, 0.08, M.steel, p[0], roofY + 7.5, p[1], kit);
    blinker(0xff2210, 1.1, p[0], roofY + 9.1, p[1], 'breathe', 2.4);
    blinker(0xff2210, 0.6, p[0] + 0.7, roofY + 7.6, p[1], 'breathe', 2.4, 0.5);
  });
  // the tower and the far floodlight masts carry aviation lights too
  blinker(0xff2210, 1.4, 36, 27.2, -6, 'breathe', 3.0, 0.2);
  [[-150, -95, 34], [-70, -120, 38], [-5, -105, 30], [55, -140, 36], [-230, -150, 40]].forEach(function (t, i) {
    blinker(0xff2210, 1.6, t[0], t[2] + 3.2, t[1], 'breathe', 2.6 + i * 0.3);
  });
  // a construction craneG beyond the paddock, a red light at the jib's tip and on its mast
  const craneG = new THREE.Group(); C.add(craneG);
  box(1.2, 42, 1.2, new THREE.MeshStandardMaterial({ color: 0x3a3320, roughness: 0.8 }), 0, 21, 0, craneG);
  box(44, 1.0, 1.0, new THREE.MeshStandardMaterial({ color: 0x3a3320, roughness: 0.8 }), 12, 42.5, 0, craneG);
  box(3, 3, 3, dark, -8, 41.5, 0, craneG);
  craneG.position.set(-130, 0, -92); craneG.rotation.y = 0.6;
  blinker(0xff2210, 1.3, 33.5, 43.2, 0, 'breathe', 2.0, 0.1, craneG);
  blinker(0xff2210, 1.1, 0, 43.2, 0, 'breathe', 2.0, 0.6, craneG);
  // a service truck and a recovery truck parked in the paddock, amber beacons turning on their cabs
  [[-58, -40, 0.3], [24, -30, -1.2]].forEach(function (p, i) {
    const tr = new THREE.Group(); C.add(tr);
    const body = new THREE.MeshStandardMaterial({ color: i ? 0xd8d6cf : 0x8a1818, roughness: 0.5, metalness: 0.3 });
    box(2.4, 2.2, 3, body, 0, 1.3, 2.4, tr); box(2.4, 1.4, 5.5, body, 0, 1.0, -1.8, tr);
    if (i) { const arm = box(0.3, 0.3, 4, M.steel, 0, 2.4, -3, tr); arm.rotation.x = 0.35; }
    box(1.4, 0.14, 0.3, dark, 0, 2.47, 3.4, tr);
    blinker(0xffa010, 0.9, -0.5, 2.62, 3.4, 'beacon', 0.55, 0, tr);
    blinker(0xffa010, 0.9, 0.5, 2.62, 3.4, 'beacon', 0.55, 0.5, tr);
    tr.position.set(p[0], 0, p[1]); tr.rotation.y = p[2]; cls(tr, 'paddock-vehicle');
  });
  // the pit-lane exit light at the end of the building: red and amber, slow
  blinker(0xff2210, 0.8, x0 - 2, 3.2, 14.2, 'blink', 1.6, 0);
  blinker(0xffb020, 0.8, x0 - 2, 2.5, 14.2, 'blink', 1.6, 0.5);
  cls(kit, 'equipment'); cls(craneG, 'background');
  function blinkStep(time) {
    blink.forEach(function (b) {
      const t = (time / b.p + b.ph) % 1;
      let v;
      if (REDUCED) v = 0.8;
      else if (b.kind === 'breathe') v = 0.15 + 0.85 * Math.pow(Math.sin(t * Math.PI), 2);           // aviation: a slow soft pulse
      else if (b.kind === 'beacon') v = Math.pow(Math.max(0, Math.cos(t * Math.PI * 2)), 6);          // a turning mirror sweeps past
      else v = t < 0.45 ? 1 : 0.05;                                                                     // a status lamp: on and off
      b.g.material.opacity = v;
    });
  }

  // ---------- 2026-12-15: depth, air and a working box (Alex: "davaj delaj vse") ----------
  // every new object carries its class for the "what is what" pass, so the later dressing needs no new masks
  // (6) the box inside: a workbench under the tool board with a vice and a lit laptop, a telemetry cart with two
  // screens, cables from the cart to the car, an air line along the ceiling with a coiled drop
  const bench = new THREE.Group(); inner.add(bench);
  box(3.0, 0.07, 0.75, steel2, 0, 0.93, -11.4, bench);
  [[-1.4, -11.1], [1.4, -11.1], [-1.4, -11.7], [1.4, -11.7]].forEach(function (c) { box(0.06, 0.9, 0.06, steel2, c[0], 0.45, c[1], bench); });
  box(2.9, 0.05, 0.6, steel2, 0, 0.25, -11.4, bench);
  box(0.22, 0.2, 0.16, dark, -1.15, 1.06, -11.25, bench);                      // the vice
  box(0.34, 0.03, 0.24, dark, 0.7, 0.98, -11.3, bench);                       // the laptop, open
  const lapScr = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.7, 1).multiplyScalar(1.4) }));
  lapScr.position.set(0.7, 1.1, -11.43); lapScr.rotation.x = -0.25; bench.add(lapScr);
  cls(bench, 'equipment');
  const tcart = new THREE.Group(); W.add(tcart);
  box(0.62, 0.85, 0.5, dark, 0, 0.47, 0, tcart);
  [[-0.24, -0.18], [0.24, -0.18], [-0.24, 0.18], [0.24, 0.18]].forEach(function (c) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), dark); w.rotation.z = Math.PI / 2; w.position.set(c[0], 0.05, c[1]); tcart.add(w);
  });
  box(0.05, 0.9, 0.05, steel2, 0, 1.3, -0.15, tcart);
  [1.25, 1.62].forEach(function (y, i) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.34, 0.04), [dark, dark, dark, dark, new THREE.MeshBasicMaterial({ map: scr, color: i ? 0x8fb0ff : 0xa8c4ff }), dark]);
    s.position.set(0, y, -0.1); tcart.add(s);
  });
  tcart.position.set(-1.75, 0, -6.4); tcart.rotation.y = 0.55; cls(tcart, 'equipment');
  const cartL = new THREE.PointLight(0x7fa6ff, 2.2, 3.5, 2); cartL.position.set(-1.45, 1.5, -6.0); W.add(cartL);
  function cable(pts, r, mat) {
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); })), 80, r, 6), mat);
    m.castShadow = true; W.add(m); return cls(m, 'equipment');
  }
  cable([[-1.6, 0.6, -6.25], [-1.5, 0.02, -6.0], [-1.1, 0.02, -5.7], [-0.7, 0.02, -5.6], [-0.4, 0.02, -5.3]], 0.014, dark);
  cable([[-1.75, 0.5, -6.6], [-1.9, 0.02, -6.9], [-2.4, 0.02, -7.0], [-2.75, 0.3, -7.05], [-2.78, 1.1, -7.05]], 0.016, yellow);
  cable([[-DOOR_W / 2 + 0.05, 4.3, -1.5], [0, 4.4, -1.6], [DOOR_W / 2 - 0.05, 4.3, -1.7]], 0.02, red);           // the air line under the ceiling
  const drop = []; for (let i = 0; i <= 40; i++) { const a = i / 40; drop.push([0.9 + Math.cos(a * 18) * 0.12, 4.38 - a * 1.6, -1.62 + Math.sin(a * 18) * 0.12]); }
  cable(drop, 0.012, yellow);

  // (4) depth behind the building: floodlight towers of the circuit in the haze, a dark grandstand with a few lit
  // windows, all far enough to read as distance; the storm lights the cloud above them (sky shader)
  const far = new THREE.Group(); W.add(far);
  const towerM = new THREE.MeshStandardMaterial({ color: 0x0d1016, roughness: 1 });
  [[-150, -95, 34], [-70, -120, 38], [-5, -105, 30], [55, -140, 36], [-230, -150, 40]].forEach(function (t) {
    box(0.9, t[2], 0.9, towerM, t[0], t[2] / 2, t[1], far).castShadow = false;
    box(5.2, 2.4, 0.5, towerM, t[0], t[2] + 1.2, t[1], far).castShadow = false;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) glow(0xdfe6ff, 2.6, 2.6, t[0] - 1.9 + i * 1.27, t[2] + 0.6 + j * 1.2, t[1] + 0.4, far, 0.9);
    glow(0x9fb0d8, 30, 22, t[0], t[2], t[1] + 2, far, 0.16);                    // the lamps' light in the wet air
  });
  const standM = new THREE.MeshStandardMaterial({ color: 0x0a0c11, roughness: 1 });
  cls(far, 'background');

  // (5a) lamps on the roof poles, and their light as soft cones in the rain, aimed out over the apron
  const poleBeam = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uFlash: { value: 0 } },
    vertexShader: 'varying float vL; varying vec3 vN, vV; varying float vD; void main(){ vL = uv.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); vD = -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'varying float vL; varying vec3 vN, vV; varying float vD; void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 1.5); float a = e * pow(vL, 1.8) * 0.03 * smoothstep(3.0, 12.0, vD); gl_FragColor = vec4(vec3(1.0, 0.92, 0.78) * a, 1.0); }'
  });
  const poleY = H1 + 0.45 + 3.3 + 4.2;
  for (let px = x0 + 3; px <= x1; px += BAY * 1.5) {
    [-1, 1].forEach(function (s) {
      const hx = px + s * 0.95;
      box(0.5, 0.16, 0.34, M.steel, hx, poleY - 0.12, -2.75);
      box(0.4, 0.04, 0.26, M.lamp, hx, poleY - 0.21, -2.72).castShadow = false;
      glow(0xffe8c4, 1.6, 0.9, hx, poleY - 0.25, -2.6, W, 0.8);
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 4.2, 15, 20, 1, true), poleBeam);
      c.position.set(hx, poleY - 6.6, 2.6); c.rotation.x = 0.72; W.add(c);
    });
  }

  // (5b) low mist over the wet ground and (5c) steam out of the drain grates; both drift, both catch the light
  const mistG = new THREE.Group(); scene.add(mistG);
  const mist = [];
  for (let i = 0; i < 34; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smoke, transparent: true, depthWrite: false, opacity: 0, color: 0x7c8494 }));
    const sc = 9 + Math.random() * 9; s.scale.set(sc, sc * 0.32, 1);
    s.position.set(-70 + Math.random() * 90, 0.5 + Math.random() * 0.9, -1 + Math.random() * 32);
    mistG.add(s); mist.push({ s: s, v: 0.15 + Math.random() * 0.25, o: 0.035 + Math.random() * 0.05, ph: Math.random() * 6 });
  }
  cls(mistG, 'atmosphere');
  const steam = [], steamFrom = [0, -2, 2, -4].map(function (k) { return new THREE.Vector3(k * BAY + 1.4, 0.05, 2.2); });
  for (let i = 0; i < 36; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smoke, transparent: true, depthWrite: false, opacity: 0 }));
    s.visible = false; W.add(s); steam.push({ s: s, life: 1, max: 1, at: 0, v: new THREE.Vector3() });
  }
  let steamT = 0, steamI = 0;
  function airStep(dt, time) {
    mist.forEach(function (m) {
      m.s.position.x += m.v * dt * (1 + life.gust * 5); if (m.s.position.x > 25) m.s.position.x = -75;
      m.s.material.opacity = m.o * (0.75 + 0.25 * Math.sin(time * 0.3 + m.ph));
    });
    steamT -= dt;
    if (steamT <= 0) {
      steamT = 0.18;
      const P = steam[steamI++ % steam.length], f = steamFrom[Math.floor(Math.random() * steamFrom.length)];
      P.s.position.set(f.x + (Math.random() - 0.5) * 1.2, 0.1, f.z + (Math.random() - 0.5) * 0.25);
      P.v.set(0.15 + Math.random() * 0.15, 0.35 + Math.random() * 0.25, (Math.random() - 0.5) * 0.1);
      P.life = 0; P.max = 3.5 + Math.random() * 2; P.s.visible = true;
    }
    steam.forEach(function (P) {
      if (!P.s.visible) return;
      P.life += dt; const k = P.life / P.max;
      if (k >= 1) { P.s.visible = false; return; }
      P.s.position.addScaledVector(P.v, dt); P.s.position.x += life.gust * 1.6 * dt;
      const sc = 0.5 + k * 2.4; P.s.scale.set(sc, sc, 1);
      const warm = Math.max(0, 1 - Math.abs(P.s.position.x) / 9) * st.door;      // lit by the open box
      P.s.material.color.setRGB(0.5 + warm * 0.45, 0.52 + warm * 0.32, 0.6 + warm * 0.12);
      P.s.material.opacity = 0.14 * Math.sin(Math.min(k * 5, Math.PI / 2)) * (1 - k);
    });
  }

  // ---------- light ----------
  const hemi = new THREE.HemisphereLight(0x33477a, 0x0b0b0d, 0.5); W.add(hemi);
  const moon = new THREE.DirectionalLight(0x8ea2d8, 0.12); moon.position.set(-60, 80, 40); W.add(moon);
  const flashL = new THREE.DirectionalLight(0xd6e2ff, 0); flashL.position.set(-80, 120, -60); W.add(flashL);
  const bayLights = [];
  for (let k = -6; k <= KMAX; k++) {      // the canopy lamps light the doors and the apron; far ones are glow only
    const s = new THREE.SpotLight(0xffe0b0, 26, 18, 1.05, 0.85, 1.6);
    s.position.set(k * BAY, H1 - 0.2, 1.1); s.target.position.set(k * BAY, 0, 3.6);
    W.add(s, s.target); bayLights.push(s);
  }
  const spill = new THREE.SpotLight(0xffdcae, 0, 40, 0.62, 0.55, 1.2);      // the box light falling out of the door
  spill.position.set(0, H1 - 0.9, -ID + 0.6); spill.target.position.set(0, 0, 7);
  spill.castShadow = true; spill.shadow.mapSize.set(1024, 1024); spill.shadow.bias = -0.0004; spill.shadow.camera.near = 1;
  W.add(spill, spill.target);
  const boxFill = new THREE.PointLight(0xffe6c4, 0, 14, 1.4); boxFill.position.set(0, H1 - 1.2, -5); W.add(boxFill);

  // ---------- the ground: apron, lane, verge; wet, with puddles; reflection from the mirror pass ----------
  const size = new THREE.Vector2();
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const U = { tRefl: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uFlash: { value: 0 }, uGust: { value: 0 } };
  // DRESSED (Alex, 2026-12-15: "nado odet etu bolvanku"): photographed surfaces, CC0 from Poly Haven, self-hosted in
  // media/tex. Sampled in world space: worn concrete slabs on the apron and the paddock, asphalt on the lanes. Each is
  // divided by its own mean so the zone keeps the tone it had (the night stays as dark); the puddle look is untouched
  const TXL = new THREE.TextureLoader(), maxAniso = renderer.capabilities.getMaxAnisotropy();
  function tex(f, srgb) { const t = TXL.load('media/tex/' + f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, maxAniso); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
  const TX = {
    tAsD: { value: tex('asphalt_02_diff_1k.jpg', true) }, tAsN: { value: tex('asphalt_02_nor_gl_1k.jpg') }, tAsR: { value: tex('asphalt_02_arm_1k.jpg') },
    tCoD: { value: tex('concrete_floor_worn_001_diff_1k.jpg', true) }, tCoN: { value: tex('concrete_floor_worn_001_nor_gl_1k.jpg') }, tCoR: { value: tex('concrete_floor_worn_001_rough_1k.jpg') }
  };
  const groundMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  groundMat.onBeforeCompile = function (sh) {
    sh.uniforms.tRefl = U.tRefl; sh.uniforms.uRes = U.uRes; sh.uniforms.uTime = U.uTime; sh.uniforms.uFlash = U.uFlash; sh.uniforms.uGust = U.uGust;
    Object.assign(sh.uniforms, TX);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', [
      '#include <common>', 'varying vec3 vW; uniform sampler2D tRefl; uniform vec2 uRes; uniform float uTime, uFlash, uGust; float gWet; float gRef; float gPud; float gLn; float gTR; vec3 gTN; float gCon;',
      'uniform sampler2D tAsD, tAsN, tAsR, tCoD, tCoN, tCoR;',
      'float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
      'float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
      '  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }',
      'float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }'
    ].join('\n'))
      .replace('#include <color_fragment>', [
        '#include <color_fragment>',
        'float z = vW.z; vec2 q = vW.xz;',
        'float grit = fbm(q * 1.7) * 0.5 + fbm(q * 9.0) * 0.5;',
        'float pud = smoothstep(0.56, 0.66, fbm(q * 0.16 + 3.1));',
        'vec3 inside = vec3(0.56, 0.55, 0.52);',
        'vec3 apron = vec3(0.3, 0.295, 0.28) * (0.82 + grit * 0.3);',
        'vec3 lane = vec3(0.05, 0.05, 0.055) * (0.8 + grit * 0.5);',
        'vec3 verge = vec3(0.02, 0.026, 0.02);',
        'float x = vW.x;',
        // zones: 0 under the building, 1 apron, 2 pit lane, 3 the main straight, 4 the paddock, 5 grass
        'bool trk = z > 27.0 && z < 41.0 && x < 46.0;',
        'bool pad = z < -13.5 && z > -78.0 && x > -118.0 && x < 44.0;',
        'int zone = pad ? 4 : z < 0.0 ? 0 : z < 14.0 ? 1 : z < 24.6 ? 2 : trk ? 3 : 5;',
        'vec3 c = zone == 0 ? inside : (zone == 1 || zone == 4) ? apron : (zone == 2 || zone == 3) ? lane : verge;',
        // the photographed surface: two scales mixed by a slow noise so no tile repeats, normalised by its own mean
        'gCon = (zone <= 1 || zone == 4) ? 1.0 : 0.0;',
        'vec2 tuv = q / (gCon > 0.5 ? 3.6 : 2.8); vec2 tuv2 = q / (gCon > 0.5 ? 9.5 : 7.3) + 0.37; float tmx = smoothstep(0.3, 0.7, vn(q * 0.05 + 9.0));',
        'vec3 tD = gCon > 0.5 ? mix(texture(tCoD, tuv).rgb, texture(tCoD, tuv2).rgb, tmx) : mix(texture(tAsD, tuv).rgb, texture(tAsD, tuv2).rgb, tmx);',
        'vec3 tN = gCon > 0.5 ? mix(texture(tCoN, tuv).rgb, texture(tCoN, tuv2).rgb, tmx) : mix(texture(tAsN, tuv).rgb, texture(tAsN, tuv2).rgb, tmx);',
        'gTR = gCon > 0.5 ? mix(texture(tCoR, tuv).g, texture(tCoR, tuv2).g, tmx) : mix(texture(tAsR, tuv).g, texture(tAsR, tuv2).g, tmx);',
        'gTN = tN * 2.0 - 1.0;',
        'vec3 tk = tD / (gCon > 0.5 ? 0.093 : 0.104);',
        'float gdiv = (zone == 1 || zone == 4) ? 0.82 + grit * 0.3 : (zone == 2 || zone == 3) ? 0.8 + grit * 0.5 : 1.0;',     // the photo replaces the old noise grit
        'if (zone <= 4) c *= mix(vec3(1.0), clamp(tk, 0.0, 2.5), zone == 0 ? 0.6 : 0.9) / gdiv;',
        // concrete slabs: saw-cut joints every 6 m on the apron and the paddock, dark, a little wider where worn
        'if (zone == 1 || zone == 4) { vec2 sj = abs(fract(q / 6.0 + 0.5) - 0.5) * 6.0; float jn = 1.0 - smoothstep(0.012, 0.035 + 0.02 * grit, min(sj.x, sj.y)); c *= 1.0 - 0.55 * jn; }',
        'float ln = (step(14.1, z) - step(14.32, z)) + (step(23.9, z) - step(24.08, z));',
        'if (zone == 3) {',
        '  ln += (step(27.35, z) - step(27.6, z)) + (step(40.4, z) - step(40.65, z));',        // the straight's edges
        '  ln += step(-31.0, x) - step(-30.4, x);',                                            // the start line
        '  if (x < -37.0 && x > -150.0) {',                                                     // the grid, staggered
        '    float n = floor((-37.0 - x) / 8.0); float fx = -37.0 - n * 8.0; bool up = mod(n, 2.0) < 1.0;',
        '    float z0 = up ? 28.6 : 35.2; float z1 = up ? 32.8 : 39.4;',
        '    ln += (step(z0, z) - step(z1, z)) * (step(fx - 0.15, x) - step(fx, x));',
        '    ln += (step(fx - 1.4, x) - step(fx, x)) * ((step(z0, z) - step(z0 + 0.15, z)) + (step(z1 - 0.15, z) - step(z1, z))); } }',
        'if (zone == 4) ln += (step(-21.4, z) - step(-21.2, z)) * step(-112.0, x) * (1.0 - step(40.0, x));',     // a service road line
        'ln = clamp(ln, 0.0, 1.0); gLn = ln * step(14.0, z);',
        'c = mix(c, vec3(0.75), ln * (0.75 + 0.25 * grit));',
        'float kb = (x > 24.0 && x < 46.0 && ((z > 26.3 && z < 27.25) || (z > 40.75 && z < 41.7))) ? 1.0 : 0.0;',   // kerbs at the turn-in
        'c = mix(c, mod(floor(x / 1.1), 2.0) < 1.0 ? vec3(0.3, 0.05, 0.04) : vec3(0.45), kb);',
        'gPud = (zone >= 1 && zone <= 4) ? pud : 0.0;',
        'gWet = zone == 0 ? 0.05 : (zone == 1 || zone == 4) ? 0.2 + pud * 0.8 : (zone == 2 || zone == 3) ? 0.55 + pud * 0.45 : 0.08;',
        'gRef = zone == 0 ? 0.25 : (zone == 1 || zone == 4) ? 0.35 + pud * 0.65 : (zone == 2 || zone == 3) ? 0.7 + pud * 0.3 : 0.1;',
        'c *= mix(1.0, 0.62, gWet * (1.0 - ln));',
        'diffuseColor.rgb = c;'
      ].join('\n'))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(mix(0.85, clamp(gTR * 1.05, 0.45, 1.0), 0.8), 0.1, gWet);')
      // the surface relief: tangent-space normal turned to world (the ground is flat, +y up), flattened under water
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{ float rs = (1.0 - gPud) * (1.0 - smoothstep(0.55, 0.95, gWet)) * 0.9; vec3 nW = normalize(vec3(gTN.x * rs, 1.0, -gTN.y * rs)); normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz); }')
      .replace('#include <opaque_fragment>', [
        '{ vec2 suv = gl_FragCoord.xy / uRes;',
        '  float rip = (vn(vW.xz * 3.0) - 0.5) * 0.004;',
        '  float ring = 0.0;',                                  // raindrops landing: small rings that spread and fade
        '  if (gWet > 0.3) { for (int k = 0; k < 2; k++) {',
        '    vec2 g = vW.xz * (2.6 + float(k) * 1.3) + float(k) * 7.3; vec2 id = floor(g); vec2 fp = fract(g) - 0.5;',
        '    float hh = h21(id + float(k) * 3.1); float t = fract(uTime * (0.7 + hh * 0.6) + hh);',
        '    vec2 off = vec2(h21(id + 1.7), h21(id + 4.2)) - 0.5; float d = length(fp - off * 0.5);',
        '    ring += smoothstep(0.05, 0.0, abs(d - t * 0.45)) * (1.0 - t) * step(0.35, hh); } }',
        '  ring *= gWet * gWet;',
        '  rip += ring * 0.012;',
        '  rip += (vn(vW.xz * vec2(1.4, 2.6) - vec2(uTime * 3.2, 0.0)) - 0.5) * 0.016 * uGust * gWet * (0.4 + 0.6 * smoothstep(0.2, 0.8, vn(vW.xz * 0.08 - vec2(uTime * 0.5, 0.0))));',
        '  float spread = (1.0 - gWet) * 0.012 + 0.0025; float bias = mix(1.2, 4.5, 1.0 - gWet);',
        '  vec3 r = vec3(0.0); float wsum = 0.0;',
        '  for (int i = -4; i <= 4; i++){ float fi = float(i) + (h21(gl_FragCoord.xy + float(i)) - 0.5); float w = 1.0 - abs(fi) / 5.5;',
        '    r += texture(tRefl, suv + vec2(rip, fi * spread), bias).rgb * w; wsum += w; }',
'  r /= wsum;',
        '  vec3 V = normalize(cameraPosition - vW);',
        '  float fres = max(0.06 + 0.94 * pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0), gPud * 0.45);',
        '  outgoingLight += r * fres * gRef * 0.9 + vec3(0.5, 0.55, 0.65) * ring * 0.04;',
        '  outgoingLight += vec3(0.05, 0.052, 0.058) * gLn;',
        '  outgoingLight += vec3(0.55, 0.62, 0.95) * uFlash * gPud * (0.4 + ring * 0.9) * (0.6 + 0.4 * vn(vW.xz * 0.7)); }',
        '#include <opaque_fragment>'
      ].join('\n'));
  };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), groundMat);
  ground.position.set(-120, 0, 0); ground.receiveShadow = true; scene.add(ground);

  // ---------- the sky: storm cloud, a lit horizon, the lightning ----------
  const skyU = { uTime: { value: 0 }, uFlash: { value: 0 }, uBolt: { value: new THREE.Vector3(0, 0.3, -1) }, uFar: { value: REDUCED ? 0.18 : 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: [
      'varying vec3 vD; uniform float uTime, uFlash, uFar; uniform vec3 uBolt;',
      'float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
      'float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
      '  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }',
      'float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++){ s += a * vn(p); p = p * 2.02 + 1.7; a *= 0.5; } return s; }',
      'void main(){',
      '  vec3 d = normalize(vD); float h = abs(d.y);',
      '  vec2 p = d.xz / (h + 0.18) * 1.6 + vec2(uTime * 0.012, uTime * 0.004);',
      '  float c = fbm(p); float c2 = fbm(p * 2.3 + 5.0);',
      '  float cloud = smoothstep(0.32, 0.78, c);',
      '  vec3 col = mix(vec3(0.006, 0.009, 0.02), vec3(0.018, 0.026, 0.05), smoothstep(0.5, 0.0, h));',
      '  col += vec3(0.05, 0.036, 0.03) * exp(-h * 14.0);',                    // a town far off under the cloud
      '  col = mix(col, vec3(0.03, 0.036, 0.05) * (0.6 + c2 * 0.7), cloud * 0.85);',
      '  float near = pow(max(dot(d, normalize(uBolt)), 0.0), 18.0);',
      '  float lit = cloud * (0.35 + c2) ;',
      '  col += vec3(0.55, 0.62, 0.9) * uFlash * (lit * (0.25 + near * 3.0) + near * 0.4);',
      '  col += vec3(0.3, 0.34, 0.5) * uFar * lit * pow(max(dot(d, normalize(vec3(-0.9, 0.12, -0.3))), 0.0), 30.0);',
      '  gl_FragColor = vec4(col, 1.0);',
      '  #include <tonemapping_fragment>',
      '  #include <colorspace_fragment>',
      '}'
    ].join('\n')
  }));
  sky.renderOrder = -10; W.add(sky);

  const boltMat = new THREE.MeshBasicMaterial({ color: 0xe6eeff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const boltHalo = new THREE.MeshBasicMaterial({ color: 0x7f97ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  let bolt = null;
  function makeBolt(w, h, kind) {
    if (bolt) { W.remove(bolt); bolt.children.forEach(function (m) { m.geometry.dispose(); }); }
    bolt = new THREE.Group(); W.add(bolt);
    // in screen pixels, above the building, kept out of the form column (x from 560 at 1440)
    const far = kind === 'far';
    const sx = w * (0.39 + Math.random() * (far ? 0.55 : 0.4)), sy0 = far ? h * (0.04 + Math.random() * 0.06) : -10;
    const sy1 = far ? sy0 + h * (0.08 + Math.random() * 0.06) : h * (0.15 + Math.random() * 0.1);
    if (kind === 'sheet') {      // no bolt: the light is somewhere inside the cloud
      skyU.uBolt.value.copy(toWorld(sx, h * (0.03 + Math.random() * 0.1), w, h, 1)).sub(camera.position).normalize();
      return;
    }
    function path(ax, ay, bx, by, rough) {
      let pts = [[ax, ay], [bx, by]];
      for (let pass = 0; pass < 6; pass++) {
        const nx = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          nx.push(a, [(a[0] + b[0]) / 2 + (Math.random() - 0.5) * len * rough, (a[1] + b[1]) / 2 + (Math.random() - 0.5) * len * rough * 0.25]);
        }
        nx.push(pts[pts.length - 1]); pts = nx;
      }
      return pts;
    }
    const main = path(sx, sy0, sx + (Math.random() - 0.5) * w * (far ? 0.03 : 0.12), sy1, 0.4 + Math.random() * 0.35);
    const thick = far ? 1.2 : 1.6 + Math.random() * 1.6;
    ribbon(main, w, h, thick, boltMat); ribbon(main, w, h, thick * 7, boltHalo);
    const nb = far ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * 5);
    for (let b = 0; b < nb; b++) {
      const at = main[8 + Math.floor(Math.random() * 30)];
      const br = path(at[0], at[1], at[0] + (Math.random() < 0.5 ? -1 : 1) * w * (0.02 + Math.random() * 0.07) * (far ? 0.4 : 1), at[1] + h * (0.03 + Math.random() * 0.08) * (far ? 0.4 : 1), 0.6);
      ribbon(br, w, h, thick * 0.5, boltMat);
    }
    const mid = main[Math.floor(main.length / 3)];
    skyU.uBolt.value.copy(toWorld(mid[0], mid[1], w, h, 1)).sub(camera.position).normalize();
  }
  // a pixel on the screen, pushed out to a distance behind the building
  function toWorld(px, py, w, h, D) {
    const v = new THREE.Vector3(px / w * 2 - 1, -(py / h * 2 - 1), 0.5).unproject(camera);
    return v.sub(camera.position).normalize().multiplyScalar(D || 420).add(camera.position);
  }
  function ribbon(pts, w, h, px, mat) {
    const D = 420, pos = [], idx = [];
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
    const m = D * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / h;   // metres per pixel at that distance
    pts.forEach(function (p, i) {
      const c = toWorld(p[0], p[1], w, h, D), o = right.clone().multiplyScalar(px * m / 2 * (1 - i / pts.length * 0.6));
      pos.push(c.x - o.x, c.y - o.y, c.z - o.z, c.x + o.x, c.y + o.y, c.z + o.z);
      if (i) idx.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i);
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = -9; bolt.add(mesh);
  }

  // ---------- fine rain (Alex, 2026-12-14): thin, quick, faint streaks over the whole scene, fading with distance ----------
  const RAIN = 7000, rp = new Float32Array(RAIN * 2 * 3), rs = new Float32Array(RAIN * 2), re = new Float32Array(RAIN * 2);
  for (let i = 0; i < RAIN; i++) {
    const x = -70 + Math.random() * 120, y = Math.random() * 30, z = -6 + Math.random() * 48, sd = Math.random();
    for (let e = 0; e < 2; e++) { const j = i * 2 + e; rp[j * 3] = x; rp[j * 3 + 1] = y; rp[j * 3 + 2] = z; rs[j] = sd; re[j] = e; }
  }
  const rGeo = new THREE.BufferGeometry();
  rGeo.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  rGeo.setAttribute('aSeed', new THREE.BufferAttribute(rs, 1));
  rGeo.setAttribute('aEnd', new THREE.BufferAttribute(re, 1));
  const rainU = { uTime: { value: 0 }, uFlash: { value: 0 }, uGust: { value: 0 } };
  const rain = new THREE.LineSegments(rGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: rainU,
    vertexShader: [
      'attribute float aSeed, aEnd; uniform float uTime, uGust; varying float vA;',
      'void main(){ vec3 p = position; float sp = 11.0 + aSeed * 5.0;',
      '  float y = mod(p.y - uTime * sp, 30.0);',
      '  p.x += (30.0 - y) * (0.12 + uGust * 0.32) + sin(aSeed * 40.0 + uTime * 0.7) * 0.3; p.y = y;',          // the wind, stronger in a gust
      '  p += vec3(0.12 + uGust * 0.32, -1.0, 0.0) * aEnd * (0.32 + aSeed * 0.25);',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;',
      '  float d = -mv.z; vA = smoothstep(2.0, 8.0, d) * smoothstep(110.0, 25.0, d) * (0.45 + aSeed * 0.55) * (1.0 - aEnd * 0.6);',
      '  float sheet = 0.5 + 0.5 * sin(p.x * 0.11 + p.z * 0.04 - uTime * (1.7 + uGust * 2.2));',          // sheets of rain sweeping over the lot
      '  vA *= (0.55 + 0.95 * smoothstep(0.35, 1.0, sheet)) * (0.85 + uGust * 0.6); }'
    ].join('\n'),
    fragmentShader: 'uniform float uFlash; varying float vA; void main(){ gl_FragColor = vec4(vec3(0.62, 0.68, 0.8) * vA * (0.16 + uFlash * 0.5), 1.0); }'
  }));
  rain.frustumCulled = false; rain.visible = !REDUCED; scene.add(rain);

  // ---------- the car ----------
  const car = new THREE.Group(); W.add(car);           // position and heading on the ground
  const body = new THREE.Group(); car.add(body);        // pitch, roll and bounce on the springs
  const lamp = { head: 0, tail: 0.35 };
  const heads = [], tails = [], beams = [];
  let carLen = 4.6, carW = 2, carH = 1.2, rearZ = -2.3, frontZ = 2.3;
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: radial, color: 0x000000, transparent: true, opacity: 0.75, depthWrite: false }));
  shade.position.y = 0.012; car.add(shade);
  const headL = [], tailL = [];
  const wheelSet = [];
  let steer = 0, trackRun = 0;
  // (3) water under the wheels: spray thrown up behind the rear tyres, and the wet track the tyres leave: not burnt
  // rubber, only a slightly darker, duller band where the tread pressed the water out. It does not fade: it stays
  // on the asphalt until the next run (Alex, 2026-12-15)
  const TR = 2400, trU = { uTime: { value: 0 }, uLife: { value: LOOP ? 7.0 : 0.0 } };
  const tracks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: trU, polygonOffset: true, polygonOffsetFactor: -2,
    vertexShader: 'attribute float aBorn; uniform float uTime, uLife; varying float vA; varying vec2 vUv; void main(){ vUv = uv; float age = uTime - aBorn; vA = aBorn < 0.0 ? 0.0 : smoothstep(0.0, 0.4, age); if (uLife > 0.0) vA *= 1.0 - smoothstep(uLife * 0.6, uLife, age); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float vA; varying vec2 vUv; void main(){ float e = smoothstep(0.5, 0.18, abs(vUv.x - 0.5)) * smoothstep(0.5, 0.0, abs(vUv.y - 0.5)); gl_FragColor = vec4(0.03, 0.03, 0.035, vA * 0.2 * e); }'
  }), TR);
  const born = new Float32Array(TR).fill(-1);
  tracks.geometry.setAttribute('aBorn', new THREE.InstancedBufferAttribute(born, 1));
  tracks.frustumCulled = false; tracks.renderOrder = 1; scene.add(tracks);
  tracks.userData.cls = 'ground-marks';
  let trI = 0;
  const trM = new THREE.Matrix4(), trQ = new THREE.Quaternion(), trS = new THREE.Vector3(0.28, 1, 0.62), trP = new THREE.Vector3(), yAx = new THREE.Vector3(0, 1, 0);
  function track(x, z, yaw, now) {
    trP.set(x, 0.012, z); trQ.setFromAxisAngle(yAx, yaw); trM.compose(trP, trQ, trS);
    if (trI >= TR) { if (!LOOP) return; trI = 0; }      // the login: never recycled, old marks near the box stay; the loop: the faded ones are reused
    tracks.setMatrixAt(trI, trM); born[trI] = now; trI++;
    tracks.instanceMatrix.needsUpdate = true; tracks.geometry.attributes.aBorn.needsUpdate = true;
  }
  const spray = [];
  for (let i = 0; i < 90; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprayTex, transparent: true, depthWrite: false, opacity: 0 }));
    sp.visible = false; W.add(sp); spray.push({ s: sp, life: 0, max: 1, v: new THREE.Vector3() });
  }
  let sprI = 0, sprAcc = 0;
  // drizzle in the beams: the damp air shows only where the headlights fall on it
  const DRIZ = 700, dpos = new Float32Array(DRIZ * 3);
  for (let i = 0; i < DRIZ; i++) { dpos[i * 3] = (Math.random() - 0.5) * 8; dpos[i * 3 + 1] = Math.random() * 2.6; dpos[i * 3 + 2] = 1 + Math.random() * 20; }
  const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dU = { uOn: { value: 0 }, uPx: { value: 1 } };
  const drizzle = new THREE.Points(dGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: dU,
    vertexShader: [
      'uniform float uOn, uPx; varying float vA;',
      'void main(){ vec3 p = position;',
      '  float r = 0.5 + (p.z - 1.0) * 0.2; float ax = min(abs(p.x - 0.75), abs(p.x + 0.75));',     // two cones, one per lamp
      '  float inBeam = smoothstep(r, r * 0.35, ax) * smoothstep(r * 0.9, 0.0, abs(p.y - 0.55 + (p.z - 1.0) * 0.03));',
      '  vA = uOn * inBeam * smoothstep(21.0, 6.0, p.z);',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;',
      '  gl_PointSize = uPx * 2.2 * (12.0 / -mv.z); }'
    ].join('\n'),
    fragmentShader: 'varying float vA; void main(){ vec2 c = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(c)); gl_FragColor = vec4(vec3(0.85, 0.9, 1.0) * a * vA * 0.9, 1.0); }'
  }));
  drizzle.frustumCulled = false;
  // the light in the damp air: two soft cones
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uOn: { value: 0 } },
    vertexShader: 'varying float vL; varying vec3 vN, vV; varying float vD; void main(){ vL = uv.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); vD = -mv.z; gl_Position = projectionMatrix * mv; }',
    // a near camera sits inside the cone: the light thins out close to the lens instead of washing the frame white
    fragmentShader: 'uniform float uOn; varying float vL; varying vec3 vN, vV; varying float vD; void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); float a = uOn * e * pow(vL, 2.2) * 0.022 * smoothstep(2.5, 10.0, vD); gl_FragColor = vec4(vec3(0.9, 0.94, 1.0) * a, 1.0); }'
  });

  new GLTFLoader().load(new URL('../website-development/gt3r.glb', import.meta.url).href, function (gltf) {
    const model = gltf.scene;
    const paint = new THREE.MeshPhysicalMaterial({ color: 0xc9c7c2, roughness: 0.42, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x0a0c10, roughness: 0.05, metalness: 0.4, clearcoat: 1 });
    const rubber = new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.62, metalness: 0.2 });
    model.traverse(function (o) {
      if (!o.isMesh) return;
      o.material = o.name === 'glass' ? glass : o.name === 'wheels' ? rubber : paint;
      o.castShadow = true; o.receiveShadow = true;
    });
    // the four wheels come as one mesh: part it by corner and hang each on a hub (the front pair steers) with an
    // axle inside it (it spins), so the car rolls, steers and sits on its springs instead of gliding
    let wm = null; model.traverse(function (o) { if (o.isMesh && o.name === 'wheels') wm = o; });
    if (wm) {
      const g = wm.geometry.index ? wm.geometry.toNonIndexed() : wm.geometry, p = g.attributes.position.array;
      g.computeBoundingBox(); const mid = g.boundingBox.getCenter(new THREE.Vector3());
      const parts = [[], [], [], []];
      for (let i = 0; i < p.length; i += 9) {
        const cx = (p[i] + p[i + 3] + p[i + 6]) / 3, cz = (p[i + 2] + p[i + 5] + p[i + 8]) / 3;
        const part = parts[(cx > mid.x ? 1 : 0) + (cz > mid.z ? 2 : 0)];
        for (let k = 0; k < 9; k++) part.push(p[i + k]);
      }
      const holder = new THREE.Group(); holder.position.copy(wm.position); holder.quaternion.copy(wm.quaternion); holder.scale.copy(wm.scale);
      wm.parent.add(holder); wm.parent.remove(wm);
      parts.forEach(function (arr) {
        if (!arr.length) return;
        const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)); w.computeVertexNormals();
        w.computeBoundingBox(); const c = w.boundingBox.getCenter(new THREE.Vector3()); w.translate(-c.x, -c.y, -c.z);
        const hub = new THREE.Group(), axle = new THREE.Group(); hub.position.copy(c); hub.add(axle); holder.add(hub);
        const m = new THREE.Mesh(w, rubber); m.castShadow = m.receiveShadow = true; axle.add(m);
        wheelSet.push({ hub: hub, axle: axle, mesh: m, front: c.z < mid.z, base: c.clone(), restY: 0, r: 0.34 });
      });
    }
    model.rotation.y = Math.PI;      // the model's nose points down -Z: turn it to +Z
    const bb = new THREE.Box3().setFromObject(model), sz = bb.getSize(new THREE.Vector3());
    const k = 4.6 / Math.max(sz.x, sz.z); model.scale.setScalar(k);
    bb.setFromObject(model); const c = bb.getCenter(new THREE.Vector3());
    model.position.set(-c.x, -bb.min.y, -c.z);
    bb.setFromObject(model); bb.getSize(sz);
    carLen = sz.z; carW = sz.x; carH = sz.y; rearZ = bb.min.z; frontZ = bb.max.z;
    body.add(model);
    body.updateMatrixWorld(true);
    wheelSet.forEach(function (w) {
      const b = new THREE.Box3().setFromObject(w.mesh); w.r = Math.max(0.2, (b.max.y - b.min.y) / 2);
      w.restY = w.hub.getWorldPosition(new THREE.Vector3()).y;
    });
    shade.scale.set(carW * 1.9, 1, carLen * 1.45);
    // lamps where a GT3 R has them; light comes only from these
    [-1, 1].forEach(function (s) {
      const hx = s * carW * 0.34, hy = carH * 0.42, hz = frontZ - 0.32;
      const sp = new THREE.SpotLight(0xf1f5ff, 0, 70, 0.36, 0.55, 1.4);
      sp.position.set(hx, hy, hz); sp.target.position.set(hx * 1.6, 0, hz + 14);
      body.add(sp, sp.target); headL.push(sp);
      heads.push(glow(0xeef4ff, 0.9, 0.55, hx, hy, frontZ + 0.04, body, 0));
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 0.12, 18, 24, 1, true), beamMat);
      cone.geometry.rotateX(-Math.PI / 2); cone.geometry.translate(0, 0, 9);
      const uv = cone.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
      cone.position.set(hx, hy, frontZ - 0.1); cone.rotation.x = 0.045; body.add(cone); beams.push(cone);
      const tl = glow(0xff2414, 0.75, 0.32, s * carW * 0.33, carH * 0.66, rearZ - 0.03, body, 0.5);
      tails.push(tl);
    });
    tails.push(glow(0xff2414, carW * 0.9, 0.16, 0, carH * 0.66, rearZ - 0.03, body, 0.4));
    const tp = new THREE.PointLight(0xff2a18, 0, 5.5, 1.6); tp.position.set(0, 0.45, rearZ - 0.9); body.add(tp); tailL.push(tp);
    drizzle.position.set(0, 0, frontZ - 1); body.add(drizzle);
    park();
    ready = true;
    window.__roof = { car: car, body: body, camera: camera, st: st, THREE: THREE };
    resize(); frame(performance.now());
    if (!REDUCED) requestAnimationFrame(loop);
  }, undefined, function (e) { console.error('roof3d', e); film.classList.add('no-3d'); });

  // ---------- the drive: out of the box, a turn left, away up the lane ----------
  const path = new THREE.CurvePath();
  path.add(new THREE.LineCurve3(new THREE.Vector3(0, 0, -2.6), new THREE.Vector3(0, 0, 5)));
  path.add(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 5), new THREE.Vector3(0, 0, 19.2), new THREE.Vector3(-14, 0, 19.2)));
  path.add(new THREE.LineCurve3(new THREE.Vector3(-14, 0, 19.2), new THREE.Vector3(-520, 0, 19.2)));
  const PL = path.getLength();
  const st = { mode: 'wait', t: 0, s: 0, v: 0, a: 0, door: REDUCED ? 1 : 0, doorT: 0, prevYaw: 0, lat: 0 };
  const spr = { p: 0, pv: 0, r: 0, rv: 0, y: 0, yv: 0, yaw: 0 };
  let ready = false;
  function place(s) {
    const u = Math.min(s / PL, 1), p = path.getPointAt(u), t = path.getTangentAt(u);
    car.position.copy(p); car.rotation.y = Math.atan2(t.x, t.z);
  }
  function park() {
    st.mode = 'wait'; st.s = 0; st.v = 0; st.a = 0; place(0); st.prevYaw = car.rotation.y;
    lamp.head = REDUCED ? 1 : 0; lamp.tail = REDUCED ? 1 : 0.35; spr.p = spr.pv = spr.r = spr.rv = spr.y = spr.yv = spr.yaw = 0;
  }

  // vapour: exhaust on the throttle, lit red by the tail lights; a little tyre smoke at the bite
  const puffs = [];
  for (let i = 0; i < 46; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smoke, transparent: true, depthWrite: false, opacity: 0 }));
    s.visible = false; W.add(s); puffs.push({ s: s, life: 0, max: 1, v: new THREE.Vector3(), g: 1, kind: 0 });
  }
  let pi = 0;
  const tmp = new THREE.Vector3(), rearW = new THREE.Vector3();
  function puff(kind, n) {
    for (let j = 0; j < n; j++) {
      const P = puffs[pi++ % puffs.length];
      const lx = kind ? (Math.random() < 0.5 ? -1 : 1) * carW * 0.42 : (Math.random() - 0.5) * 0.5;
      tmp.set(lx, kind ? 0.25 : 0.32, rearZ - 0.05); body.localToWorld(tmp);
      P.s.position.copy(tmp); P.s.visible = true; P.life = 0; P.kind = kind;
      P.max = kind ? 1.6 + Math.random() : 2.6 + Math.random() * 1.6;
      const back = new THREE.Vector3(0, 0, -1).applyQuaternion(car.quaternion);
      P.v.copy(back).multiplyScalar(kind ? 0.6 : 1.2 + Math.random() * 1.2).add(new THREE.Vector3((Math.random() - 0.5) * 0.6, 0.25 + Math.random() * 0.35, (Math.random() - 0.5) * 0.6));
      P.g = kind ? 2.2 : 1.5 + Math.random();
    }
  }
  function puffs_(dt) {
    rearW.set(0, 0.6, rearZ - 0.4); body.localToWorld(rearW);
    puffs.forEach(function (P) {
      if (!P.s.visible) return;
      P.life += dt; const k = P.life / P.max;
      if (k >= 1) { P.s.visible = false; return; }
      P.s.position.addScaledVector(P.v, dt); P.v.multiplyScalar(1 - dt * 0.9); P.v.y += dt * 0.05;
      const sc = 0.5 + k * P.g * 2.2; P.s.scale.set(sc, sc, 1);
      P.s.material.opacity = (P.kind ? 0.22 : 0.34) * Math.sin(Math.min(k * 6, Math.PI / 2)) * (1 - k);
      const red = Math.max(0, 1 - P.s.position.distanceTo(rearW) / 5.5) * lamp.tail;
      P.s.material.color.setRGB(0.32 + red * 0.9, 0.33 + red * 0.08, 0.38 + red * 0.05);
    });
  }

  // ---------- lightning ----------
  const fl = { next: 0, t: -1 };
  // the storm never stops, and no two strikes are alike: a full bolt, a small far one, or the cloud lighting up
  // from inside; one to three pulses, all inside 200 ms so they count as one flash, never more than one a second
  let strike = { kind: 'bolt', k: 1, pulses: [[0, 60, 80, 1]], decay: 600, len: 800 };
  function newStrike() {
    const r = Math.random(), kind = r < 0.5 ? 'bolt' : r < 0.78 ? 'sheet' : 'far';
    const k = kind === 'bolt' ? 0.65 + Math.random() * 0.35 : kind === 'sheet' ? 0.35 + Math.random() * 0.4 : 0.25 + Math.random() * 0.25;
    const n = 1 + Math.floor(Math.random() * 3), pulses = [];
    for (let i = 0; i < n; i++) pulses.push([i === 0 ? 0 : 50 + Math.random() * 130, 30 + Math.random() * 40, 50 + Math.random() * 60, i === 0 ? 1 : 0.35 + Math.random() * 0.55]);
    const decay = 350 + Math.random() * 600;
    strike = { kind: kind, k: k, pulses: pulses, decay: decay, len: 260 + decay };
  }
  function env(ms) {
    if (ms < 0 || ms > strike.len) return 0;
    let f = 0;
    strike.pulses.forEach(function (p) {
      const t = ms - p[0]; if (t < 0) return;
      const v = t < p[1] ? t / p[1] : t < p[1] + p[2] ? 1 - (t - p[1]) / p[2] * 0.8 : 0.2 * Math.pow(Math.max(0, 1 - (t - p[1] - p[2]) / strike.decay), 2);
      f = Math.max(f, v * p[3]);
    });
    return f * strike.k;
  }

  // ---------- the pointer: the camera leans a little ----------
  let mx = 0, my = 0, sx = 0, sy = 0;
  addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  // ---------- REVIEW: a free camera, to find the angle ----------
  // "Camera" (shown with ?review=1) or an ?orbit=... link turns it on. Drag: turn round the point the camera looks at.
  // Wheel: closer / further. Right-drag or Shift-drag: up and down (vertical), sideways (horizontal).
  // Arrow keys up/down: higher / lower. Alt + wheel: the lens. The address bar always holds the current angle.
  const D2R = Math.PI / 180;
  const orb = { on: false, init: false, t: new THREE.Vector3(), az: 0, el: 0, r: 40, fov: 36, drag: 0, x: 0, y: 0 };
  const OQ = (Q.get('orbit') || '').split(',').map(Number);
  if (OQ.length >= 7 && OQ.every(isFinite)) {
    orb.t.set(OQ[0], OQ[1], OQ[2]); orb.az = OQ[3] * D2R; orb.el = OQ[4] * D2R; orb.r = OQ[5]; orb.fov = OQ[6]; orb.on = orb.init = true;
  }
  function orbFromCamera() {
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const k = dir.y < -0.02 ? (camera.position.y - 1) / -dir.y : 50;
    orb.t.copy(camera.position).addScaledVector(dir, k);
    const v = camera.position.clone().sub(orb.t);
    orb.r = v.length(); orb.el = Math.asin(v.y / orb.r); orb.az = Math.atan2(v.x, v.z); orb.fov = camera.fov; orb.init = true;
  }
  const hud = document.createElement('div'); hud.className = 'le-orbit-hud'; hud.hidden = true;
  hud.innerHTML = '<p class="le-orbit-read"></p><p class="le-orbit-help">Drag: turn &middot; Wheel: zoom &middot; Right-drag or &uarr;&darr;: higher / lower &middot; Alt+wheel: lens</p>' +
    '<p><button type="button" data-o="copy">Copy link</button> <button type="button" data-o="reset">Reset</button></p>';
  document.body.appendChild(hud);
  const read = hud.querySelector('.le-orbit-read');
  let saveT = 0;
  function applyOrb() {
    camera.position.set(orb.t.x + orb.r * Math.cos(orb.el) * Math.sin(orb.az), orb.t.y + orb.r * Math.sin(orb.el), orb.t.z + orb.r * Math.cos(orb.el) * Math.cos(orb.az));
    camera.lookAt(orb.t); camera.updateMatrixWorld(true);
    if (camera.fov !== orb.fov) { camera.fov = orb.fov; camera.updateProjectionMatrix(); }
  }
  function orbText() {
    applyOrb();
    const p = camera.position, mm = 12 / Math.tan(camera.fov * D2R / 2);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    read.textContent = 'Height ' + p.y.toFixed(1) + ' m · tilt ' + Math.round(-Math.asin(fwd.y) / D2R) + '° · lens ' + Math.round(mm) + ' mm · distance ' + Math.round(orb.r) + ' m';
    clearTimeout(saveT);
    saveT = setTimeout(function () { history.replaceState(null, '', orbUrl()); }, 300);
  }
  function orbUrl() {
    const v = [orb.t.x, orb.t.y, orb.t.z, orb.az / D2R, orb.el / D2R, orb.r, orb.fov].map(function (n) { return +n.toFixed(2); }).join(',');
    const q = new URLSearchParams(location.search); q.set('orbit', v);
    return location.pathname + '?' + q.toString().replace(/%2C/g, ',');
  }
  function setOrbit(on) {
    orb.on = on; hud.hidden = !on; document.documentElement.classList.toggle('is-orbit', on);
    if (camBtn) camBtn.setAttribute('aria-pressed', String(on));
    if (on) { if (!orb.init) { place0(); orbFromCamera(); } orbText(); }
    else { const q = new URLSearchParams(location.search); q.delete('orbit'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '')); camera.fov = innerWidth / innerHeight < 1 ? 52 : CAM[5] || 36; camera.updateProjectionMatrix(); }
  }
  let camBtn = null;
  function addButton() {
    const bar = document.querySelector('.lv-bar');
    camBtn = document.createElement('button'); camBtn.type = 'button'; camBtn.className = 'le-notice-toggle';
    camBtn.innerHTML = 'Camera <i aria-hidden="true"></i>';
    camBtn.addEventListener('click', function () { setOrbit(!orb.on); });
    // REVIEW tools of this scene sit as a pair just above the variant bar, so the bar keeps clear of the footer
    let tools = document.querySelector('.le-rev-tools');
    if (!tools) { tools = document.createElement('div'); tools.className = 'le-rev-tools'; document.body.appendChild(tools); }
    tools.appendChild(camBtn);
    if (orb.on) setOrbit(true);
  }
  // the Camera button is a review tool: shown only with ?review=1 (an ?orbit= link turns the free camera on as before)
  const REVIEW = Q.get('review') === '1' || orb.on;
  if (REVIEW) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(addButton); });
    else setTimeout(addButton);
  }
  hud.addEventListener('click', function (e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o === 'copy') { const u = location.origin + orbUrl(); if (navigator.clipboard) navigator.clipboard.writeText(u); b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 1400); }
    if (b.dataset.o === 'reset') { orb.init = false; camera.fov = CAM[5] || 36; camera.updateProjectionMatrix(); place0(); orbFromCamera(); orbText(); }
  });
  function blocked(el) { return el.closest && el.closest('input, button, a, label, form, .le-card, .lv-bar, .le-rev-tools, .le-orbit-hud, header'); }
  function crane(dy) { const k = Math.max(0.03, orb.r * 0.004) * dy; orb.t.y = Math.min(60, Math.max(-4, orb.t.y + k)); }
  addEventListener('contextmenu', function (e) { if (orb.on && !blocked(e.target)) e.preventDefault(); });
  addEventListener('pointerdown', function (e) {
    if (!orb.on || blocked(e.target)) return;
    orb.drag = (e.button === 2 || e.shiftKey) ? 2 : 1; orb.x = e.clientX; orb.y = e.clientY;
    document.documentElement.classList.add('is-dragging');
  });
  addEventListener('pointermove', function (e) {
    if (!orb.on || !orb.drag) return;
    const dx = e.clientX - orb.x, dy = e.clientY - orb.y; orb.x = e.clientX; orb.y = e.clientY;
    if (orb.drag === 1) { orb.az -= dx * 0.005; orb.el = Math.min(85 * D2R, Math.max(-2 * D2R, orb.el + dy * 0.004)); }
    else {
      crane(dy);
      const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0); right.y = 0; right.normalize();
      orb.t.addScaledVector(right, -dx * orb.r * 0.0016);
    }
    orbText();
  });
  addEventListener('pointerup', function () { orb.drag = 0; document.documentElement.classList.remove('is-dragging'); });
  addEventListener('wheel', function (e) {
    if (!orb.on || blocked(e.target)) return;
    e.preventDefault();
    if (e.altKey) orb.fov = Math.min(80, Math.max(12, orb.fov * Math.exp(e.deltaY * 0.001)));
    else orb.r = Math.min(260, Math.max(4, orb.r * Math.exp(e.deltaY * 0.0012)));
    orbText();
  }, { passive: false });
  addEventListener('keydown', function (e) {
    if (!orb.on || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); crane(e.key === 'ArrowUp' ? 12 : -12); orbText(); }
  });

  function place0() {
    camera.position.copy(camPos);
    if (CAM.length >= 3) camera.rotation.set(camPitch, Math.atan2(camPos.x, camPos.z + 2) + camYaw, 0); else camera.lookAt(DEF.t);
    camera.updateMatrixWorld(true);
  }
  function resize() {
    const w = film.clientWidth, h = film.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false);
    renderer.getDrawingBufferSize(size); U.uRes.value.copy(size);
    rt.setSize(Math.max(2, size.x >> 1), Math.max(2, size.y >> 1));
    camera.aspect = w / h;
    if (orb.on && orb.init) camera.fov = orb.fov; else if (w / h < 1) camera.fov = 52; else camera.fov = CAM[5] || 36;
    camera.updateProjectionMatrix();
    dU.uPx.value = renderer.getPixelRatio() * h / 900;
  }
  addEventListener('resize', function () { resize(); if (REDUCED && ready) frame(performance.now()); });


  // ---------- 2026-12-15: presence (Alex: "chto eshe nehvataet dlja polnoti prisutsvija? creative na maximum") ----------
  // The storm is weather, not a backdrop: (1) wind that comes in gusts, bending the rain, sweeping sheets of it over
  // the lot, ruffling the puddles, pushing the mist; (2) water pouring off the canopy edge, a lit veil in front of
  // every strip lamp, splashing on the apron; (3) the safety car out on the circuit in the rain, amber bar flashing,
  // its lamps throwing light on the wet track; (4) one strip lamp that is dying and stutters, and the cold light of
  // the box next door under its half-open door; (5) a camera that is out in it (see frame).
  // No sound: tried, and taken out (Alex, 2026-12-15: "davaj voobshe bez zvuka")
  const life = { gust: 0, tgt: 0.1, next: 3, hold: 0 };
  const aim = new THREE.Vector3();
  const sh = { amp: 0, t0: -1 };
  function shake(time) {
    if (REDUCED) return;
    const g = life.gust * life.gust * 0.0016, a = sh.amp * Math.exp(-Math.max(0, time - sh.t0) * 2.2);
    camera.rotateX(Math.sin(time * 7.3) * g * 0.6 + Math.sin(time * 11.1 + 1) * g * 0.4 + Math.sin(time * 23) * a);
    camera.rotateY(Math.sin(time * 5.9 + 2) * g * 0.6 + Math.sin(time * 9.7) * g * 0.4 + Math.sin(time * 19 + 0.5) * a * 0.7);
  }

  // (2) the canopy edge: drips fall the 5 m to the apron, bright where a strip lamp is above them
  const CANZ = 1.62, DR = 2600, dp = new Float32Array(DR * 2 * 3), dsd = new Float32Array(DR * 2), den = new Float32Array(DR * 2);
  for (let i = 0; i < DR; i++) {
    const x = x0 + Math.random() * (x1 - x0), z = CANZ + Math.random() * 0.12, sd = Math.random();
    for (let e = 0; e < 2; e++) { const j = i * 2 + e; dp[j * 3] = x; dp[j * 3 + 1] = 0; dp[j * 3 + 2] = z; dsd[j] = sd; den[j] = e; }
  }
  const dripG = new THREE.BufferGeometry();
  dripG.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  dripG.setAttribute('aSeed', new THREE.BufferAttribute(dsd, 1));
  dripG.setAttribute('aEnd', new THREE.BufferAttribute(den, 1));
  const dripU = { uTime: rainU.uTime, uFlash: rainU.uFlash, uGust: rainU.uGust, uBay: { value: BAY }, uH: { value: H1 }, uBox: { value: 0 } };
  const drips = new THREE.LineSegments(dripG, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: dripU,
    vertexShader: [
      'attribute float aSeed, aEnd; uniform float uTime, uGust, uBay, uH, uBox; varying float vA;',
      'void main(){ vec3 p = position; float cyc = 0.9 + aSeed * 1.4; float t = fract(uTime / cyc + aSeed * 7.13);',
      '  float fall = t * cyc * 9.0; float y = uH - fall;',                       // drops fall the height in about 0.6 s, then wait for the next
      '  float on = step(0.0, y);',
      '  p.y = max(y, 0.0) + aEnd * (0.28 + aSeed * 0.3); p.x += (uH - p.y) * uGust * 0.35; p.z += (uH - p.y) * 0.03;',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;',
      '  float lampX = abs(fract(position.x / uBay + 0.5) - 0.5) * uBay;',     // under a strip lamp the veil is lit
      '  float lit = smoothstep(1.9, 0.6, lampX) * 0.9 + 0.12 + uBox * smoothstep(5.0, 1.0, abs(position.x)) * 0.8;',
      '  vA = on * lit * (0.5 + aSeed * 0.5) * (1.0 - aEnd * 0.7) * smoothstep(140.0, 30.0, -mv.z); }'
    ].join('\n'),
    fragmentShader: 'uniform float uFlash; varying float vA; void main(){ gl_FragColor = vec4(vec3(1.0, 0.9, 0.74) * vA * (0.42 + uFlash * 0.8), 1.0); }'
  }));
  drips.frustumCulled = false; drips.visible = !REDUCED; W.add(drips); cls(drips, 'atmosphere');
  // where they land: small bright crowns along a line on the apron
  const SPL = 900, spp = new Float32Array(SPL * 3), sps = new Float32Array(SPL);
  for (let i = 0; i < SPL; i++) { spp[i * 3] = x0 + Math.random() * (x1 - x0); spp[i * 3 + 1] = 0.04; spp[i * 3 + 2] = CANZ + 0.1 + Math.random() * 0.35; sps[i] = Math.random(); }
  const splG = new THREE.BufferGeometry();
  splG.setAttribute('position', new THREE.BufferAttribute(spp, 3)); splG.setAttribute('aSeed', new THREE.BufferAttribute(sps, 1));
  const splash = new THREE.Points(splG, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: dripU,
    vertexShader: [
      'attribute float aSeed; uniform float uTime, uBay, uBox; varying float vA;',
      'void main(){ float t = fract(uTime * (1.2 + aSeed) + aSeed * 13.7); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;',
      '  gl_PointSize = clamp(260.0 / -mv.z, 1.0, 6.0) * (0.6 + t);',
      '  float lampX = abs(fract(position.x / uBay + 0.5) - 0.5) * uBay;',
      '  vA = step(t, 0.18) * (1.0 - t / 0.18) * (smoothstep(1.9, 0.6, lampX) + 0.15 + uBox * smoothstep(5.0, 1.0, abs(position.x))) * smoothstep(140.0, 30.0, -mv.z); }'
    ].join('\n'),
    fragmentShader: 'varying float vA; void main(){ vec2 c = gl_PointCoord - 0.5; float r = smoothstep(0.5, 0.1, length(c)); gl_FragColor = vec4(vec3(1.0, 0.92, 0.8) * vA * r * 0.5, 1.0); }'
  }));
  splash.frustumCulled = false; splash.visible = !REDUCED; W.add(splash);

  // (3) the safety car, through the pit lane: in from under the camera, past the open box at pit speed, away up the
  // lane into the dark the way the Porsche will go; then again, a lap later. (The main straight was tried first: in
  // this frame it runs under the sign-in form, so the light and the spray would have gone behind the fields.) A dark
  // saloon, the amber bar flashing left/right, its lamps lighting the wet lane
  const pools = new THREE.Group(); scene.add(pools);             // light on the ground: not mirrored
  function pool(color, sx, sz, op) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: radial, color: color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.scale.set(sx, 1, sz); m.position.y = 0.03; pools.add(m); return m;
  }
  const sc = new THREE.Group(); W.add(sc); cls(sc, 'vehicle');
  const scBody = new THREE.MeshStandardMaterial({ color: 0x24272d, roughness: 0.3, metalness: 0.6 });
  box(4.6, 0.75, 1.9, scBody, 0, 0.62, 0, sc); box(2.3, 0.55, 1.62, scBody, -0.3, 1.24, 0, sc);
  box(1.3, 0.12, 0.9, dark, -0.2, 1.58, 0, sc);
  const scAmber = [glow(0xffa21a, 1.1, 0.8, -0.2, 1.68, -0.32, sc, 0), glow(0xffa21a, 1.1, 0.8, -0.2, 1.68, 0.32, sc, 0)];
  const scHead = [glow(0xf2f4ff, 1.3, 0.8, 2.32, 0.68, -0.62, sc, 0.95), glow(0xf2f4ff, 1.3, 0.8, 2.32, 0.68, 0.62, sc, 0.95)];
  [-0.65, 0.65].forEach(function (z) { glow(0xff2a1c, 0.6, 0.4, -2.32, 0.78, z, sc, 0.8); });
  const scBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 3.4, 16, 18, 1, true), poleBeam.clone());
  scBeam.material.uniforms.uFlash = poleBeam.uniforms.uFlash; scBeam.rotation.z = Math.PI / 2 - 0.06; scBeam.position.set(10.2, 0.5, 0); sc.add(scBeam);
  const scPool = pool(0xdfe6ff, 20, 7, 0.26), scAmbP = pool(0xff9a1a, 11, 11, 0);
  // two roads, one pass each in turn (Alex, 2026-12-15: "odin raz po doroge kotoraja levee, vtoroj raz po toj chto
  // pravee"), and each the other way ("v raznije storoni"): along the pit lane (the right one in the frame) at pit
  // speed, away from the camera the way the Porsche leaves; then down the main straight (the left one), faster, out of
  // the dark at the far end towards the camera and into turn one
  const PIT = { x0: 75, z: 22.3 };                          // the outer half of the lane; the Porsche keeps to z 19.2
  const T1c = new THREE.Vector2(46, 74), ARC = 40, ARCL = ARC * Math.PI * 0.8;
  const ROUTE = [{ len: 340, v: 15 }, { len: 326 + ARCL, v: 22 }];
  const scS = { d: -1, wait: REDUCED ? 1e9 : 7, v: 15, r: 0 };
  // its spray (Alex, 2026-12-15: "u projezhajushej service car tozhe dolzhni bitj brizgi kogda edet po luzhe"): on a wet
  // track a car at speed always trails a plume from the rear tyres; through a puddle the plume thickens at once and
  // the front tyres throw a sheet out to the sides. Lit red by its own tail lights, amber by the bar
  const scSpray = [];
  for (let i = 0; i < 160; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprayTex, transparent: true, depthWrite: false, opacity: 0 }));
    s.visible = false; W.add(s); scSpray.push({ s: s, v: new THREE.Vector3(), life: 0, max: 1, big: 1 });
  }
  let scSpI = 0, scEmit = 0;
  const DROP = 500, drp = new Float32Array(DROP * 3).fill(-100), dV = [], dLife = new Float32Array(DROP);
  for (let i = 0; i < DROP; i++) dV.push(new THREE.Vector3());
  const dropG = new THREE.BufferGeometry(); dropG.setAttribute('position', new THREE.BufferAttribute(drp, 3));
  const drops = new THREE.Points(dropG, new THREE.PointsMaterial({ map: radial, size: 0.13, color: 0xc8cfdc, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  drops.frustumCulled = false; W.add(drops);
  let dI = 0;
  const scW = [new THREE.Vector3(-1.5, 0.25, -0.85), new THREE.Vector3(-1.5, 0.25, 0.85), new THREE.Vector3(1.45, 0.2, -0.9), new THREE.Vector3(1.45, 0.2, 0.9)];
  const scF = new THREE.Vector3(), scRear = new THREE.Vector3();
  function puddle(x, z) {           // where the water stands on the track: patches every few tens of metres, uneven
    const n = 0.5 + 0.5 * Math.sin(x * 0.21 + 1.3) * Math.sin(x * 0.057 + z * 0.31 + 0.4);
    return Math.min(1, Math.max(0, (n - 0.55) / 0.3));
  }
  function scSprayStep(dt, L) {
    const fwd = scF.set(scD.x, 0, scD.y), side = new THREE.Vector3(-scD.y, 0, scD.x);
    if (sc.visible) {
      const pd = puddle(sc.position.x, sc.position.z);
      scEmit += dt * (55 + pd * 160);
      sc.updateMatrixWorld(true); scRear.set(-2.3, 0.6, 0).applyMatrix4(sc.matrixWorld);
      while (scEmit >= 1) {
        scEmit -= 1;
        const front = pd > 0.25 && Math.random() < 0.35, w = scW[(front ? 2 : 0) + (Math.random() < 0.5 ? 0 : 1)];
        const P = scSpray[scSpI++ % scSpray.length], sd = w.z < 0 ? -1 : 1;
        P.s.position.copy(w).applyMatrix4(sc.matrixWorld);
        if (front) {      // the bow wave: out sideways and up, short
          P.v.copy(side).multiplyScalar(sd * -(3 + Math.random() * 3)).addScaledVector(fwd, scS.v * 0.25);
          P.v.y = 1.6 + Math.random() * 1.6; P.max = 0.45 + Math.random() * 0.3; P.big = 0.8;
        } else {          // the rooster tail: up and back, dragged along behind the car
          P.v.copy(fwd).multiplyScalar(scS.v * (0.35 + Math.random() * 0.3)).addScaledVector(side, sd * -(0.6 + Math.random() * 1.4));
          P.v.y = 1.4 + Math.random() * 1.8 + pd * 1.8; P.max = 0.7 + Math.random() * 0.6 + pd * 0.4; P.big = 1 + pd * 0.8;
        }
        P.life = 0; P.s.visible = true; P.s.material.rotation = (Math.random() - 0.5) * 0.8;
        for (let n = 0; n < 3; n++) {          // and the drops thrown with it, faster than the mist
          const j = dI++ % DROP; dLife[j] = 0.5 + Math.random() * 0.5;
          drp[j * 3] = P.s.position.x; drp[j * 3 + 1] = P.s.position.y; drp[j * 3 + 2] = P.s.position.z;
          dV[j].copy(P.v).multiplyScalar(1.1 + Math.random() * 0.6); dV[j].y += Math.random() * 2.5;
          dV[j].x += (Math.random() - 0.5) * 2; dV[j].z += (Math.random() - 0.5) * 2;
        }
      }
    }
    for (let j = 0; j < DROP; j++) {
      if (dLife[j] <= 0) continue;
      dLife[j] -= dt; if (dLife[j] <= 0 || drp[j * 3 + 1] < 0) { dLife[j] = 0; drp[j * 3 + 1] = -100; continue; }
      dV[j].y -= 9.8 * dt; drp[j * 3] += dV[j].x * dt; drp[j * 3 + 1] += dV[j].y * dt; drp[j * 3 + 2] += dV[j].z * dt;
    }
    dropG.attributes.position.needsUpdate = true;
    scSpray.forEach(function (P) {
      if (!P.s.visible) return;
      P.life += dt; const k = P.life / P.max;
      if (k >= 1 || P.s.position.y < -0.2) { P.s.visible = false; return; }
      P.s.position.addScaledVector(P.v, dt); P.v.y -= dt * 6.5; P.v.multiplyScalar(1 - dt * 2.2);
      P.s.position.x += life.gust * 2 * dt;
      const sz = (0.45 + k * 1.1) * P.big; P.s.scale.set(sz * 1.7, sz, 1);
      const red = sc.visible ? Math.max(0, 1 - P.s.position.distanceTo(scRear) / 5) : 0, amb = L === -1 ? 0 : 0.25 * Math.max(0, 1 - P.s.position.distanceTo(sc.position) / 6);
      P.s.material.color.setRGB(0.26 + red * 0.85 + amb, 0.28 + red * 0.05 + amb * 0.6, 0.33 - red * 0.12);      // water is seen only where light falls on it
      P.s.material.opacity = 0.6 * Math.sin(Math.min(k * 6, Math.PI / 2)) * (1 - k * k);
    });
  }
  const scP = new THREE.Vector3(), scD = new THREE.Vector2();
  function scAt(d) {
    if (scS.r === 0) { scP.set(PIT.x0 - d, 0, PIT.z); scD.set(-1, 0); return; }
    if (d < 326) { scP.set(T1c.x - 326 + d, 0, 34); scD.set(1, 0); return; }
    const a = (d - 326) / ARC; scP.set(T1c.x + ARC * Math.sin(a), 0, T1c.y - ARC * Math.cos(a)); scD.set(Math.cos(a), Math.sin(a));
  }

  // (4) a dying strip lamp four boxes down, and the cold light of the box next door under its half-open door
  const sick = { k: -3, burst: 0, next: 4 };
  const sickLamp = lamps[sick.k - KMIN], sickSpot = bayLights[sick.k + 6], sickBase = [sickLamp.material.opacity, sickSpot.intensity];
  const nextSpill = pool(0xbcd2ff, 4.6, 3.2, 0.16); nextSpill.position.set(-BAY, 0.03, 0.9);
  const nextGlow = glow(0xbcd2ff, 5.2, 1.2, -BAY, 0.62, -0.3, W, 0.22);

  function lifeStep(dt, time, now) {
    // (1) gusts: long stretches of steady rain, then a gust builds in a second, holds, and dies away slower
    life.next -= dt;
    if (life.next <= 0) {
      const big = Math.random() < 0.38;
      life.tgt = big ? 0.6 + Math.random() * 0.4 : 0.05 + Math.random() * 0.22;
      life.next = big ? 2 + Math.random() * 3 : 4 + Math.random() * 7;
    }
    life.gust += (life.tgt - life.gust) * Math.min(1, dt * (life.tgt > life.gust ? 1.4 : 0.45));
    if (REDUCED) life.gust = 0;
    rainU.uGust.value = life.gust; U.uGust.value = life.gust;
    dripU.uBox.value = st.door;

    // (3) the safety car
    if (LOOP) {      // two passes a loop, each the other way: the main straight towards the camera, then the pit lane away from it
      const lt = ((time + LT0) % 32 + 32) % 32; let d = -1; scS.wait = 1e9;
      if (lt < 20) { scS.r = 1; scS.v = 24; const dd = (lt - 0.7) * 24 - 20; if (dd >= 0 && dd <= ROUTE[1].len) d = dd; }
      else { scS.r = 0; scS.v = 20; const dd = (lt - 20.5) * 20; if (dd >= 0 && dd <= ROUTE[0].len) d = dd; }
      scS.d = d >= 0 ? d - scS.v * dt : -1;
    }
    if (scS.d < 0) { scS.wait -= dt; sc.visible = false; scPool.visible = scAmbP.visible = false; if (scS.wait <= 0) scS.d = 0; }
    else {
      scS.d += scS.v * dt;
      if (scS.d > ROUTE[scS.r].len) { scS.d = -1; scS.wait = 22 + Math.random() * 18; scS.r = 1 - scS.r; scS.v = ROUTE[scS.r].v; }
      else {
        scAt(scS.d); sc.visible = true; scPool.visible = scAmbP.visible = true;
        sc.position.copy(scP); sc.rotation.y = Math.atan2(-scD.y, scD.x);
        const ph = (time * 2.6) % 1, L = ph < 0.25 ? 1 : ph > 0.5 && ph < 0.75 ? 0 : -1;      // left, right, left, right
        scAmber[0].material.opacity = L === 1 ? 1 : 0.05; scAmber[1].material.opacity = L === 0 ? 1 : 0.05;
        scPool.position.set(scP.x + scD.x * 10.5, 0.03, scP.z + scD.y * 10.5); scPool.rotation.y = sc.rotation.y;
        scAmbP.position.set(scP.x, 0.035, scP.z); scAmbP.material.opacity = L === -1 ? 0.02 : 0.11;
        scSprayStep(dt, L);
      }
    }
    if (!sc.visible) scSprayStep(dt, -1);      // what is still in the air settles after it has gone

    // (4) the dying lamp: steady most of the time, then a stutter of a second or two
    sick.next -= dt;
    if (sick.next <= 0 && sick.burst <= 0) { sick.burst = 0.6 + Math.random() * 1.6; sick.next = 5 + Math.random() * 9; }
    let on = 1;
    if (sick.burst > 0 && !REDUCED) { sick.burst -= dt; on = Math.random() < 0.45 ? 0.08 : 0.7 + Math.random() * 0.3; }
    sickLamp.material.opacity = sickBase[0] * on; sickSpot.intensity = sickBase[1] * on;
    const hum = REDUCED ? 1 : 0.85 + 0.15 * Math.sin(time * 31) * Math.sin(time * 2.3);     // a cheap tube, never quite steady
    nextSpill.material.opacity = 0.16 * hum; nextGlow.material.opacity = 0.22 * hum;

  }

  // a close strike shakes the camera a moment later, as its thunder would (Alex, 2026-12-15: no sound on this page)
  function thunderAfter(s, now) {
    if (!(s.kind === 'bolt' && s.k > 0.82)) return;
    sh.t0 = (now - T0) / 1000 + 0.25 + Math.random() * 0.4; sh.amp = 0.0011 * s.k;
  }
  window.__roofLife = { life: life, sc: scS };      // REVIEW: the state of the weather, for tests

  // ---------- the descent (art director's shot list, 2026-12-15) ----------
  // S1 0-0.8 s: 150 m up, looking ~70 degrees down; the pit strip a warm diagonal, the rest light strings.
  // 0.8 s: one lightning strike shows the whole circuit for a moment. S2 0.8-4.5 s: one crane-down, tilting up along
  // the pit lane, turning no more than 20 degrees; the door starts up at 3.8 s. S3 4.5-6 s: a slow settle into the
  // default frame, which is the waiting loop. Login pressed during it: a flash and a hard cut to the frame, the car
  // goes at once. Only with ?descent=1 for now (Alex decides: login on first visit of the day, or the home page);
  // never with reduced motion or on a phone
  const DESC_LEN = 6.0;
  const desc = { on: !REDUCED && !LOOP && innerWidth >= 992 && Q.get('descent') === '1' && !(CAM.length >= 3), t: 0, flashed: false };
  const dTop = new THREE.Vector3(DEF.t.x + 30, 150, DEF.t.z + 60), dTopLook = new THREE.Vector3(DEF.t.x + 10, 0, DEF.t.z + 10);
  const dv = new THREE.Vector3(), dl = new THREE.Vector3();
  function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function descend(dt, now) {
    desc.t += dt;
    if (!desc.flashed && desc.t > 0.8) { desc.flashed = true; fl.t = -1; fl.next = now; }
    const t = desc.t, end = defPos;
    const k = t < 0.8 ? 0 : t < 4.5 ? ease((t - 0.8) / 3.7) * 0.92 : 0.92 + 0.08 * (1 - Math.pow(1 - (t - 4.5) / 1.5, 3));
    dv.copy(dTop).lerp(end, k); dv.y = dTop.y + (end.y - dTop.y) * Math.pow(k, 0.8);
    dl.copy(dTopLook).lerp(DEF.t, Math.min(1, k * 1.08));
    camera.position.copy(dv); camera.lookAt(dl);
  }


  // ---------- REVIEW: the 32 s loop (?loop=1), the same choreography as the Blender animatic ----------
  // 0-2 s the door rolls up; 2.2-4 the crew walk out; 4-11 the car blips, bites, goes out and away up the lane; 13-20
  // it comes back in from the pit entry onto the apron past the box; 20.6-26.6 the crew push it back in, tail first;
  // 26.6-27.6 they walk in; 27.6-29.6 the door comes down; closed until 32, then again. Paths in the scene's x, z
  const LV = function (x, z) { return new THREE.Vector3(x, 0, z); };
  const LA = new THREE.CurvePath(); LA.add(new THREE.LineCurve3(LV(0, -2.6), LV(0, 5))); LA.add(new THREE.QuadraticBezierCurve3(LV(0, 5), LV(0, 19.2), LV(-14, 19.2))); LA.add(new THREE.LineCurve3(LV(-14, 19.2), LV(-170, 19.2)));
  const LBp = new THREE.CurvePath(); LBp.add(new THREE.LineCurve3(LV(75, 19.2), LV(12, 19.2))); LBp.add(new THREE.CubicBezierCurve3(LV(12, 19.2), LV(3, 19.2), LV(2.5, 7), LV(-6.5, 7)));
  const LCp = new THREE.CurvePath(); LCp.add(new THREE.CubicBezierCurve3(LV(-6.5, 7), LV(-1, 7), LV(0, 4.5), LV(0, -2.6)));
  const LLA = LA.getLength(), LLB = LBp.getLength(), LLC = LCp.getLength();
  const easeIO = function (u) { u = Math.min(1, Math.max(0, u)); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const sm = function (u) { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
  const OUT = new THREE.Vector3(0, 0, 1);
  function onPath(cp, len, s) { const u = Math.min(1, Math.max(0, s / len)); return { p: cp.getPointAt(u), h: cp.getTangentAt(u).setY(0).normalize() }; }
  function loopCar(t) {
    if (t < 4.0) return { p: LV(0, -2.6), h: OUT.clone(), phase: 'park' };
    if (t < 11.0) { const r = onPath(LA, LLA, 0.5 * 4.5 * Math.pow(t - 4.0, 2)); r.phase = 'out'; return r; }
    if (t < 13.0) return { p: LV(0, -60), h: OUT.clone(), phase: 'gone' };
    if (t < 20.0) { const u = (t - 13.0) / 7.0, r = onPath(LBp, LLB, LLB * (1 - Math.pow(1 - u, 1.6))); r.phase = 'in'; return r; }
    if (t < 20.6) { const r = onPath(LBp, LLB, LLB); r.phase = 'stop'; return r; }
    if (t < 26.6) { const r = onPath(LCp, LLC, LLC * easeIO((t - 20.6) / 6.0)); r.h.negate(); r.phase = 'push'; return r; }
    return { p: LV(0, -2.6), h: OUT.clone(), phase: 'park' };
  }
  function loopDoor(t) {
    if (t < 2.0) return easeIO(t / 2.0);
    if (t < 27.6) return 1;
    if (t < 29.6) return 1 - easeIO((t - 27.6) / 2.0);
    return 0;
  }
  // the loop waits with the door up, the crew out and the car ready, until a click anywhere (or Login) sends it out;
  // after the lap, the push-in and the door, it waits again. A drag (turning the free camera) is not a click
  const HOLD = 3.4, loopC = { t: (((LT0 % 32) + 32) % 32), go: (((LT0 % 32) + 32) % 32) > 3.4 };
  function loopTick(dt) {
    let n = loopC.t + dt;
    if (!loopC.go && loopC.t <= HOLD && n > HOLD) n = HOLD;
    if (n >= 32) { n -= 32; loopC.go = false; }
    loopC.t = n;
  }
  function loopGo() { if (loopC.t <= HOLD + 0.01) loopC.go = true; }
  if (LOOP) {
    let dx0 = 0, dy0 = 0;
    addEventListener('pointerdown', function (e) { dx0 = e.clientX; dy0 = e.clientY; }, { passive: true });
    addEventListener('click', function (e) {
      if (Math.hypot(e.clientX - dx0, e.clientY - dy0) > 6) return;
      const el = e.target; if (el && el.closest && el.closest('input, a, label, .le-eye, .lv-bar, .le-rev-tools, .le-orbit-hud, .le-card, header')) return;
      loopGo();
    });
  }
  const loopS = { prevP: new THREE.Vector3(), v: 0, phase: 'park', prevT: -1 };
  function loopCarStep(dt, time) {
    const t = loopC.t, c = loopCar(t), crossed = function (x) { return loopS.prevT >= 0 && loopS.prevT < x && t >= x; };
    car.visible = c.phase !== 'gone';
    let v = 0;
    if (car.visible) {
      const d = c.p.clone().sub(loopS.prevP), dl = d.length();
      if (dl < 5 && dt > 0) v = (d.dot(c.h) >= 0 ? 1 : -1) * dl / dt;
      car.position.copy(c.p); car.rotation.y = Math.atan2(c.h.x, c.h.z);
    }
    loopS.prevP.copy(c.p);
    const a = dt > 0 ? Math.max(-15, Math.min(15, (v - loopS.v) / dt)) : 0; loopS.v = v; st.v = v; loopS.phase = c.phase;
    // lamps: the snap at 3.9 s, on while it drives; off when parked or pushed by hand
    if (c.phase === 'out' || c.phase === 'in' || c.phase === 'stop' || (c.phase === 'park' && t > 3.9 && t < 4.0)) {
      const k = t - 3.9; lamp.head = t < 4.05 ? (k < 0.06 ? k / 0.06 : k < 0.09 ? 0.55 : Math.min(1, 0.55 + (k - 0.09) / 0.06 * 0.45)) : 1; lamp.tail = 1;
    } else if (c.phase === 'gone') { lamp.head = lamp.tail = 0; }
    else { lamp.head = 0; lamp.tail = 0.35; }
    if (crossed(3.5)) { puff(0, 8); spr.rv += 0.55; spr.yv += 0.25; }                 // the blip
    if (crossed(4.0)) { puff(1, 6); spr.rv -= 0.4; spr.yaw = 0.025; }                 // the bite
    if (t > 4 && t < 6 && Math.random() < dt * 14) puff(0, 1);
    loopS.prevT = t;
    return a;
  }
  const L_IN = [LV(1.84, -3.8), LV(-1.84, -3.8)], L_STAND = [LV(3.05, 2.35), LV(-2.65, 2.6)], L_FRONT = [LV(0.75, 2.55), LV(-0.75, 2.55)];
  const yAxL = new THREE.Vector3(0, 1, 0);
  function loopCrew(i, t) {
    const walk = function (a, b, t0, t1) { const d = b.clone().sub(a); return { p: a.clone().lerp(b, sm((t - t0) / (t1 - t0))), face: d.lengthSq() > 1e-6 ? d.normalize() : OUT.clone(), push: false }; };
    const nose = function (tt) { const c = loopCar(tt); return { p: c.p.clone().add(L_FRONT[i].clone().applyAxisAngle(yAxL, Math.atan2(c.h.x, c.h.z))), h: c.h }; };
    if (t < 2.2) return { p: L_IN[i].clone(), face: OUT.clone(), push: false };
    if (t < 4.0) return walk(L_IN[i], L_STAND[i], 2.2, 4.0);
    if (t < 18.8) return { p: L_STAND[i].clone(), face: OUT.clone(), push: false };
    if (t < 20.6) { const n0 = nose(20.6), r = walk(L_STAND[i], n0.p, 18.8, 20.6); if (t > 20.3) r.face = n0.h.clone().negate(); return r; }
    if (t < 26.6) { const n = nose(t); return { p: n.p, face: n.h.clone().negate(), push: true }; }
    if (t < 27.6) return walk(nose(26.6).p, L_IN[i], 26.6, 27.6);
    return { p: L_IN[i].clone(), face: OUT.clone(), push: false };
  }

  // ---------- the story ----------
  document.addEventListener('le:go', function () {
    if (LOOP) { loopGo(); return; }
    if (!ready) return;
    if (REDUCED) { lamp.head = 1; frame(performance.now()); return; }
    if (desc.on && desc.t < DESC_LEN) { desc.t = DESC_LEN; st.door = 1; fl.t = -1; fl.next = performance.now(); }      // a cut to the frame; nothing waits on the film
    if (st.mode !== 'wait') { park(); st.door = 1; }
    born.fill(-1); trI = 0; tracks.geometry.attributes.aBorn.needsUpdate = true;      // a new run starts on clean wet asphalt
    st.mode = 'go'; st.t = 0;
  });

  let last = 0, T0 = 0;
  function loop(now) { frame(now); requestAnimationFrame(loop); }
  function frame(now) {
    if (!T0) { T0 = now; fl.next = now + 1500 + Math.random() * 1500; }
    const dt = Math.min((now - (last || now)) / 1000, 0.05); last = now;
    const time = (now - T0) / 1000;
    if (LOOP) loopTick(dt);
    skyU.uTime.value = time;
    rainU.uTime.value = time;
    U.uTime.value = time;
    crewStep(dt, time);
    airStep(dt, time);
    blinkStep(time);
    lifeStep(dt, time, now);
    poleBeam.uniforms.uFlash.value = U.uFlash.value;

    // the door rolls up on arrival
    if (LOOP) st.door = loopDoor(loopC.t);
    else if (!REDUCED && time > (desc.on ? 3.8 : 0.7) && st.door < 1) {
      st.doorT += dt; const k = Math.min(st.doorT / 2.1, 1);
      st.door = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (k > 0.98) st.door = 1;
    }
    // a roll-up door winds onto its drum inside the box: its top stays under the lintel, the bottom edge rises and
    // the curtain shortens (never through the canopy); the roll on the drum grows as it winds
    rollUp(doors[OPEN], st.door, drumOpen);
    rollUp(doors[-1], 1.35 / DOOR_H, drumNext);
    leak.material.opacity = 0.9 * (1 - Math.min(st.door * 6, 1));
    spill.intensity = 140 * Math.pow(st.door, 1.3);
    boxFill.intensity = 7 * Math.min(st.door * 2 + 0.15, 1);

    // the car
    let acc = 0;
    if (LOOP) acc = loopCarStep(dt, time);
    else if (st.mode === 'go') {
      st.t += dt; const t = st.t;
      lamp.head = t < 0.15 ? (t < 0.06 ? t / 0.06 : t < 0.09 ? 0.55 : Math.min(1, 0.55 + (t - 0.09) / 0.06 * 0.45)) : 1;
      lamp.tail = Math.min(1, 0.35 + t * 2);
      if (t > 0.45 && t - dt <= 0.45) { puff(0, 8); spr.rv += 0.55; spr.yv += 0.25; }       // the blip: vapour, the body rocks
      if (t > 0.95) {
        if (t - dt <= 0.95) { puff(1, 6); spr.rv -= 0.4; spr.yaw = 0.025; }               // the bite: a twitch
        acc = st.s < 26 ? 4.2 : 11;
        st.v = Math.min(st.v + acc * dt, 48); st.s += st.v * dt;
        if (st.v >= 48) acc = 0;
        if (t < 2.6 && Math.random() < dt * 14) puff(0, 1);
        if (st.s > PL - 2 || t > 11) st.mode = 'gone';
      }
      place(st.s);
    } else if (st.mode === 'gone') { lamp.head = lamp.tail = 0; car.visible = false; }
    if (st.mode !== 'gone' && !LOOP) car.visible = true;
    // the springs: the body squats under acceleration, leans in the turn, and rocks after a kick
    let dy = car.rotation.y - st.prevYaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); st.prevYaw = car.rotation.y;
    const lat = dt > 0 ? st.v * dy / dt : 0;
    st.lat += (lat - st.lat) * Math.min(1, dt * 8);
    const w0 = 9.5, z0 = 0.26;
    spr.pv += (-(w0 * w0) * (spr.p - (-acc * 0.0065)) - 2 * z0 * w0 * spr.pv) * dt; spr.p += spr.pv * dt;
    spr.rv += (-(w0 * w0) * (spr.r - (st.lat * 0.006)) - 2 * z0 * w0 * spr.rv) * dt; spr.r += spr.rv * dt;
    spr.yv += (-(w0 * w0) * spr.y - 2 * z0 * w0 * spr.yv) * dt; spr.y += spr.yv * dt;
    spr.yaw *= Math.pow(0.02, dt);
    const idle = st.mode === 'go' && st.v < 2 ? Math.sin(time * 71) * 0.0012 : 0;
    body.rotation.set(spr.p * 0.06 + idle, spr.yaw * Math.sin(time * 40), spr.r * 0.05);
    body.position.y = spr.y * 0.03;

    // the wheels: the front pair steers into the turn (and kicks at the bite), all four spin at the road's speed,
    // and each stays on the ground while the body moves above it on its springs
    const curv = st.v > 0.5 && dt > 0 ? dy / (st.v * dt) : 0;
    steer += (Math.max(-0.6, Math.min(0.6, Math.atan(2.46 * curv))) + spr.yaw * 6 - steer) * Math.min(1, dt * 6);
    if (wheelSet.length) {
      body.updateMatrixWorld(true);
      const wp = new THREE.Vector3(), a1 = new THREE.Vector3(), a2 = new THREE.Vector3();
      wheelSet.forEach(function (w) {
        w.hub.position.copy(w.base); w.hub.rotation.y = w.front ? steer : 0;
        w.hub.updateMatrixWorld(true); w.hub.getWorldPosition(wp);
        const d = Math.max(-0.06, Math.min(0.06, w.restY - wp.y));
        a1.copy(wp); a2.copy(wp); a2.y += d; w.hub.parent.worldToLocal(a1); w.hub.parent.worldToLocal(a2);
        w.hub.position.add(a2.sub(a1));
        w.axle.rotation.x -= st.v * dt / w.r;
      });
    }
    // water: tracks every 0.32 m on the wet ground, spray from the rear tyres in proportion to speed
    if ((st.mode === 'go' || (LOOP && car.visible)) && Math.abs(st.v) > 0.3 && car.position.z > 0.2) {
      trackRun += Math.abs(st.v) * dt;
      if (trackRun > 0.32 && wheelSet.length) {
        trackRun = 0;
        const wp = new THREE.Vector3();
        wheelSet.forEach(function (w) { w.hub.getWorldPosition(wp); track(wp.x, wp.z, car.rotation.y + (w.front ? steer : 0), time); });
      }
      sprAcc += dt * Math.min(60, Math.max(0, LOOP && loopS.phase === 'push' ? 0 : st.v) * 3.5);
      while (sprAcc > 1) {
        sprAcc -= 1;
        const P = spray[sprI++ % spray.length], side = Math.random() < 0.5 ? -1 : 1;
        tmp.set(side * carW * 0.4, 0.15, rearZ + 0.25); body.localToWorld(tmp);
        P.s.position.copy(tmp); P.s.visible = true; P.life = 0; P.max = 0.7 + Math.random() * 0.6; P.s.material.rotation = (Math.random() - 0.5) * 0.8;
        const back = new THREE.Vector3(0, 0, -1).applyQuaternion(car.quaternion);
        P.v.copy(back).multiplyScalar(0.25 * st.v + Math.random()).add(new THREE.Vector3(side * (0.6 + Math.random()), 1.2 + Math.random() * 1.6, 0));
      }
    }
    spray.forEach(function (P) {
      if (!P.s.visible) return;
      P.life += dt; const k = P.life / P.max;
      if (k >= 1 || P.s.position.y < 0) { P.s.visible = false; return; }
      P.s.position.addScaledVector(P.v, dt); P.v.y -= dt * 6.5; P.v.multiplyScalar(1 - dt * 1.6);
      const sc = 0.4 + k * 0.9; P.s.scale.set(sc * 1.5, sc, 1);
      const red = Math.max(0, 1 - P.s.position.distanceTo(rearW) / 4) * lamp.tail;
      P.s.material.color.setRGB(0.55 + red * 0.7, 0.58 + red * 0.05, 0.66);
      P.s.material.opacity = 0.55 * (1 - k * k);
    });
    if (st.mode === 'wait' && trI) { born.fill(-1); trI = 0; tracks.geometry.attributes.aBorn.needsUpdate = true; }
    trU.uTime.value = time;

    // lamps
    // the pool the headlights throw on the wet floor: strong far off, held back when the camera is close to it, so a
    // near camera never sees the floor wash out white
    const camNear = Math.min(1, camera.position.distanceTo(car.position) / 30);
    headL.forEach(function (l) { l.intensity = lamp.head * (160 + 260 * camNear); });
    heads.forEach(function (g) { g.material.opacity = lamp.head; });
    beamMat.uniforms.uOn.value = lamp.head;
    dU.uOn.value = lamp.head;
    tails.forEach(function (g, i) { g.material.opacity = lamp.tail * (i < 2 ? 1 : 0.55); });
    tailL.forEach(function (l) { l.intensity = lamp.tail * 7; });
    // the drizzle falls through the beams
    if (lamp.head > 0) {
      for (let i = 0; i < DRIZ; i++) {
        dpos[i * 3 + 1] -= dt * (5 + (i % 7)); dpos[i * 3] += dt * 0.6;
        if (dpos[i * 3 + 1] < 0) { dpos[i * 3 + 1] = 2.6; dpos[i * 3] = (Math.random() - 0.5) * 8; }
      }
      dGeo.attributes.position.needsUpdate = true;
    }
    puffs_(dt);

    // lightning: all the time, every strike different (Alex, 2026-12-14); off only for reduced motion
    if (!REDUCED) {
      if (fl.t < 0 && now > fl.next) { newStrike(); fl.t = now; makeBolt(film.clientWidth, film.clientHeight, strike.kind); thunderAfter(strike, now); }
      const f = fl.t >= 0 ? env(now - fl.t) : 0;
      if (fl.t >= 0 && now - fl.t > strike.len) {
        fl.t = -1; if (bolt) bolt.visible = false;
        // the next one: mostly a few seconds away, sometimes a quick one right after (never under 1 s)
        fl.next = now + (Math.random() < 0.18 ? 1000 + Math.random() * 700 : 2200 + Math.random() * 4500);
      }
      skyU.uFlash.value = f;
      rainU.uFlash.value = f;
      U.uFlash.value = f;
      if (window.__roof) window.__roof.flash = f;
      if (bolt) { bolt.visible = f > 0.02 && strike.kind !== 'sheet'; boltMat.opacity = Math.min(1, f * 1.4); boltHalo.opacity = f * 0.35; }
      hemi.intensity = 0.5 + f * 0.55;
      flashL.intensity = f * 0.8;
    }

    // camera: a slow breath and a small lean to the pointer
    sx += (mx - sx) * Math.min(1, dt * 2); sy += (my - sy) * Math.min(1, dt * 2);
    const br = REDUCED ? 0 : Math.sin(time * 0.21) * 0.25;
    if (orb.on && orb.init) {
      applyOrb();
    } else if (desc.on && desc.t < DESC_LEN) {
      descend(dt, now);
    } else if (CAM.length >= 3) {
      camera.position.set(camPos.x + sx * 1.2 + br, camPos.y - sy * 0.5, camPos.z + br * 0.4);
      camera.rotation.set(camPitch - sy * 0.01, Math.atan2(camera.position.x, camera.position.z + 2) + camYaw - sx * 0.015, 0);
      shake(time);
    } else {
      // the default frame: a slow breath and a small lean to the pointer, round its own target
      // (Alex, 2026-12-15: "dihanija ja nezametil") the camera now floats like one on a crane in the open: a slow drift
      // round the box, a little closer and further, the aim wandering; the wind buffets it in a gust, a close
      // thunderclap shakes it. All of it off with reduced motion
      const m = REDUCED ? 0 : 1;
      // (Alex, 2026-12-15: "umenjshe dihanije") about a third of the first float
      const az = DEF.az + sx * 0.02 + m * (Math.sin(time * 0.23) * 0.007 + Math.sin(time * 0.131 + 1.7) * 0.004);
      const el = DEF.el - sy * 0.012 + m * Math.sin(time * 0.17 + 0.6) * 0.0035;
      const rr = DEF.r * (1 + m * Math.sin(time * 0.11 + 2.1) * 0.012);
      camera.position.set(DEF.t.x + rr * Math.cos(el) * Math.sin(az), DEF.t.y + rr * Math.sin(el), DEF.t.z + rr * Math.cos(el) * Math.cos(az));
      aim.set(DEF.t.x + m * Math.sin(time * 0.19) * 0.3, DEF.t.y, DEF.t.z + m * Math.sin(time * 0.15 + 1) * 0.25);
      camera.lookAt(aim);
      shake(time);
    }

    scene.fog.density = 0.0065 * (1.0 - 0.6 * Math.min(1, Math.max(0, (camera.position.y - 15) / 105)));      // high up the air thins, so the circuit reads
    draw();
  }
  // the wet ground: draw the world upside down into the reflection, then the frame
  function draw() {
    const rainOn = rain.visible; rain.visible = false;
    mistG.visible = false; tracks.visible = false; pools.visible = false;
    shade.visible = false; W.scale.y = -1; W.updateMatrixWorld(true); ground.visible = false;
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    W.scale.y = 1; W.updateMatrixWorld(true); ground.visible = true; shade.visible = true; rain.visible = rainOn;
    mistG.visible = true; tracks.visible = true; pools.visible = true;
    renderer.setRenderTarget(null); renderer.render(scene, camera);
  }
  // RECORDING ONLY (?rec=1): the same frame drawn again with the vehicles' own light off: their lamps, beams, light on
  // the ground, beacons, spray and vapour. Normal minus dark = the light layer laid over an AI-dressed film
  if (/[?&]rec=1/.test(location.search)) {
    const saved = [];
    const hide = function (o) { saved.push([o, 'visible', o.visible]); o.visible = false; };
    window.__roofPass = {
      draw: draw,
      dark: function (on) {
        if (!on) { while (saved.length) { const s = saved.pop(); s[0][s[1]] = s[2]; } return; }
        [car, sc].forEach(function (root) {
          if (root) root.traverse(function (o) {
            if (o.isLight) { saved.push([o, 'intensity', o.intensity]); o.intensity = 0; }
            else if (o.material && o.material.blending === THREE.AdditiveBlending) hide(o);
          });
        });
        spray.forEach(function (p) { hide(p.s); }); scSpray.forEach(function (p) { hide(p.s); }); puffs.forEach(function (p) { hide(p.s); });
        hide(drops); pools.children.forEach(hide);
        blink.forEach(function (b) { if (b.kind === 'beacon') hide(b.g); });
      }
    };
  }
  if (document.visibilityState) document.addEventListener('visibilitychange', function () { last = 0; });
}
