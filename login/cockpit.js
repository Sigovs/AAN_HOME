/* All Auto Network — Dealer Login, variant K: THE COCKPIT.
   The real photo of the AAN driver in the car (media/cockpit.jpg, from the live site) seen through the side glass at
   night in the rain. Everything that moves is drawn here in one WebGL pass over that photo; nothing is generated.
   Rain beads on the glass, drops run down in jerks and wipe clear tracks through the mist, the dash breathes, now
   and then a car passes in the pit lane and its light crosses the cockpit. Every few seconds, by itself, the engine
   starts: the starter cranks, it catches with a jolt, idles with a shiver, cuts with a shudder, and again (Alex,
   2026-12-16: no click needed, nothing ever gets brighter, the car stays put, no reflections on the helmet). Login
   starts it at once ('le:go' from e.js). Reduced motion: one still frame.
   */
(function () {
  'use strict';
  var film = document.querySelector('.le-3d');
  var root = document.querySelector('.le');
  if (!film) return;
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = document.createElement('canvas');
  cv.className = 'le-gl';
  var gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  function fail() { root && root.classList.add('no-film'); film.classList.add('no-3d'); }
  if (!gl) { fail(); return; }

  var VS = 'attribute vec2 p; varying vec2 vS; void main(){ vS = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }';
  var FS = [
    'precision highp float;',
    'uniform sampler2D uSharp, uSoft;',
    'uniform vec2 uRes; uniform vec3 uCam; uniform float uDrift, uT, uIgn, uFire, uRun, uSweep, uSweepDir, uFlash, uDbg;',
    'varying vec2 vS;',
    'const vec2 IMG = vec2(1920., 1080.);',
    'float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
    'vec3 h31(float p){ vec3 q = fract(vec3(p) * vec3(.1031, .11369, .13787)); q += dot(q, q.yzx + 19.19);',
    '  return fract(vec3((q.x + q.y) * q.z, (q.x + q.z) * q.y, (q.y + q.z) * q.x)); }',
    // screen 0..1 -> image 0..1 (cover, the driver kept in frame: anchor a little right of centre)
    // uCam: x = where on screen the helmet sits (0..1), y = zoom, z = how wide the screen is against the photo
    'vec2 cover(vec2 s){ return vec2((s.x - uCam.x) * uCam.z / uCam.y + .6, (s.y - .5) / uCam.y + .45); }',
    'vec2 px(vec2 u){ return vec2(u.x * IMG.x, (1. - u.y) * IMG.y); }',
    // ---- the glass: beads that land and evaporate ----
    'vec3 beads(vec2 g, float sc, float t, float seed){',
    '  g.x -= uDrift * (.7 + seed * .06);',
    '  vec2 q = g * sc; vec2 id0 = floor(q); vec3 o = vec3(0.);',
    // three cells: a tail blown out of the cell to its right still gets drawn here
    '  for (int i = -1; i < 3; i++){',
    '    vec2 id = id0 + vec2(float(i), 0.); vec2 f = q - id - .5;',
    '    vec3 n = h31(id.x * 107.45 + id.y * 3543.654 + seed);',
    '    float r = .1 + .26 * n.z * n.z; vec2 c = (n.xy - .5) * max(0., .94 - 2. * r);',
    '    float life = fract(t * (.035 + .05 * n.y) + n.x * 7.);',
    '    float a = smoothstep(0., .015, life) * (1. - smoothstep(.55, 1., life)) * step(.62, n.z * .7 + n.x * .5);',
    '    a *= 1. - uRun * .6 * step(.4, n.y);',
    '    vec2 d = f - c; d.y *= 1.08;',
    // in the wind a bead becomes a teardrop: round head blown back, a thin tail drawn out in front
    '    float tl = step(d.x, 0.); float k = 1. + uRun * (2.2 + 2.5 * n.y) * tl; d.x /= k;',
    '    d.y *= 1. + clamp(-d.x / r, 0., 1.) * uRun * 1.6 * tl;',
    '    float l = length(d) / r; float m = (1. - smoothstep(.82, 1., l)) * a;',
    '    if (m > o.z) o = vec3(d / r * m, m); }',
    '  return o; }',
    // ---- the runners: a drop slips down in jerks, leaves a trail of beads and a clear track in the mist ----
    // dir: 0 = down the glass (standing), 1 = blown back along the glass (moving)
    'void runner(vec2 g, float t, float seed, float wind, inout vec3 acc, inout float clear){',
    '  float W = 1. / 15.;',
    '  vec2 a = g; a.x += seed * .37;',
    '  a.x += (a.y) * wind * .9;',  // under wind the tracks lean back
    '  float col = floor(a.x / W); vec3 n = h31(col * 13.71 + seed * 91.);',
    '  if (n.x < .38) return;',
    '  float cx = (col + .5 + (n.y - .5) * .5) * W;',
    '  float sp = .06 + .1 * n.z + wind * .9;',
    '  float q = t * sp * 3. + n.y * 9.;',
    '  float k = 6.2831 * 2.;',
    '  float s = q - sin(q * k) / k * .92;',  // stick and slip
    '  float y = 1.25 - fract(s / 3.) * 1.6;',
    '  float wob = sin(y * 31. + n.z * 6.) * .006 + sin(y * 13. + n.x * 4.) * .004;',
    '  float x = cx + wob;',
    '  float r = (.0058 + .005 * n.z) * uCam.y / 1.12;',
    '  vec2 d = vec2(a.x - x, (g.y - y) * mix(1., .55, wind));',
    '  d.y *= d.y < 0. ? .85 : 1.25;',  // heavy at the bottom
    '  float l = length(d) / r; float m = 1. - smoothstep(.8, 1., l);',
    '  acc += vec3(d / r * m, m);',
    // the track above it: beads left behind, and the mist wiped away
    '  float above = g.y - y; float lenT = .32 + .3 * n.y;',
    '  if (above > 0. && above < lenT){',
    '    float fade = 1. - above / lenT;',
    '    float tw = r * .75;',
    '    clear = max(clear, (1. - smoothstep(tw * .4, tw, abs(a.x - x))) * fade * .9);',
    '    float cell = .022; float cy = floor(g.y / cell); vec3 b = h31(cy * 17.3 + col * 3.1 + seed);',
    '    if (b.x > .45){',
    '      vec2 bc = vec2(x + (b.y - .5) * tw * .7, (cy + .5) * cell);',
    '      float br = r * (.25 + .3 * b.z) * fade; vec2 bd = vec2(a.x, g.y) - bc;',
    '      float bl = length(bd) / max(br, 1e-4); float bm = 1. - smoothstep(.75, 1., bl);',
    '      acc += vec3(bd / max(br, 1e-4) * bm, bm); } } }',
    'void main(){',
    '  vec2 s = vS; float t = uT;',
    // the engine: a jolt when it fires, then the idle shiver of the car
    '  vec2 sh = vec2(0.);',
    '  sh += vec2(sin(t * 71.), cos(t * 63.)) * .0009 * uIgn;',
    '  sh += vec2(sin(t * 23.), sin(t * 29.)) * .0035 * uFire;',
    '  sh.y += sin(t * 9.) * .0012 * uRun;',
    '  vec2 g = vec2(s.x * uRes.x / uRes.y, s.y);',  // glass space, units of screen height
    '  vec2 u = cover(s + sh);',
    // the glass
    '  vec3 acc = vec3(0.); float clear = 0.;',
    '  float still = 1. - uRun;',
    '  float zs = 1.45 / uCam.y;',
    '  acc += beads(g, 44. * zs, t, 1.);',
    '  acc += beads(g + 3.1, 92. * zs, t * 1.3, 7.) * .8;',
    '  acc += beads(g + 7.7, 31. * zs, t * .7, 3.) * .9;',
    '  runner(g, t, 1., uRun, acc, clear);',
    '  runner(g, t * 1.07, 2.3, uRun, acc, clear);',
    '  runner(g, t * .93, 4.1, uRun, acc, clear);',
    // when the car moves the wind smears the glass: long streaks blown back
    '  if (uRun > .01){',
    '    vec2 w = vec2(g.x - t * 1.4, g.y * 40.); vec2 wid = floor(w * vec2(3., 1.)); vec3 wn = h31(wid.y * 7.1 + wid.x * 31.);',
    '    float fx = fract(w.x * 3.) ; float fy = fract(w.y) - .5;',
    '    float st = (1. - smoothstep(.0, .12, abs(fy))) * smoothstep(0., .25, fx) * (1. - smoothstep(.5, 1., fx)) * step(.7, wn.x);',
    '    acc += vec3(0., fy * 4., st * .6) * uRun; }',
    '  vec2 nrm = acc.xy; float wet = clamp(acc.z, 0., 1.);',
    // the world behind the glass: misted (soft) except where the runners wiped it; inside a drop it is
    // the lens image, flipped and sharper
    '  float mist = .42 * (1. - clear) * (.7 + .3 * still);',
    '  vec3 sharp = texture2D(uSharp, u).rgb; vec3 soft = texture2D(uSoft, u).rgb;',
    '  vec3 bg = mix(sharp, soft, mist);',
    '  vec2 lu = cover(s + sh - nrm * .028);',
    '  vec3 lens = texture2D(uSharp, lu).rgb * 1.12;',
    '  vec3 col = mix(bg, lens, wet);',
    // ---- night grade: cooler, lower, the whites kept off clipping ----
    '  float lum = dot(col, vec3(.299, .587, .114));',
    '  col = mix(vec3(lum), col, .78);',
    '  col = pow(col, vec3(.9)) * vec3(.86, .93, 1.06) * 1.38;',
    '  col = max(col - .035, 0.) * 1.08; col = col * col * (3. - 2. * col) * .35 + col * .65;',
    // ---- the light ----
    '  vec2 P = px(cover(s + sh));',  // pixel in the photo, for placing light on things in it
    '  vec3 alb = clamp(mix(sharp, soft, .35) * 2.3, 0., 1.);',
    // waiting: the display on the wheel, dimmed, breathing faintly at the wheel side
    '  vec2 dsp = vec2(470., 790.); vec2 dv = P - dsp; float dd = length(dv);',
    '  float face = smoothstep(-80., 260., dv.x);',
    '  float fall = 1. / (1. + pow(dd / 360., 2.2));',
    '  float breath = .045 + .025 * sin(t * 1.3);',
    '  col += alb * vec3(1., .6, .25) * fall * face * breath;',
    // a car passing in the pit lane: its light crosses the cockpit and lights the glass
    '  float sw = 0.;',
    '  float pass = uSweepDir;',  // 0..1 progress of the pass, <0 none
    '  if (pass > 0. && pass < 1.){',
    '    float x0 = mix(2400., -500., pass);',
    '    float band = exp(-pow((P.x - x0 + (P.y - 540.) * .35) / 260., 2.));',
    '    float tail = exp(-pow((P.x - x0 - 380. + (P.y - 540.) * .35) / 180., 2.)) * .35;',
    '    sw = (band + tail) * sin(pass * 3.1416);',
    '    col += alb * vec3(.9, .95, 1.) * sw * .55; }',
    // moving: the pit-lane lamps run across, one every half second, warm
    '  if (uRun > .01){',
    '    float ph = fract(uDrift * 2.6);',
    '    float x1 = mix(-700., 2600., ph);',
    '    float lamp = exp(-pow((P.x - x1 + (P.y - 400.) * .55) / 300., 2.)) * uRun;',
    '    col += alb * vec3(1., .86, .64) * lamp * .95;',
    '    sw = max(sw, lamp); }',
    // the glass catches every light: drops glint, the wiped tracks gleam
    '  float amb = .18 + sw * 1.4 + breath;',
    '  vec2 L = normalize(vec2(-.6, .8));',
    '  float nl = length(nrm); vec2 nn = nrm / max(nl, 1e-4);',
    '  float spec = pow(max(dot(nn, L), 0.), 10.) * smoothstep(.45, .85, nl) * wet;',  // the glint on the lit shoulder
    '  float caus = pow(max(dot(nn, -L), 0.), 4.) * smoothstep(.3, .7, nl) * (1. - smoothstep(.75, .95, nl)) * wet;',  // light through the drop
    '  col += vec3(.85, .9, 1.) * spec * (amb * .9 + .12);',
    '  col += lens * caus * .35;',
    '  col *= 1. - smoothstep(.72, 1., nl) * wet * .55;',  // the dark rim of a drop
    '  col += vec3(.6, .7, .85) * mist * .018;',  // the mist holds a little light
    // vignette and grain
    '  vec2 vq = (s - vec2(uCam.x, .5)) * vec2(1.2, 1.); col *= 1. - dot(vq, vq) * .7;',
    '  col += (h21(s * uRes + fract(t * 13.) * 100.) - .5) * .022;',
    '  if (uDbg > .5){ col = mix(col, vec3(0., 1., 0.), (1. - smoothstep(0., 30., dd)) * .6); }',
    '  gl_FragColor = vec4(col, 1.); }'
  ].join('\n');

  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) { fail(); return; }
  var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); fail(); return; }
  gl.useProgram(pr);
  var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {};
  ['uSharp', 'uSoft', 'uRes', 'uCam', 'uDrift', 'uT', 'uIgn', 'uFire', 'uRun', 'uSweep', 'uSweepDir', 'uFlash', 'uDbg'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  function tex(unit, src) {
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  var DBG = /[?&]dbg=1/.test(location.search) ? 1 : 0;
  var img = new Image();
  img.onload = function () {
    tex(0, img);
    // the misted view: the same photo, blurred once on load
    var c = document.createElement('canvas'); c.width = 960; c.height = 540;
    var x = c.getContext('2d'); x.filter = 'blur(7px)'; x.drawImage(img, -20, -12, 1000, 564);
    tex(1, c);
    gl.uniform1i(U.uSharp, 0); gl.uniform1i(U.uSoft, 1);
    film.appendChild(cv);
    resize();
    film.classList.add('is-live');
    if (REDUCED) draw(performance.now()); else requestAnimationFrame(loop);
  };
  img.onerror = fail;
  img.src = (document.querySelector('.le-still') || {}).src || 'media/cockpit.jpg';

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = Math.round(film.clientWidth * dpr), h = Math.round(film.clientHeight * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(U.uRes, w, h);
    // put the helmet in the gap between the sign-in column and the notice card, and still cover the screen
    var W = film.clientWidth, H = film.clientHeight, fr = film.getBoundingClientRect();
    var f = document.querySelector('.le-form'), c = document.querySelector('.le-card');
    var l = f ? f.getBoundingClientRect().right - fr.left : W * .35;
    var r = c && c.offsetParent && !c.hidden && c.getBoundingClientRect().width ? c.getBoundingClientRect().left - fr.left : W * .95;
    var q = (W / H) / (1920 / 1080);
    var cs = W > 760 ? ((l + r) / 2) / W : .5;
    var z = Math.max(1, cs * q / .6, (1 - cs) * q / .4, q < 1 ? 1 : 0);
    if (W <= 760) z = Math.max(1, q / (2 * Math.min(.6, .4)));
    gl.uniform3f(U.uCam, cs, z, q);
    if (REDUCED) draw(performance.now());
  }
  window.addEventListener('resize', resize);
  window.addEventListener('load', function () { setTimeout(resize, 50); });
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { if (cv.parentNode) resize(); }); var cd = document.querySelector('.le-card'); if (cd) ro.observe(cd); }

  // ---- the story ----
  // no click needed (Alex, 2026-12-16): the engine starts by itself, idles, stops, and again; Login starts it at once.
  // Nothing gets brighter at any point: the start is felt, not lit.
  var t0 = performance.now(), goAt = -1, nextStart = 2.2, nextPass = 4.5 + Math.random() * 2, passAt = -1;
  var FIX = REDUCED ? 37.3 : null, drift = 0;
  document.addEventListener('le:go', function () {
    var now = (performance.now() - t0) / 1000;
    if (goAt > 0) return;
    goAt = now;
    if (REDUCED) draw(performance.now());
  });
  function env(x, a, b) { return Math.min(1, Math.max(0, (x - a) / (b - a))); }
  function ease(x) { return x * x * (3 - 2 * x); }
  function draw(now) {
    var t = (now - t0) / 1000, ts = FIX !== null ? FIX : t;
    var ign = 0, fire = 0, run = 0, sweep = 0, flash = 0;
    if (!REDUCED && goAt < 0 && t > nextStart) goAt = t;
    if (goAt > 0) {
      var k = REDUCED ? 3 : t - goAt;
      // the starter turns, the engine catches with a jolt, idles with a shiver for a while, then cuts with a shudder
      if (k > .25 && k < .55) fire = .18 * Math.abs(Math.sin(k * 60));                       // the starter cranking
      if (k > .55) fire = Math.exp(-(k - .55) * 5.5) * (k < .58 ? env(k, .55, .58) : 1);   // it catches
      ign = ease(env(k, .5, .9)) * (1 - ease(env(k, 7.2, 7.6)));
      if (k > 7.2) fire = Math.max(fire, .45 * Math.exp(-(k - 7.2) * 7) * env(k, 7.2, 7.24)); // it cuts
      if (!REDUCED && k > 8.2) { goAt = -1; nextStart = t + 3.2 + Math.random() * 1.6; }
      if (REDUCED) { fire = 0; ign = 0; }
    }
    // a car passing in the pit lane while we wait
    var pass = -1;
    if (!REDUCED) {
      if (passAt < 0 && t > nextPass) passAt = t;
      if (passAt > 0) { pass = (t - passAt) / 2.2; if (pass >= 1) { passAt = -1; nextPass = t + 6 + Math.random() * 5; pass = -1; } }
    }
    if (!REDUCED) { var dt = Math.min(.05, Math.max(0, t - (draw.last || t))); draw.last = t; drift += run * run * dt * 1.6; }
    gl.uniform1f(U.uDrift, drift); gl.uniform1f(U.uT, ts); gl.uniform1f(U.uIgn, ign); gl.uniform1f(U.uFire, fire); gl.uniform1f(U.uRun, run);
    gl.uniform1f(U.uSweep, sweep); gl.uniform1f(U.uSweepDir, pass); gl.uniform1f(U.uFlash, flash); gl.uniform1f(U.uDbg, DBG);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) {
    if (document.visibilityState !== 'hidden') draw(now);
    requestAnimationFrame(loop);
  }
  window.__cockpit = { go: function () { document.dispatchEvent(new Event('le:go')); } };
})();
