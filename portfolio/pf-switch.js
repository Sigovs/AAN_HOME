/* All Auto Network, portfolio: the quiet switch between the concept versions, top right (Alex, 2026-12-17: "s prava v
   uglu delaem perekljuchatel' na drugie versii"). Remove once a version is chosen. */
(function () {
  'use strict';
  var LIST = [['concept-c.html', 'Pile'], ['concept-c2.html', 'Pile 2'], ['concept-a.html', 'Viewfinder'], ['concept-b.html', 'Track']];
  var here = location.pathname.slice(location.pathname.lastIndexOf('/') + 1);
  if (/^index(_v[23])?\.html$|^$/.test(here)) here = 'concept-c.html';      // the portfolio's own address shows Pile
  var nav = document.createElement('nav'); nav.className = 'pf-ver'; nav.setAttribute('aria-label', 'Portfolio versions');
  LIST.forEach(function (v) { var a = document.createElement('a'); a.href = v[0]; a.textContent = v[1]; if (v[0] === here) a.setAttribute('aria-current', 'page'); nav.appendChild(a); });
  var css = document.createElement('style');
  css.textContent = '.pf-ver{position:fixed;z-index:45;top:92px;right:var(--edge,24px);display:flex;align-items:center;font:400 14px/1 Archivo,system-ui,sans-serif}'
    + '.pf-ver a{display:flex;align-items:center;min-height:44px;padding:0 9px;color:rgba(255,255,255,.5);text-decoration:none}'
    + '.pf-ver a+a::before{content:"/";margin:0 18px 0 -9px;color:rgba(255,255,255,.22)}'
    + '.pf-ver a:hover{color:#fff}.pf-ver a[aria-current=page]{color:rgba(255,255,255,.92)}'
    + '@media (max-width:991px){.pf-ver{top:auto;bottom:12px;right:auto;left:var(--side,24px);padding:0 10px;background:rgba(11,11,13,.82);border-radius:6px}.pf-ver a{padding:0 6px}.pf-ver a+a::before{margin:0 10px 0 -6px}}';
  document.head.appendChild(css);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(nav); }); else document.body.appendChild(nav);
})();
