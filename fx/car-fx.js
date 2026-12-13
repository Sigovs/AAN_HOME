/* Home page hero: three planes — footage, the thin sub-line, the car, the headline.
   Choosing a service hoists the car on screen out through the top and drops the
   next one onto the same mark: it falls with a trail, lands, squats on its
   suspension and throws dust off the floor. The thin line behind the car arrives
   as a short signal glitch; the new headline falls in from above and smashes the
   old one into points.
   One WebGL canvas registered to the footage carries the car; nothing else on the
   page is distorted. Desktop (>= 992px). Reduced motion: a short cross-dissolve,
   no trail, dust or glitch. Without WebGL the static image swaps. */
(function () {
  'use strict';

  var CARS = { ferrari: 'fx/car-ferrari.png', porsche: 'fx/car-porsche.png' };
  /* footage pixels on the 1920x1080 frame */
  var GEO = {
    ferrari: { ground: 604.5, cx: 883.5, w: 389, roofX: 960, roofY: 461 },
    porsche: { ground: 595.5, cx: 851.8, w: 460.5, roofX: 950, roofY: 456 }
  };
  var R = { x: 160, y: 0, w: 1600, h: 700 };              // canvas region (reaches the top of the frame: the car leaves through it)
  var MS = 1100, IMPACT = 0.545, REDUCED_MS = 220, HOVER_INTENT_MS = 90;
  var ALONG = 0.78;                                        // how far along the back line the car's roof lands

  var DESKTOP = window.matchMedia('(min-width: 992px)');
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
  var doc = document, root = doc.documentElement;
  var host = doc.querySelector('.home-banner-car');
  var blocks = { ferrari: doc.getElementById('auto_marketing'), porsche: doc.getElementById('web_development') };
  var titles = { ferrari: doc.querySelector('.automotive-content-title'), porsche: doc.querySelector('.website-content-title') };
  var NAMES = ['ferrari', 'porsche'];
  if (!host || !blocks.ferrari || !blocks.porsche || !titles.ferrari || !titles.porsche) return;

  /* ---------- shaders ---------- */
  var VERT = 'attribute vec2 a; varying vec2 uv; void main(){ uv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }';
  var COMMON = [
    'precision highp float;',
    'varying vec2 uv;',
    'uniform sampler2D texA;  /* car leaving (or nothing) */',
    'uniform sampler2D texB;  /* car arriving */',
    'uniform float p;         /* linear clock 0..1 */',
    'uniform vec2 gA;         /* leaving car: ground y, centre x */',
    'uniform vec2 gB;         /* arriving car: ground y, centre x */',
    'const vec2 R0 = vec2(160.0, 0.0); const vec2 RS = vec2(1600.0, 700.0);    /* canvas, frame px */',
    'const vec2 T0 = vec2(300.0, 360.0); const vec2 TS = vec2(1200.0, 300.0);  /* texture, frame px */',
    'vec4 car(sampler2D t, vec2 f){ vec2 q = (f - T0) / TS;',
    '  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return vec4(0.0);',
    '  return texture2D(t, vec2(q.x, 1.0 - q.y)); }',
    '/* vertical motion blur; dir +1 = the trail hangs above the car (it is falling), -1 = below (it is rising) */',
    'vec4 vblur(sampler2D t, vec2 f, float len, float dir){',
    '  if (len < 0.75) return car(t, f);',
    '  vec4 s = vec4(0.0); for (int i = 0; i < 12; i++) { s += car(t, f + vec2(0.0, dir * len * float(i) / 11.0)); } return s / 12.0; }',
    'vec2 frame(){ return R0 + vec2(uv.x, 1.0 - uv.y) * RS; }'
  ].join('\n');

  var FRAG = {
    plain: 'void main(){ gl_FragColor = mix(car(texA, frame()), car(texB, frame()), p); }',

    /* HOIST AND DROP. 0-.06 the car on screen squats; .06-.27 it is hoisted out through the
       top, accelerating; a short empty beat; .30-.545 the next car falls, accelerating, and
       hits the floor at .545; then it squats on its suspension and rings out, while the
       trail it left on the way down thins away above it. */
    drop: [
      'const float D = 760.0;                 /* travel that clears the top of the frame */',
      'void main(){',
      '  vec2 F = frame();',
      '  vec4 col = vec4(0.0);',
      '  if (p < 0.30) {',
      '    float pr = sin(3.14159 * clamp(p / 0.06, 0.0, 1.0));',
      '    float u = clamp((p - 0.06) / 0.21, 0.0, 1.0);',
      '    float lift = D * pow(u, 2.4);',
      '    float speed = D * 2.4 * pow(u, 1.4);',
      '    vec2 f = F; f.y = gA.x + (f.y - gA.x) / (1.0 - 0.026 * pr) + lift;',
      '    col = vblur(texA, f, min(speed * 0.085, 150.0), -1.0) * (1.0 - smoothstep(0.86, 1.0, u));',
      '  } else {',
      '    float u2 = clamp((p - 0.30) / 0.245, 0.0, 1.0);',
      '    float h = D * (1.0 - u2 * u2);',
      '    float speed2 = 2.0 * D * u2 * (1.0 - step(1.0, u2));',
      '    float t = max(0.0, p - 0.545);',
      '    float ring = exp(-9.5 * t) * cos(21.0 * t) * step(0.545, p) * (1.0 - smoothstep(0.86, 1.0, p));',
      '    float sy = 1.0 - 0.075 * ring, sx = 1.0 + 0.022 * ring;',
      '    vec2 f = F; f.y = gB.x + (f.y - gB.x) / sy + h; f.x = gB.y + (f.x - gB.y) / sx;',
      '    vec4 b = vblur(texB, f, min(speed2 * 0.075, 170.0), 1.0);',
      '    /* the trail: a continuous smear of the car above itself, strongest at the roof, gone ~420ms after the landing */',
      '    float q = clamp((p - 0.42) / 0.51, 0.0, 1.0);',
      '    float amt = smoothstep(0.42, 0.545, p) * (1.0 - q) * (1.0 - q);',
      '    if (amt > 0.004) {',
      '      float len = 300.0 * (1.0 - 0.6 * q);',
      '      vec4 tr = vec4(0.0); float wsum = 0.0;',
      '      for (int i = 1; i <= 14; i++) { float k = float(i) / 14.0; float w = (1.0 - k) * (1.0 - k); tr += car(texB, f + vec2(0.0, len * k)) * w; wsum += w; }',
      '      b += (tr / wsum) * 0.62 * amt * (1.0 - b.a);',
      '    }',
      '    col = b;',
      '  }',
      '  gl_FragColor = clamp(col, 0.0, 1.0);',
      '}'
    ].join('\n')
  };

  /* ---------- GL ---------- */
  var canvas = doc.createElement('canvas');
  canvas.className = 'car-fx';
  canvas.setAttribute('aria-hidden', 'true');
  var gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  var programs = {}, textures = {}, quad;
  var glOK = !!gl;

  function build(name) {
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('[car-fx] ' + name + ': ' + gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, COMMON + '\n' + FRAG[name]);
    if (!vs || !fs) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    return {
      pr: pr, a: gl.getAttribLocation(pr, 'a'), p: gl.getUniformLocation(pr, 'p'),
      A: gl.getUniformLocation(pr, 'texA'), B: gl.getUniformLocation(pr, 'texB'),
      gA: gl.getUniformLocation(pr, 'gA'), gB: gl.getUniformLocation(pr, 'gB')
    };
  }
  function newTexture(source) {
    var t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (source) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    return t;
  }
  if (glOK) {
    Object.keys(FRAG).forEach(function (k) { programs[k] = build(k); if (!programs[k]) glOK = false; });
    quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.clearColor(0, 0, 0, 0);
    textures.none = newTexture(null);
  }
  function load(name) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { textures[name] = newTexture(img); resolve(); };
      img.onerror = function () { reject(new Error('missing ' + CARS[name])); };
      img.src = CARS[name];
    });
  }
  function resize() {
    var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  function draw(prog, from, to, p) {
    var g = programs[prog], a = GEO[from] || GEO.ferrari, b = GEO[to] || GEO.ferrari;
    gl.useProgram(g.pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.enableVertexAttribArray(g.a); gl.vertexAttribPointer(g.a, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, textures[from]); gl.uniform1i(g.A, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, textures[to]); gl.uniform1i(g.B, 1);
    gl.uniform1f(g.p, p);
    if (g.gA) gl.uniform2f(g.gA, a.ground, a.cx);
    if (g.gB) gl.uniform2f(g.gB, b.ground, b.cx);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /* ---------- state ---------- */
  var shown = 'ferrari', wanted = 'ferrari', busy = false, entered = false, raf = 0, intent = 0;
  var live = glOK;                 // the canvas is carrying the car
  var stats = { frames: 0, avg: 0, worst: 0 };

  function rest() {
    if (!live || !canvas.isConnected) return;
    resize(); draw('plain', entered ? shown : 'none', entered ? shown : 'none', 1);
  }
  function clip(prog, from, to, p0, ms, onImpact, done) {
    resize();
    var t0 = performance.now(), last = t0, n = 0, worst = 0, hit = false;
    (function tick(now) {
      var k = Math.min(1, (now - t0) / ms), p = p0 + (1 - p0) * k;
      if (now > last) { worst = Math.max(worst, now - last); n++; }
      last = now;
      draw(prog, from, to, p);
      if (!hit && p >= IMPACT) { hit = true; if (onImpact) onImpact(); }
      if (k < 1) { raf = requestAnimationFrame(tick); return; }
      stats = { frames: n, avg: n ? (now - t0) / n : 0, worst: worst };
      done();
    })(t0);
  }

  /* frame px -> window px, read off the canvas the CSS has registered to the footage */
  function mapper() {
    var c = canvas.getBoundingClientRect();
    return {
      x: function (X) { return c.left + (X - R.x) / R.w * c.width; },
      y: function (Y) { return c.top + (Y - R.y) / R.h * c.height; },
      k: c.width / R.w
    };
  }

  /* ---------- the back plane: the sub-line, set behind the car ---------- */
  var back = {}, baseRatio = 0.8, capRatio = 0.714;
  var plate = null, plateW = {}, plateGen = 0;            // one black plate shared by both lines: same height and place, only its length changes
  function buildBack() {
    // service atmosphere over the footage: the night deepens toward AAN blue for marketing and
    // lifts toward the brand gold for design (CSS keys them to html[data-car])
    ['a', 'b'].forEach(function (k) {
      var g = doc.createElement('div'); g.className = 'car-grade car-grade--' + k; g.setAttribute('aria-hidden', 'true');
      host.parentNode.insertBefore(g, canvas);
    });
    plate = doc.createElement('div'); plate.className = 'bk-plate'; plate.setAttribute('aria-hidden', 'true');
    host.parentNode.insertBefore(plate, canvas);
    NAMES.forEach(function (n) {
      var src = titles[n].querySelector('p');
      var el = doc.createElement('div');
      el.className = 'bk'; el.setAttribute('aria-hidden', 'true');     // display type; the words are read once, from the headline block
      var line = doc.createElement('span'); line.className = 'bk-line';
      (src ? src.textContent : '').replace(/\s+/g, ' ').trim().split(' ').forEach(function (w, k) {      // one span a word
        if (k) line.appendChild(doc.createTextNode(' '));
        var s = doc.createElement('span'); s.className = 'bw'; s.textContent = w; line.appendChild(s);
      });
      el.appendChild(line);
      host.parentNode.insertBefore(el, canvas);                         // footage < back line < car
      back[n] = el;
    });
  }
  function measureFace() {                                              // where the baseline sits in a line box of height 1em
    var b = back.ferrari; if (!b) return;
    var keep = b.style.fontSize;
    b.style.fontSize = '100px';
    var probe = doc.createElement('span');
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    b.appendChild(probe);
    baseRatio = (probe.getBoundingClientRect().top - b.getBoundingClientRect().top) / 100;
    probe.remove();
    b.style.fontSize = keep;
  }
  /* Place the pair. The thin line starts on the headline's left edge and runs across to the car,
     sized so that car's roof lands ALONG of the way down it, its baseline tied to the roof; the
     headline sits directly on top of it. If the window cannot hold both under the header, the
     pair is scaled down together. */
  function place() {
    if (!live || !DESKTOP.matches || !back.ferrari) return;
    var m = mapper();
    root.style.setProperty('--pair', '1');
    root.style.removeProperty('--section-pt');
    var left = titles.ferrari.parentNode.getBoundingClientRect().left;
    var H = Math.max(titles.ferrari.querySelector('h1').offsetHeight, titles.porsche.querySelector('h1').offsetHeight);
    var header = doc.querySelector('header');
    var topMin = (header ? header.getBoundingClientRect().bottom : 0) + Math.min(24, Math.max(8, window.innerHeight * 0.02));
    var geo = {}, pair = 1;
    NAMES.forEach(function (n) {
      var b = back[n], line = b.firstChild;
      b.style.fontSize = '100px';
      var r = doc.createRange(); r.selectNodeContents(line);
      var em = r.getBoundingClientRect().width / 100;
      var roofX = m.x(GEO[n].roofX), roofY = m.y(GEO[n].roofY);
      var f = Math.max(24, Math.min((roofX - left) / (ALONG * em), (window.innerWidth - 2 * left) / em));
      var gap = Math.min(44, Math.max(18, 0.36 * f));            // room for the plate's own padding between headline and back line
      geo[n] = { f: f, roofY: roofY, gap: gap };
      pair = Math.min(pair, (roofY - topMin) / (0.5 * f + gap + H));
    });
    // a window too short to hold the pair between the header and the car: no back plane there,
    // the page keeps its plain headline and sub-line plate
    var flat = pair < 0.55;
    root.classList.toggle('car-depth-flat', flat);
    if (flat) { root.style.setProperty('--pair', '1'); NAMES.forEach(kern); return; }
    pair = Math.min(1, pair);
    root.style.setProperty('--pair', pair.toFixed(3));
    // both lines share one size and one baseline, so nothing jumps in height when the service changes
    var f = Math.min(geo.ferrari.f, geo.porsche.f) * pair;
    var roof = (geo.ferrari.roofY + geo.porsche.roofY) / 2, gap = Math.max(geo.ferrari.gap, geo.porsche.gap) * pair;
    var base = roof + 0.3 * capRatio * f;                              // baseline a little under the roof line
    var padX = Math.min(22, 0.3 * f), padTop = 0.2 * f, padBottom = 0.16 * f;
    NAMES.forEach(function (n) {
      var b = back[n];
      b.style.fontSize = f.toFixed(2) + 'px';
      b.style.left = left.toFixed(1) + 'px';
      b.style.top = (base - baseRatio * f).toFixed(1) + 'px';
      var r = doc.createRange(); r.selectNodeContents(b.firstChild);
      plateW[n] = r.getBoundingClientRect().width + 2 * padX;
    });
    plate.style.left = (left - padX).toFixed(1) + 'px';
    plate.style.top = (base - capRatio * f - padTop).toFixed(1) + 'px';
    plate.style.height = (capRatio * f + padTop + padBottom).toFixed(1) + 'px';
    if (!busy) plate.style.width = plateW[shown].toFixed(1) + 'px';
    var top = base - capRatio * f - padTop - gap - H * pair;
    root.style.setProperty('--section-pt', Math.round(Math.max(topMin, top)) + 'px');
    NAMES.forEach(kern);
  }

  /* glitch: clip steps and displaced bands, then perfectly still */
  var STEP = 'steps(1, end)', backGen = {};
  function kf(list) { return list.map(function (k) { return { offset: k[0], clipPath: k[1], transform: 'translateX(' + k[2] + 'em)', opacity: k[3], easing: STEP }; }); }
  function glitchIn(n, delay) {
    var b = back[n]; if (!b) return;
    var line = b.firstChild;
    backGen[n] = (backGen[n] || 0) + 1;
    line.getAnimations().forEach(function (x) { x.cancel(); });
    b.classList.add('is-on');
    line.animate(kf([
      [0, 'inset(0 0 100% 0)', 0, 0], [0.06, 'inset(40% 0 42% 0)', -0.06, 1], [0.14, 'inset(8% 0 64% 0)', 0.09, 1],
      [0.22, 'inset(56% 0 10% 0)', -0.035, 1], [0.32, 'inset(0 0 46% 0)', 0.045, 1], [0.42, 'inset(20% 0 0 0)', -0.015, 1],
      [0.54, 'inset(-10% 0 -10% 0)', 0.012, 1], [0.66, 'inset(-10% 0 -10% 0)', 0, 1], [1, 'inset(-10% 0 -10% 0)', 0, 1]
    ]), { duration: 520, delay: delay, fill: 'backwards' });
  }
  function glitchOut(n) {
    var b = back[n]; if (!b) return;
    var line = b.firstChild, gen = backGen[n] || 0;
    line.getAnimations().forEach(function (x) { x.cancel(); });
    line.animate(kf([
      [0, 'inset(-10% 0 -10% 0)', 0, 1], [0.3, 'inset(36% 0 30% 0)', 0.08, 1], [0.62, 'inset(70% 0 8% 0)', -0.05, 1], [1, 'inset(0 0 100% 0)', 0, 0]
    ]), { duration: 140, fill: 'forwards' }).onfinish = function () {
      if (backGen[n] === gen) b.classList.remove('is-on');          // stays off unless it was asked back meanwhile
      line.getAnimations().forEach(function (x) { x.cancel(); });
    };
  }

  /* the plate travels with the text: it retracts to its left edge as the old line goes,
     and runs out to the new line's length as that one arrives */
  function plateOut() {
    if (!plate) return;
    plateGen++;
    plate.getAnimations().forEach(function (x) { x.cancel(); });
    plate.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: 200, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' });
  }
  function plateIn(n, delay) {
    if (!plate) return;
    var gen = ++plateGen;
    setTimeout(function () {
      if (gen !== plateGen) return;
      plate.getAnimations().forEach(function (x) { x.cancel(); });
      plate.style.width = (plateW[n] || 0).toFixed(1) + 'px';
      plate.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 460, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'backwards' });
    }, Math.max(0, delay));
    if (delay > 0) {                                           // hold it shut until then
      plate.getAnimations().forEach(function (x) { x.cancel(); });
      plate.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(0)' }], { duration: delay + 30, fill: 'forwards' });
    }
  }
  function plateRest(n) {
    if (!plate) return;
    plateGen++;
    plate.getAnimations().forEach(function (x) { x.cancel(); });
    plate.style.width = (plateW[n] || 0).toFixed(1) + 'px';
  }

  /* ---------- the headline: letters hammered in ---------- */
  function glyphs(n) { return Array.prototype.slice.call(titles[n].querySelectorAll('h1 .gl')); }
  function split(n) {
    var h = titles[n].querySelector('h1');
    if (!h || h.dataset.split) return;
    var text = h.textContent.replace(/\s+/g, ' ').trim();
    h.dataset.split = text; h.setAttribute('aria-label', text);
    var box = doc.createElement('span'); box.setAttribute('aria-hidden', 'true');
    text.split(' ').forEach(function (word, i) {
      if (i) box.appendChild(doc.createTextNode(' '));
      var wd = doc.createElement('span'); wd.className = 'wd'; wd.dataset.word = word;
      for (var j = 0; j < word.length; j++) {
        var c = doc.createElement('span'), g = doc.createElement('span');
        c.className = 'ch'; g.className = 'gl'; g.textContent = word[j]; c.appendChild(g); wd.appendChild(c);
      }
      box.appendChild(wd);
    });
    h.textContent = ''; h.appendChild(box);
  }
  /* put every letter back on the exact spot the unsplit word gave it: the face keeps its kerning */
  function kern(n) {
    Array.prototype.forEach.call(titles[n].querySelectorAll('h1 .wd'), function (wd) {
      var word = wd.dataset.word, fs = parseFloat(getComputedStyle(wd).fontSize) || 1;
      var ref = doc.createElement('span');
      ref.textContent = word; ref.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;pointer-events:none';
      wd.appendChild(ref);
      var base = ref.getBoundingClientRect().left, tn = ref.firstChild, r = doc.createRange(), nat = [];
      for (var i = 0; i < word.length; i++) { r.setStart(tn, i); r.setEnd(tn, i + 1); nat.push(r.getBoundingClientRect().left - base); }
      ref.remove();
      var cs = wd.querySelectorAll('.ch'), origin = wd.getBoundingClientRect().left;
      Array.prototype.forEach.call(cs, function (c) { c.style.left = '0'; });
      Array.prototype.forEach.call(cs, function (c, k) { c.style.left = ((nat[k] - (c.getBoundingClientRect().left - origin)) / fs).toFixed(4) + 'em'; });
    });
  }
  /* THE HEADLINE FOLLOWS THE CAR. It leaves the way the car leaves — pulled up and out
     through the top — and arrives the way the car arrives: each line falls from above the
     window, stretched by its speed, the lower line first and the upper one onto it, a beat
     after the car has hit the floor; each lands, squats and settles. */
  function words(n) { return Array.prototype.slice.call(titles[n].querySelectorAll('h1 .wd')); }
  function lineGroups(n) {                                   // words grouped into the lines the browser has set
    var rows = [], tops = [];
    words(n).forEach(function (w) {
      var t = Math.round(w.getBoundingClientRect().top), i = -1;
      for (var k = 0; k < tops.length; k++) if (Math.abs(tops[k] - t) < 6) i = k;
      if (i < 0) { tops.push(t); rows.push([]); i = rows.length - 1; }
      rows[i].push(w);
    });
    return rows;
  }
  function dropIn(n, land) {
    var rows = lineGroups(n), last = rows.length - 1, FALL = 300, SETTLE = 280;
    rows.forEach(function (row, i) {
      var landAt = land + (last - i) * 85;                     // bottom line first, the one above lands on it
      row.forEach(function (w) {
        w.style.visibility = 'visible';                        // explicit: see settle()
        var r = w.getBoundingClientRect(), D = r.bottom + 60, dur = FALL + SETTLE, o = FALL / dur;
        w.getAnimations().forEach(function (x) { x.cancel(); });
        w.animate([
          { transform: 'translateY(' + (-D) + 'px) scaleY(1.45)', easing: 'cubic-bezier(.55,0,.95,.62)' },
          { transform: 'translateY(0) scaleY(1)', offset: o, easing: 'cubic-bezier(.2,.8,.4,1)' },
          { transform: 'translateY(0) scaleY(.88)', offset: o + (1 - o) * 0.22, easing: 'cubic-bezier(.4,0,.6,1)' },
          { transform: 'translateY(0) scaleY(1.035)', offset: o + (1 - o) * 0.58, easing: 'cubic-bezier(.4,0,.6,1)' },
          { transform: 'none' }
        ], { duration: dur, delay: Math.max(0, landAt - FALL), fill: 'backwards' });
      });
    });
  }
  /* THE OLD HEADLINE GOES TO DUST. Its letters are sampled into points exactly where they
     stand; the points let go in a ragged sweep, drift downwind and thin out. The letters
     themselves are hidden the moment the points take over, so nothing is seen twice. */
  var pcv = null, pctx = null, bursts = [], praf = 0, pdpr = 1;
  function dissolve(n, ws) {                                 // ws: the words of one line (or the whole headline)
    var h = titles[n].querySelector('h1'); ws = ws || words(n);
    if (!h || !ws.length) return;
    var hb = h.getBoundingClientRect(), fs = parseFloat(getComputedStyle(h).fontSize) || 60;
    var W = Math.ceil(hb.width) + 8, Hh = Math.ceil(hb.height) + 8;
    var off = doc.createElement('canvas'); off.width = W; off.height = Hh;
    var c = off.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
    c.font = '900 ' + fs + 'px "Zalando Sans Expanded", system-ui, sans-serif';
    ws.forEach(function (w) {
      var probe = doc.createElement('span');
      probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      w.appendChild(probe);
      var by = probe.getBoundingClientRect().top - hb.top;      // this word's baseline
      probe.remove();
      Array.prototype.forEach.call(w.querySelectorAll('.gl'), function (g) {
        c.fillText(g.textContent.toUpperCase(), g.getBoundingClientRect().left - hb.left, by);
      });
    });
    var data = c.getImageData(0, 0, W, Hh).data, step = fs > 84 ? 4 : 3, parts = [];
    var bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
    ws.forEach(function (w) { var r = w.getBoundingClientRect(); bx0 = Math.min(bx0, r.left); bx1 = Math.max(bx1, r.right); by0 = Math.min(by0, r.top); by1 = Math.max(by1, r.bottom); });
    var cx0 = (bx0 + bx1) / 2 - hb.left, cy0 = (by0 + by1) / 2 - hb.top;   // the struck line's own middle
    var cell = Math.max(26, fs * 0.55), clumps = {};
    for (var y = 0; y < Hh; y += step) {
      for (var x = 0; x < W; x += step) {
        if (data[(y * W + x) * 4 + 3] < 110) continue;
        // the headline bursts unevenly: it lets go in clumps, each point flies its own way —
        // mostly outward from the middle of the line, a few thrown far, most staying close
        var key = Math.floor(x / cell) + ':' + Math.floor(y / cell);
        var cl = clumps[key] || (clumps[key] = { t: Math.random() * 0.09, a: Math.random() * 6.283, k: 0.35 + Math.random() * 1.2 });
        var out = Math.atan2((y - cy0) * 2.2, x - cx0);          // outward direction (the line is wide and flat)
        var r = Math.random(), ang = out + (Math.random() - 0.5) * 2.6 + (r < 0.28 ? cl.a : 0);
        var sp = (60 + 760 * Math.pow(Math.random(), 2.4)) * cl.k;
        parts.push({
          x: hb.left + x, y: hb.top + y,
          t0: cl.t + 0.05 * Math.random(),                        // it is struck: everything lets go almost at once
          vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp * 0.82,
          drag: 1.6 + 2.6 * Math.random(),                       // each slows down at its own rate
          g: 40 + 190 * Math.random(),                           // and sinks a little, unevenly
          life: 0.38 + 0.85 * Math.pow(Math.random(), 1.4),
          s: (step - 0.4) * (Math.random() < 0.12 ? 1.7 : 0.75 + 0.5 * Math.random()),
          ph: Math.random() * 6.283
        });
      }
    }
    ws.forEach(function (w) {                                   // the points are the headline now
      w.getAnimations().forEach(function (x) { x.cancel(); });
      // hidden with a plain style, not a held animation: a cancelled opacity animation can leave
      // the composited layer invisible in Chrome even though the computed style says otherwise
      w.style.visibility = 'hidden';
    });
    bursts.push({ parts: parts, t0: performance.now() });
    if (!pcv) {
      pcv = doc.createElement('canvas'); pcv.className = 'car-points'; pcv.setAttribute('aria-hidden', 'true');
      doc.body.appendChild(pcv);
      pdpr = Math.min(window.devicePixelRatio || 1, 1.5);
      pcv.width = Math.round(window.innerWidth * pdpr); pcv.height = Math.round(window.innerHeight * pdpr);
      pctx = pcv.getContext('2d');
    }
    if (!praf) praf = requestAnimationFrame(points);
  }
  function points(now) {
    pctx.setTransform(pdpr, 0, 0, pdpr, 0, 0);
    pctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    pctx.fillStyle = '#fff';
    bursts = bursts.filter(function (b) {
      var t = (now - b.t0) / 1000, alive = false, P = b.parts;
      for (var i = 0; i < P.length; i++) {
        var q = P[i], a = t - q.t0;
        if (a < 0) { pctx.globalAlpha = 1; pctx.fillRect(q.x, q.y, q.s, q.s); alive = true; continue; }
        if (a >= q.life) continue;
        var k = a / q.life, sz = q.s * (1 - 0.55 * k);
        pctx.globalAlpha = (1 - k) * (1 - k);
        var d = (1 - Math.exp(-q.drag * a)) / q.drag;            // distance under drag
        pctx.fillRect(q.x + q.vx * d + 9 * Math.sin(q.ph + a * 6) * k, q.y + q.vy * d + q.g * a * a + 7 * Math.cos(q.ph * 1.7 + a * 5) * k, sz, sz);
        alive = true;
      }
      return alive;
    });
    if (bursts.length) { praf = requestAnimationFrame(points); return; }
    praf = 0;
    if (pcv) { pcv.remove(); pcv = null; pctx = null; }
  }
  function liftOut(n, start) {
    lineGroups(n).forEach(function (row, i) {
      row.forEach(function (w) {
        var r = w.getBoundingClientRect(), D = r.bottom + 60;
        w.getAnimations().forEach(function (x) { x.cancel(); });
        w.animate([
          { transform: 'translateY(0) scaleY(1)', easing: 'cubic-bezier(.6,0,.95,.5)' },
          { transform: 'translateY(' + (-D) + 'px) scaleY(1.4)' }
        ], { duration: 250, delay: start + i * 55, fill: 'both' });   // upper line goes first
      });
    });
  }
  function hammerIn(n, start, impact) {
    var gs = glyphs(n), N = gs.length, HIT = 150;
    var step = Math.max(14, Math.min(30, (impact - start - 40) / Math.max(1, N - 1)));
    var first = Math.max(start - HIT * 0.4, impact - HIT - step * (N - 1));
    gs.forEach(function (el, i) {
      el.getAnimations().forEach(function (x) { x.cancel(); });
      el.animate([
        { opacity: 0, transform: 'translateY(-0.22em) scale(1.7)', easing: 'cubic-bezier(.6,0,.95,.5)' },
        { opacity: 1, transform: 'translateY(0.035em) scale(.93)', offset: 0.5, easing: 'cubic-bezier(.2,.8,.3,1)' },
        { opacity: 1, transform: 'translateY(-0.012em) scale(1.025)', offset: 0.74, easing: 'cubic-bezier(.4,0,.6,1)' },
        { opacity: 1, transform: 'none' }
      ], { duration: HIT * 2, delay: Math.max(0, first + i * step), fill: 'backwards' });
    });
  }
  function tearOut(n, within) {
    var gs = glyphs(n), N = gs.length, step = Math.min(9, (within - 150) / Math.max(1, N));
    gs.forEach(function (el, i) {
      el.getAnimations().forEach(function (x) { x.cancel(); });
      el.animate([
        { opacity: 1, transform: 'none', easing: 'cubic-bezier(.5,0,.9,.4)' },
        { opacity: 0, transform: 'translateY(-0.16em) scale(1.32)' }
      ], { duration: 130, delay: (N - 1 - i) * step, fill: 'both' });
    });
  }

  /* ---------- dust off the floor at the landing ---------- */
  var dustLayer = null;
  function dust(n) {
    if (REDUCED.matches || !live || !DESKTOP.matches) return;
    var m = mapper(), g = GEO[n], cx = m.x(g.cx), ground = m.y(g.ground), W = g.w * m.k, N = 24;
    if (!dustLayer) { dustLayer = doc.createElement('div'); dustLayer.className = 'car-dust'; dustLayer.setAttribute('aria-hidden', 'true'); host.parentNode.insertBefore(dustLayer, host); }
    for (var i = 0; i < N; i++) {
      var side = i % 2 ? 1 : -1, r1 = Math.random(), r2 = Math.random(), r3 = Math.random();
      var core = i >= N - 4;                                  // a few stay under the car, the rest are thrown outwards
      var size = W * (core ? 0.46 + r1 * 0.2 : 0.28 + r1 * 0.34);
      var x0 = cx + side * W * (core ? r2 * 0.22 : 0.26 + r2 * 0.24) - size / 2;
      var y0 = ground - size * (0.3 + r3 * 0.1);
      var dx = side * W * (core ? 0.06 + r2 * 0.12 : 0.4 + r2 * 0.7), dy = -size * (0.12 + r3 * 0.5);
      var peak = (core ? 0.34 : 0.52) + r1 * 0.2;
      var pf = doc.createElement('i'); pf.className = 'car-dust-p';
      pf.style.width = size + 'px'; pf.style.height = size * 0.56 + 'px';
      dustLayer.appendChild(pf);
      pf.animate([
        { opacity: 0, transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(.3,.4)', easing: 'cubic-bezier(.1,.7,.2,1)' },
        { opacity: peak, transform: 'translate(' + (x0 + dx * 0.5) + 'px,' + (y0 + dy * 0.35) + 'px) scale(1,.9)', offset: 0.2, easing: 'cubic-bezier(.2,.5,.4,1)' },
        { opacity: 0, transform: 'translate(' + (x0 + dx) + 'px,' + (y0 + dy) + 'px) scale(1.9,1.45)' }
      ], { duration: 1250 + r2 * 750, delay: r3 * 70, fill: 'both' }).onfinish = (function (el) { return function () { el.remove(); }; })(pf);
    }
  }

  /* the floor takes the hit: the service blocks under the car are knocked down a few
     pixels on the landing frame and ring back to rest */
  var lower = doc.querySelector('.banner-section .banner-bottom');
  function jolt() {
    if (!lower || REDUCED.matches || !DESKTOP.matches) return;
    lower.getAnimations().forEach(function (x) { x.cancel(); });
    lower.animate([
      { transform: 'translateY(0)', easing: 'cubic-bezier(.2,.9,.3,1)' },
      { transform: 'translateY(8px)', offset: 0.16, easing: 'cubic-bezier(.4,0,.6,1)' },
      { transform: 'translateY(-3px)', offset: 0.46, easing: 'cubic-bezier(.4,0,.6,1)' },
      { transform: 'translateY(1.2px)', offset: 0.72, easing: 'cubic-bezier(.4,0,.6,1)' },
      { transform: 'translateY(0)' }
    ], { duration: 460 });
  }

  /* SERVICE SELECTION. The diagonal divider is a lever with two rest positions: it glides to
     the side of the service that is NOT chosen and stays there, giving the chosen one the room
     (CSS, keyed to html[data-car]). The chosen service's text is opened by a slanted cut at the
     divider's own 29 degrees, and its number, title, text and link arrive from the divider's side. */
  var serviceRow = doc.querySelector('.banner-section .banner-bottom > .row');
  function slice(to) {
    if (!serviceRow || REDUCED.matches || !DESKTOP.matches) return;
    var dir = to === 'porsche' ? 1 : -1;
    // the divider itself is moved by CSS (it glides to its other rest position, see override.css)

    var blk = blocks[to], W = blk.getBoundingClientRect().width;
    var h2 = blk.querySelector('h2'), para = blk.querySelector('p'), more = blk.querySelector('.see-more');
    [blk, h2, para, more].forEach(function (el) { if (el) el.getAnimations().forEach(function (x) { if (x.id === 'cut') x.cancel(); }); });
    function go(el, frames, opts, pseudo) {
      if (!el) return;
      opts.fill = 'backwards'; if (pseudo) opts.pseudoElement = pseudo;
      try { var an = el.animate(frames, opts); an.id = 'cut'; return an; } catch (e) {}
    }
    var soft = 'cubic-bezier(.16,.84,.3,1)';

    // 1 · the chosen block is opened by a slanted cut, from the divider's side to the far side
    go(blk, dir > 0
      ? [{ clipPath: 'polygon(-6% -14%, -6% -14%, -26% 114%, -26% 114%)' }, { clipPath: 'polygon(-6% -14%, 134% -14%, 114% 114%, -26% 114%)' }]
      : [{ clipPath: 'polygon(126% -14%, 126% -14%, 106% 114%, 106% 114%)' }, { clipPath: 'polygon(-14% -14%, 126% -14%, 106% 114%, -34% 114%)' }],
      { duration: 520, delay: 150, easing: 'cubic-bezier(.3,.7,.2,1)' });

    // 2 · what the cut uncovers is still travelling: number first, then title, text, link
    go(h2, [{ transform: 'translateY(70%) scale(1.9)', opacity: 0 }, { transform: 'translateY(-10%) scale(1.15)', opacity: 1, offset: 0.6 }, { transform: 'none', opacity: 1 }],
      { duration: 560, delay: 170, easing: soft }, '::before');
    go(h2, [{ transform: 'translateX(' + (-dir * 64) + 'px) skewX(-10deg)' }, { transform: 'translateX(' + (dir * 7) + 'px) skewX(1.5deg)', offset: 0.68 }, { transform: 'none' }],
      { duration: 600, delay: 150, easing: soft });
    go(para, [{ transform: 'translateX(' + (-dir * 84) + 'px)', opacity: 0 }, { transform: 'translateX(' + (dir * 5) + 'px)', opacity: 1, offset: 0.72 }, { transform: 'none', opacity: 1 }],
      { duration: 680, delay: 230, easing: soft });
    go(more, [{ transform: 'translateX(' + (-dir * 110) + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: 620, delay: 330, easing: soft });
  }

  /* ---------- switching ---------- */
  function settle(to) {
    shown = to; busy = false; entered = true;
    NAMES.forEach(function (n) {
      // The headline on screen states its visibility on every word instead of inheriting it from
      // its block. Chrome was seen leaving the inherited value stale ("hidden") on these spans after
      // the block switched back to visible, with nothing in the DOM, the style attribute or the
      // animation list to show for it — the headline was laid out and simply not painted.
      words(n).forEach(function (w) { w.style.visibility = n === to ? 'visible' : ''; });                               // one headline, one back line at rest, whatever happened on the way
      titles[n].classList.toggle('is-on', n === to);
      titles[n].classList.remove('is-arriving');
      if (back[n] && n !== to && n !== wanted) back[n].classList.remove('is-on');
      if (n !== to) words(n).concat(glyphs(n)).forEach(function (el) { el.getAnimations().forEach(function (x) { x.cancel(); }); });
    });
    if (back[to] && to === wanted) back[to].classList.add('is-on');
    words(to).concat(glyphs(to)).forEach(function (el) { el.getAnimations().forEach(function (x) { if (x.playState !== 'running') x.cancel(); }); });
    void titles[to].offsetHeight;                              // flush: the resting headline is laid out and painted now
    requestAnimationFrame(function () {                        // and once more a frame later, in case a late style pass undid it
      if (shown === to && !busy) words(to).forEach(function (w) { w.style.visibility = 'visible'; });
    });
    plateRest(to);
    if (live) draw('plain', shown, shown, 1);
    run();                                                     // the pointer may have moved on meanwhile
  }
  function run() {
    if (busy || !entered || wanted === shown) return;
    var from = shown, to = wanted, desk = DESKTOP.matches;
    busy = true;
    root.dataset.car = to;
    if (REDUCED.matches || !desk || !live) {
      titles[from].classList.remove('is-on'); titles[to].classList.add('is-on');
      if (back[from]) back[from].classList.remove('is-on');
      if (back[to]) back[to].classList.add('is-on');
      plateRest(to);
      if (!live || !desk) { settle(to); return; }
      clip('plain', from, to, 0, REDUCED_MS, null, function () { settle(to); });
      return;
    }
    var liftEnd = MS * 0.27, impact = MS * IMPACT;
    slice(to);
    glitchOut(from);
    plateOut(); plateIn(to, impact - 220);
    titles[to].classList.add('is-arriving');                   // on screen, its letters still held invisible until they strike
    // The new headline falls in from above and SMASHES the old one: each old line stands, solid,
    // until the line coming down reaches it, and bursts on that frame.
    var land = impact - 70, rowsOut = lineGroups(from), lastIn = lineGroups(to).length - 1;
    dropIn(to, land);
    rowsOut.forEach(function (row, i) {
      var hitAt = land + (lastIn - Math.min(i, lastIn)) * 85 - 26;     // just as the falling line arrives
      setTimeout(function () { if (busy && shown === from) dissolve(from, row); }, Math.max(0, hitAt));
    });
    glitchIn(to, impact - 140);
    clip('drop', from, to, 0, MS, function () { dust(to); jolt(); }, function () { settle(to); });
  }
  function ask(name, delay) {
    clearTimeout(intent);
    if (name === wanted && (busy || name === shown)) return;
    intent = setTimeout(function () { wanted = name; run(); }, delay || 0);
  }

  /* ---------- first load: the environment is already there; then the vehicle and the type ---------- */
  function intro() {
    titles.ferrari.classList.add('is-on');
    if (back.ferrari) back.ferrari.classList.add('is-on');
    if (REDUCED.matches || !DESKTOP.matches || !live) { entered = true; rest(); return; }
    var start = 140, ms = 820, p0 = 0.30;                      // the car is already falling when its clock starts
    var impact = start + ms * (IMPACT - p0) / (1 - p0);
    resize(); draw('plain', 'none', 'none', 1);
    dropIn('ferrari', impact + 90);
    glitchIn('ferrari', impact - 140);
    plateIn('ferrari', Math.max(1, impact - 220));
    busy = true;
    setTimeout(function () {
      clip('drop', 'none', 'ferrari', p0, ms, function () { dust('ferrari'); jolt(); }, function () { settle('ferrari'); });
    }, start);
  }

  function wire() {
    NAMES.forEach(function (name) {
      var b = blocks[name];
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') ask(name, HOVER_INTENT_MS); });
      b.addEventListener('pointerleave', function () { clearTimeout(intent); });
      b.addEventListener('click', function () { ask(name); });
      b.addEventListener('focusin', function () { ask(name); });
    });
    var rz = 0;
    window.addEventListener('resize', function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(function () { place(); if (!busy) rest(); }); });
    root.classList.add('car-fx-ready');
    if (live) {
      buildBack(); measureFace();
      NAMES.forEach(split);
      root.classList.add('car-depth');
      place();
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { measureFace(); place(); });
    }
    window.__carFx = {
      frame: function (prog, from, to, p) { resize(); draw(prog, from, to, p); },
      state: function () { return { shown: shown, wanted: wanted, busy: busy, entered: entered, gl: live, stats: stats }; }
    };
    intro();
  }

  function ready() {
    if (live) {
      host.parentNode.insertBefore(canvas, host);
      root.classList.add('car-fx-on');
      canvas.addEventListener('webglcontextlost', function (e) {
        e.preventDefault(); cancelAnimationFrame(raf); busy = false; live = false; entered = true;
        root.classList.remove('car-fx-on', 'car-depth');       // the static image and the plain sub-line take over again
      });
    }
    wire();
  }
  if (!glOK) { console.warn('[car-fx] WebGL unavailable: the car is the static image'); live = false; ready(); return; }
  var gave = false;
  var giveUp = setTimeout(function () { gave = true; live = false; ready(); }, 1500);   // never hold the page for a texture
  Promise.all([load('ferrari'), load('porsche')]).then(function () {
    if (gave) return; clearTimeout(giveUp); ready();
  }).catch(function (err) {
    if (gave) return; clearTimeout(giveUp);
    console.warn('[car-fx] ' + err.message + ': the car is the static image'); live = false; ready();
  });
})();
