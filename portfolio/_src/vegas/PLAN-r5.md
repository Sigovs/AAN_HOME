# Vegas Auto Gallery case page: round 5 plan, "The Gallery" (art director, 2026-12-29)

Idea: `CREATIVE-r5.md` direction A, chosen by Alex. Manifest: `/Users/alex/Desktop/WORK/design_dna/TASTE.md` (canonical Mac
path, read; the build standard `.claude/rules/design-dna.md` beside it). This file directs only. No code here. Next: `designer`
reviews for buildability and builds, then `design-critic`, `spacing-critic`, `composition-color-critic`, then Alex.

**Clean slate (DNA102 step 0).** Nothing from rounds 3 and 4 is the base. Carried over: the client's facts and words, its
logo and films, the recording rules, Alex's rejections (wall of screens 1/10, Strip signs 1/10 "detskij sad"), the DS and the
floors. Moves already spent on this case and banned here: the wall of feeds, banks, diptych-of-feeds, the road camera, signs,
cabinets, bulbs, marquees, channel letters, posts, the veil, the slowed Strip cuts G1-G6, Bungee, Oswald as sign type.

---

## 0. What I looked at, live and full size (2026-12-29)

Live, in Chrome through Playwright, 1440x900 and 390x844, frames at load (0.6 / 1.5 / 3.5 s), mid-scroll and settled
(scratchpad `ad5/`, plus the creative director's `v/` set from the same afternoon):

- **Wynn Las Vegas.** The entrance is one film, the gold script on the building, held a long time with nothing over it;
  then bone-white rooms, a serif headline, small labels, photographs alone. The money in Las Vegas is quiet. **Take:** one
  thing large, held, everything else small; never neon.
- **Gagosian, Exhibitions, 390.** Tall condensed capitals once (the room name), then one work per screen on white, and under
  it the label: dates, title, the address. Nothing else, no card, no frame. **Take:** the label grammar and the white wall.
- **Hauser & Wirth** (behind consent walls at both widths, as the CD found): the same grammar, the work first, the label
  under it, the address as a line of the label. **Take:** the address belongs in the label.
- **Aman, Amangiri.** One photograph per mass on bone, very small serif type, a huge amount of air, the page waits for you.
  **Take:** the air and the patience.
- **A. Lange & Söhne.** Each watch alone on white with reference, name, case metal; the label is a fixed system, the same lines
  in the same order on every object. **Take:** the label as a system.
- **RM Sotheby's.** Pure black story bands against white lot grids; the car alone in each picture; one quiet serif.
  **Take:** black is a room you enter on purpose, not an alternating band.
- **Vault, rating 3:** Rolls-Royce (the film can be enormous because the type is tiny; long holds), Oil Stain Lab (one thing
  held still while the picture changes), Semler Premium (real stock shown flat, large and calm on a pale ground), United
  Carriers (one continuous journey).

The media, full size (contact sheets of every file, every 2 s; the source film at 26.5 s full frame): see §8.

---

## 1. Design Read

- **Deliverable / audience / family:** a case page in AAN's portfolio, read by dealer principals deciding whether AAN can
  present them like a luxury house; family: portfolio case, featured.
- **Mandate:** INVENTION inside AAN's chrome. Header, footer, DS type roles, controls and the page transition are AAN's and
  carry through untouched; the layout is free (DS clause for featured cases).
- **Dialect:** none named. No house dialect is a silent default; the gallery grammar comes from the references above, not
  from `auction-editorial`.
- **Dimensionality role:** ABSENT. No 3D, no camera, no scene. The only moving pictures are the works and the client's film.

**Governing sentence.**
*Vegas Auto Gallery calls itself a gallery, so its website is hung the way a gallery hangs work: one page to a wall, a
museum label beside it, and the Las Vegas night let in only in the one dark projection room.*

**Concept Gate (advice, run anyway).** CG1 passes: the white-room style is tied to this client's own word for itself
("gallery", "Brands we curate", "The Collection", "Life at the Gallery"). CG2 passes, one sentence, and it can be wrong (if the
hang does not change, it is a white page with screenshots). CG3: swap the hang for a grid and the sentence breaks, swap the
projection room for a band and the city loses its door; passes. CG4: strip all motion and the page still says the sentence
(walls, works, labels, one black room); passes. CG5: no move shared with Prestige, Pagani, FPR G, FGS, Lamborghini Miami or
Czinger (§9 ledger). CG7: every room carries the sentence (§2, column "how it carries it").

**Peak:** the projection room (room 5). **Signature move:** the lights coming up on the wall, bank by bank (§3).

**The ground.** Wall white `#F4F3F6`, cool with a breath of violet. Derivation: sampled from the client's own film at 26.5 s,
the lit interior of its glass showroom reads `#F9F7FB` at its brightest; the wall is that light one step down so a white page
recording frame never glows against it. Never cream, never warm. Ink `#0B0F14` (the client's own `bg`) is the projection room,
the dark before the lights and the street outside (header and footer).

**The header on a white wall.** The shared header is white type on dark and stays byte for byte. The band behind it is the
page's ink `#0B0F14`, exactly the header's height (`--hdr` 94 / 64), the same look as on every dark page; it is the doorway's
lintel, the street outside. Every room is clipped at the header line: nothing ever passes under it. No plate, no blur, no
gradient.

---

## 2. The rooms, in order

ONE FRAME for every room: the services `.wrap` box, frame width **F** and room height **FH = 100svh − hdr − 2·s-7** (top line
`hdr + 48`, foot line `100svh − 48`). Measured values:

| Width x height | F (left-right lines) | FH (top-foot lines) |
|---|---|---|
| 1280x720 | 1184 (48-1232) | 530 (142-672) |
| 1280x800 | 1184 (48-1232) | 610 (142-752) |
| 1440x900 | 1210 (115-1325) | 710 (142-852) |
| 1920x1080 | 1390 (265-1655) | 890 (142-1032) |

Every work: no device body, no shadow, no radius beyond the DS's, one hairline `--line-ink-rule` edge like a framed print's
fillet, playing at the site's own pace. Every label: `--s-7` (48) from its work. Between rooms: at least `--s-10` (128) of
bare wall, never a band, never a divider.

The hang changes every room. Seven hangs, none repeated: **wall text + work**, **the large single**, **pair on one base line**,
**projection**, **small work on a long wall**, **diptych**, then **the frieze**.

### Room 1. Home (the opening) · white after the lights · hang: wall text beside the first work

- **Work:** `d-home` (re-recorded, D1), desktop, 16:10, width `min(0.70F, FH·1.6)` = 847x529 at 1440, 829x518 at 1280x720,
  973x608 at 1920. Hung on the **left line**, vertically centred in FH.
- **Wall text** in the free right column (gap `--s-9` 96 to the work), set on the work's **foot line**:

  > **VEGAS AUTO GALLERY** (the page's one H1, Oswald 500 caps, `--t-store-name`, the DS role for a client's own name in its own face)
  > 01 / Home
  > vegasautogallery.com, 2026
  > Website, desktop, recorded at 1920 x 1200
  > Vegas Auto Gallery, Las Vegas, NV
  > Built by All Auto Network

  The H1 wraps to two or three lines in a 260-320 px column ("VEGAS AUTO / GALLERY"); that is the show title on the gallery's
  first wall, the label's presence.
- **How it carries the sentence:** the first wall of a show, the title on the wall beside the first work.
- **Pin:** 50vh, so the label is fully read before the walk begins.

### Room 2. The Collection · white · hang: the large single

- **Work:** `d-srp` (re-recorded on build day with D3, so the stock matches), `/used-inventory/`, at the room's full height:
  width `min(F, FH·1.6)` = 1136x710 at 1440, 848x530 at 1280x720, 1390x869 at 1920. Centred.
- **Label:** under the work's foot, `--s-7` below, flush with the work's **right** edge:

  > 02 / The Collection
  > vegasautogallery.com/used-inventory, 2026
  > Website, desktop, recorded at 1920 x 1200
  > Built by All Auto Network

  ("The Collection" is the site's own name for its stock, from the home page heading.)
- **How it carries the sentence:** the biggest work in the show is the client's own collection; it is given the whole wall.
- **Pin:** 80vh, the work held whole while one cycle of the recording plays (13 s at a reading pace is not owed; the hold is
  the scroll's, the film keeps time).

### Room 3. One car · white · hang: a pair on one base line

- **Works:** the vehicle page on desktop `d-vdp` (re-recorded, D3) and the same page on the phone `m-vdp` (re-recorded, M3),
  the same car, in stock on recording day with a full real photo set and no sash.
- **Hang:** both stand on **one foot line**, the phone taller than the desktop, like a sculpture beside a painting on one
  plinth line. Phone height `0.92·FH` (653 at 1440, 819 at 1920), on the **right**; desktop on the **left line**, width
  `min(0.58F, (phoneH − 158)·1.6)` (702x439 at 1440, 806x504 at 1920; at 1280x720 the rule gives 528x330 and the pair is
  centred). Gap `--s-9`.
- **Label:** on the wall **above** the desktop, top-aligned with the phone's top, left-aligned with the desktop (the space the
  shorter work leaves; ≥ 158 px is guaranteed by the rule above):

  > 03 / [the car's title exactly as its page prints it, e.g. "2020 Ferrari 488 Pista Base"]
  > Vehicle page, vegasautogallery.com, 2026
  > Website, desktop and phone, recorded at 1920 x 1200 and 780 x 1688
  > Built by All Auto Network

  No price on the label (a gallery does not print one; the price is in the work for whoever reads it).
- **How it carries the sentence:** one object, two faces, one label, the way a house shows a single piece.
- **Pin:** 60vh. Then `--s-10` of bare wall, the silence before the peak.

### Room 4. The projection room · **the one black room** · the peak · hang: projection

- **Work:** the client's own hero film, **whole**, at its own grade and speed, sound off: `Hero-Video-VAG-Website.mp4`,
  1920x1080, 28.37 s (re-encoded, F1). It opens and closes on the facade, so it loops on its own picture (12-frame crossfade
  only at the seam). It is the same film already playing small inside room 1's home page: there you saw it in a frame; here
  you stand inside it. That is where the city lives.
- **Hang:** full screen below the header line (`inset: hdr 0 0 0`, cover). Nothing on it: no label, no type, no veil, no
  control. On the phone the film keeps its true 16:9 at full width, centred in the black, the way a projection sits in a dark
  room (it is never cropped to portrait).
- **The doorway:** the black room's top edge is one straight horizontal line rising into view over the white; no gradient,
  no blur. The film is already running when the edge appears (never a dead frame).
- **Label:** after the pin, on the black, `--s-7` under the film's foot on the phone and in the room's lower left on desktop as
  the film releases, in `--tx-read`:

  > 04 / Las Vegas at night
  > Home page film, vegasautogallery.com
  > Video, 1920 x 1080, 28 s
  > Vegas Auto Gallery's own film, set in the site by All Auto Network

- **How it carries the sentence:** the only room where the Las Vegas night is allowed in.
- **Pin:** 220vh desktop, 160vh phone. The scroll only holds the room; the film plays in time and is never scrubbed.

### Room 5. Sell your car · white · hang: a small work on a long wall (the quietest room)

- **Work:** `m-sell` (kept), the phone recording of `/sell-your-car/`, height `0.80·FH` (568 at 1440, 712 at 1920, 424 at
  1280x720), its left edge on the 7/12 line of F. The seven twelfths of white wall to its left are the composition.
- **Label:** to the work's left, `--s-7` from it, right-aligned, on its foot line:

  > 05 / Sell your car
  > vegasautogallery.com/sell-your-car, 2026
  > Website, phone, recorded at 780 x 1688
  > Built by All Auto Network

- **How it carries the sentence:** after the city, a near-empty white room with one small work: the silence that makes the
  room before it the peak. The lights come up again here (§3).
- **Pin:** 60vh.

### Room 6. Service and Aftermarket · white · hang: diptych

- **Works:** `d-service` (kept) and `d-after` (kept, re-cut to end before the empty booking form, §8), equal size, width
  `(F − s-9) / 2` (557x348 at 1440, 647x404 at 1920, 544x340 at 1280), one top line and one foot line (measured to the pixel),
  set a touch above the room's centre.
- **Labels:** one under each, `--s-7` below, left-aligned to its own work:

  > 06 / Service
  > vegasautogallery.com/services, 2026
  > Website, desktop, recorded at 1920 x 1200
  > Built by All Auto Network

  > 07 / Aftermarket
  > vegasautogallery.com/aftermarket-department, 2026
  > Website, desktop, recorded at 1920 x 1200
  > Built by All Auto Network

- **How it carries the sentence:** two works a gallery would hang as a pair because they belong together (the workshop and
  the upgrades), never as a grid.
- **No pin.**

### Room 7. The frieze · white · hang: one long work across the wall

- **Work:** the site's Golden Knights band (`d-gk.webp`, 2784x690, kept; phone `m-gk.webp`, 684x460, kept), the full frame
  width F, about 4:1 (1210x300 at 1440, 1390x344 at 1920), centred in the room. A still, so its label says so.
- **Label:** under the work, `--s-7`, flush with its left edge:

  > 08 / Official luxury car partner of the Vegas Golden Knights
  > Home page footer, vegasautogallery.com, 2026
  > Website, desktop, still
  > Built by All Auto Network

  (The title is the band's own words, word for word.)
- **How it carries the sentence:** the last work of the show is the client's proudest partnership, hung low and long like a
  frieze at the exit.

### The close · white, then the street

See §6. Then AAN's shared footer on ink: you step back out into the night.

**Grounds in sequence:** ink (before the lights) → white (rooms 1-3) → **black (room 4)** → white (rooms 5-7, close) → ink
footer. The grounds do not alternate as bands: white is the gallery, black is the one room where the city is projected, ink is
the street on either side of the door.

### The label system (the type)

A fixed system, the same lines in the same order on every work (Lange), the address and medium as lines of the label
(Gagosian, Hauser & Wirth). All within `fx/tokens.css`, no tracking, sentence case, nothing above a label, no dash, no rule
drawn before it.

| Line | Role | Set |
|---|---|---|
| H1 (room 1 only) | the client's own name | Oswald 500 caps, `--t-store-name`, `--tx-ink`, line-height 1, negative tracking allowed at this size only |
| 1, number + title | `01 / Home` | Archivo 500, `--t-text` 16/26, `--tx-ink`, tabular figures |
| 2-4, facts | domain + year, medium, place | Archivo 500, `--t-label` 14 / 1.25, **`--tx-ink-read`** (80%; the 62% muted fails 4.5:1 at 14 px on the wall) |
| 5, credit | Built by All Auto Network | Archivo 500, `--t-label` 14, `--tx-ink` (the one line that names us is not quieter than the facts) |

Spacing inside a label: H1 to line 1 `--s-4` (16, AIR floor), line 1 to the facts `--s-3` (12), facts at `--t-label-lh`,
facts to the credit `--s-3`. Label width: 260-320 px, never wider. On black (room 4): the same, in `--tx`, `--tx-read`.

**Not Pagani's one line.** Pagani sets one decision per screen in `--t-statement` (28-44 px) as a headline. Here no line is a
statement, nothing is larger than 16 px except the H1, every line is a fact, and there are four or five of them in a fixed
order. If a label ever reads as a sentence about the work, it is wrong.

**Facts only.** From the live site (page names, the band's words, the car's title, the address) and AAN's work (built by
us, recording sizes, year 2026, status Live from `own.json`). No numbers we did not read. Re-read every URL, the car title and
the address on build day.

---

## 3. The opening and the signature move

The page **opens on the work**. On arrival the room is dark (ink), and `d-home` is already playing in its place on the left
line, at its final size: the client's dark site glows in the dark like a lit showroom seen from the road. Then:

1. **The lights come up, bank by bank, from the left.** The wall is three vertical banks (thirds of the viewport width under
   the header line). Each switches from ink to wall white with a fast attack (120 ms, ease-out) and no flicker, no glow, no
   gradient, starting 0.5 s after the first frame of the film and 320 ms apart. Three clean switches, never a fade through
   grey (FPR E's blended ground went through grey and was dropped).
2. **The wall text arrives last** (0.35 s after the third bank): the H1, then each label line, opacity only, 380 ms each,
   70 ms apart. No travel, no word-by-word.

It is the client's own glass box at night, lit from inside, which is exactly what its film shows. That is the signature
move, and it appears **twice only**: the opening, and room 5, when you step out of the projection room into the quietest
room and its banks come up again. Never in every room.

Started once the page and the first frames of `d-home` are ready; until then the poster stands in the dark room. If the
video stalls, the lights still come up at 1.5 s.

**Technique offers (Alex's to accept; the build takes the lightest means):**
1. *The banks as three DOM layers switching background colour (CSS transitions).* Serves "hung the way a gallery hangs".
   Cost: nil. RM still: lights on, label in. Phone: two banks (halves), same timing.
2. *The doorway into room 4 as a straight sticky edge (CSS sticky + one transform).* Serves "the night let in only in the one
   room". Cost: nil. RM still: the black room in flow. Phone: the same edge.

---

## 4. The black projection room

Covered in §2 room 4. Decisions in one place: the client's film whole, native grade, never slowed, never scrubbed, never cut by
us; full bleed under the header on desktop, true 16:9 in black on the phone; nothing on it; a straight top edge as the door;
a 220vh pin (160vh phone) during which the film plays in time; the label only after it, on the black; leaving is straight up,
the white wall of room 5 rising under it in the dark, then its lights come up.

---

## 5. Motion: what moves, and why

- **Lenis** on, built in `fx/mobile-chrome.js` (the page does not build its own): `anchors: true`, on `gsap.ticker` with
  `autoRaf: false` if GSAP is used for the pins, otherwise CSS sticky pins and Lenis alone. Not constructed under reduced
  motion.
- **The works play.** That is the page's one temporal idea (MJ2). Each recording starts when 40% of it is in view and pauses
  when it leaves; at most two decoders at once (room 3's pair, room 6's diptych).
- **Walls, works and labels move with the scroll at 1.0.** No parallax, no scaling, no sliding words, no zoom. The stillness
  of everything but the works is the luxury (Wynn, Aman, Rolls-Royce).
- **Each room's label comes in once** when its work has settled under the pin's start: opacity, 380 ms, 70 ms per line, no
  travel. It never leaves with an effect; it scrolls away with its wall.
- **Pin stops** (each one a held, composed frame): room 1 50vh, room 2 80vh, room 3 60vh, room 4 220vh, room 5 60vh. Rooms 6
  and 7 and the close are not pinned.
- **The lights**: opening and room 5 only (§3). **The doorway**: room 4 only.
- Transforms and opacity only; no filters on moving layers; nothing animates `background` on a moving layer except the three
  bank switches, which are fixed.
- Footage: straight cuts only, no effect on any video ("kak v detskom sadu" rule).
- Page transitions: the shared whip stretch (`services/services.css`), unchanged.

---

## 6. The close

On the white wall after room 7, `--s-10` below the frieze's label, inside F:

1. **The addresses**, two columns on one top line, each a small label block in the same system (title line 16/500, facts
   14/500 `--tx-ink-read`). Re-read the live footer on build day:

   > Sales
   > 5530 Rafael Rivera Way, Las Vegas, NV 89118
   > Mon-Fri 9-7, Sat 9-6

   > Service
   > 6551 Westwind Road, Suites 125-135, Las Vegas, NV
   > Mon-Fri 8-6, Sat 9-6

2. **Credits**, a third column on the same top line:

   > The show
   > Vegas Auto Gallery, Las Vegas, NV, 2026, live
   > Pages: Home, The Collection, Vehicle page, Sell your car, Service, Aftermarket
   > Type in the site: Oswald and Roboto Condensed
   > Film: Vegas Auto Gallery
   > Built by All Auto Network

3. **The next case, set small**, `--s-9` below, one line, `--t-next` Archivo 500, `--tx-ink`: "Pagani of Miami", linked
   (`pagani-of-miami.html`, as now), its button label on one line (`flex: none; nowrap`).
4. `--s-9`, then AAN's shared footer on ink, byte for byte.

The Golden Knights are room 7 (a work, hung), so they are not repeated here.

---

## 7. Lines, air, edges, the phone, reduced motion, no JS

- **ONE FRAME.** Every work, label and close column sits inside F and FH as tabled in §2. Before showing, measure every room's
  left, right, top and foot lines at **1280x720, 1280x800, 1440x900, 1920x1080** (plus 1366x768, 1512x860, 1728x1000), every
  pair's shared foot line to the pixel, the diptych's top and foot lines to the pixel.
- **AIR.** Label to title ≥ 16 (`--s-4`); work to label 48; block to block ≥ 48; room to room ≥ 128 of bare wall; the next
  case ≥ 96 from the credits and from the footer. Measure on the render.
- **Nothing under the header:** every room clips at `hdr`; the projection room's inset starts at `hdr`; pins stick at `hdr`.
- **No horizontal scroll** at any width (`overflow-x: clip` on the body; check 320 to 3440).
- **Phone (< 744), authored separately.** Phone recordings only, never a desktop recording shrunk, except in room 3:
  - Room 1: `m-home` (re-recorded, M1) at `0.72` of the room height, centred; the H1 and label under it, `--s-7`.
  - Room 2: `m-srp` at the room's full height (`100svh − hdr − 2·s-5`), centred; label under it after the pin.
  - Room 3: the pair stacked on one left line: `d-vdp` at full width (342 at 390) above, `m-vdp` below it at `0.62` of the room
    height, right-aligned; the label between them on the left.
  - Room 4: the film at full width, 16:9, in black, centred in the room; label under it.
  - Room 5: `m-sell` at `0.55` of the room height on the right margin, label on its left, foot-aligned.
  - Room 6: `m-service` and `m-after` side by side, equal, on one top line, labels under each.
  - Room 7: `m-gk` at full width.
  - Close: the three columns stacked.
  - Lights: two banks. Pins: room 4 160vh; others 40vh.
- **Tablet (744-1199):** desktop hangs and desktop recordings at the tablet's F; room 3's phone may drop below the desktop if
  the rule leaves the desktop under 480 px wide.
- **Reduced motion.** Lenis not built, no pins, no lights (the wall is white from the first paint), no label entrance. Every
  work is a poster of its first composed hold (never frame 0); the projection room is a composed still of the film (the Strip
  with Caesars Palace, about 6.6 s), full screen on desktop, 16:9 on the phone. Every room readable in normal flow.
- **No JS.** The same column as reduced motion. Every work's poster links to its live page on vegasautogallery.com (new tab,
  `rel="noopener"`). Labels, addresses, credits and footer are plain HTML.

---

## 8. Media: keep, re-record, delete

Presentation grade for everything new: desktop 1920x1200 from 2x frames, phone 780x1688, CRF 18-19, H.264 High yuv420p,
+faststart; CDP virtual time with the site's own Lenis respected; holds on composed frames (a section's top under the site's
sticky header); the pointer only around a click; the end dissolves into the start; frame-jump detector on every file; before
every phone clip, nothing ends right of `innerWidth`; accessibility widget and cookie bar hidden; no placeholder data; one
recording at a time.

| File | Now | Verdict |
|---|---|---|
| `d-home.mp4` | 1920x1200, 20 s, 10.7 MB | **Re-record (D1).** At about 2 s the hero's featured-car card is empty (still loading): a placeholder on screen. Frame 0 = the hero film's first frame (the facade). Holds: hero H1 with the film playing · Brands we curate · The Collection · Service · Life at the Gallery. 16-18 s, ≤ 8 MB |
| `m-home.mp4` | 600x1298 | **Re-record (M1)** at 780x1688, same holds |
| `d-srp.mp4`, `m-srp.mp4` | 1920x1200 / 780x1688 | **Re-record (D2, M2) on build day**, together with D3, so the stock agrees with room 3. Holds: popular makes · search row · first row · one card. Current files are the fallback |
| `d-vdp.mp4`, `m-vdp.mp4` | the 2020 Ferrari 488 Pista, with a "Sale pending" sash | **Re-record (D3, M3)** on one car in stock on the day, full real photo set, no sash, no "Extra Sample", no "Photos coming soon". Its title becomes room 3's label word for word |
| `d-service.mp4` | 1920x1200, 10.9 s | **Keep** (hero with its film, H1, service list) |
| `d-after.mp4` | 1920x1200, 10.9 s | **Keep, re-cut**: end before the "Book an appointment" form (empty fields read unfinished), dissolve into the start |
| `m-sell.mp4`, `m-service.mp4`, `m-after.mp4` | 780x1688 | **Keep**; check the last 2 s of `m-after` for the empty form, re-cut the same way |
| `d-gk.webp`, `m-gk.webp` | 2784x690 / 684x460 stills | **Keep** (room 7) |
| `d-sell.mp4` | 1920x1200 | Not hung (room 5 hangs the phone). Delete |
| `_src/vegas/src/Hero-Video-VAG-Website.mp4` | 1920x1080, 28.37 s, the client's film | **Cut F1**: the whole film, native speed and grade, CRF 19, 12-frame seam crossfade, check for baked flicker, ≤ 12 MB. Phone: the same file (it shows 16:9 at full width) |
| `_src/vegas/src/Hero-Video-VAG-Website-mobile.mp4` | 1280x720 | Phone fallback only if F1 is too heavy on 4G |
| `g1`-`g6`, `g6t` and every `-p` crop, with posters | round 4's slowed Strip cuts | **Delete** |

Posters: one webp per work at its first composed hold, same `?v=` bump on every re-cut asset.

---

## 9. What is reused from the current page and what is deleted

**Reused:** the shared header and footer byte for byte; `fx/mobile-chrome.*`, `fx/tokens.css`, `fx/arrive.js`, the whip
transition; the page's slug and its CASEPAGE entry in `portfolio/_pd_part.py`; the next-case link to Pagani of Miami; the
media kept in §8; the H1 role (`--t-store-name`, Oswald 500).

**Deleted:** every sign (pylon, marquee, channel letters, roof cabinets), every bulb and chase, posts and brackets, the veil,
the projective road camera and the two-speed flow, the `vs-*` markup, CSS and JS, `vegas-auto-gallery.js` as it stands,
`build.py` (rewritten from scratch for the rooms; new prefix, e.g. `vg-`), the `g1.webp` preload, and **Bungee** (drop it from
the Google Fonts link; Oswald 500 and Archivo stay). PLAN.md, PLAN-r4.md and CREATIVE-r4.md stay as history only.

**Ledger against spent kinds (CG5).** Live sea with floating recordings (Prestige): no ground world, no floating. One screen +
one statement (Pagani): labels of facts, no statement type. Configurator car / buyer's path / long capture (FPR G): none.
Product table (FGS): none. Album and turntable (Lamborghini Miami): none. Panel + device scene (Czinger): no devices. Wall
of feeds (r3), signs (r4): none.

---

## 10. Budgets

- **Scroll:** desktop about 1,050vh (rooms 1-3 ≈ 420, room 4 ≈ 320 with its pin, rooms 5-7 ≈ 230, close ≈ 80); phone about
  1,150vh.
- **Payload:** first 5 s ≤ 5 MB (the `d-home` poster, its first seconds, Oswald 500, Archivo). Page total ≤ 35 MB desktop,
  ≤ 18 MB phone. Largest asset F1 ≤ 12 MB, loaded from room 3's pin start. Videos `preload="none"` except `d-home`.
- **LCP** < 2.5 s on the `d-home` poster.
- **Decoders:** ≤ 2 at once.

---

## 11. Open, needs Alex

- Room 5's small work on the long wall is deliberately small (a phone at 0.80 FH beside seven twelfths of empty wall). It is
  the gallery's quietest move and the one most likely to read as "weak mass"; if Alex disagrees, it becomes the desktop
  `d-sell` at room 1's size, mirrored to the right line.
- Which car hangs in room 3 depends on stock on recording day.
