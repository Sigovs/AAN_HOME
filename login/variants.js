/* All Auto Network — Dealer Login, design review aid. A bar at the foot of the page switches between the
   login variants being compared: ?lv=a|b in the address, remembered in this browser. It runs in <head>, so
   the page is drawn in its variant from the first frame (data-lv on <html>). Variants exist on V2 only for now;
   on V1 and V3 the bar is not shown. Remove this file, its <script> and the losing CSS once a variant is chosen. */
(function () {
  'use strict';
  var html = document.documentElement;
  if (!html.hasAttribute('data-v2') || html.hasAttribute('data-v3')) return;
  var VARIANTS = [
    { id: 'a', name: 'Screen', note: 'radar floor, 3D wireframe car' },
    { id: 'f', name: 'Kling', note: 'Porsche #5 waits in the box; sign in and it drives off (Kling 3 Pro)', page: 'f_v2.html' },
    { id: 'g', name: 'Veo', note: 'Porsche #5 waits in the box; sign in and it drives off (Veo 3.1)', page: 'g_v2.html' },
    { id: 'h', name: 'Seedance', note: 'Porsche #5 waits in the box; sign in and it drives off (Seedance 2.5)', page: 'h_v2.html' },
    { id: 'x', name: 'Grain', note: 'F (Kling) with CSS film grain over the video', page: 'x_v2.html' },
    { id: 'y', name: 'Roof', note: 'live 3D block model: the pit building from roof height, night, storm; the GT3 R leaves the box', page: 'y_v2.html' }
  ];
  var DEFAULT = 'a', KEY = 'aan-login-variant';
  var ids = VARIANTS.map(function (v) { return v.id; });
  // a variant on a page of its own (data-lv-page) is always that variant; the shared page never takes one
  var fixed = html.getAttribute('data-lv-page');
  var paged = VARIANTS.filter(function (v) { return v.page; }).map(function (v) { return v.id; });
  var q = (location.search.match(/[?&]lv=([a-z])/) || [])[1], cur;
  try { cur = q || localStorage.getItem(KEY); } catch (e) { cur = q; }
  if (fixed) cur = fixed;
  else if (ids.indexOf(cur) < 0 || paged.indexOf(cur) > -1) cur = DEFAULT;
  try { localStorage.setItem(KEY, cur); } catch (e) {}
  html.setAttribute('data-lv', cur);

  function url(id) {
    var v = VARIANTS.filter(function (x) { return x.id === id; })[0];
    if (v.page) return v.page;
    if (fixed) return 'index_v2.html?lv=' + id;
    var s = location.search.replace(/([?&])lv=[a-z]&?/, '$1').replace(/[?&]$/, '');
    return location.pathname + (s ? s + '&' : '?') + 'lv=' + id + location.hash;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var css = document.createElement('style');
    css.textContent =
      '.lv-bar{position:fixed;right:224px;bottom:12px;z-index:1000;display:flex;align-items:center;gap:2px;' +
      'font:500 14px/1 Archivo,system-ui,sans-serif;letter-spacing:.04em}' +
      '.lv-bar a{position:relative;display:flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;color:rgba(255,255,255,.6);text-decoration:none;transition:color .2s ease}' +
      '.lv-bar a i{font-style:normal;font-weight:700}' +
      '.lv-bar a:hover{color:#fff}' +
      '.lv-bar a[aria-current]{color:#fff}' +
      '.lv-bar a[aria-current]::after{content:"";position:absolute;left:10px;right:10px;bottom:10px;height:2px;background:#edb000}' +
      '.lv-bar a:focus-visible{outline:2px solid #fff;outline-offset:-2px}';
    document.head.appendChild(css);
    var bar = document.createElement('nav');
    bar.className = 'lv-bar'; bar.setAttribute('aria-label', 'Login design variants');
    bar.innerHTML = VARIANTS.map(function (v) {
      return '<a href="' + url(v.id) + '" title="' + v.note + '"' + (v.id === cur ? ' aria-current="true"' : '') + '><i>' + v.id.toUpperCase() + '</i>' + v.name + '</a>';
    }).join('');
    document.body.appendChild(bar);
  });
})();
