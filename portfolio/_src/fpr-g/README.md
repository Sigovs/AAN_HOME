# Ferrari of Puerto Rico case, variant G: sources

`portfolio/ferrari-of-puerto-rico-g.html` and `.css` are BUILT from these parts. Edit here, then:

    python portfolio/_src/fpr-g/build_g.py

- `e/`: E's header, footer, base styles (`e.css`) and generic script, shared by G.
- `g/`: G's own chapters. `hero.*` = 01 Luce opening, `home.*` = 02 Home (the long capture), `ch3.*` + `g3.html` = 03 One car,
  from the card to the test drive (the carry-over, plan in `g3-plan.md`; Ferrari's film starts on its title frame by default, `?film=loop` gives the whole-car loop). `main.html` is the whole `<main>` (the g3 block is pasted into it from `g3.html`).
- The CSS link gets `?v=<md5 of the css>` on every build, so a browser never keeps an old file.
- `motion-plan.md`: the Ferrari motion plan (stillness, fast attack, long damped settle).
- `tools/`: helpers. They still have absolute Windows paths at the top; change them before running on another machine.
  - `nocache_server.py <root> 8791`: local review server with no-store and byte ranges (the film scrub needs ranges).
  - `path3.js`: captures the dealer site for chapter 03 (relative paths; serve `media/case/ferrari-of-puerto-rico/site/` on :8797,
    `PW_CHANNEL=chrome NODE_PATH=<node_modules with playwright> node path3.js <out>`); prints the card and drawer photo rects.
  - 03's film: `kit/g-12c.mp4` (frames 16-281 of `kit/g-12c/`, 24 fps, H.264 High yuv420p, +faststart) and `kit/g-12c-m.mp4`
    (1080x1350 crop on the car, ~2 Mbps); posters `g-12c(-m)(-title).webp` = frames 140 / 112.
  - `long.js`: the long home capture in 4000 px parts (02).
  - `frames.py`: cuts the Luce films into webp frames (needs the ferrari.com films, local only, not in git).
  - `site_copy.py`: copies the dealer site into `media/case/ferrari-of-puerto-rico/site/`.
  - `shoot8.js`: QA screenshots + geometry, overflow and error check for 03.

## 04-08, the finish, round 2 (PLAN-finish-2.md R0-R12), 2026-12-28

- ONE held stage, cut by the wheel. Markup `g/fin.html` (pulled into `g/main.html` at `<!-- @include fin.html
  (build_g.py) -->`), styles `g/fin.css`, script `g/fin.js`. Round 1's g4-g8 .html/.css are gone (copies in the
  scratchpad, fprg-r2/killed/src/).
- How it works: `.gfin-run` is as tall as the gears add up (`--run`, set by fin.js) plus one screen; `.gfin-st` is sticky;
  each chapter `.fc[data-ch]` is a layer; each `.slot` stacks its stills and shows one (`.on`, opacity, no transition).
  The gear table lives in `build()` in fin.js (desktop px per change; x0.75 below 992 px). Every cut waits for
  img.decode() and fires at most every 333 ms (a fast wheel jumps to the asked state, never through the ones between).
  Chapter changes are cuts in place; only the stage's arrival (04's white top over 03) moves. 07's chase (g7-chase.mp4,
  square g7-chase-s.mp4 up to 600 px) starts at 0 on its cut and plays only in that state; a click on the band pauses it;
  the pause button is visible on keyboard focus only.
- Without the stage (reduced motion, no script) each chapter is one screen in flow showing its `.fk` still.
- Image sources: `data-src` (desktop), `data-src-m` (below 992 px: 08's phone captures), `data-src-s` (up to 600 px: 07's
  square crops). 08's foot (dealer line + credits) sits in `.f8-w` on the desktop and after the stage below 992 px
  (fin.js moves it).
- Media in `kit/`, all ?v=1: g4-s0..s3, g5-plan-0/1, g5-p0..p3, g6-t0..t7, g6-pg0..pg3(-m), g7-b0..b5(-s), g7-stop(-s),
  g7-chase(-s).mp4/.webp, g8-c0..c4(-m). Round 1's media moved to the scratchpad (fprg-r2/killed/).
- Tools (scratchpad, not in git): fprg-r2/scripts/cap*.js (2x state captures from the site v3, served on 8805),
  make.py (stills), chase.py (the chase cut), qa2.js / geo.py (one shot per state + ONE FRAME / air measurements);
  fprg-finish/scripts/jumps.py (frame-jump check).

## 04-08, round 3 (PLAN-finish-2.md, Round 3 amendment R3.1-R3.6), 2026-12-28

- **Gears** (fin.js build(), px per change; below 992 px x 0.75): 04 4 x 520 · 05 5 x 260 (below 400 px wide the drawing
  is dropped: four photo states) · 06 six track cuts x 160 with three pages x 320 (Challenge, Club Competizioni GT,
  Modificata held with the last two) · 07 build 4 x 110 (1 on the phone), stop 940, chase 1800 · 08 5 x 260. The page
  exposes the table as `.gfin.__L` for the QA scripts.
- **07 full bleed, XX only.** Stills g7x-b0..b3 (1456x820 bakes at their own crop: Spa 30.9 FXX-K, Monza 10.3 FXX-K Evo,
  Spa 39.5 FXX-K Evo from above, Le Castellet 30.3 FXX-K + FXX-K Evo); phone g7x-b0-s (462x820). Stop g7x-stop (1920x1080
  from g7-fxxk, crop 200,360 2360x1327, chosen by scanning crops against the words' boxes at six screens) and g7x-stop-s.
  Chase g7x-chase.mp4 (Le Castellet 36.9-37.76, 47.8-48.84, Spa 62.0-62.5; 1456x820) and g7x-chase-s.mp4 (Le Castellet
  36.9-37.76, Spa 61.95-62.6, a panning 462 crop that keeps the car whole); plays once and holds its last frame. No scrim:
  every frame measured >= 5.4:1 (P90 under each text box, words hidden) at 1920-1024 and the phones.
- **08**: the Thermal Club fortnight, filter at All (g8x-c0..c4, desktop 1000x900 CSS at 2x, phone 390x640 at 2x).
  The site's rows have no hover style; the three middle states show the arrow's keyboard focus, the real state.
  The decisive still is a `<picture>` so a phone without script gets the phone capture.
- 05 window 4:5 by its width (`--ww`, no cqh in the template); g5-p1b from activity-p-1152 (no plate).
- Scratchpad tools for this round: fprg-r3/ (chase3.py, bake.py, best.py, stopscan.py, cap4.js, c07.py).

### Round 4 (2026-12-28)
- 07: build stills g7y-b0..b3 (+ -s 9:16 crops, used below 992 with states b0, b2 only), stop g7x-stop.webp (desktop) / g7y-b3-s.webp (below 992, the white FXX-K Evo whole). Label and credit full white. Chase g7y-chase.mp4 (4.92 s, 8 straight cuts, Spa / Le Castellet / Monza incl. the yellow 599XX at Monza 82.8, 3.13 MB) and g7y-chase-s.mp4 (1.85 s, 638 KB) loop; when the chase state starts the words leave upward.
- 08: captures g8y-c0..c4 (+ -m); .f8-ring is 03's 44 px pointer ring, placed per state from data-ring / data-ring-m (capture CSS px); phones show the sheet whole (contain, top).
- Spacing: 05 window on the top and foot lines (4:5, up to 7 columns); 06 page on the right line; blocks 48 apart; below 992 04 and 08 end on the foot line; no-JS chapters start under the fixed header; short phones drop 05's facts (window 255 x 318 at 360 x 640).
- Unused g7x / g8x files moved out of the repo.

### Round 5 (2026-12-28)
- 07: a foot darkening (.f7-b::after, gradient, lifts with the chase) under the words; p5 measured 1024-2560 and on the phones.
- Chase g7z-chase.mp4 (1456x820, 9 shots, 5.36 s, no duplicated frames; the source's picture is 820 lines, so 1920 wide is not possible) and g7z-chase-s.mp4 (720x1280, 6 shots, 3.44 s). Cut list: scratchpad r5/chase5.py.
- 08: captures g8z-c0..c4 (+ -m), the chosen row framed in the site's own focus style (base.css: 2px ink, offset 3px) as well as the site's focus on its arrow; desktop ring between date and name (sized to the gap), phone ring on the row's arrow, filter and form rings in empty field space.
