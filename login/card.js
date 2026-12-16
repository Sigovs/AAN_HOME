/* All Auto Network — Dealer Login: the announcement side card.
   The card reads what staff type into the Elementor text widget, as WordPress outputs it:
     a picture (Add Media)            -> the top of the card, full width
     a Heading 2                       -> the title
     a bulleted list "date | status"   -> date/status lines (status in gold)
     plain paragraphs                  -> the note
     CSS class "outage" on the widget  -> the red card
   An empty widget (WordPress leaves <p>&nbsp;</p>) hides the card.
   Until the widget is wired, the card shows sample 1, the live Holiday Hours notice word for word.
   A quiet "Notice" switch at the foot turns the card on and off (remembered in this browser).
   REVIEW ONLY, with ?review=1: ?msg=2..6 loads the layout samples (not AAN's words). */
(function () {
  'use strict';
  var card = document.querySelector('.le-card');
  if (!card) return;

  var SAMPLES = [
    { name: 'Christmas', html:
      '<p><img src="media/announce/christmas.jpg" alt="" width="960" height="540"></p>' +
      '<h2>Holiday Hours</h2><ul><li>Thursday, December 24, 2026 | Closed</li><li>Friday, December 25, 2026 | Closed</li>' +
      '<li>Thursday, December 31, 2026 | Close @ 1:00pm</li><li>Friday, January 1, 2027 | Closed</li></ul>' +
      '<p>Technical Support will be available for emergency issues as always during closed office hours. You can reach support in the system, by sending an email to support, or by leaving a voicemail on the tech support phone line.</p>' },
    { name: 'Thanksgiving', html:
      '<h2>Thanksgiving</h2><ul><li>Thursday, November 26, 2026 | Closed</li><li>Friday, November 27, 2026 | Close @ 1:00pm</li></ul>' +
      '<p>Technical Support will be available for emergency issues during closed office hours.</p>' },
    { name: 'July 4th', html:
      '<p><img src="media/announce/fireworks.jpg" alt="" width="960" height="540"></p>' +
      '<h2>Independence Day</h2><ul><li>Monday, July 5, 2027 | Closed</li></ul>' },
    { name: 'News', html:
      '<h2>New in your dashboard</h2><p>Lead reports can now be exported to a spreadsheet from the Reports page.</p><p>Questions? Message support.</p>' },
    { name: 'Outage', cls: 'outage', html:
      '<h2>Lead inbox is down</h2><ul><li>Status | Investigating</li><li>Started | 9:40am CT</li></ul>' +
      '<p>New leads are saved and will appear as soon as the inbox is back. No action needed.</p>' },
    { name: 'Maintenance', html:
      '<h2>Scheduled maintenance</h2><ul><li>Saturday, January 9, 2027 | 10:00pm – 2:00am CT</li></ul>' +
      '<p>The dealer system will be unavailable during this window. Websites stay online.</p>' }
  ];

  var REVIEW = /[?&]review=1/.test(location.search);
  var n = REVIEW ? +((location.search.match(/[?&]msg=(\d)/) || [])[1] || 1) : 1;
  if (SAMPLES[n - 1]) { card.innerHTML = SAMPLES[n - 1].html; card.classList.toggle('outage', !!SAMPLES[n - 1].cls); }

  build();

  // REVIEW: a quiet on/off for the card, in the variant bar at the foot of the page (remembered in this browser)
  var KEY = 'aan-login-notice', off = false;
  try { off = localStorage.getItem(KEY) === 'off'; } catch (e) {}
  var empty = card.hidden;
  function apply() { card.hidden = empty || off; if (!card.hidden && window.__cardSync) window.__cardSync(); }
  apply();
  if (!empty) document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'le-notice-toggle';
    b.innerHTML = 'Notice <i aria-hidden="true"></i>';
    function mark() { b.setAttribute('aria-pressed', String(!off)); b.title = off ? 'Show the announcement' : 'Hide the announcement'; }
    mark();
    b.addEventListener('click', function () { off = !off; try { localStorage.setItem(KEY, off ? 'off' : 'on'); } catch (e) {} mark(); apply(); });
    // shares the small fixed tray at the foot with the scene's review tools (roof3d.js adds Camera to it with ?review=1)
    var tools = document.querySelector('.le-rev-tools');
    if (!tools) { tools = document.createElement('div'); tools.className = 'le-rev-tools'; card.parentNode.insertBefore(tools, card.nextSibling); }   // right after the card: on a phone it sits under the notice
    tools.insertBefore(b, tools.firstChild);
  });

  function build() {
    var text = card.textContent.replace(/ /g, ' ').trim();
    var img = card.querySelector('img');
    if (!text && !img) { card.hidden = true; return; }
    if (card.classList.contains('outage')) card.classList.add('is-outage');
    var out = document.createDocumentFragment();
    if (img) { img.className = 'le-card-pic'; img.alt = img.alt || ''; out.appendChild(img); }
    var title = card.querySelector('h1, h2, h3, h4');
    if (title) {
      var h = document.createElement('h2'); h.id = 'le-card-h'; h.textContent = title.textContent.trim(); out.appendChild(h);
      card.setAttribute('aria-labelledby', 'le-card-h');
    } else { card.removeAttribute('aria-labelledby'); card.setAttribute('aria-label', 'Announcement'); }
    [].forEach.call(card.querySelectorAll('ul, ol'), function (list) {
      var dl = document.createElement('dl');
      [].forEach.call(list.children, function (li) {
        var parts = li.textContent.split('|'), row = document.createElement('div');
        var dt = document.createElement('dt'); dt.textContent = parts[0].trim(); row.appendChild(dt);
        if (parts.length > 1) { var dd = document.createElement('dd'); dd.textContent = parts.slice(1).join('|').trim(); row.appendChild(dd); }
        dl.appendChild(row);
      });
      out.appendChild(dl);
    });
    [].forEach.call(card.querySelectorAll('p'), function (p) {
      if (p.querySelector('img') || !p.textContent.replace(/ /g, '').trim()) return;
      var q = document.createElement('p'); q.textContent = p.textContent.trim(); out.appendChild(q);
    });
    card.innerHTML = ''; card.appendChild(out);
  }

  // Y Roof centres its sign-in column (Alex, 2026-12-15), so the card follows it: its top stays on the headline's
  // top at every height. offsetTop, not the box, so the headline's entrance animation does not move the card
  if (document.documentElement.getAttribute('data-lv-page') === 'y') {
    // also re-run whenever the card is switched on: a card hidden at load has no offsetParent, so it kept the CSS top
    var sync = window.__cardSync = function () {
      var copy = document.querySelector('.le-copy'), h1 = copy && copy.querySelector('h1'), op = card.offsetParent;
      if (innerWidth < 992 || !h1 || !op) { card.style.top = ''; return; }
      card.style.top = Math.round(copy.getBoundingClientRect().top + h1.offsetTop - op.getBoundingClientRect().top) + 'px';
    };
    sync(); addEventListener('resize', sync);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
  }
})();
