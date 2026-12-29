# Pagani of Miami case page: the plan (art director, 2026-12-28)

Directed from the canonical Design DNA (`/Users/alex/Desktop/WORK/design_dna/TASTE.md`). This file directs only: the
`designer` reviews it for buildability, then builds; `design-critic`, `spacing-critic`, `composition-color-critic` review
before Alex sees it. Target file: `portfolio/pagani-of-miami.html` (+ `.css`), media in `portfolio/media/case/pagani-of-miami/`.
Evidence (contact sheets, frames): `/private/tmp/claude-501/s/021571233529/scratchpad/pagani/ref/` (scratch, may be cleared).

---

## 1. What is real (inventory) and what is missing

**Our build (the work being shown).** Pagani of Miami, Prestige Imports child site, static HTML/CSS/JS, GSAP ScrollTrigger + Lenis,
reduced-motion static version. Status "Handed to developers" (own.json). NOT live: paganimiami.com still redirects to
prestigeimports.com/pagani-ast. Preview: https://sigovs.github.io/PRESTIGE_PAGANI/prototype/home/index_v2.html (noindex prototype;
never linked from the case, see the login-handoff rule).
- Repo: https://github.com/Sigovs/PRESTIGE_PAGANI. Mac copy `/Users/alex/Desktop/WORK/PRESTIGE/_____PAGANI PRESTIGE` is **4 commits
  behind origin** (Service and Contact pages exist only on origin and on GitHub Pages). Record from an up-to-date copy
  (`git pull --ff-only` there, only `MOBILE MODELS/` is untracked) or straight from GitHub Pages.
- 14 pages (all return 200 on Pages): home `index_v2.html`; 11 model pages (utopia, utopia-roadster, huayra-r-evo-roadster,
  huayra-bc, huayra-codalunga, huayra-codalunga-speedster, huayra-epitome, huayra-tricolore, imola, imola-roadster,
  zonda-hp-barchetta); `service.html`; `contact.html`. (`index.html` = v1, not shown.)
- Home sections (live, 1440): hero film "The car's atelier overtakes time, like the blowing wind." · The Pagani collection (lineup:
  Utopia, Utopia Roadster, Huayra R Evo Roadster, Huayra BC; arrows, cards, keys, swipe) · Grandi Complicazioni (four full-screen
  scenes, pinned) · Art and science (engine film) · Horacio Pagani (four chapters 1972 / 1979 / 1983-1991 / 1999, signature) ·
  Service · Grand Opening ("A new chapter in Miami", WATCH THE FILM dialog) · Visit the showroom (form) · footer. Home is 14,940 px.
- Model pages: Exterior / Interior / Engine / Gallery / Visit the showroom; "Register your interest" enquiry. Utopia 11,754 px.
- Hypercars drawer (`models-menu.js`): every Pagani by family as on pagani.com (HANDOFF: 25 models, Zonda 10, Huayra 6, Utopia 2,
  Grandi Complicazioni 7). The HANDOFF says 8 local pages; there are now 11: **re-count the drawer on the live build before any
  number is written.**
- Phone version authored separately: 20 upright pictures Alex made for the phone (`MOBILE MODELS/*_m.jpg` + `tricolore_index_mode_m.mp4`),
  commit log: "Alex's upright _m pictures are the phone's only: never on desktop". Utopia pair exists: `model_hero_utopia_m.jpg`.
- Films inside the build (`prototype/home/assets/`): `hero2.mp4` (Alex's cut of Pagani's "Pagani Automobili lands in North America",
  53.8 s; DSV / Saima Avandero carrier logos in frame around 18-34 s), `art-engine-loop.mp4` (8.5 s), `gcs-tricolore-film(-m).mp4`,
  `service-film.mp4` (19.2 s), `video/grand-opening-loop-d.mp4` (1920x1080, 48.8 s) / `-m`, `video/grand-opening-film.mp4` (54 s, with sound).
- Stills: Pagani press originals (curated, `research/press-images/`, MANIFEST.md), about-chapter backgrounds, Horacio cutout (background
  removed, edit only), GC cutouts (edit only, sidecars `gen-*.txt`). Logos: `pagani.svg`, R Evo Roadster true SVG, the rest PNG
  (Utopia 950 px, Huayra BC 144 px: never upscaled). Horacio signature `IMAGES ALEX/signature.svg`.
- Facts we may print (own.json + HANDOFF + DATA_SOURCES.md): Client Prestige Imports · North Miami Beach, FL · Brand dealer site
  (Prestige Imports child site) · Pages: Home, 11 model pages, Service, Contact · Typefaces Istok Web, Roboto (+ EB Garamond if the
  render shows it; verify computed fonts) · 2026 · Handed to developers · palette #131417 / #FFFFFF / #BEC0C2 / #0B0B0B.
  Model figures only as quoted in DATA_SOURCES.md (pagani.com). Address/phones: "to confirm with Prestige" in HANDOFF, so not printed.

**Not ours / not usable.** `/Users/alex/Desktop/WORK/______MEDIA PAGANI` = Pagani **of Chicago** logos (EPS/PDF) and a 2025 docx:
another dealer, not this case. `research/pagani-miami-home-walkthrough.mp4` and `research/gc-scenes-*.mp4` are old builds: re-record.

**Gaps (stay gaps).** No launch / live URL. No metrics, traffic, leads, quote or client testimonial. No credits beyond AAN (no
named team). Image rights: Pagani press imagery and both films are "to be confirmed with Pagani / Prestige" (HANDOFF open item);
for a public portfolio this is Alex's call (§9). Forms not connected (never shown submitting). Header Inventory / Finance are `#`
placeholders (never clicked in a recording).

---

## 2. The reference, read live (konrad.design/work/vidmo, 1440x900 and 390x844, plus /work/crox and /work/eternal)

What it is: every case on konrad.design is **the same template**; only the client's work changes. Dark hero: tiny "(03) Film 2026",
the name set enormous, one row of four facts, and directly under it the site **already playing**, framed; on scroll the frame grows
to full bleed (frame edge disappears, ~600 px of wheel), then a light paper ground slides over it. The light run is a two-column
dossier: a **sticky left column** (name, one sentence, facts table with hairlines, chapter index 01-05 with the active one lit, the
CTA) and a right column of numbered chapters. Each chapter = one two-tone sentence (black claim, grey second sentence that names the
design decision: "Every scroll is a cut. / The next film grows out of a small frame until it fills the screen."), then one large
flat recording mounted on a dark plate, with a numbered figure caption under it ("02.1 Every scroll is a cut · Video 0:04"). Scale
rhythm: big frame, a strip of five thumbnails, big again, a pair. Phones: three bare screens (no bezel) in a row on a mid-grey band.
End: credits table, price line, next case, sticky footer that the page lifts off. Motion is almost nothing: the one grow, sticky
dossier, loops that play only on screen. Phone: the dossier goes inline, the hero plays the phone recording full width, the three
phones become a swipe row. 8,728 px desktop, 6,846 px phone.

**We take:** (1) a case page as a **system** (the case research of 2026-12-25 said our cases lack one: every case a new gimmick);
(2) the first screen = name + facts + the work already playing, which then grows to full bleed (Alex's own rule: "a case page opens
ON the work"); (3) the sticky dossier with the chapter index; (4) the two-line chapter statement: what you see / the decision behind
it; (5) recordings flat, large, mounted, with figure captions; (6) bare phone screens in a row; (7) tonal rhythm dark → light → dark.
**We don't take:** mono uppercase tracked labels (house: no tracking, Archivo 14/500 sentence case), "01 — Idea" (dash before a
label, U28), the soft haze/glow around the plates (house: no glow), yellow CTA and "Sites from $1,500", the skateboard, cream paper
(our light ground is cool silver, §4), their type. Links: https://konrad.design/work/vidmo · https://konrad.design/work/crox ·
https://konrad.design/work/eternal.

Vault, seen live the same session: morningstar.ventures (rating 3, Alex: "for a portfolio, fire"; restraint, one ground, one
object), rolls-roycemotorcars.com (luxury model presentation: photography huge, type small), unitedcarriers.com (one object led
through the page; we do NOT take a carried object, that is FPR G's spent move).

---

## 3. Directions (three, scored; one leaves)

**A. Il Taccuino (the notebook). 8.5/10. WINNER.** The case set like a page of Leonardo's notebook, which is Pagani's own
"art and science": every chapter mounts one screen of the build large, as the drawing, with a two-line note beside it, what you see
and the decision that made it. From Vidmo: the whole template (hero grow, sticky dossier, two-line statements, mounted recordings
with captions, phone row, credits), its quiet motion. Fits Pagani: the brand presents cars as works shown in a museum; the note line
is the "science" half, and the mats are the carbon and aluminium of the cars. It becomes AAN's case template (the next cases reuse it).

**B. Arrivo (the arrival). 6/10. Killed.** The case told as Pagani's arrival in Florida, cut on the client's films: the cars landing
in North America at the start, the Grand Opening night at the end, the site recordings as the stations between. From Vidmo: "every
scroll is a cut", each chapter's film growing from a small frame to full screen. Loses: the films are Pagani's and Prestige's, not our
work, so the decoration takes the stage from the work (Prestige Marine lesson, 3/10); one device repeated per chapter; both films have
open rights (carrier logos in the hero film). **Carried into A:** open and close on the client's real world: the hero recording plays
Pagani's film inside our site, and the last chapter is the Grand Opening in Miami.

**C. Famiglia (the Hypercars index). 5/10. Killed.** The case organised like the site's own Hypercars drawer: Zonda, Huayra, Utopia,
Grandi Complicazioni as the page's index, each family a chapter of its pages. From Vidmo: the dossier index as the spine, thumbnail
strips. Loses: the 11 model pages share one structure, so the chapters show one page eleven times (template read, a catalogue, not
a route); Zonda has one page here, so a near-empty family. **Carried into A:** the volume: all 11 model pages and the drawer as one
contact figure (chapter 02).

Spent moves, refused before scoring: the car carried across interfaces (FPR G 03), the floating device scene / tilted plane
(Czinger P4, PM 06), a ring or circle reveal (PM brands), any sea or boat, a scroll-driven phone strip (PM 06), a fake pointer.

---

## 4. The winner

**Governing sentence.** *Every chapter mounts one screen of Pagani of Miami at full size and writes beside it, in one line, the
decision that made it: the art large, the science in the margin.* (It could be wrong: the alternative is that the work should speak
with no note at all. The note is what tells a dealer we engineered it.)

**Design Read.** Deliverable: portfolio case page, AAN v2 chrome, audience luxury dealers and the makers looking over their shoulder.
Mandate: new page on the existing case pipeline (header, footer, DS tokens, Lenis, whip transition carried untouched). Dialect: none
named; the DS is the law, the layout is free. Dimensionality: ABSENT (flat recordings; no 3D, no WebGL).

**Ground and type.** Three grounds, one system: hero and close on Pagani's own ink `#131417`; the dossier run on a cool aluminium
`#E7E8E9` (the build's silver `#BEC0C2` lifted; not cream: colour-taste forbids a default warm paper); the phone band on silver
`#BEC0C2`. Every recording sits on an ink mat `#131417` with a hard edge, inset `--s-8` (64) on desktop, `--s-5` on the phone: no
shadow, no glow, no radius beyond the DS frame radius. The DS has only white-on-dark text and line tokens: add the light-ground set
**into `fx/tokens.css` on purpose** (`--tx-ink #131417`, `--tx-ink-read` 80%, `--tx-ink-muted` 62%, `--line-ink-rule` 16%,
`--line-ink-frame` 40%) and show them on `design-system/index.html`. Statements need a role the DS lacks: add `--t-statement`
(Archivo 500, 44/48 at 1440, 28/32 at 390, -0.02em is allowed on large display only; line 1 `--tx-ink`, line 2 `--tx-ink-muted`).
H1 is the DS page title (Big Shoulders, caps, `--t-h1`). Labels "01 / Lineup" Archivo 14/500. Captions 14 px muted, tabular figures.

**Signature move: recomposed, not cropped (chapter 05).** The Utopia's desktop hero, mounted 16:10, narrows on the scroll towards a
phone's proportion; at the point where a crop would start to cut the car, the picture cross-fades in the same box to Alex's upright
photograph made for the phone (`model_hero_utopia_m.jpg`, as rendered on the phone page), and the box becomes the phone screen, which
then plays. It is the build's own decision (20 authored phone pictures) shown as one move, inside the work, not over it.

**Peak: chapter 04, Grandi Complicazioni.** The one full-bleed hold of the page. Silence in front of it (an ink band with only the
label and statement), the most scroll room, the largest asset.

**Feeling curve.** Hero: recognition, then immersion (the name, the film already playing, filling the screen) · 01 Lineup: clarity
(four cars, chosen by key) · 02 Model pages: abundance (eleven pages and the whole family in a drawer) · 03 Horacio: intimacy (the man,
four chapters of his life) · 04 GC: reverence (full screen, held, nothing else) · 05 Phone: surprise (it turns into a phone and the
picture is a different photograph) · 06 Miami: arrival (the opening night, service, contact) · Close: trust (credits, next case).

**Page budget (1440x900).** 1,560 vh ≈ 14,000 px (reference cases 14-16k; FPR was 22k). Each section's vh below.

---

## 5. Section plan, desktop 1440x900

Frame width `--F` = the FPR/PM formula `min(1210px, 84vw, (100svh - var(--hdr) - 2*var(--s-8)) * 1.6)`; in the dossier run the
mat fills the right column instead. Measure every mat's top and foot at 1280x720, 1366x768, 1440x900, 1512x860, 1728x1000, 1920x1080.
Motion tokens: the FPR G motion-plan easings (`--e-settle`, `--e-launch`); entrances are timed, scroll only drives the two moves
named here (hero grow, signature). Lenis from `fx/mobile-chrome.js`; pins are CSS sticky + one rAF progress driver (no ScrollTrigger
unless the designer proves sticky can't).

**S0 Hero, ink, 200 vh (100 grow + 100 cover).**
On screen: label "Case / 2026" (14/500 muted) at the wrap's left; H1 `PAGANI OF MIAMI` one line at `--t-h1` (116 px); `--s-6` below,
one row of four label/value pairs on hairline tops (Client Prestige Imports · Location North Miami Beach, FL · Pages Home, 11 model
pages, Service, Contact · Year 2026); `--s-7` below, the mat-less frame (hairline `--line-frame`, DS radius) at `--F`, R1 playing;
its top sits at about 46% of the screen so the first screen shows the name and the work at once.
Entrance (timed, once, after the poster is decoded): H1 rises out of a mask as one line, facts 80 ms after, frame opens from the foot.
Scroll 0-100 vh: the words leave straight up first (layers part: label, H1, facts; the H1 leaves as one line), the frame grows by
clip-path inset to 100vw x 100svh under the header (no scale on the video: no re-raster blur), hairline fades out. 100-200 vh: no hold;
the aluminium run slides up over the full-bleed film (the film is sticky beneath). Nothing crosses the menu.

**Dossier run, aluminium, chapters 01-03 (two columns).** Left column 4/12 (~340 px), sticky at header + `--s-6`: the name "Pagani of Miami" (statement role); one sentence (own.json text, verbatim); facts table with `--line-ink-rule` hairlines (Client, Location,
Category, Pages, Typefaces, Year, Status); chapter index 01-06 (current one `--tx-ink`, others muted; keyboard-focusable anchors);
DS CTA "Get Proposal". Right column 8/12 (~1,000 px): chapters.
Each chapter: label "01 / Lineup", `--s-4`, statement (two lines), `--s-7`, the mat (full column width, recording inset 64), `--s-4`,
caption "01.1 / The lineup, four cars by key / Recording 0:14". Between chapters `--s-10`. Entrances: mat rises 24 px and its picture
fills from the foot (timed), statement lines rise in a mask 80 ms apart, caption last. Leaving: plain scroll.

- **01 / Lineup, 150 vh.** R2. Statement (draft, §8): "Four hypercars on one stage. / Arrows, keys and a swipe change the car."
- **02 / Model pages, 230 vh.** Figure 02.1: R6 (Utopia page, top to footer at a human pace, ends on "Register your interest" opening
  with the car chosen). Figure 02.2, `--s-7` below: the contact figure, 4 x 3 tiles at the column width, each the 16:10 hero still of
  one model page (11) + the Hypercars drawer open (R8 still) as the 12th; name under each at 14 px; tiles share top and foot lines,
  gap `--s-4`. Not links (no hover owed). Statement: "Eleven model pages, one structure. / Exterior, interior, engine, gallery, and
  the enquiry with the car already chosen."
- **03 / Horacio Pagani, 160 vh.** Figure 03.1: R4 (the four chapters, pinned on the site, at the site's pace). Figure 03.2: a pair,
  half column each on one top and foot line: the 1972 and 1999 chapter frames (stills from R4). Statement: "Four chapters of one life.
  / The background changes with the scroll; the words are pagani.com's own history."

**04 / Grandi Complicazioni, ink, full width, PEAK, 240 vh.** 40 vh of ink with only the label and the statement (white set), left
on the dossier's left edge, vertically centred: the silence. Then R3 opens from the foot to 100vw x 100svh (clip-path, timed as it
enters, not scrubbed) and holds 150 vh while it plays at the site's own pace; one caption at the foot line, left. Exit 50 vh: straight
up. Statement: "Grandi Complicazioni, one screen each. / Four scenes held on the scroll; each logo opens its model page."

**05 / Phone, silver band, SIGNATURE, 220 vh.** Sticky stage 100svh, held for 120 vh of progress, then 60 vh rest, 40 vh exit.
p 0-0.15: label + statement arrive top-left (timed). p 0.15-0.6: the Utopia desktop hero (R10a, 16:10, ~880 x 550, ink mat
removed: bare screen with the DS hairline) narrows in width while its height grows to the phone's (box ends at ~330 x 714, 390:844),
`--e-shift`. The picture inside is `object-fit: cover` and its focal point stays on the car. At the aspect where the car's nose or tail
would leave the box (measure: about 1:1) the picture cross-fades (240 ms, timed, triggered once) to R10b, the upright photograph as the
phone renders it, header and words included. p 0.6-0.75: R10b hands over to R9c (Utopia page on the phone, playing). p 0.75-1: two
more bare screens slide in on either side to a row of three on one top and foot line (left R9a home, right R9b Grandi Complicazioni),
the outer two at 0.92 scale; only the centre plays until the rest, then all three. Statement: "The phone gets its own pictures. /
Upright photographs for every model, never cropped from the desktop." Caption "05.1 / Utopia, desktop and phone".

**06 / Miami, ink, 140 vh.** Wrap width, no dossier. Label + statement left; figure 06.1 the Grand Opening section as built (R12: the
site's section with "A new chapter in Miami" and WATCH THE FILM, the loop playing) at `--F` on its own lines; figure 06.2 a pair below:
Service and Contact heroes (R11 stills), one top and foot line. Statement: "A new chapter in Miami. / The Grand Opening film loops
muted; Watch the film opens it whole, with sound." (first line is the site's own heading).

**Close, ink, 120 vh.** Credits as a facts table (Design and build All Auto Network · Pages · Typefaces · Stack: HTML, CSS, GSAP
ScrollTrigger, Lenis · Status Handed to developers · Year 2026), then the next case name small on one line ("Next / Czinger Miami",
after the Featured order the next is the first) and "All work", `--s-7` from the footer. AAN footer identical to every page.

---

## 6. Phone 390x844 (authored separately, no scroll-linked transforms)

- **Hero:** label, H1 in two lines at the DS phone size, facts as a 2 x 2 grid; then R9a (home on the phone, 480x1040 file) full width
  390, sticky, and the dossier slides over it (CSS sticky only). First screen: name + facts + the top of the phone film.
- **Dossier** inline (not sticky): sentence, facts table, index as a two-column list. No CTA here (it lives in the footer chrome).
- **Chapters 01-03:** label, statement (28/32), mat full width (inset `--s-5`), caption. Desktop recordings shown on the phone at
  342 px are too small to read: 01 uses R9a's lineup part instead (phone recording, mat 4:5 cover crop on the car + nav), 02 uses R9c
  (Utopia phone) + the contact figure as 2 x 6 tiles, 03 uses R4 phone recording (R4m).
- **04 Peak:** R3m full screen 390 x 844, sticky, held 100 vh, plays only on screen.
- **05 Signature, phone version:** CSS sticky stacking at one top line: the desktop Utopia hero (342 x 214) sticks, then the upright
  phone picture (R10b, 280 x 606) covers it centred; caption "Same car, its own picture". Then the three phone screens as a native
  horizontal swipe row (scroll-snap, 280 wide, `data-lenis-prevent`, no autoplay of off-screen ones).
- **06 and close:** stacked; the Service / Contact pair becomes two stacked frames.
- Budget: ~9,000 px. Measure 390 / 375 / 430 widths, nothing touches (air.mjs).

---

## 7. Recordings to make (from the up-to-date build, served locally)

Method (the PM/FPR pipeline): Playwright Chromium on the GPU (`--use-angle=metal --enable-gpu --ignore-gpu-blocklist` on the Mac),
CDP virtual time (`Emulation.setVirtualTimePolicy` pause / advance 33 ms per frame) so CSS and WAAPI run true; every `<video>` paused
and driven by `currentTime` per frame (await `seeked`), because virtual time freezes media; the page's own Lenis; scrollbar gutter
hidden; fonts awaited; reduced motion OFF. Wheel input in small steps at a human pace (slow on pinned scenes, quicker on tables).
No pointer drawn; lineup changes by keyboard; menus open by a click that is not shown. Encode H.264 High yuv420p, +faststart, no
audio, 30 fps; posters = webp of the chosen frame. Check each for baked flicker (frame-to-frame luma), dead frames at the start,
overflow at the device width, and never record Inventory / Finance. Phone: mobile UA, touch, DPR 2, encode 480x1040.

| ID | What | Viewport → file | Length | Used in |
|---|---|---|---|---|
| R1 | Home hero: the film from 0 s (stop before 18 s, the carrier logos), then a human scroll into the lineup | 1440x900 DPR 1.5 → 1920x1200, ≤ 6 MB | 14 s loop, 0.5 s crossfade seam | S0 |
| R2 | Lineup: four cars by arrow key, 3 s each, the big logo and specs settling | 1440x900 → 1920x1200 | 14 s | 01 |
| R3 | Grandi Complicazioni: the four pinned scenes, 3 s held each, the wipes between | **1440x810** DPR 1.5 → 1920x1080 (full-bleed peak; 16:9 covers better) ≤ 12 MB | 16 s | 04 |
| R3m | the same on the phone (Alex's portraits, the Tricolore upright film) | 390x844 → 480x1040 | 14 s | 04 phone |
| R4 / R4m | Horacio: the four chapters on the pin, signature landing | 1440x900 / 390x844 | 14 s | 03 |
| R6 | Utopia page top to footer, human pace, then "Register your interest" opens with the model chosen | 1440x900 → 1920x1200 | 30 s | 02 |
| R7 | 11 model-page hero stills, settled, no header animation mid-way | 1440x900 DPR 2 → webp 1440 | stills | 02 tiles |
| R8 | Hypercars drawer open at a family (still; optional 6 s clip) | 1440x900 | still | 02 tile 12 |
| R9a / R9b / R9c | Phone: home (hero → lineup swipe), GC scenes, Utopia page (hero → held Exterior) | 390x844 → 480x1040 ≤ 3 MB each | 12-16 s | hero phone, 05 |
| R10a / R10b | Utopia hero still: desktop 1440x900 DPR 2; phone 390x844 DPR 3 (Alex's upright picture as rendered) | webp | stills | 05 |
| R11 | Service and Contact hero stills | 1440x900 DPR 2 | stills | 06 |
| R12 | Grand Opening section as built, loop playing, button visible | 1440x900 → 1920x1200 | 14 s | 06 |

Payload: first screen ≤ 2.5 MB (R1 poster ≤ 180 KB + first segment); page media ≤ 60 MB, everything below the fold lazy, films
play only on screen (P5: click pauses, no playhead, no timecode). LCP ≤ 2.5 s on the R1 poster.

---

## 8. Copy (drafts; every clause traced; Alex approves before build)

Statements in §5 are written only from HANDOFF.md, DATA_SOURCES.md, the site's own headings and the commit log; no slogans, no
numbers we did not count. The drawer count (25 / four families) appears only after the designer re-counts the live drawer. Captions
carry figure number, subject and recording length (a fact of our file).

## 9. Reduced motion, no JS

No grow, no pins, no signature move. Hero: H1, facts, frame at `--F` with R1's poster, click plays. Chapters in sequence with posters.
04: R3 poster in a frame-block of the page's lines. 05: the two Utopia stills side by side (16:10 and the upright phone picture) on one
foot line + the three phone posters in a row. Lenis not constructed.

## 10. NOT done

No device bezels, tilted planes, floating phones, carried car, ring/circle reveal, sea, sideways scroll strip, fake pointer, click
rings. No scroll-scrubbed film. No playhead, timecode bar, glow, haze, shadow, grain, tracking, dash before a label, ice card or plate
behind words. No cream ground. No Pagani mark isolated, distorted or used as a device; logos never upscaled past their pixels; the
case's own layer carries no Pagani logo. No Pagani of Chicago material. No invented copy, metric, quote, live link or price. No paid
generation. The client's screen is full bleed only in the hero grow and the peak.

## 11. Technique offers (for Alex; the build still takes the lightest means)

1. **GSAP Flip on the 02 contact figure** (TECHNIQUES §1): a tile opens into its model page's recording in the same place and closes
   back, serving "eleven pages, one structure". Cost: GSAP core + Flip, one more recording per tile (or one shared). Reduced motion:
   the tile links to the still at full size. Phone: off.
2. **Squeegee clip reveal** (registry `02-gsap-scroll-clip-path`) for the stills entering in 02 and 06, a printed "pulled" arrival
   that fits the notebook. Cost: small. Reduced motion: static. Phone: same, per tile.

## 12. For Alex (genuine calls)

(a) Pagani press imagery and the two films inside the recordings: rights for a public portfolio (HANDOFF lists them as unconfirmed for
the client site itself). (b) The aluminium light run is a first on our dark site; it is the decision, not an option.

---

## Round 2 (art director, 2026-12-28, after the build and three critics; design-critic 6/10)

Seen live at 1440x900 and 390x844, top to bottom. The diagnosis in one line: the page executes the Vidmo template so
faithfully that four chapters are the same picture (label, two lines, ink mat, caption). The governing sentence stays; what
changes is that **"one screen at full size" is now composed differently in every chapter**, so the reduced full-page read shows
six different shapes. One chapter (01) keeps the mounted figure as the template's reference; no other chapter may.

The shape of each chapter, the check the designer runs on the full-page contact sheet before showing:
01 mounted figure · 02 contact sheet + a side-by-side pair · 03 one wide frame, no mat · 04 held stops on ink ·
05 the frame that changes shape · 06 a triptych on one line · close on a picture. If two read alike at thumbnail size, it fails.

### R2.1 Chapters, one composition each (finding 1)

- **Dossier run shortened.** The sticky left column runs for 01 and 02 only and releases at the end of 02. Its content:
  name, the own.json sentence, the chapter index 01-06, the CTA. **The facts table is removed from the dossier** (see R2.5).
- **01 / Lineup: unchanged.** The one mounted figure (ink mat, inset 64, caption). It is the reference the others depart from.
- **02 / Model pages: the sheet first, no mat.** Figure 02.1 is the contact sheet, straight on the aluminium, at the full right
  column width, 4 columns x 3 rows, tiles on one top and foot line per row, gap `--s-4`, the model name under each at 14 px.
  11 model tiles; **the 12th cell is type, not a picture**: the statement of 02 set in that cell, top-aligned with the row's tiles
  (this replaces the statement above the figure; the label "02 / Model pages" stays above the sheet). Then figure 02.2: a
  side-by-side pair across the column, R6 (re-cut, R2.7) at 8 of 12 columns on the right, its caption and one line of note in
  the 4 columns to its left, bottom-aligned to the film's foot. No mat on either figure: hairline `--line-ink-frame` + DS radius.
- **03 / Horacio Pagani: one wide frame, no mat, out of the dossier.** The dossier has released, so R4 takes the full wrap at
  `--F` width, centred, hairline + DS radius, on aluminium. Label and statement under the frame, left, on the frame's left
  line (words after the picture, the inverse of 01). **The 1972 / 1999 pair is cut**: it repeats frames of the film above it.
- **04 / Grandi Complicazioni**: R2.3. **05 / Phone**: R2.4. **06 / Miami**: a triptych, ink ground. Label + statement top left
  on the wrap's left line; under it three frames of equal width on one top and foot line across the wrap, gap `--s-5`:
  Service (R11 still) · the Grand Opening (R12, the one that plays) in the centre · Contact (R11 still). One caption line under
  the row, not three. No mat. 06.2 as a separate pair is gone.

Losers: keeping the 01 scheme on 02/03/06 with small variations (the FPR F failure); a different ground per chapter as the
only difference (it would still read as one scheme in five colours).

### R2.2 Hero (finding 2)

- **Start frame: the Huayra script** (hero2.mp4 ≈ 7.5-8 s, the orange "Huayra" on the body, the first lit frame after the
  exhausts). Re-cut R1 so the recording's first frame is that beat and its loop runs to ≈ 17 s (before the carrier logos at 18 s),
  closing with the 0.5 s crossfade to the start. No frame of the black gap (film ≈ 5-7 s) may appear anywhere in the loop.
  **Poster = that Huayra script frame**, as rendered inside the site's hero (the client's nav and headline included).
  Loser: the wheel (≈ 8 s+) reads as any car; the script names the maker and gives the first screen its only warm colour.
- **Our header stays.** The AAN header is fixed and on top at every scroll position of the hero, desktop and phone (today the
  grown frame covers it at both widths: a defect of the concept, not of polish). The frame grows to 100vw x (100svh - header)
  and stops **under** the header line, as Prestige Marine's stage does.
- **Aspect: crop only at the foot.** The recording is 16:10; grown to a 16:9 screen it is wider than it is tall. Width fills,
  `object-position: top`, the excess leaves at the **foot** only. The client's recorded nav and headline are at the top and
  must stay whole. On a screen taller than 16:10 (rare on desktop) it does not crop: ink fills below. Loser: contain with ink bars
  on both sides (the full-bleed moment stops being one).
- On the phone the same rule: R9a full width under our header, never over it.

### R2.3 Peak 04 (finding 3)

- **Four held stops, one per scene.** Re-record R3 as four clips, one per scene, each the scene settled and held at the site's
  own pace (≈ 3 s each, loop seamless), plus the site's own wipe between them as recorded. The chapter pins for 4 x 100 vh;
  crossing a stop boundary plays the site's recorded wipe **in time** (≈ 0.8 s, not scrubbed), then the next scene holds.
  Scroll back plays it in reverse order. Every scene is seen. Loser: one longer hold of the existing 21 s film (the visitor still
  sees what the clock gives him, not the four scenes), and scrubbing (house rule: no scroll-scrubbed film).
- **Contain, never cover.** The recording is shown whole: no side crop at any width. **House rule kept: the site recording is
  not edge to edge.** The peak frame is the widest the rule allows: 100vw minus `--s-8` (64) each side, height by the
  recording's aspect, capped at (100svh - header - 2 x `--s-6`); centred on ink. It is still the page's largest frame and the
  only one with stops; that, plus the silence in front of it, is the peak. Loser: full bleed (the only precedent is FPR G 02, which
  Alex granted for that chapter alone; not taken without his word). If Alex wants it full bleed, it is one value.
- **The silence band stays** (40 vh, ink, label + statement), with the new statement (R2.6). The label stays "04 / Grandi
  Complicazioni"; the statement no longer says the name.
- Phone: the four phone scenes the same way (4 x 100 vh pin, each held, under our header), contain at full width.

### R2.4 Signature 05 (finding 4)

- **Ground: aluminium `#E7E8E9`.** Silver `#BEC0C2` is out of the page (it sat too close to the aluminium and read as dirt).
  The tonal rhythm becomes ink (04) · aluminium (05) · ink (06). Loser: ink (three ink chapters in a row from 04 to the close).
- **The desktop screen is never cropped.** The box still narrows from 16:10 towards the phone's 390:844, but the desktop picture
  inside is `contain`: it scales down whole inside the narrowing box, ink fills above and below it. The point of the move is the
  instant the picture changes: the box is now taller than it is wide (ratio 1:1, p ≈ 0.45) and the desktop screen is visibly
  too small in it; there the upright phone picture (R10b) **fills** the box in one crossfade (400 ms, timed, once).
  It reads as "this is not the desktop squeezed, it is another photograph", which is the chapter's own line.
- **No jump to the video.** Re-record R9c so its first frame IS R10b (same scroll position, same render); R10b hands to R9c with
  no visible change, then R9c plays.
- **Size.** The final phone box is 0.72 of the stage height (≈ 648 px tall, 300 wide at 1440x900; measure at 1280x720: never
  under 480 tall). The two side phones arrive at the **same size**, one top and one foot line (not 0.92: the scale step read as a
  mistake). Only the centre plays until the row is complete, then all three.
- **Phone (390):** no morph, no sticky. Label, statement, then the desktop still (R10a) at full width 342, `--s-5`, then the
  three phone screens as the native swipe row (280 wide, scroll-snap, `data-lenis-prevent`, scrollbar hidden), the first one
  R9c playing. The section ends `--s-9` after the row: no empty ground. Measure that the phones render (today they do not).

### R2.5 The close (finding 5)

- **Each fact once.** Hero: Client, Location, Pages, Year. Dossier: no facts (sentence, index, CTA). Close: the credits that
  appear nowhere else: Design and build All Auto Network · Typefaces · Stack · Status. One row of four label/value pairs on hairline
  tops, the same pattern as the hero's facts (the page closes in the shape it opened).
- **The page ends on a picture: the next case.** After the credits, `--s-9`, a full-width band of Czinger Miami's own
  footage (`media/case/czinger-miami/film-b.mp4`, poster film-b.webp; plays only on screen, muted), 70 svh, under our header line;
  on it, bottom left on the wrap line, "Next case" (14/500 muted) and **"Czinger Miami" small, one line** (statement size or less,
  never display), "All work" as the DS secondary control on the same line at the right. The AAN footer lies on the foot of that
  band (as on Prestige Marine: no plate under it, no gap). The whole band links to the Czinger case. Loser: a table and a word on
  ink (today), and a big next-case title (rejected on PM).

### R2.6 Copy (finding 6; drafts, Alex edits; every clause from HANDOFF / the site / the commit log)

A statement names the decision, never the heading the recording already shows.
- 01: keep. "Four hypercars on one stage. / Arrows, keys and a swipe change the car."
- 02 (now in the sheet's 12th cell): "Eleven model pages, one structure. / Exterior, interior, engine, gallery, and the enquiry with
  the car already chosen." The 11 is our count of local pages; the drawer number is not printed (the drawer tile is gone).
- 03: keep. "Four chapters of one life. / The background changes with the scroll; the words are pagani.com's own history."
- 04: "One car to a screen, held. / The scroll stops on every scene; the names beside it open the model pages."
- 05: keep. "The phone gets its own pictures. / Upright photographs for eight models, not crops of the desktop." (verify "eight"
  against `MOBILE MODELS/` before it ships; if it cannot be counted, drop the number).
- 06: "The opening night stays on the home page. / A muted loop holds the section; Watch the film plays it whole, with sound."
  The 06 caption "built from the model page's blocks" stays only if HANDOFF or the commit log says it; otherwise cut.
- Hero, close: no statement.

### R2.7 R6 Utopia (finding 7): kept, re-cut as a story

18 s, at 1920x1200, CRF 18 from 2x frames, virtual time. Holds on composed frames, each section's top under the site's sticky
header: the hero (2 s) · Exterior (2.5 s) · Interior (2.5 s) · Engine (2.5 s) · Gallery (1.5 s, a pass) · "Register your interest"
opening with Utopia already chosen (3 s held on the filled form). Travel between holds 0.8-1 s, eased; no fast scroll back: the
last frame dissolves into the first. Placed as 02.2 (R2.1). Loser: cutting it (02 would lose the proof that a model page is a
route to the enquiry, which is the statement's second half).

### R2.8 The drawer tile (finding 8): cut

The Hypercars drawer is a near-black panel; at 230 px it reads as a missing image. It leaves the sheet; the 12th cell is the
statement (R2.1). The drawer is not shown elsewhere. Loser: re-shooting it (still dark at any tile size; a crop of it would read
as a broken picture).

### Unchanged

Governing sentence, peak (04), signature (05), Lenis, no device bezels / glow / tracking / dash before labels, the technical
defects listed by the critics (the designer fixes them without direction). Page budget after Round 2: ≈ 14,500 px at 1440
(04 grows by 160 vh, 03 and 06 shrink, the close gains the band); phone ≈ 10,000 px. Then the three critics again, then Alex.
