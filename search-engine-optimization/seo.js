/* All Auto Network — service 02. The scenes step exactly as on service 01 (wheel, keys, swipe, arrows).
   The portrait is drawn by a small WebGL shader: rows of it are pushed sideways and split into colour
   fringes, more the further they are from the gold band; inside the band the picture is whole and in
   its own colours. The band follows the pointer and rests at a different height in each scene.
   No WebGL, or reduced motion: the picture stands still and nothing is hidden. */
(function () {
  'use strict';
  var dx = document.querySelector('.dx');
  var win = document.querySelector('.sx-win');
  var img = win.querySelector('img');
  var facts = Array.prototype.slice.call(document.querySelectorAll('.dx-facts li'));
  var num = document.querySelector('.dx-num b');
  var steps = Array.prototype.slice.call(document.querySelectorAll('.dx-step'));
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 992px)');
  var REST = [0.44, 0.66, 0.24];              // where the band rests in each scene, as a share of the portrait's height
  var scene = 0, last = facts.length - 1, lock = 0;
  var by = REST[0], target = REST[0], hover = false, pulse = 0;
  var src = null, dirty = false, fixed = false;          // a live picture drawn elsewhere (grid.js) in place of the still

  function go(n) {
    n = Math.max(0, Math.min(last, n));
    if (n === scene) return;
    scene = n;
    dx.setAttribute('data-scene', String(n));
    facts.forEach(function (li, i) { li.classList.toggle('is-on', i === n); });
    num.textContent = ('0' + (n + 1)).slice(-2);
    steps[0].disabled = n === 0;
    steps[1].disabled = n === last;
    hover = false; if (!fixed) target = REST[n];
    if (calm.matches) { by = target; draw(0); } else { pulse = 1; wake(); }
  }
  function step(dir) {
    var now = Date.now();
    if (now < lock) return;
    if (scene + dir < 0 || scene + dir > last) return;
    lock = now + (calm.matches ? 250 : 1100);
    go(scene + dir);
  }
  window.addEventListener('wheel', function (e) {
    if (!wide.matches || Math.abs(e.deltaY) < 8) return;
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
  steps[0].disabled = true;
  var ty0 = null;
  window.addEventListener('touchstart', function (e) { ty0 = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (!wide.matches || ty0 === null) return;
    var d = ty0 - e.changedTouches[0].clientY; ty0 = null;
    if (Math.abs(d) > 50) step(d > 0 ? 1 : -1);
  }, { passive: true });
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  setTimeout(function () { document.documentElement.classList.remove('is-intro'); }, 3000);

  /* ---------- the portrait ---------- */
  var cv = document.createElement('canvas');
  var gl = null, prog, U = {}, ready = false, raf = 0, t0 = performance.now();
  try { gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); } catch (err) { gl = null; }

  var VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var FS = [
    'precision mediump float;',
    'uniform sampler2D uT;uniform float uIA,uCA,uBy,uBh,uTime,uPulse,uPx,uNoise,uCrt,uBulge;uniform vec3 uA,uB;uniform vec2 uSrc;varying vec2 v;',
    'float h(float n){return fract(sin(n*91.345)*47453.5453);}',
    'vec2 cover(vec2 p){',                                   // object-fit: cover, focal point a little above the middle
    '  if(uCA>uIA){p.y=(p.y-.38)*(uIA/uCA)+.38;}else{p.x=(p.x-.5)*(uCA/uIA)+.5;}',
    '  return p;}',
    'void main(){',
    '  vec2 q=v;vec2 cc=v-.5;float r2=dot(cc,cc);',
    '  if(uCrt>.5)q=.5+cc*(1.+.11*r2*uBulge);',                    // an old tube bulges a little
    '  float d=abs(q.y-uBy);',
    '  float inb=(1.-smoothstep(uBh*.5-uPx,uBh*.5+uPx,d))*(1.-uCrt);',   // 1 inside the band
    '  float far=smoothstep(uBh*.5,uBh*.5+.4,d);',
    '  float rows=mix(26.,74.,h(floor(q.y*6.)+2.));',        // slices of uneven height
    '  float r=floor(q.y*rows);',
    '  float t=floor(uTime*.55+h(r)*9.);',                   // each row changes at its own moment, slowly
    '  float off=(h(r*1.7+t*.31)-.5)*step(.42,h(r+3.+t*.07));',
    '  float keep=1.-uCrt*step(1.-25./max(uSrc.y,26.),q.y);float pk=mix(1.,.22,uCrt);float amp=((.012+.2*far)*uNoise+uPulse*.3*pk)*(1.-inb)*keep;',
    '  vec2 p=cover(q+vec2(off*amp,0.));',
    '  float sp=((.003+.016*far)*uNoise+uPulse*.03*pk*keep+uCrt*.0016)*(1.-inb);',
    '  vec3 c=vec3(texture2D(uT,p+vec2(sp,0.)).r,texture2D(uT,p).g,texture2D(uT,p-vec2(sp,0.)).b);',
    '  float l=dot(c,vec3(.299,.587,.114));',
    '  float k=smoothstep(.03,.7,l);',
    '  vec3 duo=mix(uA,uB,k);',                                // the field's two inks
    '  duo+=vec3(c.r-l,0.,c.b-l)*.9;',                        // the fringes keep their colour
    '  duo*=.84+.16*step(.5,fract(gl_FragCoord.y/3.));',      // a fine line screen
    '  vec3 own=texture2D(uT,cover(q)).rgb;',
    '  own=mix(vec3(dot(own,vec3(.299,.587,.114))),own,1.15)*1.06;',
    '  vec3 outc=mix(duo,own,inb);',
    '  if(uCrt>.5){',                                        // the old screen: the picture as it is, in rows, dimmer at the corners
    '    float row=fract(q.y*uSrc.y);',
    '    outc=c*(.62+.38*smoothstep(0.,.3,row)*smoothstep(1.,.7,row));',
    '    outc*=.93+.07*sin(q.x*uSrc.x*6.2832);',
    '    outc*=mix(1.14,1.3*(1.-.7*r2*r2*4.),uBulge);',
    '    outc+=vec3(.012,.014,.02);',                        // a tube is never quite black
    '    if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)outc=vec3(0.);',
    '  }',
    '  gl_FragColor=vec4(outc,1.);}'
  ].join('\n');

  function shader(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function init() {
    prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    ['uT', 'uIA', 'uCA', 'uBy', 'uBh', 'uTime', 'uPulse', 'uPx', 'uA', 'uB', 'uNoise', 'uCrt', 'uSrc', 'uBulge'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT || gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    // mirrored repeat needs a power-of-two picture in WebGL 1; fall back to the edge when it is not one
    if ((img.naturalWidth & (img.naturalWidth - 1)) || (img.naturalHeight & (img.naturalHeight - 1))) gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.uniform1f(U.uIA, img.naturalWidth / img.naturalHeight);
    var cs = getComputedStyle(dx);
    var ink = function (name, d) { var v = cs.getPropertyValue(name).split(',').map(Number); return v.length === 3 && v.every(isFinite) ? v : d; };
    gl.uniform3fv(U.uA, ink('--duo-a', [0.02, 0.03, 0.06])); gl.uniform3fv(U.uB, ink('--duo-b', [0.92, 0.94, 1]));
    win.appendChild(cv); win.classList.add('has-gl'); ready = true;
    size(); draw(0);
    if (!calm.matches) wake();
  }
  function size() {
    if (!ready) return;
    var r = win.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(2, Math.round(r.width * dpr)); cv.height = Math.max(2, Math.round(r.height * dpr));
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform1f(U.uCA, r.width / r.height);
    gl.uniform1f(U.uPx, 1.5 / Math.max(1, r.height));
    if (!raf) draw(0);
  }
  function draw(time) {
    dx.style.setProperty('--by', by.toFixed(4));
    if (!ready) return;
    if (src && dirty) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); gl.uniform1f(U.uIA, src.width / src.height); dirty = false;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);      // dots stay dots
      gl.uniform2f(U.uSrc, src.width, src.height);
    }
    gl.uniform1f(U.uCrt, fixed ? 1 : 0);
    gl.uniform1f(U.uBulge, document.documentElement.getAttribute('data-sx-var') === 'plain' ? 0.3 : 1);      // in the thin square frame the picture bulges only a little
    gl.uniform1f(U.uBy, by);
    gl.uniform1f(U.uBh, parseFloat(getComputedStyle(dx).getPropertyValue('--bh')) || 0.13);
    gl.uniform1f(U.uTime, time);
    gl.uniform1f(U.uPulse, pulse);
    gl.uniform1f(U.uNoise, fixed ? 0 : 1);      // the race is clean; it breaks up only on a pulse
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  function frame(now) {
    raf = 0;
    by += (target - by) * 0.09;
    pulse *= 0.9; if (pulse < 0.004) pulse = 0;
    draw((now - t0) / 1000);
    if (!calm.matches && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && !calm.matches) raf = requestAnimationFrame(frame); }

  if (gl) {
    var start = function () { try { init(); } catch (err) { ready = false; win.classList.remove('has-gl'); } };
    if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start);
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); ready = false; win.classList.remove('has-gl'); });
  }
  window.addEventListener('resize', size);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
  if (calm.addEventListener) calm.addEventListener('change', function () { if (calm.matches) { by = target = REST[scene]; pulse = 0; draw(0); } else wake(); });

  // the band follows the pointer; when the pointer leaves the window it goes back to the scene's own height
  window.addEventListener('pointermove', function (e) {
    if (calm.matches || !wide.matches || e.pointerType === 'touch' || fixed) return;      // in the game the band rides on the car
    var r = win.getBoundingClientRect();
    target = Math.max(0.09, Math.min(0.91, (e.clientY - r.top) / r.height));
    hover = true;
  });
  document.documentElement.addEventListener('pointerleave', function () { hover = false; target = REST[scene]; });

  dx.style.setProperty('--by', by.toFixed(4));
  // grid.js hands over its canvas here, and says when it has drawn a new frame
  window.__seo = {
    band: function (y) { target = Math.max(0.06, Math.min(0.94, y)); if (calm.matches || !wide.matches) by = target; },
    pulse: function (v) { if (!calm.matches) { pulse = Math.max(pulse, v); wake(); } },
    use: function (canvas, rest, lock) { src = canvas; dirty = true; fixed = !!lock; if (rest) { REST = rest; if (!hover) target = REST[scene]; if (calm.matches) by = target; } if (calm.matches) draw(0); else wake(); },
    dirty: function () { dirty = true; if (calm.matches || !raf) draw(performance.now() / 1000 - t0 / 1000); }
  };
  window.__detail = { go: go, state: function () { return scene; }, band: function () { return by; } };
})();
