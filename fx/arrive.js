/* All Auto Network: arriving on a page. The home page streaks away on its own (fx/leave.js: its video and WebGL car
   cannot be photographed for the browser's page transition), so when the visit comes FROM the home page only the
   arrival plays (the "from-home" type, used by services/services.css). From any other page the whole whip plays,
   the old page out and the new one in (Alex, 2026-12-17: the stretch "kak s LOGIN to HOME", for the whole new site).
   Load it in <head>, not deferred: pagereveal fires before the first frame. */
addEventListener('pagereveal', function (e) {
  try {
    if (!e.viewTransition || !window.navigation || !navigation.activation || !navigation.activation.from) return;
    var from = new URL(navigation.activation.from.url).pathname;
    var section = /\/(services|website-development|search-engine-optimization|digital-marketing|social-media-technology|aan-website-system|login|portfolio)\//;
    if (!section.test(from)) e.viewTransition.types.add('from-home');
  } catch (err) {}
});
