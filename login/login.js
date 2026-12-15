/* All Auto Network — Dealer Login.
   No scenes here: the wheel turns the car freely, and so does a drag.
   NOT WIRED: the form does not talk to the dealer system. Where the real request goes, what it
   answers and where a good login leads are the system's to say; they plug in at the marked places.
   Until then a filled-in form only plays the page's own answer: the car drives off, and comes back. */
(function () {
  'use strict';
  var form = document.getElementById('lg-form');
  var user = document.getElementById('user');
  var pw = document.getElementById('password');
  var eye = document.getElementById('eye');
  var msg = document.getElementById('lg-msg');
  var go = form.querySelector('.lg-go');
  var word = go.querySelector('span');
  var busy = false;
  var DEMO_REFUSE = /[?&]demo=wrong/.test(location.search);      // mockup only: shows the refused state
  function car() { return window.__car3d || null; }
  // the page's states, for any variant that stages them (lg:empty, lg:pending, lg:ok, lg:refused, lg:back, lg:edit)
  function emit(name) { document.dispatchEvent(new CustomEvent('lg:' + name)); }

  [user, pw].forEach(function (f) {
    f.addEventListener('input', function () {
      if (f.classList.contains('is-bad')) { f.classList.remove('is-bad'); f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
      if (!msg.classList.contains('is-ok')) msg.textContent = '';
      emit('edit');
    });
  });

  eye.addEventListener('click', function () {
    var shown = pw.type === 'text';
    pw.type = shown ? 'password' : 'text';
    eye.setAttribute('aria-pressed', String(!shown));
    eye.setAttribute('aria-label', shown ? 'Show password' : 'Hide password');
    pw.focus({ preventScroll: true });
    var n = pw.value.length;
    try { pw.setSelectionRange(n, n); } catch (e) {}
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    var miss = [user, pw].filter(function (f) { return !f.value.trim(); });
    [user, pw].forEach(function (f) {
      var bad = miss.indexOf(f) > -1;
      f.classList.toggle('is-bad', bad);
      if (bad) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', 'lg-msg'); }
      else { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
    });
    msg.classList.remove('is-ok');
    if (miss.length) {
      msg.textContent = miss.length === 2 ? 'Enter your user name and password.' : miss[0] === user ? 'Enter your user name.' : 'Enter your password.';
      miss[0].focus();
      if (car()) car().pulse();
      emit('empty');
      return;
    }
    busy = true;
    go.setAttribute('aria-busy', 'true');
    word.textContent = 'Signing in';
    emit('pending');
    // ---- the dealer system plugs in here: send the form; then call signedIn() or refused(its message) ----
    setTimeout(DEMO_REFUSE ? function () { refused('[The system\u2019s own error message appears here.]'); } : signedIn, 1100);
  });

  // a good login: the car drives off, and the system opens
  function signedIn() {
    if (car()) car().leave();
    emit('ok');
    // ---- real build: go to the system here (location.href = ...) once the car has gone ----
    setTimeout(function () {
      msg.classList.add('is-ok');
      msg.textContent = 'Mockup: sign-in is not connected yet.';
      rest();
      if (car()) car().back();
      emit('back');
    }, 2000);
  }
  // refused: the system's message takes the reserved line, the password is ready to retype
  function refused(text) {
    msg.classList.remove('is-ok');
    msg.textContent = text;
    pw.classList.add('is-bad'); pw.setAttribute('aria-invalid', 'true'); pw.setAttribute('aria-describedby', 'lg-msg');
    rest();
    pw.focus(); try { pw.select(); } catch (e) {}
    if (car()) car().pulse();
    emit('refused');
  }
  function rest() { go.removeAttribute('aria-busy'); word.textContent = 'Login'; busy = false; }

  // free scroll: the wheel turns the car round, as far as you like; it stays where you leave it
  window.addEventListener('wheel', function (e) {
    if (!matchMedia('(min-width: 992px)').matches || !car() || !car().turn) return;
    var d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    car().turn(Math.max(-60, Math.min(60, d * 0.22)));
  }, { passive: true });

  // the menu on a phone, and the end of the page's entrance
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () { var open = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); } });
  setTimeout(function () { document.documentElement.classList.remove('is-intro'); }, 3000);

  // the car is an extra: it loads once the page has loaded and the fields are already usable.
  // With "reduce motion" the page keeps its still picture.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(min-width: 992px)').matches) {
    var later = function () { import('../website-development/detail3d.js?v=50').catch(function () { document.querySelector('.dx').classList.add('no-3d'); }); };
    setTimeout(function () { var s = document.querySelector('.dx'); if (!s.classList.contains('has-3d')) s.classList.add('no-3d'); }, 9000);
    if (document.readyState === 'complete') setTimeout(later, 200); else window.addEventListener('load', function () { setTimeout(later, 200); });
  }
})();

/* The line re-types itself, one word at a time, in no fixed order (carried over from the earlier
   login design). Each letter of the chosen word flips through a few random glyphs, each dropping in
   from above, then the letters land left to right. Letter boxes are pinned to their real width so
   the line never shifts mid-flip. The line keeps its real text for assistive tech; reduced motion
   leaves it still. */
(function () {
  'use strict';
  var h = document.querySelector('.lg-slogan');
  if (!h) return;
  h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2');
  h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/%&';
  var words = [];
  [].slice.call(h.querySelectorAll('.ln')).forEach(function (line) {
    [].slice.call(line.childNodes).forEach(function (n) {
      var host = n.nodeType === 3 ? null : n;
      var frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement('span'); w.className = 'gw'; w.setAttribute('aria-hidden', 'true');
        part.split('').forEach(function (c) {
          var s = document.createElement('span'); s.className = 'ch'; s.textContent = c; s.dataset.c = c;
          w.appendChild(s);
        });
        frag.appendChild(w); words.push(w);
      });
      if (host) { host.textContent = ''; host.appendChild(frag); } else { line.replaceChild(frag, n); }
    });
  });

  function pin() {
    words.forEach(function (w) { [].forEach.call(w.children, function (c) { c.style.width = ''; }); });
    words.forEach(function (w) { [].forEach.call(w.children, function (c) { c.style.width = c.getBoundingClientRect().width + 'px'; }); });
  }

  var busy = false;
  function glitch(w, done) {
    busy = true;
    var chars = [].slice.call(w.children);
    chars.forEach(function (c, k) {
      if (!/[A-Za-z]/.test(c.dataset.c)) return;            // the full stop stays put
      var land = 260 + k * 85 + Math.random() * 60, t0 = performance.now();
      c.classList.add('ch--g');
      (function flip() {
        var t = performance.now() - t0;
        if (t >= land) {
          c.textContent = c.dataset.c; c.classList.remove('ch--g');
          c.animate([{ transform: 'translateY(-.18em)', opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 140, easing: 'cubic-bezier(.2,.7,.2,1)' });
          return;
        }
        c.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        c.animate([{ transform: 'translateY(-.32em)', opacity: .25 }, { transform: 'none', opacity: 1 }], { duration: 70, easing: 'linear' });
        setTimeout(flip, 55 + Math.random() * 35);
      })();
    });
    setTimeout(function () { busy = false; if (done) done(); }, 260 + chars.length * 85 + 220);
  }

  var last = -1;
  function next() {
    if (document.hidden || busy) return schedule();
    var i; do { i = Math.floor(Math.random() * words.length); } while (i === last && words.length > 1);
    last = i;
    glitch(words[i], schedule);
  }
  function schedule() { setTimeout(next, 2200 + Math.random() * 2600); }
  function intro() {      // first arrival: every word types in once, in a random order
    var order = words.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; });
    (function step(k) {
      if (k >= order.length) { last = order[order.length - 1]; return schedule(); }
      glitch(words[order[k]]);
      setTimeout(function () { step(k + 1); }, 260);
    })(0);
  }

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(pin, 150); });
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { pin(); intro(); });
})();
