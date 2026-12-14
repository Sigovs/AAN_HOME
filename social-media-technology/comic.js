/* All Auto Network — service 04. The scenes step exactly as on the other service pages (wheel, keys, swipe, arrows).
   The comic is one page of three rows, one row per scene (comic.css, index.html).

   A row plays each time its scene is entered, forward or back, and starts over each time it has played out for as
   long as its scene stands (again()); a clip marked data-loop loops by itself. Rows passed hold their last frame;
   rows ahead show their first. A click on a row plays it again. Inside a row every clip and every word starts at its
   own data-at, in seconds from the row start.

   Clips. A plate is a plain <video> cut by its frame. An actor is a "stacked alpha" MP4 (colour above, alpha as grey
   below, tools/encode.sh) joined in WebGL on a canvas, so the transparency plays in every browser, Safari included.
   Where clips cannot play (reduced motion, no WebGL, no H.264, a failed load) the stills stand in: -0 for the first
   frame, -1 for the last. With reduced motion every row shows its last frame and every word is on. */
(function () {
  'use strict';
  var dx = document.querySelector('.dx');
  var stage = document.querySelector('.cm-stage');
  var panels = [].slice.call(document.querySelectorAll('.cm-p'));
  var facts = [].slice.call(document.querySelectorAll('.dx-facts li'));
  var num = document.querySelector('.dx-num b');
  var steps = [].slice.call(document.querySelectorAll('.dx-step'));
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 992px)');
  var scene = 0, last = facts.length - 1, lock = 0;

  /* ---------- can clips play here ---------- */
  var probe = document.createElement('video');
  var h264 = probe.canPlayType('video/mp4; codecs="avc1.640028"') !== '' || probe.canPlayType('video/mp4; codecs="avc1.4D401F"') !== '';
  var webgl = (function () { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { return false; } })();
  var live = !calm.matches && h264;

  /* ---------- an actor: stacked-alpha clip on a WebGL canvas ---------- */
  var VS = 'attribute vec2 p;varying vec2 u;void main(){u=vec2((p.x+1.)*.5,(1.-p.y)*.5);gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision mediump float;uniform sampler2D t;varying vec2 u;void main(){vec3 c=texture2D(t,vec2(u.x,u.y*.5)).rgb;float a=clamp((texture2D(t,vec2(u.x,.5+u.y*.5)).r-.05)/.9,0.,1.);gl_FragColor=vec4(min(c,vec3(a)),a);}';
  function glSetup(canvas) {
    var gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
    if (!gl) return null;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.clearColor(0, 0, 0, 0);
    return gl;
  }

  /* every clip, plate or actor, gets the same four verbs: prime (start loading), reset (first frame), end (last frame),
     play (from the start) */
  function Clip(el) {
    var me = this, base = el.getAttribute('data-src');
    me.el = el; me.at = Number(el.getAttribute('data-at') || 0);
    me.actor = el.classList.contains('cm-actor');
    me.want = 'reset'; me.ok = live && (!me.actor || webgl) && !el.hasAttribute('data-still'); me.primed = false;   // data-still: no clip yet, only its picture
    if (me.actor) {
      me.img = document.createElement('img'); me.img.alt = ''; me.img.src = base + '-0.webp'; el.appendChild(me.img);
      me.still = function (k) { me.img.src = base + '-' + k + '.webp'; };
    } else {
      me.video = el;
      me.still = function (k) { el.poster = base + '-' + k + '.jpg'; };
    }
    me.base = base;
  }
  Clip.prototype.prime = function () {
    var me = this;
    if (!me.ok || me.primed) return;
    me.primed = true;
    if (me.actor) {
      var v = me.video = document.createElement('video');
      v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto';
      var c = me.canvas = document.createElement('canvas');
      var box = document.createElement('div'); box.className = 'cm-src'; box.appendChild(v);
      me.el.appendChild(c); me.el.appendChild(box);
      me.gl = glSetup(c);
      if (!me.gl) { me.fail(); return; }
      v.addEventListener('loadedmetadata', function () { c.width = v.videoWidth; c.height = v.videoHeight / 2; v.style.width = v.videoWidth + 'px'; v.style.height = v.videoHeight + 'px'; });
      v.addEventListener('loadeddata', function () { me.apply(); });
      // WebKit hands an empty frame from a video that has neither played nor sought: until then the still stands
      v.addEventListener('seeked', function () { me.fresh = true; me.draw(); });
      v.addEventListener('play', function () { me.fresh = true; me.loop(); });
    } else {
      me.video.preload = 'auto';
      me.video.addEventListener('loadedmetadata', function () { me.apply(); });
    }
    // data-loop: the clip runs on in a loop while its row is the scene (the last row: the page ends there)
    if (me.el.hasAttribute('data-loop')) {
      me.video.loop = true;
      // WebKit can stop a looping clip at its seam and sit paused at 0: while its row plays, start it again
      me.video.addEventListener('pause', function () { var v = me.video; if (me.want === 'play' && v.loop && v.currentTime < 0.2 && !document.hidden) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } });
    }
    me.video.addEventListener('ended', function () { if (me.onEnd) me.onEnd(); });
    // data-seam: near its end the clip hands over to its first frame through a halftone sweep (seam() below); once it
    // has started over, the sweep goes
    if (me.el.hasAttribute('data-seam')) {
      var sw = seam(me.el.parentNode.querySelector('.cm-seam'));
      me.video.addEventListener('timeupdate', function () { var v = me.video; if (sw && me.want === 'play' && me.onSeam && v.duration - v.currentTime < 0.9 && me.onSeam()) sw.run(); });
      ['seeked', 'play'].forEach(function (t) { me.video.addEventListener(t, function () { if (sw && me.video.currentTime < 0.2) sw.stop(); }); });
    }
    me.video.addEventListener('error', function () { me.fail(); });
    me.video.src = me.base + '.mp4';
  };
  Clip.prototype.fail = function () { this.ok = false; this.el.classList.remove('is-live'); if (this.video && this.actor) this.video.removeAttribute('src'); this.show(); };
  Clip.prototype.ready = function () { return this.ok && this.video && this.video.readyState >= 1 && isFinite(this.video.duration); };
  Clip.prototype.draw = function () {
    var gl = this.gl, v = this.video;
    if (!gl || v.readyState < 2) return;
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (this.fresh) this.el.classList.add('is-live');
  };
  Clip.prototype.loop = function () {
    var me = this, v = me.video;
    function tick() { me.draw(); if (!v.paused && !v.ended) next(); }
    function next() { if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick); else requestAnimationFrame(tick); }
    next();
  };
  // the stills, where no clip plays: the first frame before the row, the last after it
  Clip.prototype.show = function () { this.still(this.want === 'reset' ? 0 : 1); };
  // bring the loaded clip to the state the row asked for
  Clip.prototype.apply = function () {
    var me = this, v = me.video;
    if (!me.ready()) { me.show(); return; }
    if (me.want === 'play') {
      if (v.currentTime > 0.01) v.currentTime = 0;
      var pr = v.play(); if (pr && pr.catch) pr.catch(function () { me.want = 'end'; me.apply(); });
    } else {
      v.pause();
      var t = me.want === 'end' ? Math.max(0, v.duration - 0.05) : me.want === 'held' ? Math.min(v.duration - 0.05, Number(me.el.getAttribute('data-held-at'))) : 0;
      // a clip that has already played out stays where it stopped: no seek (a seek also needs a server that serves ranges)
      if (me.want === 'end' && v.currentTime >= t - 0.01) me.draw();
      else if (Math.abs(v.currentTime - t) > 0.01) v.currentTime = t; else me.draw();
    }
  };
  Clip.prototype.set = function (want) {
    this.want = want;
    // an inset (a panel laid over the others) is there while its clip is: from its start, until the row starts over
    var inset = this.el.closest('.cm-p.is-inset');
    if (inset) { inset.classList.toggle('is-shown', want !== 'reset'); if (want === 'reset') inset.classList.remove('is-under'); }
    // on a phone nothing loads until a row is tapped: until then its stills stand
    if (!this.ok || (!this.primed && want !== 'play' && !wide.matches)) { this.show(); return; }
    this.prime();
    if (!this.actor && want !== 'play') this.still(want === 'reset' ? 0 : 1);
    this.apply();
  };

  /* ---------- the halftone sweep ----------
     The first frame of a clip prints in over its last frame: a screen at 45 degrees, its dots growing along a diagonal
     band that crosses the panel from the lower right; behind the band the picture is solid, ahead of it untouched. The
     picture is drawn as object-fit: cover with the plate's own focus (data-op), the canvas carries the plate's mirror */
  function seam(cv) {
    if (!cv || !cv.getContext) return null;
    var img = new Image(), raf = 0, t0 = 0, DUR = 820, STEP = 7, BAND = 0.42;
    img.src = cv.getAttribute('data-img');
    var op = (cv.getAttribute('data-op') || '0.5 0.5').split(' ').map(Number);
    function frame(now) {
      var box = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      var W = Math.round(box.width * dpr), H = Math.round(box.height * dpr);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      var g = cv.getContext('2d'), p = Math.min(1, (now - t0) / DUR);
      p = p * p * (3 - 2 * p);                                   // smooth in and out
      var sc = Math.max(W / img.naturalWidth, H / img.naturalHeight), dw = img.naturalWidth * sc, dh = img.naturalHeight * sc;
      var dx = (W - dw) * op[0], dy = (H - dh) * op[1];
      g.clearRect(0, 0, W, H);
      if (p >= 1) { g.drawImage(img, dx, dy, dw, dh); raf = 0; return; }
      var s = STEP * dpr, r = s * 0.74, u = s / Math.SQRT2, front = p * (1 + BAND);
      g.save(); g.beginPath();
      // a square lattice turned 45 degrees: centres at (i - j, i + j) * u
      var n = Math.ceil((W + H) / (2 * u)) + 2;
      for (var i = -2; i < n; i++) for (var j = -n; j < n; j++) {
        var x = (i - j) * u, y = (i + j) * u;
        if (x < -s || y < -s || x > W + s || y > H + s) continue;
        // the band runs from the lower left of the canvas, which the mirror turns to the lower right on screen
        var d = ((x / W) + (1 - y / H)) / 2;
        var k = Math.max(0, Math.min(1, (front - d) / BAND));
        if (k <= 0) continue;
        g.moveTo(x + r * k, y); g.arc(x, y, r * k, 0, Math.PI * 2);
      }
      g.clip(); g.drawImage(img, dx, dy, dw, dh); g.restore();
      raf = requestAnimationFrame(frame);
    }
    return {
      run: function () { if (raf || cv.classList.contains('is-on') || !img.complete) return; cv.classList.add('is-on'); t0 = performance.now(); raf = requestAnimationFrame(frame); },
      stop: function () { if (raf) cancelAnimationFrame(raf); raf = 0; cv.classList.remove('is-on'); }
    };
  }

  /* ---------- rows ---------- */
  var HOLD = 1500;   // the last frame holds this long before a row starts over; a row may set its own (data-hold, s)
  var rows = [0, 1, 2].map(function (r) {
    var sel = '[data-row="' + r + '"]';
    return {
      clips: [].slice.call(stage.querySelectorAll(sel + ' [data-src]')).map(function (el) { return new Clip(el); }),
      words: [].slice.call(stage.querySelectorAll('.cm-w' + sel)),
      insets: [].slice.call(stage.querySelectorAll('.cm-p.is-inset' + sel)),
      timers: [], state: ''
    };
  });
  rows.forEach(function (row, r) {
    var first = stage.querySelector('.cm-p[data-row="' + r + '"]');
    row.hold = first && first.hasAttribute('data-hold') ? Number(first.getAttribute('data-hold')) * 1000 : HOLD;
    row.clips.forEach(function (c) {
      c.onEnd = function () { if (c.el.hasAttribute('data-once')) under(row); again(row); };
      c.onSeam = function () { return row.state === 'play' && row === rows[scene] && wide.matches; };   // only when the row will start over
    });
  });
  /* an inset whose clip plays once a visit (data-once) goes under the panels it lay on when it has played */
  function under(row) { row.insets.forEach(function (p) { if (p.querySelector('[data-once]')) p.classList.add('is-under'); }); }
  function clear(row) { row.timers.forEach(clearTimeout); row.timers = []; }
  function words(row, on) { row.words.forEach(function (w) { w.classList.toggle('is-on', on); }); }
  /* an actor with data-enter comes into its panel and leaves it again, drawn here, not in its clip: before the row it
     waits under the frame (below), it rises in at data-enter seconds and goes out down and to the right at data-exit,
     so the row can start over from an empty frame. A row passed, or still, shows it in place */
  function pose(row, p) { row.clips.forEach(function (c) { if (!c.el.hasAttribute('data-enter')) return; c.el.classList.toggle('is-below', p === 'below'); c.el.classList.toggle('is-out', p === 'out'); }); }
  function moves(row) {
    row.clips.forEach(function (c) {
      var el = c.el; if (!el.hasAttribute('data-enter')) return;
      row.timers.push(setTimeout(function () { el.classList.remove('is-below'); }, Number(el.getAttribute('data-enter')) * 1000 + 40));
      if (el.hasAttribute('data-exit')) row.timers.push(setTimeout(function () { el.classList.add('is-out'); }, Number(el.getAttribute('data-exit')) * 1000));
    });
  }
  function until(row) { row.words.forEach(function (w) { if (w.hasAttribute('data-until')) row.timers.push(setTimeout(function () { w.classList.remove('is-on'); }, Number(w.getAttribute('data-until')) * 1000)); }); }
  function reset(row) { clear(row); row.state = 'reset'; words(row, false); pose(row, 'below'); row.clips.forEach(function (c) { c.set('reset'); }); }
  function end(row) { clear(row); row.state = 'end'; words(row, true); under(row); pose(row, 'in'); row.clips.forEach(function (c) { c.set('end'); }); }
  function play(row) {
    if (!live) { end(row); return; }
    reset(row); row.state = 'play';
    row.clips.forEach(function (c) { row.timers.push(setTimeout(function () { c.set('play'); }, c.at * 1000)); });
    moves(row);
    row.words.forEach(function (w) { row.timers.push(setTimeout(function () { w.classList.add('is-on'); }, Number(w.getAttribute('data-at') || 0) * 1000)); });
    until(row);
  }
  /* the row of the scene the counter stands on runs again and again: once every clip has played out, its last frame
     holds a moment and the row starts over (words stay). A clip marked data-loop loops by itself and is not waited
     for. Rows of other scenes stand still; on a phone a tapped row plays once */
  function again(row) {
    if (row.state !== 'play' || row !== rows[scene] || !wide.matches) return;
    // a clip that loops by itself, or plays once a visit (data-once), is not waited for and not started over
    var free = function (c) { return !c.ok || !c.video || c.video.loop || c.el.hasAttribute('data-once'); };
    // an actor that has already left its panel (is-out) is not waited for either; it is started over with the rest
    var done = row.clips.every(function (c) { return free(c) || c.video.ended || c.el.classList.contains('is-out'); });
    if (!done || row.clips.every(free)) return;
    row.timers.push(setTimeout(function () {
      if (row.state !== 'play' || row !== rows[scene]) return;
      row.clips.forEach(function (c) { if (!free(c)) c.set('reset'); });
      pose(row, 'below');
      // a word that leaves with its actor (data-until) comes back on its cue each time round
      row.words.forEach(function (w) { if (w.hasAttribute('data-until')) row.timers.push(setTimeout(function () { w.classList.add('is-on'); }, Number(w.getAttribute('data-at') || 0) * 1000)); });
      until(row);
      row.clips.forEach(function (c) { if (!free(c)) row.timers.push(setTimeout(function () { c.set('play'); }, c.at * 1000)); });
      moves(row);
    }, row.hold));
  }
  function prime(r) { if (rows[r]) rows[r].clips.forEach(function (c) { c.prime(); }); }

  /* scene 03 holds row 02: its panels rise further and it stands composed at its last frames, the inset in place,
     however fast 02 was passed; a sound word that belongs to the moment (data-held-off) goes. The panel of 03 is laid
     over it */
  function holds(n, r) { return n === 2 && r === 1 && wide.matches && !calm.matches; }
  function hold(row) {
    end(row); row.state = 'hold';
    // a clip may name the frame it holds on (data-held-at, s): its strongest, rather than its last
    row.clips.forEach(function (c) { if (c.el.hasAttribute('data-held-at')) c.set('held'); });
    row.words.forEach(function (w) { if (w.hasAttribute('data-held-off')) w.classList.remove('is-on'); });
  }

  // the page as far as scene n; `fresh` plays the row of n, otherwise it is shown finished
  function lay(n, fresh) {
    // the panels of the scene lift a little over the others; the rest settle, but a held row keeps its rise
    panels.forEach(function (p) { var r = Number(p.getAttribute('data-row')); p.classList.toggle('is-now', r === n); p.classList.toggle('is-held', holds(n, r)); });
    rows.forEach(function (row, r) {
      if (holds(n, r)) { if (row.state !== 'hold') hold(row); }
      else if (r < n) { if (row.state !== 'end') end(row); }
      else if (r > n) { if (!wide.matches || calm.matches) end(row); else if (row.state !== 'reset') reset(row); }
      else if (fresh) play(row);
      else if (row.state !== 'end' && row.state !== 'play') end(row);
    });
    if (wide.matches) { prime(n); prime(n + 1); }
  }

  /* ---------- scenes ---------- */
  function go(n) {
    n = Math.max(0, Math.min(last, n));
    if (n === scene) return;
    scene = n;
    dx.setAttribute('data-scene', String(n));
    facts.forEach(function (li, i) { li.classList.toggle('is-on', i === n); });
    num.textContent = ('0' + (n + 1)).slice(-2);
    steps[0].disabled = n === 0; steps[1].disabled = n === last;
    lay(n, true);   // every entry into a scene plays its row again, forward or back
  }
  function step(dir) {
    var now = Date.now();
    if (now < lock || scene + dir < 0 || scene + dir > last) return;
    lock = now + (calm.matches ? 250 : 900);
    go(scene + dir);
  }
  window.addEventListener('wheel', function (e) { if (!wide.matches || Math.abs(e.deltaY) < 8) return; step(e.deltaY > 0 ? 1 : -1); }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); return; }
    if (!wide.matches) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') { step(1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { step(-1); e.preventDefault(); }
  });
  steps.forEach(function (b) { b.addEventListener('click', function () { step(Number(b.getAttribute('data-dir'))); }); });
  steps[0].disabled = true;
  var ty0 = null;
  window.addEventListener('touchstart', function (e) { ty0 = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', function (e) { if (!wide.matches || ty0 === null) return; var d = ty0 - e.changedTouches[0].clientY; ty0 = null; if (Math.abs(d) > 50) step(d > 0 ? 1 : -1); }, { passive: true });
  burger.addEventListener('click', function () { var open = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  setTimeout(function () { document.documentElement.classList.remove('is-intro'); }, 3000);

  // a click on a row: on a wide screen it goes to that row's scene and plays it; on its own scene, or on a phone, it
  // plays the row again
  panels.forEach(function (p) {
    p.addEventListener('click', function () {
      var r = Number(p.getAttribute('data-row'));
      if (wide.matches && r !== scene) go(r);
      else play(rows[r]);
    });
  });

  // the first row plays once the header has settled; on a phone and with reduced motion the page stands finished
  panels.forEach(function (p) { p.classList.toggle('is-now', p.getAttribute('data-row') === '0'); });
  if (wide.matches && live) { rows.forEach(function (row, r) { if (r > 0) reset(row); }); prime(0); prime(1); setTimeout(function () { if (scene === 0 && rows[0].state !== 'play') play(rows[0]); }, 600); }
  else rows.forEach(end);

  /* the headline (and the kicker plate) keeps clear of the comic: if its longest line would run to within 32 px of the page's left frame (the
     wide face of v1 does), it is set smaller until it fits. The words stay as they are */
  var h1 = document.querySelector('.dx h1');
  var plate = document.querySelector('.dx-svc-open');
  function fit() {
    if (!h1) return;
    h1.style.fontSize = '';
    if (plate) { plate.classList.remove('is-tight', 'is-wrap'); plate.style.maxWidth = ''; }
    if (!wide.matches) return;
    // the kicker plate too: past the same line it drops its count and closes its tracking; if that is not enough its
    // name takes two lines inside its cell
    // measured without transforms: the plate starts at the board's edge, whatever the column's drift or intro is doing
    var edge = stage.getBoundingClientRect().left - 32, from = document.querySelector('.dx-board').getBoundingClientRect().left;
    if (plate && from + plate.offsetWidth > edge) {
      plate.classList.add('is-tight');
      if (from + plate.offsetWidth > edge) { plate.classList.add('is-wrap'); plate.style.maxWidth = Math.floor(edge - from) + 'px'; }
    }
    // measured without transforms (the column drifts and slides in): the board's edge and the lines' own widths
    var board = document.querySelector('.dx-board').getBoundingClientRect().left;
    var room = stage.getBoundingClientRect().left - 32 - board;
    var widest = Math.max.apply(null, [].slice.call(h1.querySelectorAll('.ln')).map(function (l) { return l.scrollWidth; }));
    if (widest <= room) return;
    h1.style.fontSize = Math.floor(parseFloat(getComputedStyle(h1).fontSize) * room / widest) + 'px';
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener('load', fit);   // again once svc-menu.js has turned the kicker into its plate
  var fitT = 0; window.addEventListener('resize', function () { clearTimeout(fitT); fitT = setTimeout(fit, 120); });

  window.__detail = { go: go, state: function () { return scene; } };
  window.__comic = { rows: rows, live: live, webgl: webgl, h264: h264 };
})();
