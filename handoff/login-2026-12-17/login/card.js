/* All Auto Network — Dealer Login: the announcement side card.
   The card reads what staff type into the Elementor text widget, as WordPress outputs it:
     a picture (Add Media)            -> the top of the card, full width
     a Heading 2                       -> the title
     a bulleted list "date | status"   -> date/status lines (status in gold)
     plain paragraphs                  -> the note
     CSS class "outage" on the widget  -> the red card
   An empty widget (WordPress leaves <p>&nbsp;</p>) hides the card.
   The card is a pop-up with a cross; the quiet "Notice" switch at the foot opens and closes it.
   The content is rendered by the server (see README: the notice). */
(function () {
  'use strict';
  var card = document.querySelector('.le-card');
  if (!card) return;

  build();

  // THE POP-UP (Alex, 2026-12-16: "sdelaj eto kak pop up, s vikljuchatelem"). The card pops up a moment after the page
  // opens, never modal: the form stays free and never waits on it. The cross (or Escape) puts it away, and this browser
  // remembers that for THIS notice only: a new notice (other words) pops up again. "Notice" in the tray at the foot is
  // the switch: it opens and closes the card at any time.
  var empty = card.hidden, KEY = 'aan-login-notice-seen';
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sig = (function (t) { var h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return String(h); })(card.textContent.replace(/\s+/g, ' ').trim());
  var seen = false;
  try { seen = localStorage.getItem(KEY) === sig; } catch (e) {}
  card.hidden = true;
  if (!empty) {
    var x = document.createElement('button');
    x.type = 'button'; x.className = 'le-card-x'; x.setAttribute('aria-label', 'Close the announcement');
    x.innerHTML = '<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    card.insertBefore(x, card.firstChild);
    x.addEventListener('click', function () { if (PHONE.matches && sheetOn()) fold(); else close(true); });
  }

  // THE PHONE (below 992 px; Alex, 2026-12-16, the mobile pass): the notice arrives folded, as a strip under the header
  // with its own title, so it never covers the form. Tapping the strip opens the card as a sheet from the bottom; the
  // sheet's cross folds it back to the strip; the strip's cross puts the notice away (remembered, as the desktop cross).
  var PHONE = matchMedia('(max-width: 991px)'), root = document.documentElement, bar = null, scrim = null;
  // K2X (html[data-xp]): the open sheet is a true modal (the page behind it inert); on a short phone the strip never
  // shows: the Notice switch in the footer carries a lit dot instead, and tapping it opens the sheet
  var XP = root.hasAttribute('data-xp'), SHORT = matchMedia('(max-width: 991px) and (max-height: 640px)');
  function behind(on) { if (!XP) return; ['.mast', '.dx-board', '.foot', '.le-rev-tools', '.le-note'].forEach(function (q) { var e = document.querySelector(q); if (e) { if (on) e.setAttribute('inert', ''); else e.removeAttribute('inert'); } }); }
  function sheetOn() { return root.classList.contains('is-note-sheet'); }
  function unfold() {
    root.classList.remove('is-note-going'); root.classList.add('is-note-sheet'); behind(true);
    var cx = card.querySelector('.le-card-x'); if (cx) cx.focus({ preventScroll: true });
  }
  function fold(instant) {
    if (!sheetOn()) return;
    var done = function () { root.classList.remove('is-note-sheet', 'is-note-going'); behind(false); var o = bar && bar.querySelector('.le-note-open'); if (o && !bar.hidden && !(XP && SHORT.matches)) o.focus({ preventScroll: true }); else if (XP && sw) sw.focus({ preventScroll: true }); };
    if (instant || REDUCED) { done(); return; }
    root.classList.add('is-note-going'); setTimeout(done, 260);
  }
  if (!empty) {
    var title = card.querySelector('h2');
    bar = document.createElement('div'); bar.className = 'le-note' + (card.classList.contains('is-outage') ? ' is-outage' : ''); bar.hidden = true;
    bar.innerHTML = '<button type="button" class="le-note-open" aria-haspopup="dialog"><b></b><span>Open <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6"/></svg></span></button>' +
      '<button type="button" class="le-note-x" aria-label="Dismiss the announcement"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    bar.querySelector('b').textContent = title ? title.textContent : 'Announcement';
    bar.querySelector('.le-note-open').addEventListener('click', unfold);
    bar.querySelector('.le-note-x').addEventListener('click', function () { close(true); });
    scrim = document.createElement('div'); scrim.className = 'le-note-scrim'; scrim.addEventListener('click', function () { fold(); });
    var host = document.querySelector('main') || document.body;
    host.insertBefore(bar, host.firstChild); document.body.appendChild(scrim);
    card.setAttribute('role', 'dialog'); if (XP) card.setAttribute('aria-modal', 'true');
    PHONE.addEventListener('change', function () { fold(true); });
  }
  var sw = null, timer = 0;
  function isOpen() { return !card.hidden && !card.classList.contains('is-closing'); }
  function mark() { if (sw) { sw.setAttribute('aria-pressed', String(isOpen())); sw.title = isOpen() ? 'Hide the announcement' : 'Show the announcement'; } }
  function open() {
    if (empty) return;
    clearTimeout(timer); card.classList.remove('is-closing'); card.hidden = false; if (bar) bar.hidden = false;
    if (window.__cardSync) window.__cardSync();     // the card's top follows the headline, measurable only once shown
    try { localStorage.removeItem(KEY); } catch (e) {}
    mark();
  }
  function close(remember) {
    if (!isOpen()) return;
    if (remember) { try { localStorage.setItem(KEY, sig); } catch (e) {} }
    if (bar) bar.hidden = true;
    fold(true);
    if (REDUCED) { card.hidden = true; mark(); return; }
    card.classList.add('is-closing'); mark();
    timer = setTimeout(function () { card.hidden = true; card.classList.remove('is-closing'); }, 320);
  }
  // K2X: Tab stays inside the open sheet (its cross is its only control)
  addEventListener('keydown', function (e) { if (XP && e.key === 'Tab' && sheetOn()) { e.preventDefault(); var cx = card.querySelector('.le-card-x'); if (cx) cx.focus(); } });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { if (PHONE.matches && sheetOn()) fold(); else close(true); } });
  if (!empty) document.addEventListener('DOMContentLoaded', function () {
    sw = document.createElement('button');
    sw.type = 'button'; sw.className = 'le-notice-toggle';
    sw.innerHTML = 'Notice <i aria-hidden="true"></i>';
    sw.addEventListener('click', function () {
      if (XP && SHORT.matches) { if (!isOpen()) open(); unfold(); return; }      // K2X, short phone: the switch opens the sheet
      if (isOpen()) close(true); else open();
    });
    // shares the small fixed tray at the foot with the scene's review tools (roof3d.js adds Camera to it with ?review=1)
    var tools = document.querySelector('.le-rev-tools');
    if (!tools) { tools = document.createElement('div'); tools.className = 'le-rev-tools'; card.parentNode.insertBefore(tools, card.nextSibling); }
    tools.insertBefore(sw, tools.firstChild);
    mark();
    if (!seen) timer = setTimeout(open, REDUCED ? 0 : 1200);     // it pops up once the headline has landed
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

  // Y Roof and both Cockpits centre their sign-in column (Alex, 2026-12-15/16), so the card follows it: its top stays on the headline's
  // top at every height. offsetTop, not the box, so the headline's entrance animation does not move the card
  if (/^(y|k|k2)$/.test(document.documentElement.getAttribute('data-lv-page') || '')) {
    // also re-run whenever the card is switched on: a card hidden at load has no offsetParent, so it kept the CSS top
    var sync = window.__cardSync = function () {
      var copy = document.querySelector('.le-copy'), h1 = copy && (copy.querySelector('.le-tag') || copy.querySelector('h1')), op = card.offsetParent;   // the block's top: the gold plate when there is one
      if (innerWidth < 992 || !h1 || !op) { card.style.top = ''; return; }
      card.style.top = Math.round(copy.getBoundingClientRect().top + h1.offsetTop - op.getBoundingClientRect().top) + 'px';
    };
    sync(); addEventListener('resize', sync);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
  }
})();
