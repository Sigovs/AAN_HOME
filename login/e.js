/* All Auto Network — Dealer Login, V2 variant E: THE BOX OPENS.
   The film: on arrival bay 12 opens and car #5 rolls out and parks (pit-door). On a good login its headlights come
   on (pit-lights), then the lit car stays alive in a loop (pit-idle, which starts on the frame pit-lights ends on).
   A login before the door clip has finished waits for it, so the film never jumps. Reduced motion: the still frames,
   parked and then lit. NOT WIRED: the form does not talk to the dealer system yet; ?demo=wrong shows a refusal. */
(function () {
  'use strict';
  var root = document.querySelector('.le');
  var form = document.getElementById('le-form');
  var user = document.getElementById('user'), pw = document.getElementById('password');
  var eye = document.getElementById('eye'), msg = document.getElementById('le-msg');
  var go = form.querySelector('.le-go'), word = go.querySelector('span');
  var still = document.querySelector('.le-still');
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DEMO_REFUSE = /[?&]demo=wrong/.test(location.search);
  var busy = false;

  // ---------- the film ----------
  var clip = {};
  [].forEach.call(document.querySelectorAll('.le-v'), function (v) { clip[v.dataset.clip] = v; });
  var doorDone = false, wantLights = false;
  // variants F/G/H: the car waits in the box; a good login sends it away, the empty open box stays (last frame held)
  var film = document.querySelector('.le-film'), AWAY = !!clip.away;
  // variant Y: the film is a live 3D scene (roof3d.js); Login sends it 'le:go'
  var SCENE = !!document.querySelector('.le-3d');
  if (!SCENE) still.src = AWAY ? film.dataset.first : 'media/pit-parked.jpg';
  function show(name) {
    Object.keys(clip).forEach(function (k) { clip[k].classList.toggle('is-on', k === name); });
  }
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () { root.classList.add('no-film'); }); }
  function lights() {
    if (REDUCED || root.classList.contains('no-film')) { still.src = AWAY ? film.dataset.last : 'media/pit-still.jpg'; return; }
    if (AWAY) { clip.away.currentTime = 0; play(clip.away); return; }
    clip.lights.currentTime = 0; show('lights'); play(clip.lights);
  }
  if (AWAY) { doorDone = true; clip.away.addEventListener('error', function () { root.classList.add('no-film'); }); }
  else if (!REDUCED && !SCENE) {
    clip.door.addEventListener('ended', function () { doorDone = true; if (wantLights) lights(); });
    clip.lights.addEventListener('ended', function () { clip.idle.currentTime = 0; show('idle'); play(clip.idle); });
    clip.door.addEventListener('error', function () { root.classList.add('no-film'); });
    play(clip.door);
  }

  // ---------- the form ----------
  function bad(f, on) {
    f.classList.toggle('is-bad', on);
    if (on) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', 'le-msg'); }
    else { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
  }
  [user, pw].forEach(function (f) {
    f.addEventListener('input', function () { if (f.classList.contains('is-bad')) bad(f, false); if (!msg.classList.contains('is-ok')) msg.textContent = ''; });
  });
  eye.addEventListener('click', function () {
    var shown = pw.type === 'text';
    pw.type = shown ? 'password' : 'text';
    eye.setAttribute('aria-pressed', String(!shown));
    eye.setAttribute('aria-label', shown ? 'Show password' : 'Hide password');
    pw.focus({ preventScroll: true });
    try { pw.setSelectionRange(pw.value.length, pw.value.length); } catch (e) {}
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    // the live scene (V2 login): until the dealer system is wired, Login only sends the car out; no fields needed
    // K2X (html[data-xp]): an empty Login says what is missing, as a real sign-in will; filled in, the engine answers
    var XP = document.documentElement.hasAttribute('data-xp');
    if (AWAY || (SCENE && !XP)) { [user, pw].forEach(function (f) { bad(f, false); }); msg.textContent = ''; if (SCENE) document.dispatchEvent(new Event('le:go')); else lights(); return; }
    if (SCENE && XP) {
      var gap = [user, pw].filter(function (f) { return !f.value.trim(); });
      [user, pw].forEach(function (f) { bad(f, gap.indexOf(f) > -1); }); msg.classList.remove('is-ok');
      if (gap.length) { msg.textContent = gap.length === 2 ? 'Enter your user name and password.' : gap[0] === user ? 'Enter your user name.' : 'Enter your password.'; gap[0].focus(); return; }
      document.dispatchEvent(new Event('le:go'));      // the engine answers the press
      // THE BACKEND HOOK: give the form a real action (its URL) and it posts there after this check, as an ordinary
      // form (fields "email" and "password"). The server answers with the next page, or with this page again carrying
      // its error in <p id="le-msg"> and class "is-bad" on the wrong field(s). With action="#" it stays a mockup.
      var act = form.getAttribute('action');
      if (act && act !== '#') { busy = true; go.setAttribute('aria-busy', 'true'); word.textContent = 'Signing in'; setTimeout(function () { form.submit(); }, 450); return; }
      msg.classList.add('is-ok'); msg.textContent = 'Mockup: sign-in is not connected yet.'; return;
    }
    var miss = [user, pw].filter(function (f) { return !f.value.trim(); });
    [user, pw].forEach(function (f) { bad(f, miss.indexOf(f) > -1); });
    msg.classList.remove('is-ok');
    if (miss.length) {
      msg.textContent = miss.length === 2 ? 'Enter your user name and password.' : miss[0] === user ? 'Enter your user name.' : 'Enter your password.';
      miss[0].focus();
      return;
    }
    busy = true; go.setAttribute('aria-busy', 'true'); word.textContent = 'Signing in';
    // ---- the dealer system plugs in here: send the form; then call signedIn() or refused(its message) ----
    setTimeout(DEMO_REFUSE ? function () { refused('[The system’s own error message appears here.]'); } : signedIn, 900);
  });
  // a good login: the car's headlights come on
  function signedIn() {
    wantLights = true;
    if (doorDone || REDUCED || root.classList.contains('no-film')) lights();
    msg.classList.add('is-ok');
    // ---- real build: go to the system here (location.href = ...) once the lights are on ----
    setTimeout(function () { msg.textContent = 'Mockup: sign-in is not connected yet.'; rest(); }, 1600);
  }
  function refused(text) {
    msg.textContent = text; bad(pw, true); rest();
    pw.focus(); try { pw.select(); } catch (e) {}
  }
  function rest() { go.removeAttribute('aria-busy'); word.textContent = 'Login'; busy = false; }

  // the phone menu, and the end of the entrance
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  if (burger && nav) {
    // the phone menu is a full screen (fx/mobile-chrome.css): the button says what it does, a link or Escape shuts it
    var setMenu = function (open) { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); burger.textContent = open ? 'Close' : 'Menu'; };
    burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a[href]')) setMenu(false); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  }
  setTimeout(function () { document.documentElement.classList.remove('is-intro'); }, 1400);
})();
