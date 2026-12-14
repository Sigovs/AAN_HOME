# All Auto Network (AAN) website — project rules

Static site, no build step. Edit `index.html` in each folder, then run `python make_v2.py`: it writes
`index_v2.html` / `index_v3.html` and rewrites the links between pages. Review build on GitHub Pages:
https://sigovs.github.io/AAN_HOME/ . Jarvis project #9.

## Before every push or deploy: is the site live?

The site is **live** when either is true:
- a `CNAME` file exists in the repo root (GitHub Pages writes it when a custom domain is connected);
- the Live URL of Jarvis project #9 is no longer on `sigovs.github.io`.

While it is a review build, nothing below is required. Once it is live, do these **before** the push,
without being asked, and say in the report that you did them:
1. **Self-hosted fonts.** Serve Big Shoulders (and any other Google Fonts) as WOFF2 from the repo.
   Remove every `fonts.googleapis.com` / `fonts.gstatic.com` link. (DNA-PRF-03)
2. **No third-party requests before consent.** Add a cookie-consent banner in the AAN tokens. Load
   nothing from another origin (analytics, embeds, fonts, maps) until the visitor agrees. (DNA-PRF-04)

**No pause buttons on autoplay clips.** Alex removed that rule for AAN on 2026-12-14. The studio rule
DNA-MOT-05 in Jarvis does not apply here. Reduced motion still stops all clips.

## Never commit

`3d/`, `fx/lights/`, `lab-lights.html`, `MOOD!!!!/`, `_checkpoints/`, `_screens-*/`, `.claude/`,
`.jarvis-report.json`, `jarvis/`. Add files by name, never `git add -A`. Push only when Alex says so.

## Feedback log

- **Copy**: AAN's own words only. No invented metrics or slogans. Comic sound words (TAP!, BAM!, PUFFF) are fine.
  A headline that is too long gets fewer words, never smaller type.
- **No dead frames**: motion starts at once. Trim slow starts out of clips. A loop never visibly stops.
  Seams close with a print-language transition.
- **Elegance over labels**: a loud number row was "kolhoz". Hints stay small. The kicker is an
  industrial plate with air around it, and the services strip opens full screen.
- **Kicker plate variants** stay as they are: number A/B/C (`?kick=`) and handle 1/2/3 (`?drop=`), default A + 1.
  Alex likes all of them (2026-12-14), so no choice is needed. Don't ask again, and don't remove the switches.
- **Bold and uneven**: panels overlap, tilt and sit at different heights. "Smelee."
- **Three versions**: v1/v2/v3 may differ in ground and scheme. Grounds on page 04: v1 paper `#efeadd`,
  v2 ink `#111113` with a soft blue/red glow, v3 night blue `#0c1627`. v2/v3 use the reverse logo.
  Choices go to Alex as three variants behind a switch.
- **Logos**: one primary and one reverse per version. The reverse is a real knocked-out file,
  never a grey filter.
- **Colour per service**: a colour already owned by another service page is not reused
  (green is 02's, so 01 v2 went violet).
- **Six services, six techniques**: 01–04 built (04 is the living comic). 05 is a Swiss grid, 06 liquid.
- **Clips**: actors are stacked-alpha H.264 joined in WebGL so Safari plays them transparent.
  Use `social-media-technology/tools/encode.sh`.
- **SEO game (02)**: you steer only with the pointer on the arcade screen. Off the screen, the car drives itself.
- **Page 05 (inventory lot)**: real car photos only, never drawn stand-ins; no white scan or light sweep over the lot
  ("imitation"); no rounded "soap-box" selection frames. Step 03 keeps the whole two-row lot as the table. A one-row
  version was tried live: it has its own charm but loses the mood; kept as an option, not now (Alex, 2026-12-14).
- **Rejected**: cheap stock ads, dealership-template looks, drop shadows on tape, a big "00 All services".
