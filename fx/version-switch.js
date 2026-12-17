/* All Auto Network — design review aid. Three versions of the same pages exist side by side
   (index.html, index_v2.html, index_v3.html in each folder). A click on the logo goes to the same
   page in the next version: 1 → 2 → 3 → 1.
   'Open selected' on the versions dashboard (versions.html) starts a mixed tour: every link between the pages
   then goes to the version picked for that page on the dashboard (kept in this browser), so the site can be
   walked as the chosen mix. The tour lasts for this tab. Remove this file when one version is chosen; the logo
   then goes Home again as its link says. */
(function () {
  'use strict';
  var ORDER = ['', '_v2', '_v3'];
  var SUF = { V1: '', V2: '_v2', V3: '_v3' };
  // the same page in the next version: name.html -> name_v2.html -> name_v3.html -> name.html (index and the login
  // designs alike); the query (review switches such as ?drv=) goes along
  function next() {
    var path = location.pathname;
    var file = path.slice(path.lastIndexOf('/') + 1) || 'index.html';
    var m = file.match(/^(.*?)(_v[23])?\.html$/) || [null, 'index', ''];
    var i = ORDER.indexOf(m[2] || '');
    return path.slice(0, path.lastIndexOf('/') + 1) + m[1] + ORDER[(i + 1) % ORDER.length] + '.html' + location.search;
  }
  // the site's root: where this script's own folder (fx/) sits
  var me = document.currentScript && document.currentScript.src, root = me ? me.replace(/fx\/version-switch\.js.*$/, '') : '';
  var picks = {}, mix = false;
  try {
    if (/[?&]mix=1/.test(location.search)) sessionStorage.setItem('aan-mix', '1');
    if (/[?&]mix=0/.test(location.search)) sessionStorage.removeItem('aan-mix');
    mix = sessionStorage.getItem('aan-mix') === '1';
    picks = JSON.parse(localStorage.getItem('aan-version-picks')) || {};
  } catch (err) { mix = false; }
  // a page's key on the dashboard, e.g. 'services/index', from any of its version's addresses
  function keyOf(url) {
    if (!root || url.indexOf(root) !== 0) return null;
    var m = url.slice(root.length).split(/[?#]/)[0].match(/^((?:[a-z-]+\/)?index)(?:_v[23])?\.html$/);
    return m ? m[1] : null;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // the logo: the header link that holds the mark. On the home pages it has no href (the review build switched the
    // link to the live site off on 2026-12-13), so it is matched without one, or the switch never fires there
    var logo = e.target.closest && e.target.closest('header a');
    if (logo && logo.querySelector('img')) {
      e.preventDefault();
      location.href = next();
      return;
    }
    if (!mix) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var key = keyOf(a.href);                                         // on a mixed tour: to the picked version
    if (key && picks[key]) { e.preventDefault(); location.href = root + key + SUF[picks[key]] + '.html'; }
  }, true);
  var logos = document.querySelectorAll('header a img');
  for (var k = 0; k < logos.length; k++) { var l = logos[k].closest('a'); if (l) l.setAttribute('title', 'Switch design version (1 / 2 / 3)'); }
})();
