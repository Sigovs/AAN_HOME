/* All Auto Network — Dealer Login: a quiet list of the login versions built so far, in the small tray at the foot
   (beside Notice). Alex, 2026-12-16: "dobav versii na login page, ne ochen brosko". Remove when one is chosen. */
(function () {
  'use strict';
  var LIST = [
    ['index.html', 'Radar'],
    ['index_v2.html', 'Roof'],
    ['k_v2.html', 'Cockpit']
  ];
  function build() {
    var here = location.pathname.slice(location.pathname.lastIndexOf('/') + 1) || 'index.html';
    var tools = document.querySelector('.le-rev-tools');
    if (!tools) { tools = document.createElement('div'); tools.className = 'le-rev-tools'; document.body.appendChild(tools); }
    var nav = document.createElement('nav');
    nav.className = 'le-versions'; nav.setAttribute('aria-label', 'Login versions');
    LIST.forEach(function (v) {
      var a = document.createElement('a');
      a.href = v[0]; a.textContent = v[1];
      if (v[0] === here) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    tools.insertBefore(nav, tools.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
