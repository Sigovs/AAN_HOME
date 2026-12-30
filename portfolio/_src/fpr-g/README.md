# Ferrari of Puerto Rico case, variant G: sources

`portfolio/ferrari-of-puerto-rico-g.html` and `.css` are BUILT from these parts. Edit here, then, from the repo root:

    python3 portfolio/_src/fpr-g/build_g.py

- `e/`: E's header, footer, base styles (`e.css`) and generic script, shared by G.
- `g/`: G's own chapters.
  - `hero.*` = 01 Luce opening (the configurator car), `home.*` = 02 Home (the long capture). Both untouched by the 03-07 rebuild.
  - `rev.html` / `rev.css` / `rev.js` = 03 to the close, plan `PLAN-03-08.md` ("shot / reverse shot"): each chapter is
    Ferrari's picture full bleed with its credit on the frame's left line, then the dealer page built on that picture
    (label, H2, one line, the recordings in real phone screens and 16:10 desktop frames).
    03 The 2026 range, 04 Pre-owned (SRP + VDP), 05 After the keys (Hybrid guide, Smart Guides), 06 the peak (XX Programme
    film held by CSS sticky, the Corse Clienti photo passes over it) and the calendar, 07 the close (page count, credits).
    Layouts differ per chapter on the shared lines: 03 a spread above the screen, 04 the screen then words + the VDP phone on
    one foot line, 05 words beside the phones on their top line, 06 no title, a caption under the screen. Words, credits and the
    close sit on the page column (`.ex-w`); only the 16:10 screen is capped by the screen height and centred.
    06's run is 300svh (250svh with a -50svh overlap below 768): the film holds alone one screen, then the F2002 photo rides
    over it while a CSS view timeline dims the held film; its credit sits in the black band under the film.
    Normal scrolling: no script writes style from the scroll position; `rev.js` only uses IntersectionObserver (word
    entrances, load / play / pause of films, the peak film restarts when its run comes in). The only held frame is 06's sticky.
    Phone screens are a status bar (`#gp-sb`), the 390x715 recording and a browser bar (`#gp-bb`, the dealer's domain), so no
    page pixel sits under a rounded corner.
  - `keep.css` / `keep.js` = small rules for 01/02 carried over from the retired finish (reduced-motion removals, 02's phone
    mask and run, the paint name width, label hiding).
  - `main.html` = the whole `<main>`; `rev.html` is included at `<!-- @include rev.html (build_g.py) -->`.
- CSS = `e.css` + `hero` + `home` + `rev` + `keep`; JS = `hero` + `home` + `rev` + `keep`. The CSS link gets `?v=<md5>` on every
  build. Every re-cut film or picture gets a new `?v=` on its URL in `rev.html`.
- `motion-plan.md`: the Ferrari motion plan (stillness, fast attack, long damped settle).
- `tools/`:
  - `nocache_server.py <root> <port>`: review server with no-store and byte ranges (review on 8791 from the repo root).
  - `rec2/`: the recorder for 03-06. Serve the dealer v3 build (`~/Desktop/WORK/FERRARI PROJECTS/FERRARI OF PUERTO RICO/site/v3`)
    with `nocache_server.py . 8797`, then `OUT=<frames dir> node tools/rec2/rec.mjs <clip>` (clips in `clips.mjs`), then
    `python3 tools/rec2/encode.py`. Frame-stepped virtual clock (`clock.js`), smooth scrolls animated on that clock, snap off,
    CDP captures at 2x; desktop 1440x900 -> 1920x1200, phone 390x715 -> 780x1430; H.264 High yuv420p CRF 18, +faststart;
    12-frame loop dissolve; a frame-jump detector (`--fadespikes` dissolves an instant swap over 0.2 s); webp poster from frame 1.
    The SRP phone clip injects `.pr-srp__layout{grid-template-columns:minmax(0,1fr)}` (the site's grid overflows 390).
    The SRP stops on row 1: the 296 GTB card in row 2 carries the feed's placeholder colour.
    Record one clip at a time.
  - `long.js`: the long home capture in 4000 px parts (02). `frames.py`: cuts the Luce films (ferrari.com films, local only).
  - `site_copy.py`: copies the dealer site into `media/case/ferrari-of-puerto-rico/site/` (02). `seam.py`, `path3.js`,
    `shoot8.js`: older helpers, kept.
- Kit used by 03-07 (`portfolio/media/case/ferrari-of-puerto-rico/kit/`): `g-12c.mp4` + `.webp` (re-cut 2026-12-30 from
  `kit/g-12c/` frames 140-250 only, after the projected 12Cilindri logotype has gone: slowed 2x with ffmpeg minterpolate
  (mci), 12-frame dissolve at the seam, 8.6 s at 24 fps; the phone plays the same file in a 540 px band), `rec-range-2`,
  `rec-range-phone-2`, `rec-srp-2`, `rec-srp-phone-2`, `rec-vdp-phone-2`, `rec-hybrid-phone-2`, `rec-manuals-phone-2`,
  `rec-schedule-2`, `rec-schedule-phone-2` (`.mp4` + `.webp`), `g-sh-approved`, `g-sh-hybrid`, `g-sh-events` (one file per
  photograph: on the phone each shot is a band no taller than half the source's pixel height, so nothing is upscaled),
  `g7z-chase.mp4` / `-s.mp4` with posters, `g7x-stop.webp`, `g-pk-stop-s.webp`.
  `rec-range-phone.mp4` and the other 780x1688 phone recordings stay: variants D/E/F use them.

Facts used in 03-07 (checked against the v3 build, Dec 2026): nine pre-owned car pages (inventory.json, read 22 Oct 2026; three
still without photographs, three without a price, so the copy claims neither); 40 HTML pages in the build (the README's sitemap
lists 39 linked files). Chapter 01's facts still say "Pages 77": not verified, left as it is because 01 was out of scope.
