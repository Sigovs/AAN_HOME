# Lamborghini Miami case: art direction plan (2026-12-29)

Direction: A "Sul giradischi" (CREATIVE.md, 8.3). View: the artlebedev.ru/web project album
(`portfolio/_src/alebedev-study.md`). Art director's plan; no code. Next: `designer` reviews it for buildability, then
builds `portfolio/lamborghini-miami.html` (sources in `portfolio/_src/lambo/`), then design-critic, spacing-critic,
composition-color-critic.

Seen live, 29 Dec 2026, on the local copy (`python3 -m http.server 8795` in `PRESTIGE/_____LAMBO PRESTIGE/site/`) at
1440x900 and 390x844 (mobile UA): index_v5, srp, vdp, model-temerario, ad-personam, our-story. The 19 usable turntable
photos and the 58 VDP gallery photos of CJ2602 were looked at full size. Probe and contact sheets are in the
scratchpad (`lamboad/`), not durable.

Kinds already spent, not reused: Prestige Marine (live sea, recordings on it), Pagani (one screen + one line), FPR G
(car turned by scroll, buyer's path), Vegas (wall of screens), FGS (product table), Czinger (panel + device scene).

---

## 1. Design Read

- **Deliverable / audience / family**: an AAN portfolio case page, one of the featured cases; read by dealer principals
  and brand managers deciding whether AAN can build for a top brand. Family: case album.
- **Mandate**: NEW page (no earlier Lamborghini case exists). Carries over only the shared chrome (`_chrome_header.html`,
  `_chrome_footer.html`), the DS (`fx/tokens.css`), Lenis, the Pagani `--hdr` / header-line clip, and the recording rules.
- **Dialect**: none of the house dialects. The client's world (Lamborghini CI: black, white, grey ramp, Giallo only
  inside the work, square corners) laid on the Lebedev album grammar. Anchor: the album. Signature: the turntable rows.
- **Dimensionality**: ABSENT. Flat bands, flat pictures. One scroll-linked motion only (section 3).

### Governing sentence

**The dealer already has a stage, one turntable before one curtain, and this page proves the site is built on it:
every screen of the site sits between the real cars from that stage, at full size, named by their paint.**

Concept gate: it can be wrong (if the turntable photos read as thumbnails, or the screens win, the page is a gallery);
it fails for any other client (no other dealer in our pile has this booth or these paint names). Passes.

- **Peak**: entry 04, the two turntable rows. Takes the most room (a full screen of rows), the silence before it
  (`--s-10` above its caption), and the page's only motion.
- **Signature move**: the stock line-up as two endless rows of the same booth drifting against each other with the
  scroll, each car named by its Lamborghini paint as listed.
- **Echo**: entry 06, one car all the way round the same turntable (many cars one angle, then one car every angle).

---

## 2. Grid, lines, air

- **ONE FRAME.** Content width
  `--W: min(100vw - 2 * max(64px, 8vw), (100svh - var(--hdr) - 2 * var(--s-7)) * 1.6, 1600px)`, centred. Every caption,
  every recording, every long capture, the phone row and the close start on its left line and end on its right line.
  At 1280x800 W = 1075, 1440x900 W = 1136, 1920x1080 W = 1424 (height-led: a 16:10 recording always fits the screen
  under the header). Measure left and right edges of every entry at 1280x720, 1280x800, 1440x900, 1920x1080 before
  showing; one line, no exceptions.
- **Full bleed** only for photographs and client films: entries 04, 06, 09, 13. Recordings and captures never run edge
  to edge.
- **Frames**: recordings and captures sit in a 1 px hairline, radius 0 (Lamborghini is angular). On white
  `rgba(0,0,0,.16)`; on ink the DS `--line-rule` (white 16 %). No browser bar, no device body, no shadow. The site's own
  header is the top of every recording.
- **Air**: label to caption sentence `--s-4` (16). Caption block to its picture `--s-7` (48). Entry to entry
  `--s-10` (128) desktop, `--s-8` (64) phone; a band change (light/dark) adds the band's own padding of `--s-9` (96)
  top and bottom. Before the peak, `--s-10` + `--s-9`.
- **Nothing under the header**: reuse the Pagani mechanism (`--hdr` 94 / 64, the `.pg-sec` header-line clip), so no
  picture or caption is ever seen through or under the mast. `scroll-padding-top: var(--hdr)`.
- **Captions** sit above their picture, left on the content line, measure 52ch. Never centred.
- **Phone (390)**: W = 100vw - 2 x `--s-5` (342). Every recording entry swaps to its own 390 recording of the same page
  (never a desktop recording scaled down); long captures swap to the phone scroll recording.

---

## 3. The one motion: the turntable rows (entry 04)

- **Content**: 18 stock cars in two rows, 9 each, every photo the dealer's own `-43-1024.webp`, whole, never cropped
  (the curtain and the corner shield stay; the 4:3 box is fixed, `object-fit: cover` forbidden, the photo is the tile).
  Under each car one label: model year + model, paint as listed.
- **Row 1 (drifts left)**: 86180 2024 Revuelto, Giallo Metallic · CJ2602 2024 Revuelto, Grigio Acheso Matt ·
  10914 2026 Temerario, Verde Mercurius Metallic · 10881A 2015 Huracán LP610-4, Nero Nemesis Matt ·
  10918 2026 Urus SE, Nero Noctis Metallic · CJ2622 2025 Urus SE, Grigio Keres Metallic ·
  85991Z 2020 Urus, Blu Astraeus Metallic · 86115X 2019 Urus, Nero Helene Metallic ·
  10913A 2023 Urus S, Grigio Hati Metallic.
- **Row 2 (drifts right)**: 86104X 2024 Urus Performante, Giallo Auge Metallic · CD2536 2023 Urus Performante, Rosso
  Mars Metallic · 86196X 2024 Urus S, Rosso Efesto Metallic · 86197J 2023 Urus S, Grigio Keres Metallic ·
  CJ2630 2024 Urus S, Oro Elios Metallic · 86184J 2024 Urus Performante, Giallo Auge Metallic ·
  86218 2024 Urus S, Rosso Efesto Metallic · 86198X 2024 Urus Performante, Grigio Hati Metallic ·
  86073X 2024 Urus S, Nero Helene Metallic.
- **Out**: CJ2607, 86168X, CJ2597 (listing and photo disagree, DATA_SOURCES rule); 86065X (shot from the other side,
  breaks the one-angle system). Source of every name: `research/inventory-capture-live/vehicles.json`, 30 Sep 2026.
- **Size**: tile 440 x 330 CSS px at 1440 (`clamp(300px, 30.5vw, 512px)` wide; never over 512 CSS, so a 1024 source
  is never upscaled on a 2x screen). Gap 4 px (`--s-1`) white. Label 14/500 under the tile, `--s-3` gap, ink muted.
  Rows `--s-7` apart. Full bleed, white ground.
- **Speed**: transform only, from the Lenis scroll value, linear, no easing of its own, no velocity skew. Progress p =
  pixels scrolled since the band's top met the screen's foot. Row 1 `translateX(-0.30 * p)`, row 2
  `translateX(-S + 0.30 * p)` where S = 0.30 x (band height + viewport height). Over the band's pass (about 1,760 px
  at 1440x900) each row travels about 530 px, a little more than one car. Track = 9 tiles, always at least
  100vw + 2 S, so no row end is ever seen. Runs only while the band is on screen (IntersectionObserver).
- **Reduced motion**: rows still, set at their mid-travel position (row 1 begins on the Revuelto whole at the content
  left line, row 2 offset by half a tile), so the still is a composed frame. Nothing else changes.
- **Phone**: both rows kept, tile 240 x 180, gap 4, speed 0.18 (about one tile of travel). No swipe, no touch handling:
  the page scroll drives it. Labels kept at 14 px, one line, ellipsis never (shorten to "Urus S, Rosso Efesto" if needed,
  the year moves to a second line).
- No other scroll-linked motion anywhere. Captions never animate. Recordings play only on screen and pause off it.
  Lenis on (`lerp .1`, `anchors: true`, not built under reduced motion, nested scrollers `data-lenis-prevent`).

---

## 4. Type

- **H1**: the client's face is Lambotype, proprietary, no licence granted (site `DESIGN_SYSTEM.md` §1.1). Use the
  site's own stand-in, **Roboto Flex** (Google Fonts, OFL, web use allowed): `wdth 25`, `wght 700`, upper case,
  tracking 0, `line-height .9`, size `--t-h1`, one line "LAMBORGHINI MIAMI" (two lines on phone if it ever wraps,
  broken by hand after LAMBORGHINI). Self-host a WOFF2 subset (Latin caps, wdth 25-100, wght 700). One H1. Used nowhere
  else.
- **Everything else in the AAN DS** (`fx/tokens.css`): entry label Archivo 14/500 sentence case, no tracking, set like
  "04 / Stock"; caption sentence Archivo `--t-text` 16/26, `--tx-read`; per-car labels 14/500 muted; next-case name
  `--t-next`. On white bands the ink equivalents: text `#000`, read `rgba(0,0,0,.8)`, muted `rgba(0,0,0,.62)`.
- No dash, rule or line before or around any label. No tracking. No glow.

---

## 5. Opening (entry 01) and its entrance

The page opens ON the work: under the header, one row (H1 on the left line, the caption sentence on the right half,
same baseline), then the home hero recording in its frame, already playing. At 1440x900 about 640 of its 710 px are on
the first screen. No title screen, no cover photo.

**Entrance (once, on load, after fonts and the first frame are ready)**: the H1 arrives in Lamborghini's own width
system: it is set at `wdth 100` (the CI's Normal) and condenses to `wdth 25` (UltraCnd) in 900 ms, fast attack, long
settle (`cubic-bezier(.16,1,.3,1)`), anchored on the left line, so the name tightens into the brand's voice while the
recording's first slide rises in by itself (the site's own entrance, recorded). The frame does not move. Real font
instances, never a scaleX: the letterforms are never distorted. Reduced motion: wdth 25 at once.

---

## 6. The album, 14 entries

Recording spec for every entry unless said: desktop viewport 1440x900 CSS at deviceScaleFactor 2, output
**1920x1200**; phone 390x844 mobile UA at 2x, output **780x1688**; 30 fps, H.264 High yuv420p, CRF 18-19, +faststart.
CDP virtual time (site animations stepped, 33 ms a frame); the site's own Lenis left on, every scroll driven on the page
clock; scrollbar hidden; fonts and images loaded before frame 0; the top announcement bar stays (it is the site).
Holds on composed frames (a section's top just under the site's header). Pointer: a transparent ring, shown only
around a click. The last 12 frames dissolve into the first, so the loop never shows a seam or a fast scroll back.
Every clip passes the frame-jump detector. Poster = the composed hold frame (webp), never frame 0 if frame 0 is dark.

| # | Ground | Label / caption (AAN's words, facts from the site) | Picture | Size |
|---|---|---|---|---|
| 01 | ink `#000` | H1 LAMBORGHINI MIAMI. "01 / Home" · *The home page opens on ten slides, from the lease offer to the house since 1988.* | REC `index_v5.html` hero. Frame 0 = slide 01 settled. Hold 2.4 s on each slide with its text fully in; pointer appears 0.4 s before each click on the hexagon next arrow, 10 clicks; slide 10 -> 01 is the site's own crossfade, the loop seam. About 28 s. Phone: same at 390, taps on the arrow, slides 01-05, about 14 s. | W, 16:10 |
| 02 | white `#fff` | "02 / Range" · *The range is one stage. Six models pass through it as you scroll.* | REC `index_v5.html#range`, the pinned showcase scrolled at a human pace: Revuelto, Revuelto SV, Temerario, Temerario Spyder, Urus SE, Urus SE Performante, hold 2 s on each settled car. No pointer. About 18 s. | W, 16:10 |
| 03 | ink `#181818` | "03 / Model page" · *Each model has its own page, down to the cars in stock and a form to ask.* | REC `model-temerario.html`: hero hold 2 s, In figures, Exterior, Interior, gallery, In stock, ends on the Inquire form top (hold 2 s). Pointer clicks one gallery arrow. About 24 s. | W, 16:10 |
| 04 | white, full bleed | "04 / Stock" · *The dealer photographs its stock on one turntable, before one curtain. The site shows every car in its own photo.* | THE ROWS, section 3. 18 photos `site/assets/img/inv/*-43-1024.webp`. | Full bleed, ~1 screen |
| 05 | ink `#000` | "05 / Inventory" · *The search: 22 cars, the filters on top, every card the car's own photograph.* | LONG CAPTURE `srp.html` at 1440, the whole page (7,210 px) with sticky bars unpinned, captured in 4,000 px parts (never one capture over 16,384 device px), tiles 2,400 px wide webp q86. Plain scroll past it. Phone: REC `srp.html` at 390, scroll through four cards with holds, about 14 s. | W, ~5,700 px tall |
| 06 | white, full bleed | "06 / One car" · *One car all the way round: the 2024 Revuelto in Grigio Acheso Matt, on the same turntable.* | 8 photos from the VDP gallery of CJ2602 (cdn-ds `.../ICC80512-ZHWUC1ZM0RLA00252/`), 1024x768, in walk-round order: `sz_97620/c1145837…` front, `sz_107696/cafa9df9…` front three-quarter, `sz_109828/ee2e3556…` side, `sz_111799/63058316…` rear three-quarter, `sz_105552/392cf7a0…` rear, `sz_111504/cb6aec23…` rear three-quarter left, `sz_109427/64978be5…` side left, `sz_108503/8c09f81b…` front three-quarter left. Never photo 2 (baked Prestige lockup band) or the VIN plate. Copy them into the case media; still. | 4 x 2 grid, full bleed, 4 px gaps; phone 2 x 4 |
| 07 | ink `#000` | "07 / Vehicle page" · *Its page: 58 photos, the price, the specification, one Inquire button.* | REC `vdp.html` (CJ2602): hold 2.5 s on the first screen, pointer clicks the gallery next arrow twice (2/58 to 4/58), scroll to the specification, hold, back up to the first screen by the end dissolve. About 16 s. Phone: same at 390 with swipes replaced by arrow taps. | W, 16:10 |
| 08 | white `#fff` | "08 / Phone" · *On the phone: home, search, the car, the model.* | Four bare phone RECs, 780x1688, each 10-14 s, each its own loop: home hero (taps through slides 01-03), srp (four cards), vdp (gallery, price), model-temerario (hero to In figures). All play together on screen. No device body, hairline only. | 4 across in W, gap `--s-6`; phone 2 x 2 |
| 09 | film, full bleed | none | FILM `site/assets/video/adp-hero-loop-d.mp4` (the client's own Ad Personam Revuelto reel, 1920x1080, 8 s), native size, straight loop, no effect, no text over it. Phone: `adp-hero-loop-m.mp4`. | Full bleed 16:9 |
| 10 | white `#fff` | "09 / Ad Personam" · *Ad Personam gets a page of its own, built on the dealer's own film.* | REC `ad-personam.html`: hero film hold 3 s, programme, process, the four stills; stops before `#steps` (its four steps are marked "confirm" in DATA_SOURCES) and never shows the form's submit. About 16 s. | W, 16:10 |
| 11 | ink `#000` | "10 / Our Story" · *Our Story tells the house from 1977 in the dealer's own photographs.* | REC `our-story.html`: hero hold, the three chapters, the quote, into the picture film; about 20 s. | W, 16:10 |
| 12 | white `#fff` | "11 / Archive" · *Irv David founded Prestige Imports in Miami in 1977. Lamborghini came in 1988.* | Dealer archive as objects on white, native sizes only: `archive-1988-1280` at 640 CSS (Irv David in the Countach), then `archive-1980-640`, `archive-1983-640`, `archive-1986-640` at 320 CSS each, one row; under each its year as a 14/500 label (the site's own captions). Never upscaled. | Inside W |
| 13 | film, full bleed | "14780 Biscayne Boulevard, North Miami Beach." (one label, on the ink above the film, never over it) | FILM `site/assets/video/grand-opening-loop-d.mp4` (the dealer's night aerial of the showroom, 1920x1080, 8.3 s), native, straight loop. Phone: `-m.mp4`. | Full bleed 16:9 |
| 14 | white `#fff` | "12 / The rest of the home" · *Past the cars the home goes on: service, collision, events, the house since 1988, the visit.* | REC `index_v5.html` from `#service` to the site footer: hold 2 s on each band's top (Service & parts, Collision, Our events, Since 1988, Visit), end on the footer with "Powered by All Auto Network" held 2.5 s. About 20 s. | W, 16:10 |
| close | ink `#000` | see section 7 | | W |

Entry labels count the site's chapters, so the two films carry none; the numbers in the "#" column are the album's.
Rhythm: ink, white, ink, WHITE BLEED (peak), ink, white bleed, ink, white, film, white, ink, white, film, white, close
ink. Light and dark alternate throughout.

Captions are final drafts; a long one loses words, never type size. Nothing says "live": the site is a review build.

---

## 7. Close (the shared case close, reused by every featured case)

On ink, inside W:
- **Credits** as label / value pairs, 14/500: "Client" Lamborghini Miami, a division of Prestige Imports · "Design and
  development" All Auto Network · "First build" 30 Sep 2026 · "Second client round" 22 Oct 2026. No "built in N days"
  (AAN has not given the number). No names AAN has not supplied.
- **What was built**, one line: Home, inventory search, vehicle page, model pages, Ad Personam, Our Story.
- **Next case**, small, one line, `--t-next`: "Next case **Prestige Marine**" (the same house, Prestige Imports) and
  "All work" beside it, both on one line, `flex: none; white-space: nowrap`. No film behind it here.
- Then the shared AAN footer (`_chrome_footer.html`). Close to footer `--s-9`.

---

## 8. Checks before anything is shown

- **Placeholder data**: `careers.html` is out (sample positions). No "Sample", "Coming Soon", "Photo to be confirmed",
  "Extra Sample" in any frame; Ad Personam stops before `#steps`; the home footer note "Please confirm price,
  availability…" is the site's legal line, it may stay. Look at every frame of every clip.
- **Phone overflow before recording**: run the no-element-right-of-innerWidth probe on each page at 390 (unclipped
  elements only). Run on 29 Dec: index_v5, srp, vdp, model-temerario all clean (scrollWidth 390); ad-personam and
  our-story to be run before their phone recordings.
- **Lamborghini marks**: the bull, the shield in each turntable photo and the wordmarks inside recordings are never
  cropped through, stretched, recoloured or animated. Photos keep 4:3, recordings 16:10 / 390:844, films 16:9.
  The H1 condenses only through the font's own width axis.
- **Hard rules**: no glow; no dash or line before labels (grep the CSS for `::before` / `::after` / borders on labels);
  no CSS-drawn devices; no effects on video (straight loops and the recordings' own dissolve only); no placeholders;
  every recording H.264 High yuv420p; run kill-ai-slop on the page.
- **Measure**: ONE FRAME edges and AIR gaps on the render at 1280x720, 1280x800, 1440x900, 1920x1080, 390x844; the
  rows' still under reduced motion; nothing under the header at any scroll position.
- **Vault**: the bar is the rating-3 references studied live (artlebedev Raketa / Start for the album, the frame and
  the phone row; Start's opposing strips for the rows). If the page reads as a template grid of screenshots, it has
  failed the bar, whatever the critics say.

---

## 9. Budgets

- Page about 16-18 screens at 1440x900; the peak band about one screen.
- First screen: entry 01 poster webp under 250 KB, its recording preloads metadata and plays; LCP under 2.5 s.
  Everything below `loading="lazy"` / `preload="none"`, played by IntersectionObserver.
- Recordings 3-6 MB each (10 desktop + 4 phone row + phone swaps), long capture tiles under 2.5 MB, rows 18 x about
  100 KB, walk-round 8 x about 100 KB, films as supplied. Largest single asset: the hero recording, under 8 MB.
- Roboto Flex subset under 60 KB.

## 10. Needs Alex's call

- None blocking. Optional: whether "Next case" should be Prestige Marine (same house) or the pile's next.

---

## Round 2 (2026-12-29, after design-critic 6/10, `review/design/lambo-r1/`)

Diagnosis: the stage shows up only in 04 and 06, so the rest reads as a screenshot album. Round 2 makes the
governing sentence literal: the cars stand **beside the screens that show them**. Every measurement is at 1440x900,
W = 1136, unless noted.

1. **Cars beside screens.** One stage tile kind, `.car`: the dealer's own `-43-1024.webp`, 4:3, whole (curtain and
   shield never cropped), max 512 CSS wide, hairline none, label under it 16/500 muted "2024 Revuelto, Giallo
   Metallic", `--s-3` gap. Same three-quarter-front angle as the rows. Placements, all looked at full size on 29 Dec:
   - 01: **86180** 2024 Revuelto, Giallo Metallic (opens the page).
   - 03 Model page: **10914** 2026 Temerario, Verde Mercurius Metallic.
   - 05 Inventory: the SRP's own first row, **CJ2630** 2024 Urus S Oro Elios Metallic · **86218** 2024 Urus S Rosso
     Efesto Metallic · **10918** 2026 Urus SE Nero Noctis Metallic: three tiles 376 x 282, gaps 4, exactly W, then
     the search showing the same three cards. (86218 and 10918: designer opens them at 1024 before use.)
   - 06 walk-round stays the car of 07 (CJ2602); no extra tile at 07.
   - No car invented for 02, Ad Personam, Our Story: their films and the archive are their cars.
   Caption row for 01 / 03: car tile 512 x 384 on the left line, words to its right (gap `--s-8`), both on one top
   line; the recording follows `--s-7` below.

2. **Type with presence** (artlebedev scale; no tracking, sentence case):
   - Entry label Archivo 16/500, muted. Label to sentence `--s-4`.
   - Caption sentence Archivo 400, **28/36** (`clamp(22px, 1.95vw, 32px)`), measure 26ch (about 520 px), `--tx` (full
     white / `#000`), not `--tx-read`. A long caption loses words.
   - Phone: label 14/500, sentence 20/28.
   - **H1**: Roboto Flex wdth 25 / 700, **56/52**, two lines "Lamborghini / Miami" in caps, beside the 86180 tile,
     on its top line; the 01 sentence 28/36 under it, `--s-6`. The wdth 100 -> 25 entrance stays.
   - First screen: header 94, tile top at 94 + 48 = 142, tile foot 526, home recording top 574 (326 px of it in
     view). The page opens on a car. The home recording's frame 0 and poster are slide 01 settled (never mid-crossfade);
     `currentTime = 0` before first play.

3. **05 search, about 1.5 screens.** Re-capture `srp.html` at 1440 with the scrollbar hidden (`scrollbar-width: none`
   and `::-webkit-scrollbar{display:none}` injected): measure the capture is exactly 2400 px wide with no dark strip at
   the right. One image: top of the announcement bar down to 48 capture px below the second row's Schedule
   consultation buttons (about 3,110 of 2,400-wide px), shown at W = about 1,470 CSS tall. Hard crop, hairline frame,
   no footer, no scroll animation, plain image `loading="lazy"`. Phone keeps `srp-m.mp4`.

4. **Order and sizes** (14 entries, four kinds, never two of a kind in a row except where named):
   01 car + H1, then home REC at W · 02 Range REC at W · 03 car 10914 + caption, Model REC at W · 04 PEAK rows, full
   bleed · 05 three SRP cars at W, then the cropped search · 06 walk-round, full bleed · 07 VDP REC at W · 08 phone row
   (4 across, gap `--s-6`) · 09 Ad Personam film, full bleed · 10 Ad Personam PAIR: desktop REC 844 x 528 + its phone
   REC 244 x 528 on the right, gap 48 · 11 Our Story PAIR mirrored (phone left) · 12 archive in W · 13 showroom film,
   full bleed · 14 rest of the home REC at W, trimmed to end on "Since 1988" + Visit (footer frame only as the last
   2 s). Entry to entry stays `--s-10`.

5. **Recordings.**
   - story.mp4: ends on a composed hold (the picture film's first full frame, 2 s), then the last 12 frames dissolve
     into frame 0. No half-empty white frame in the last 2 s: check frame by frame.
   - model.mp4 frames 265-267: re-record that scroll segment on the page clock (eased 1.0 s, snap off) and pass the
     frame-jump detector; never patch by dropping frames.
   - Weight: H.264 High yuv420p, CRF 21, `-preset slower`, keyint 60, +faststart; holds cut to 2.0 s max (2.4 s on
     home). Check SSIM >= 0.98 against the CRF 18 file and look at the darkest and the finest frame (cards text) at
     100 %. Targets: home <= 5.5 MB, model / rest <= 5, story <= 4, others <= 3; page media <= 38 MB (was 69).

---

## Round 4: hero Esploso (2026-12-30)

Alex scored the film-then-cut hero 3/10 (the idea, the big name, the cut). Direction A "Esploso" chosen from the creative
director's three. NEW hero, nothing of the old one kept. The home recording moves down into entry 01, where it belongs.

**Sentence**: the dealer's home hero, live and whole, comes apart in depth into the layers it is built from, each named
by what it is, and goes back together.

### The work on the stage
- `media/case/lamborghini-miami/hero/index.html`, written by `tools/hero_copy.py` from `site/index_v5.html`: the site's
  sprite, One Pay Lease bar, header and hero (slide 10 of 10, the Revuelto unveiling film, as the active slide; ten dots,
  pause, hexagon arrows), with the site's own `tokens_v4` / `main_v4` / `promo_bar` CSS, copied as is. No site script.
  The film is the site's own encode copied byte for byte (1920x1080 H.264 High, and the 720x848 phone cut).
- One document, five layers: `#l=film | copy | ctrl | promo | head` shows one layer, the rest keeps its box
  (visibility), so the five line up to the pixel. Each layer is an iframe of the stage's size: the site's media queries
  and svh see exactly the stage, the text is real DOM (sharp), nothing is a screenshot.
- The stage: from our header's line to the screen's foot, full width (nothing ever under our header). Black.

### Shot list (desktop and landscape tablets; scroll run 240svh, pinned)
| State | When | What is seen |
|---|---|---|
| 0 Black | 0 to the film's first frame (under 1 s) | black under our header. Intended: lamborghini.com opens the same way |
| 1 Film | film playing (or 0.7 s at most, its poster) | the film layer alone lights up, 900 ms, in its real slot with the slide's two vignettes |
| 2 Site on | 1.5 s after the light, or at the first scroll | lease bar and header fade in (500 ms), the headline and buttons glide in by the site's own entrance (48 px from the left, 750 ms, 80 ms staircase), the dot row and hexagons fade in. It is the dealer's home, whole |
| 3 Explode | scroll p 0.02-0.22 | one tilted depth axis (rotateY 24, rotateX -10, perspective 1800): film at the back, headline, controls, lease bar, header at the front, 5 planes spread on Z; the stack scales to fit right of the notes column. Each plane gets a hairline edge (white 16 %). Fast attack (ease-out on the scroll) and a long damped settle (exponential follow, tau 0.2 s) |
| 4 Held | p 0.22-0.55 | pin stop. Notes come in one by one (back to front), plain text on the black, each with a hairline to its plane. The film keeps playing, the dot keeps timing |
| 5 Close | p 0.55-0.78 | the planes close back (ease-in-out), notes leave first |
| 6 Whole | p 0.78-1 | the hero whole again, then the pin lets go and it scrolls up as a block into entry 01 |

No cut, no frame settle, no distortion (transforms are rotate / translate / uniform scale only, the film keeps 16:9).

### The notes (facts only; AAN's words; the source of each)
Column on W's left line, 14/20, the layer's name 14/500 white, the fact in `--tx-read`; on black, never over the film.
1. **Header**: The bull over Lamborghini Miami, the dealer's own lockup. (`DESIGN_SYSTEM.md`, header logo decision 30 Sep)
2. **Lease bar**: One Pay Lease, in the client's own words, on every page but the offer's own. (`promo_bar.css` head)
3. **Controls**: Ten slides, each on its own timer. Hexagon arrows after Lamborghini's own buttons. (`index_v5.html`
   ten dots; `DESIGN_SYSTEM.md` hexagon decision, corporate btn-icon-special)
4. **Headline**: Roboto Flex at its narrowest width, standing in for Lambotype. (`DESIGN_SYSTEM.md` §1.1, wdth 25)
5. **Film**: The dealer's own film of its Revuelto unveiling, slide 10 of 10. (`_tools/encode-oct-video.sh` lifestyle,
   client file REVUELTO-LAUNCH.mp4; the creative director's "Automobili Lamborghini S.p.A." credit was wrong for this film)
Our one line, the H1, 14/500 sentence case, above the notes: "Lamborghini Miami · built by All Auto Network".

### Phone and portrait (390): three layers, vertical
Header + lease bar on top, the film field in the middle (clipped at its own foot), headline + buttons + dots below;
they part vertically, scaled to fit, the H1 at the top and one note in each gap (merged texts: "Header and lease bar",
"Film", "Headline and controls"). Same timings.

### Reduced motion and no-JS
One composed still of the exploded state (`hero/still-d.webp` landscape, `still-m.webp` portrait, captured from the live
explode), the notes as real text placed on it, the H1 above. No iframe is created, nothing moves.

### Budget
5 iframes of one 12 KB document, CSS cached after the first; the film 1.9 MB (phone 0.7 MB). 60 fps target: transforms
and opacity only, no filter, no backdrop blur.

**Build notes (2026-12-30, after QA).** A short stage would cut the dealer's hero at its foot (the site sees our header's
share of the screen as a shorter window): below 760 px of stage (landscape) or 840 px (portrait) the copy gets that taller
window and is drawn scaled (1280x720: 0.82), so the hero is always whole. Notes come in only once the planes have settled
(e > 0.74), so no note ever crosses a moving plane. The copy's anchors carry no
href (inert picture of the work); its icon <use> links are kept.


### Critic pass (2026-12-30, critic 4.5/10: "the peak is in the wrong place")
The attack was the wow, the hold shrank it into a small diagram of one screenshot echoed by empty frames. Changed:
- **Every plane is clipped to its own content** (clip-path inset from the element's rect, read in the layer's document):
  header and lease bar full-width strips, headline its block, controls one strip (buttons, dots, arrows), the film whole.
  Only the film keeps the hairline frame.
- **A staircase, not a fan.** At the hold the strips lift above the film's top in the site's own order (bar, header),
  the controls drop just clear of its foot, the headline floats in front of the film where it stands on the site;
  Z gap 450 (1.8x), rotateX -7, rotateY -16, perspective max(4200, 4 x width) so the front planes are not blown up.
  The stack is fitted into the field right of the notes column (up to 0.8; 1920: film 912 px wide, 1440: 616).
- **Notes**: our line ("Lamborghini Miami · built by All Auto Network") is the column's first line; each note on the
  height of its plane's left edge; a leader only where it reaches that edge without crossing another plane (the
  headline's may run onto the film it floats on) and is at least 40 px long. All five notes reach opacity 1 by e = .97.
- **Phone and portrait (390, 768x1024)**: one group at a time at scale .85-.92: film, then headline + controls, then
  header + bar, each sliding in and out on Y; our line + that group's note show only while the group stands still.
  The reduced-motion still lays the three apart in one frame.
- **Entry 01 no longer repeats the hero**: rec/home.mp4 and home-m.mp4 are new recordings of the home below its slides,
  the showroom band ("In the showroom", new, then pre-owned, prices as listed on 30 Sep 2026), CRF 19, dissolve seam.
  The phone hero recording that section 08 needs is kept as rec/home-hero-m.mp4. Clips: clips.mjs home / home-m
  (the old hero clips stay as home-hero / home-hero-m).
- 390 exits (lamborghini-miami.js section 5): a word is gone by e .55 (x 15 px), never cut by the screen edge.
