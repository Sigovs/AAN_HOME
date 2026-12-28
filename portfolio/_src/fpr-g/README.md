# Ferrari of Puerto Rico case, variant G: sources

`portfolio/ferrari-of-puerto-rico-g.html` and `.css` are BUILT from these parts. Edit here, then:

    python portfolio/_src/fpr-g/build_g.py

- `e/`: E's header, footer, base styles (`e.css`) and generic script, shared by G.
- `g/`: G's own chapters. `hero.*` = 01 Luce opening, `home.*` = 02 Home (the long capture), `ch3.*` + `g3.html` = 03 One buyer's
  path. `main.html` is the whole `<main>` (the g3 block is pasted into it from `g3.html`).
- The CSS link gets `?v=<md5 of the css>` on every build, so a browser never keeps an old file.
- `motion-plan.md`: the Ferrari motion plan (stillness, fast attack, long damped settle).
- `tools/`: helpers. They still have absolute Windows paths at the top; change them before running on another machine.
  - `nocache_server.py <root> 8791`: local review server with no-store and byte ranges (the film scrub needs ranges).
  - `path3.js`: captures the dealer site (site-v3 served on :8797) for chapter 03.
  - `long.js`: the long home capture in 4000 px parts (02).
  - `frames.py`: cuts the Luce films into webp frames (needs the ferrari.com films, local only, not in git).
  - `site_copy.py`: copies the dealer site into `media/case/ferrari-of-puerto-rico/site/`.
  - `shoot8.js`: QA screenshots + geometry, overflow and error check for 03.
