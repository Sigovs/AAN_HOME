/* All Auto Network — Dealer Login: a quiet list of the login designs built so far, in the small tray at the foot
   (beside Notice). Alex, 2026-12-16: "dobav versii na login page, ne ochen brosko". Remove when one is chosen.
   Every design exists in the site's three versions (v1 / v2 / v3: name.html, name_v2.html, name_v3.html), so this
   list keeps the version and changes the design, and the logo (fx/version-switch.js) keeps the design and changes
   the version (Alex, 2026-12-16: "u nas prosto 3 versii"). */
(function () {
  'use strict';
  var here = location.pathname.slice(location.pathname.lastIndexOf('/') + 1) || 'index.html';
  var m = here.match(/^(.*?)(_v[23])?\.html$/) || [];
  var base = m[1] || 'index', suf = m[2] || '';
  var LIST = [['radar', 'Radar'], ['roof', 'Roof'], ['k', 'Cockpit'], ['k2', 'Cockpit 2']];
  function build() {
    var tools = document.querySelector('.le-rev-tools');
    if (!tools) { tools = document.createElement('div'); tools.className = 'le-rev-tools'; var foot = document.querySelector('.foot'); if (foot) foot.parentNode.insertBefore(tools, foot); else document.body.appendChild(tools); }   // before the footer: on a phone the tray sits in the flow
    var nav = document.createElement('nav');
    nav.className = 'le-versions'; nav.setAttribute('aria-label', 'Login designs');
    LIST.forEach(function (v) {
      var a = document.createElement('a');
      a.href = v[0] + suf + '.html' + location.search; a.textContent = v[1];
      if (v[0] === base) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    nav.style.order = '-1';           // always first, Notice after it: card.js and this script may run in either order
    tools.insertBefore(nav, tools.firstChild);
  }
  // OFF FOR NOW (Alex, 2026-12-17: "uberi poka, comment out variacii krome notice"): the list is not built; Notice
  // (card.js) stays in the tray. To bring the list back, uncomment the next line.
  // if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
  void build;
})();
