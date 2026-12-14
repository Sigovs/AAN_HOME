/* All Auto Network — every service page. The kicker ("04 / 06 Social Media Technology") opens the services strip:
   the six services across the screen, the way a chapter menu does. It closes on Escape, on its close button and on a
   click beside the names. While it is open, the page under it takes no wheel, key or swipe (they would step scenes). */
(function () {
  'use strict';
  var btn = document.querySelector('.dx-svc-open');
  var menu = document.getElementById('svc-menu');
  if (!btn || !menu) return;
  var shut = menu.querySelector('.svc-close');

  // the kicker becomes a plate: the page's accent is read off its number, and ink or white is chosen to stand on it
  var num = btn.querySelector('.dx-kicker-num');
  if (num && window.CSS && CSS.supports('color', 'color-mix(in srgb, red 50%, transparent)')) {
    var m = getComputedStyle(num).color.match(/[\d.]+/g).map(Number);
    var lin = function (c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    var L = 0.2126 * lin(m[0]) + 0.7152 * lin(m[1]) + 0.0722 * lin(m[2]);
    btn.style.setProperty('--k-acc', 'rgb(' + m[0] + ',' + m[1] + ',' + m[2] + ')');
    btn.style.setProperty('--k-on', (1.05 / (L + 0.05)) >= ((L + 0.05) / 0.0575) ? '#fff' : '#141416');
    var t = getComputedStyle(btn).color.match(/[\d.]+/g).map(Number);
    var Lt = 0.2126 * lin(t[0]) + 0.7152 * lin(t[1]) + 0.0722 * lin(t[2]);
    btn.style.setProperty('--k-fg-on', Lt > 0.18 ? '#141416' : '#fff');   // what stands on a cell filled with the text colour
    menu.style.setProperty('--k-acc', 'rgb(' + m[0] + ',' + m[1] + ',' + m[2] + ')');
    btn.classList.add('is-plate');
  }
  // for comparing: ?kick=a|b|c the plate, ?drop=1|2|3 the handle (a and 1 while they are being chosen)
  var kick = (location.search.match(/[?&]kick=([abc])/) || [])[1];
  if (kick) document.documentElement.setAttribute('data-kick', kick);
  var drop = (location.search.match(/[?&]drop=([123])/) || [])[1];
  if (drop) document.documentElement.setAttribute('data-drop', drop);
  var isOpen = function () { return menu.classList.contains('is-open'); };

  function open() {
    menu.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('is-open'); }); });
    btn.setAttribute('aria-expanded', 'true');
    shut.focus();
  }
  function close() {
    menu.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (!isOpen()) menu.hidden = true; }, 450);
    btn.focus();
  }
  btn.addEventListener('click', open);
  shut.addEventListener('click', close);
  menu.addEventListener('click', function (e) { if (!e.target.closest('a[href], button')) close(); });

  // the page's own handlers listen on window too; these run first and keep them out while the strip is open
  window.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {   // keep focus inside the strip
      var f = [].slice.call(menu.querySelectorAll('button, a[href]'));
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { f[f.length - 1].focus(); e.preventDefault(); }
      else if (!e.shiftKey && i === f.length - 1) { f[0].focus(); e.preventDefault(); }
    }
  }, true);
  ['wheel', 'touchstart', 'touchend'].forEach(function (t) {
    window.addEventListener(t, function (e) { if (isOpen()) e.stopImmediatePropagation(); }, { capture: true, passive: true });
  });
})();
