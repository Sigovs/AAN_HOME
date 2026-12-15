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
  const camPos = CAM.length >= 3 ? new THREE.Vector3(CAM[0], CAM[1], CAM[2]) : new THREE.Vector3(40, 10.5, 30);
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
    inside: new THREE.MeshStandardMaterial({ color: 0x9c9890, roughness: 0.8 }),
    cabinet: new THREE.MeshStandardMaterial({ color: 0x9b1c1c, roughness: 0.5, metalness: 0.3 }),
    tyre: new THREE.MeshStandardMaterial({ color: 0x121214, roughness: 0.85 }),
    barrier: new THREE.MeshStandardMaterial({ color: 0x77746c, roughness: 0.9 }),
    tree: new THREE.MeshStandardMaterial({ color: 0x05080a, roughness: 1 }),
    lamp: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.93, 0.78).multiplyScalar(6), toneMapped: true }),
    window: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.86, 0.6).multiplyScalar(0.35) })
  };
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
  const scr = canvasTex(256, 160, function (g, w, h) {
    g.fillStyle = '#06101f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { g.fillStyle = i === 2 ? 'rgba(237,176,0,.9)' : 'rgba(120,170,255,.55)'; g.fillRect(14, 14 + i * 15, 40 + Math.random() * 170, 6); }
  });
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
  function person(path, delay, lean) {
    const g = new THREE.Group(), up = new THREE.Group(); g.add(up);
    const legs = [-0.11, 0.11].map(function (lx) {
      const hip = new THREE.Group(); hip.position.set(lx, 0.86, 0); g.add(hip);
      const l = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.68, 4, 10), suit); l.position.y = -0.42; hip.add(l);
      const boot = box(0.12, 0.08, 0.24, dark, 0, -0.82, 0.04, hip); boot.castShadow = true;
      return hip;
    });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.42, 4, 12), suit); torso.position.y = 1.18; up.add(torso);
    const arms = [-1, 1].map(function (sd) {
      const sh = new THREE.Group(); sh.position.set(sd * 0.25, 1.4, 0); up.add(sh);
      const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.56, 4, 8), suit); a.position.y = -0.3; sh.add(a);
      sh.rotation.z = sd * 0.1; return sh;
    });
    const head = new THREE.Group(); head.position.y = 1.62; up.add(head);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), skin));
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), dark); cap.position.y = 0.03; head.add(cap);
    box(0.16, 0.02, 0.1, dark, 0, 0.04, 0.1, head);
    g.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    W.add(g);
    const pts = path.map(function (q) { return new THREE.Vector3(q[0], 0, q[1]); });
    let len = 0; for (let i = 1; i < pts.length; i++) len += pts[i].distanceTo(pts[i - 1]);
    const c = { g: g, up: up, legs: legs, arms: arms, head: head, pts: pts, len: len, d: 0, delay: delay, lean: lean || 0, ph: Math.random() * 6, yaw: 0, walk: 0 };
    g.position.copy(pts[0]);
    c.yaw = Math.atan2(pts[1].x - pts[0].x, pts[1].z - pts[0].z); g.rotation.y = c.yaw;
    crew.push(c);
    return c;
  }
  // from beside the car, out through the door, to their places
  person([[1.75, -5.2], [2.0, -1.2], [2.25, 0.8], [3.05, 2.35]], 0, 0.05);
  person([[-1.8, -4.4], [-2.0, -1.0], [-2.2, 0.9], [-2.65, 2.6]], 0.45, 0.1);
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
    crew.forEach(function (c) {
      const t = crewT.out - c.delay;
      let moving = false;
      if (t > 0 && c.d < c.len) { c.d = Math.min(c.len, c.d + dt * 1.75); moving = c.d < c.len; }
      if (REDUCED) c.d = c.len;
      const at = crewAt(c, c.d);
      c.g.position.copy(at.p);
      // where to look: along the walk; then at the car; when it leaves, after it
      let want;
      if (moving) want = Math.atan2(at.dir.x, at.dir.z);
      else { const cp = car.visible ? car.position : new THREE.Vector3(-60, 0, 19.2); want = Math.atan2(cp.x - at.p.x, cp.z - at.p.z); }
      let dy = want - c.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      c.yaw += dy * Math.min(1, dt * (moving ? 6 : 2.2));
      c.g.rotation.y = c.yaw;
      // the walk: legs and arms swing, the body bobs; standing: only breathing
      c.walk += dt * (moving ? 1 : -1) * 4; c.walk = Math.min(1, Math.max(0, c.walk));
      const ph = c.d * 4.6, sw = Math.sin(ph) * 0.5 * c.walk;
      c.legs[0].rotation.x = sw; c.legs[1].rotation.x = -sw;
      c.arms[0].rotation.x = -sw * 0.8; c.arms[1].rotation.x = sw * 0.8;
      const br = Math.sin(time * 1.3 + c.ph);
      c.up.rotation.x = c.lean * (1 - c.walk) + 0.06 * c.walk + br * 0.012 * (1 - c.walk);
      c.g.position.y = Math.abs(Math.cos(ph)) * 0.035 * c.walk + br * 0.004 * (1 - c.walk);
    });
  }

  // the far side: pit wall and fence, trees
  box(x1 - x0 + 120, 1.0, 0.6, M.barrier, (x0 + x1) / 2 - 40, 0.5, 25.3);
  for (let px = x0 - 100; px <= x1 + 20; px += 3) box(0.06, 2.6, 0.06, M.steel, px, 2.3, 25.3).castShadow = false;
  box(x1 - x0 + 120, 0.05, 0.05, M.steel, (x0 + x1) / 2 - 40, 3.55, 25.3).castShadow = false;
  for (let i = 0; i < 70; i++) {
    const h = 6 + Math.random() * 9, w = 4 + Math.random() * 7;
    box(w, h, w, M.tree, -220 + i * 4.4 + Math.random() * 3, h / 2, 48 + Math.random() * 30).castShadow = false;
  }
  for (let i = 0; i < 26; i++) {
    const h = 6 + Math.random() * 10, w = 5 + Math.random() * 8;
    box(w, h, w, M.tree, -170 - Math.random() * 40, h / 2, -30 + i * 3.4).castShadow = false;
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
  const U = { tRefl: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uFlash: { value: 0 } };
  const groundMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  groundMat.onBeforeCompile = function (sh) {
    sh.uniforms.tRefl = U.tRefl; sh.uniforms.uRes = U.uRes; sh.uniforms.uTime = U.uTime; sh.uniforms.uFlash = U.uFlash;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', [
      '#include <common>', 'varying vec3 vW; uniform sampler2D tRefl; uniform vec2 uRes; uniform float uTime, uFlash; float gWet; float gRef; float gPud;',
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
        'vec3 c = z < 0.0 ? inside : z < 14.0 ? apron : z < 24.6 ? lane : verge;',
        'float ln = (step(14.1, z) - step(14.32, z)) + (step(23.9, z) - step(24.08, z));',
        'c = mix(c, vec3(0.75), ln * (0.75 + 0.25 * grit));',
        'gPud = (z > 0.0 && z < 24.6) ? pud : 0.0;',
        'gWet = z < 0.0 ? 0.05 : z < 14.0 ? 0.2 + pud * 0.8 : z < 24.6 ? 0.55 + pud * 0.45 : 0.08;',
        'gRef = z < 0.0 ? 0.25 : z < 14.0 ? 0.35 + pud * 0.65 : z < 24.6 ? 0.7 + pud * 0.3 : 0.1;',
        'c *= mix(1.0, 0.62, gWet * (1.0 - ln));',
        'diffuseColor.rgb = c;'
      ].join('\n'))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(0.85, 0.1, gWet);')
      .replace('#include <opaque_fragment>', [
        '{ vec2 suv = gl_FragCoord.xy / uRes;',
        '  float rip = (vn(vW.xz * 3.0) - 0.5) * 0.004;',
        '  float ring = 0.0;',                                  // raindrops landing: small rings that spread and fade
        '  if (vW.z > 0.0 && vW.z < 24.6 && !(vW.x > -60.0 && false)) { for (int k = 0; k < 2; k++) {',
        '    vec2 g = vW.xz * (1.6 + float(k) * 0.9) + float(k) * 7.3; vec2 id = floor(g); vec2 fp = fract(g) - 0.5;',
        '    float hh = h21(id + float(k) * 3.1); float t = fract(uTime * (0.7 + hh * 0.6) + hh);',
        '    vec2 off = vec2(h21(id + 1.7), h21(id + 4.2)) - 0.5; float d = length(fp - off * 0.5);',
        '    ring += smoothstep(0.05, 0.0, abs(d - t * 0.45)) * (1.0 - t) * step(0.35, hh); } }',
        '  ring *= gWet * gWet;',
        '  rip += ring * 0.012;',
        '  float spread = (1.0 - gWet) * 0.012 + 0.0025; float bias = mix(1.2, 4.5, 1.0 - gWet);',
        '  vec3 r = vec3(0.0); float wsum = 0.0;',
        '  for (int i = -4; i <= 4; i++){ float fi = float(i) + (h21(gl_FragCoord.xy + float(i)) - 0.5); float w = 1.0 - abs(fi) / 5.5;',
        '    r += texture(tRefl, suv + vec2(rip, fi * spread), bias).rgb * w; wsum += w; }',
'  r /= wsum;',
        '  vec3 V = normalize(cameraPosition - vW);',
        '  float fres = max(0.06 + 0.94 * pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0), gPud * 0.45);',
        '  outgoingLight += r * fres * gRef * 0.9 + vec3(0.5, 0.55, 0.65) * ring * 0.04;',
        '  outgoingLight += vec3(0.55, 0.62, 0.95) * uFlash * gPud * (0.35 + ring * 3.0) * (0.6 + 0.4 * vn(vW.xz * 0.7)); }',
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
  const rainU = { uTime: { value: 0 }, uFlash: { value: 0 } };
  const rain = new THREE.LineSegments(rGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: rainU,
    vertexShader: [
      'attribute float aSeed, aEnd; uniform float uTime; varying float vA;',
      'void main(){ vec3 p = position; float sp = 11.0 + aSeed * 5.0;',
      '  float y = mod(p.y - uTime * sp, 30.0);',
      '  p.x += (30.0 - y) * 0.12 + sin(aSeed * 40.0 + uTime * 0.7) * 0.3; p.y = y;',          // a little wind
      '  p += vec3(0.12, -1.0, 0.0) * aEnd * (0.32 + aSeed * 0.25);',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;',
      '  float d = -mv.z; vA = smoothstep(2.0, 8.0, d) * smoothstep(90.0, 25.0, d) * (0.45 + aSeed * 0.55) * (1.0 - aEnd * 0.6); }'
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
    vertexShader: 'varying float vL; varying vec3 vN, vV; void main(){ vL = uv.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float uOn; varying float vL; varying vec3 vN, vV; void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); float a = uOn * e * pow(vL, 2.2) * 0.022; gl_FragColor = vec4(vec3(0.9, 0.94, 1.0) * a, 1.0); }'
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
    model.rotation.y = Math.PI;      // the model's nose points down -Z: turn it to +Z
    const bb = new THREE.Box3().setFromObject(model), sz = bb.getSize(new THREE.Vector3());
    const k = 4.6 / Math.max(sz.x, sz.z); model.scale.setScalar(k);
    bb.setFromObject(model); const c = bb.getCenter(new THREE.Vector3());
    model.position.set(-c.x, -bb.min.y, -c.z);
    bb.setFromObject(model); bb.getSize(sz);
    carLen = sz.z; carW = sz.x; carH = sz.y; rearZ = bb.min.z; frontZ = bb.max.z;
    body.add(model);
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
  }, undefined, function () { film.classList.add('no-3d'); });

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
  // "Camera" in the variant bar (or ?orbit=...) turns it on. Drag: turn round the point the camera looks at.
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
    if (bar) bar.insertBefore(camBtn, bar.firstChild); else document.body.appendChild(camBtn);
    if (orb.on) setOrbit(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(addButton); });
  else setTimeout(addButton);
  hud.addEventListener('click', function (e) {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o === 'copy') { const u = location.origin + orbUrl(); if (navigator.clipboard) navigator.clipboard.writeText(u); b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 1400); }
    if (b.dataset.o === 'reset') { orb.init = false; camera.fov = CAM[5] || 36; camera.updateProjectionMatrix(); place0(); orbFromCamera(); orbText(); }
  });
  function blocked(el) { return el.closest && el.closest('input, button, a, label, form, .le-card, .lv-bar, .le-orbit-hud, header'); }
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
    camera.rotation.set(camPitch, Math.atan2(camPos.x, camPos.z + 2) + camYaw, 0);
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

  // ---------- the story ----------
  document.addEventListener('le:go', function () {
    if (!ready) return;
    if (REDUCED) { lamp.head = 1; frame(performance.now()); return; }
    if (st.mode !== 'wait') { park(); st.door = 1; }
    st.mode = 'go'; st.t = 0;
  });

  let last = 0, T0 = 0;
  function loop(now) { frame(now); requestAnimationFrame(loop); }
  function frame(now) {
    if (!T0) { T0 = now; fl.next = now + 1500 + Math.random() * 1500; }
    const dt = Math.min((now - (last || now)) / 1000, 0.05); last = now;
    const time = (now - T0) / 1000;
    skyU.uTime.value = time;
    rainU.uTime.value = time;
    U.uTime.value = time;
    crewStep(dt, time);

    // the door rolls up on arrival
    if (!REDUCED && time > 0.7 && st.door < 1) {
      st.doorT += dt; const k = Math.min(st.doorT / 2.1, 1);
      st.door = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (k > 0.98) st.door = 1;
    }
    const doorY = st.door * (DOOR_H + 0.2);
    doors[OPEN].position.y = DOOR_H / 2 + doorY;
    doors[-1].position.y = DOOR_H / 2 + 1.35;
    leak.material.opacity = 0.9 * (1 - Math.min(st.door * 6, 1));
    spill.intensity = 140 * Math.pow(st.door, 1.3);
    boxFill.intensity = 10 * Math.min(st.door * 2 + 0.15, 1);

    // the car
    let acc = 0;
    if (st.mode === 'go') {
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
    if (st.mode !== 'gone') car.visible = true;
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

    // lamps
    headL.forEach(function (l) { l.intensity = lamp.head * 700; });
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
      if (fl.t < 0 && now > fl.next) { newStrike(); fl.t = now; makeBolt(film.clientWidth, film.clientHeight, strike.kind); }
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
    } else {
      camera.position.set(camPos.x + sx * 1.2 + br, camPos.y - sy * 0.5, camPos.z + br * 0.4);
      camera.rotation.set(camPitch - sy * 0.01, Math.atan2(camera.position.x, camera.position.z + 2) + camYaw - sx * 0.015, 0);
    }

    // the wet ground: draw the world upside down into the reflection, then the frame
    const rainOn = rain.visible; rain.visible = false;
    shade.visible = false; W.scale.y = -1; W.updateMatrixWorld(true); ground.visible = false;
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    W.scale.y = 1; W.updateMatrixWorld(true); ground.visible = true; shade.visible = true; rain.visible = rainOn;
    renderer.setRenderTarget(null); renderer.render(scene, camera);
  }
  if (document.visibilityState) document.addEventListener('visibilitychange', function () { last = 0; });
}
