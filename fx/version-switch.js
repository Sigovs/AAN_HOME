/* All Auto Network — design review aid. Three versions of the same pages exist side by side
   (index.html, index_v2.html, index_v3.html in each folder). A click on the logo goes to the same
   page in the next version: 1 → 2 → 3 → 1. Remove this file when one version is chosen; the logo
   then goes Home again as its link says. */
(function () {
  'use strict';
  var ORDER = ['index.html', 'index_v2.html', 'index_v3.html'];
  function next() {
    var path = location.pathname;
    var file = path.slice(path.lastIndexOf('/') + 1) || 'index.html';
    var i = ORDER.indexOf(file); if (i < 0) i = 0;
    return path.slice(0, path.lastIndexOf('/') + 1) + ORDER[(i + 1) % ORDER.length];
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('header a');
    if (!a || !a.querySelector('img')) return;                    // the logo: the header link that holds the mark
    e.preventDefault();
    location.href = next();
  }, true);
  var logos = document.querySelectorAll('header a img');
  for (var k = 0; k < logos.length; k++) { var l = logos[k].closest('a'); if (l) l.setAttribute('title', 'Switch design version (1 / 2 / 3)'); }
})();
