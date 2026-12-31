/* Czinger Miami, slide 02 of the site's hero, live (Alex, 2026-12-30: "dlja hero i dlja featured ... slider #2 animated").
   The fragment shader is AAN's own, ported unchanged from the site build (PRESTIGE/_____CZINGER PRESTIGE/js/home_v2.js,
   heroDistort: the band displacement, the chromatic split, the x-ray windows over the car box, CALM 2.4 s / WAVE 1.4 s).
   One addition: uSz / uOff, the photograph's box given by the page (cover on the case and the card, as the site; on a phone the
   car box uv x .19-.80 spans the screen width), so the skeleton stays registered in every fit (it shares the uv). Nothing else
   is added (Alex, 2026-12-30: the hero is the site's own slide 02, nothing over it).
   Used by czinger-miami.html (the opening) and the portfolio's featured card. Runs only while on screen and while
   the tab is visible; never constructed under reduced motion (the callers show the still). */
(function () {
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision highp float;\n' +
    'uniform sampler2D uImg,uMask,uSkel;uniform vec2 uRes,uSz,uOff;uniform float uT,uAmp,uXAmp;\n' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n' +
    'float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}\n' +
    'void main(){\n' +
    '  vec2 fc=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);\n' +
    '  vec2 uv=(fc-uOff)/uSz;\n' +
    /* ---- the site's shader, unchanged ---- */
    '  float tq=floor(uT*12.);\n' +
    '  vec2 box0=vec2(.19,.49),box1=vec2(.80,.73);\n' +
    '  float inBox=step(box0.x,uv.x)*step(uv.x,box1.x)*step(box0.y,uv.y)*step(uv.y,box1.y);\n' +
    '  float rows=mix(14.,34.,h(vec2(tq,1.7)));\n' +
    '  float band=floor((uv.y-box0.y)/(box1.y-box0.y)*rows);\n' +
    '  float cols=mix(2.,7.,h(vec2(band,tq)));\n' +
    '  float col=floor((uv.x-box0.x)/(box1.x-box0.x)*cols);\n' +
    '  float pick=h3(vec3(band,col,tq));\n' +
    '  float on=step(1.-.42*uAmp,pick)*inBox;\n' +
    '  float dx=(h3(vec3(band,col,tq+.37))-.5)*.16*uAmp*on;\n' +
    '  vec2 suv=uv+vec2(dx,0.);\n' +
    '  float tx=floor(uT*4.);\n' +
    '  float rowsX=mix(4.,7.,h(vec2(tx,9.3)));\n' +
    '  float bX=floor((uv.y-box0.y)/(box1.y-box0.y)*rowsX);\n' +
    '  float cX=floor((uv.x-box0.x)/(box1.x-box0.x)*mix(2.,4.,h(vec2(bX,tx))));\n' +
    '  float m=texture2D(uMask,uv).r;\n' +
    '  float xr=step(1.-.5*uXAmp,h3(vec3(bX,cX,tx+5.1)))*inBox;\n' +
    '  suv=mix(suv,uv,xr);\n' +
    '  float ca=.004*on*uAmp*(1.-xr);\n' +
    '  vec3 c=vec3(texture2D(uImg,suv+vec2(ca,0.)).r,texture2D(uImg,suv).g,texture2D(uImg,suv-vec2(ca,0.)).b);\n' +
    '  vec4 sk=texture2D(uSkel,uv);\n' +
    '  vec3 xc=mix(mix(c,c*.28,m),sk.rgb*1.1,sk.a);\n' +
    '  vec3 o=mix(c,xc,xr);\n' +
    '  gl_FragColor=vec4(o,1.);\n' +
    '}';
  var CALM = 2.4, WAVE = 1.4, XT = 0.6;

  /* the site's own amplitude curves (heroDistort.frame), for a cycle time t */
  function amps(t) {
    if (t < 0) return [0, 0];
    var ph = t % (CALM + WAVE), a = ph < CALM ? 0 : Math.pow(Math.sin(Math.PI * (ph - CALM) / WAVE), 2), p = ph - CALM;
    var xa = p >= 0 ? (p < WAVE / 2 ? a : 1) : (t > CALM + WAVE && ph < XT ? 1 - ph / XT : 0);
    return [a, Math.max(a, xa)];
  }
  function load(src) { return new Promise(function (res, rej) { var i = new Image(); i.decoding = 'async'; i.onload = function () { res(i); }; i.onerror = rej; i.src = src; }); }

  /* opts: base (folder of the hero files), box() (the photograph's box in CSS px, wins), fit ('cover' | 'phone' | fn), ky / cy / minTop (framing), dpr cap, onReady(), t (fixed cycle time, for a poster) */
  window.CzHero = function (cv, opts) {
    opts = opts || {};
    var gl = cv.getContext('webgl', { premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: !!opts.keep });
    if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['uImg', 'uMask', 'uSkel', 'uRes', 'uSz', 'uOff', 'uT', 'uAmp', 'uXAmp'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    function tex(unit, im) {
      var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    }
    var D = 1, Wp = 0, Hp = 0, st = {};
    function fit() {
      D = Math.min(window.devicePixelRatio || 1, opts.dpr || 2);
      var r = cv.getBoundingClientRect(); Wp = Math.max(1, Math.round(r.width * D)); Hp = Math.max(1, Math.round(r.height * D));
      cv.width = Wp; cv.height = Hp; gl.viewport(0, 0, Wp, Hp);
      var sz, off;
      var bx = opts.box && opts.box();                                              // the page's own box for the photograph, CSS px [x, y, w, h]
      if (bx) { sz = [bx[2] * D, bx[3] * D]; off = [bx[0] * D, bx[1] * D]; }
      else if ((typeof opts.fit === 'function' ? opts.fit() : opts.fit) === 'phone') {  // the car box spans 94 % of the width, the car's centre at 44 % of the height
        var sx = Wp * .94 / .61; sz = [sx, sx * .75]; off = [Wp * .5 - .495 * sz[0], Hp * (opts.cy || .44) - .61 * sz[1]];
      } else { var s = Math.max(Wp / 2400, Hp / 1800); sz = [2400 * s, 1800 * s]; off = [(Wp - sz[0]) * .5, (Hp - sz[1]) * (opts.ky != null ? opts.ky : .55)];
        if (opts.minTop) off[1] = Math.max(off[1], opts.minTop() * D - .45 * sz[1]); }   // the car's top (uv y .45) never under the words
      api.box = { sz: sz, off: off, D: D };
      gl.uniform2f(U.uRes, Wp, Hp); gl.uniform2f(U.uSz, sz[0], sz[1]); gl.uniform2f(U.uOff, off[0], off[1]);
    }
    var on = false, raf = 0, ready = false, T0 = 0, vis = true;
    function draw(now) {
      var e = (now - T0) / 1000, t = opts.t != null ? opts.t : (opts.cycle ? opts.cycle(e) : e), a = amps(t);
      gl.uniform1f(U.uT, Math.max(0, t)); gl.uniform1f(U.uAmp, opts.t != null ? 1 : a[0]); gl.uniform1f(U.uXAmp, opts.t != null ? 1 : a[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    function loop(now) { draw(now); if (on) raf = requestAnimationFrame(loop); }
    function run() { var want = ready && vis && !document.hidden; if (want && !on) { on = true; raf = requestAnimationFrame(loop); } else if (!want && on) { on = false; cancelAnimationFrame(raf); } }
    var api = { refit: function () { if (ready) fit(); }, st: st, box: null, gl: gl, W: function () { return Wp / D; }, H: function () { return Hp / D; } };
    var base = opts.base || '';
    var big = (cv.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2)) > 1700;
    Promise.all([load(base + (big ? 'hero-desktop-2400.webp' : 'hero-desktop-1600.webp')), load(base + 'hero-distort-mask.png'), load(base + 'hero-skeleton.webp')]).then(function (im) {
      tex(0, im[0]); tex(1, im[1]); tex(2, im[2]);
      gl.uniform1i(U.uImg, 0); gl.uniform1i(U.uMask, 1); gl.uniform1i(U.uSkel, 2);
      fit(); ready = true; T0 = performance.now();
      addEventListener('resize', function () { fit(); if (!on && ready) draw(performance.now()); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; run(); }).observe(cv);
      document.addEventListener('visibilitychange', run);
      draw(T0); run(); if (opts.onReady) opts.onReady(api);
    }).catch(function () { if (opts.onFail) opts.onFail(); });
    return api;
  };
})();
