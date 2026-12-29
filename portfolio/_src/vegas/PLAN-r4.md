# Vegas Auto Gallery case page, round 4: "Signs of the Strip" (art director, 2026-12-29)

Manifest: `/Users/alex/Desktop/WORK/design_dna/TASTE.md` (canonical Mac path). Direction A from `CREATIVE-r4.md`, chosen by
Alex. Directs only: no markup, CSS or scene code. Next: `designer` (buildability review, then build), then `design-critic`,
`spacing-critic`, `composition-color-critic`. Target `portfolio/vegas-auto-gallery.html`, opened from the pile through
`CASEPAGE` in `portfolio/_pd_part.py`. **Clean slate:** nothing of round 1-3's stage, wall, banks, bands, labels or captions is
carried. From earlier rounds we keep only the facts, the client's films, the recording rules and the live-site findings.

Evidence (scratch, may be cleared): `/private/tmp/claude-501/s/021571233529/scratchpad/vr4/` (contact sheets of the hero film
and the lifestyle film, live scans of six sites at 1440 and 390, `sheet-*.jpg`).

---

## 0. What was studied live (own Playwright Chromium 1255, 1440x900 and 390x844, scrolled top to bottom)

- **vegasautogallery.com.** The home opens on the hero film; headings are **Oswald 300**, 50 px, caps, +1 px tracking (we drop
  the tracking). Page H1s read from the live DOM: Sell `YOUR EXOTIC DESERVES A SERIOUS NUMBER.` · Service
  `EXOTIC & LUXURY CAR SERVICE IN LAS VEGAS` · Aftermarket `THE AFTERMARKET DEPARTMENT AT VEGAS AUTO GALLERY` · Source
  `YOUR NEXT CAR. PRECISELY YOU.` · VIP `THE VEGAS AUTO GALLERY VIP EXPERIENCE` · Locations `LOCATIONS & HOURS`. Home H2s:
  `BRANDS WE CURATE`, `THE COLLECTION`, `SERVICE IN LAS VEGAS`, `PERFORMANCE & UPGRADES`, `EVENTS & LIFESTYLE`,
  `JOIN THE FAMILY`, `LIFE AT THE GALLERY`. The footer band holds the Golden Knights block (two player cut-outs and the
  shield), then Sales / Service with their hours.
- **The hero film** (`Hero-Video-VAG-Website.mp4`, 1920x1080, 28.37 s). Cuts measured at 1.6 · 3.6 · 5.1 · 6.6 · 8.1 · 9.6 ·
  11.87 · 13.37 · 14.87 · 16.37 · 19.6 · 21.6 · 23.5 · 24.1 s. Shots run 1.5-2 s, except the freeway (3.2 s) and the arrival
  (4.3 s). It opens on the facade (0-1.6) and ends on it (about 25.5-28.37), so the site's own loop seam is facade to facade.
  **Most shots are forward travel down Las Vegas Boulevard.** That decides the camera (§3).
- **The lifestyle film** (32.4 s) is daylight triptychs: golf, Diamonds & Drive, drone over the lot. It is not night, so it
  is **not used**. The close is the facade.
- **United Carriers** (vault 3). One journey through the whole page, with giant type that the objects in front cut. We take
  near/far occlusion as a depth cue. We do not take the vehicle (no mascot). The 390 view stayed locked at one screen in
  headless, so it was not read.
- **Oil Stain Lab** (vault 3). Stacked, staggered caps (BESPOKE / MYTH / CHAOS / MANIAC, indented per line) held still while
  the footage cuts under it. We take the staggered stack as the pylon sign's set and the straight cut of the ground under
  still type. Its custom scroller ignored the wheel in headless, so the hero was read as a burst only.
- **Resorts World Las Vegas.** The house chrome is quiet and every venue speaks in its own mark. Ours: AAN's DS chrome stays
  quiet, and the client's Oswald is the loud voice.
- **Neon Museum.** The sign is a whole artefact, read alone, one per frame. We take that and nothing of its palette (colour
  bands, sparkles and plus-marks are all refused).

---

## 1. Design Read

- **Deliverable / audience / family:** portfolio case page (featured case 4 of 5) for luxury and exotic dealers. AAN v2 chrome
  (header, footer, whip transition, `fx/tokens.css`).
- **Mandate:** a new page from a new idea (Alex: a failed page is rebuilt new, never remade from its parts). Carried untouched:
  the shared header and footer, the DS type roles for the chrome, Lenis, the transitions, ONE FRAME, PIN STOP and AIR.
- **Dialect:** none named. The DS is the law for the chrome. The client's own Oswald 300 is the case's voice, as the client's
  zone (DS: "client recordings keep their own type"; the signs are the client's headlines).
- **Dimensionality role: SUPPORT.** One projective camera drives 2D layers in depth. No WebGL, no 3D models, no CSS
  `preserve-3d`.

## 2. Governing sentence

**Vegas Auto Gallery's site is read the way Las Vegas is read from a car at night: each page stands on the dealer's own film of
the Strip as its headline first and its building second, and the scroll drives past them to the dealer's real lit letters,
which open onto its home page.**

It could be wrong: the case could instead show the pages one at a time, with no city. The bet is that the city is the work's
context (the client opened its own site on this drive) and that the headline-as-sign makes labels and captions unnecessary.

## 3. Camera language: FORWARD INTO DEPTH, not sideways. Why

1. **The ground travels forward.** Most of the client's shots move down the Boulevard. Signs that slide sideways over a film
   that drives forward would contradict the ground's depth cues (DM invariant). Signs that come out of the road's vanishing
   point agree with it.
2. **The Strip is read on the approach.** In *Learning from Las Vegas*, the pylon is read ahead at 35 mph, before you reach
   the building. A sideways pass reads a sign only as it goes by.
3. **Scroll-down maps to forward 1:1.** Nothing turns vertical input into horizontal travel, so there is no scroll hijack.
4. **It cannot read as Prestige 06.** That strip moves along X at one scale. Ours moves along Z: things grow out of one point,
   stand, and pass to their own side. No horizontal track, no row of screens, nothing moves sideways at constant size.
5. **The destination is ahead.** The page ends where the film ends, at the front of the building.

**Ground coherence rule.** Each stop rests on a client shot whose camera travels forward or holds still. Shots that track
backward ahead of a car are not used behind a stop. The designer checks each loop's motion direction frame by frame.

## 4. Signature move: sign first, building second

Every stop is a pair from the site: **the page's own headline as the sign, and that page's recording as the building.** Both
are placed in one road scene and seen by one camera. As on the Strip, **the sign stands at the road and the building sits
set back.** The sign is nearer, so by geometry alone it comes level first, is read huge, and passes out to its side first.
The building, set back, grows more slowly and is left alone, whole, playing, when the camera stops. Nothing is hand-timed into
"sign, then building". The order falls out of the depth, which is why it reads as travel and not as a reveal.

The sign is the page's headline itself (`YOUR EXOTIC DESERVES A SERIOUS NUMBER.` is the Sell page's H1). When the recording
settles, the same words are on its hero, small. The sign and the building say the same thing at two scales: Venturi's
decorated shed, made of the client's own site.

**The one camera (Technique offer 1).** Every object has a road address (x to the side of the road, y height, z along the
road) and the scroll moves the camera's z. Screen position and scale are projected from one vanishing point, so the layer
speeds come from depth and are never tuned per element. They cannot disagree.

### Depth layers and their speeds (desktop)

| Layer | What | Depth | Apparent speed (to the sign = 1.0) | Behaviour |
|---|---|---|---|---|
| L0 | Ground: the stop's client shot, held dark | infinity | 0 (plays in its own time) | fixed; straight cut between stops, never moved, scaled or treated |
| L1 | The next sign ahead, small at the vanishing point | far | ≈ 0.15 | appears at scale ≤ 0.3, opacity ≤ 0.4 while the current building holds; it is the Strip ahead, one sign only |
| L2 | The building (page recording) | the address + set-back | ≈ 0.6 | grows from 0.45 to 1.0 while it centres; at 1.0 it is the hold frame, with `transform: none` so it is pixel-sharp |
| L3 | The sign (page headline, Oswald 300) | the address, at the road edge | 1.0 | grows from 0.3 to 1.0 out of the vanishing point to its side, holds level, then passes outward on its own side, off screen |

The vanishing point is the ground's horizon: x 50%, y ≈ 44% of the stage, measured per shot and fixed per stop.

### Phases of one stop (share of the stop's scroll)

1. **Approach (0-0.35).** L3 comes out of the vanishing point to its side. L2 grows on the opposite side of centre. The sign
   may cover only the building's last 8% of width (near in front of far is the depth cue). It must never cover more.
2. **Level (0.35-0.5), PIN STOP 1.** The camera stops. The sign stands whole and readable on its side, between the header line
   and the foot line.
3. **Pass (0.5-0.65).** The camera moves on. The sign grows and leaves on its own side (the near layer, fastest). The building
   reaches 1.0 and centres in the ONE FRAME box.
4. **Hold (0.65-0.9), PIN STOP 2.** The building stands alone, playing at the site's pace. L1 (the next sign) shows small at
   the vanishing point behind it.
5. **Leave (0.9-1.0).** The building leaves **straight up** with the page, never sideways. The ground cuts straight to the
   next stop's shot when no building or sign stands over the cut.

**Hard rules:** nothing passes under the sticky header (every layer is clipped at the header line, as on Prestige C).
Recordings stay in the ONE FRAME box (`--F` / `--FH`; no edge-to-edge site recordings). Only films run full bleed. No glow,
no neon tubes, no bulbs, no outline type, no blur, and no effects on any footage. Straight cuts only.

---

## 5. Feeling curve

| Act | Feeling | What causes it |
|---|---|---|
| Opening + Stop 1 | Recognition, appetite | The Sphere and the monorail at night, at once, then `THE COLLECTION` rising out of the road, with the inventory behind it |
| Stop 2 | Desire narrowed to one car | One car's name in gold across the foot under the Flamingo neon, its page standing tall above it like a tower |
| Stop 3 | Confidence (money talks) | The loudest sign on the page, four stacked lines, `YOUR EXOTIC DESERVES A SERIOUS NUMBER.`, on the busiest Strip frontage |
| Stop 4 | Calm competence | Two buildings side by side, each with its name set on its roof line: the orderly block after the noise |
| Break | Quiet, anticipation | The freeway out of the Strip, three cars, nothing on screen at all |
| PEAK: Arrival | Arrival, recognition | The dealer's real lit letters full bleed, the only unveiled film, which turns out to be the home page |
| Close | Belonging, settled | The facade at rest, the Golden Knights block, the two addresses, the footer on the night |

No two adjacent acts share a feeling. The stops differ in sign type and building shape, not only in content (FPR F's "same
scheme every chapter" lesson).

## 6. Shot list, desktop 1440x900 (`--F` / `--FH` from Prestige C, measured at all six QA sizes)

Strip typology gives each stop its own shot. The sign types are Venturi's: pylon, marquee, roof sign, and finally the real
building-sign.

| # | Shot | Sign (site's own words) | Building (asset) | Ground (client hero film, source seconds) | Scroll |
|---|---|---|---|---|---|
| **S1** | **Pylon, right.** Staggered stack (OSL set), one word per line, the longest word ≈ 50% of the viewport wide. The case chrome sits foot-left. | `THE / COLLECTION` (home H2, leads to the inventory) | D1 Inventory, desktop | **G1** Sphere + monorail, 1.6-3.6 | 150 vh (the approach plays as the entrance on load, see §7) |
| **S2** | **Tower + marquee.** The phone recording stands centred as a tower (9:19.5, ≥ 258 px wide) on a one-line marquee across the full width at the foot line. The marquee is the only gold on screen. | The car's title exactly as its page prints it (picked on recording day, §9) | M1 Vehicle page, phone | **G2** Flamingo / Bally's + red Ferrari, 9.6-11.87 | 170 vh |
| **S3** | **Pylon, left.** Four stacked staggered lines; the loudest sign. | `YOUR EXOTIC / DESERVES / A SERIOUS / NUMBER.` (Sell H1) | D2 Sell your car, then Consignment, desktop | **G3** Strip with palms, AMG GT, 6.6-8.1 | 160 vh |
| **S4** | **Roof signs, a frontage of two.** Two buildings side by side in the frame box (≥ 580 px each, one gap `--s-5`), each sign one line set exactly to its building's width, baseline on the building's top line (`--s-3` above). They approach as one block, one camera; no pass-out phase (the signs stay on their roofs and leave up with the buildings). | `SERVICE IN LAS VEGAS` · `PERFORMANCE & UPGRADES` (home H2s) | D3 Service + D4 Aftermarket, desktop, both playing | **G4** Guess / H&M bridge, 13.37-14.87 | 190 vh |
| **B** | **The silence.** Ground only, no sign, no building, no word. The veil lifts by half, so the road starts to show. | none | none | **G5** freeway, three cars, 16.37-19.6 | 100 vh |
| **PEAK** | **Arrival.** The film runs 24.1-28.37 once at its own speed, full bleed, **no veil**: the road to the dealer, the turn, then the client's real channel letters VEGAS AUTO GALLERY and LOTUS. Hold on the lit front (PIN STOP, 50 vh, last segment looping 25.8-28.37). Then the cut is the site's own loop seam: the film's last frame cuts straight to the home recording's first frame, which is that film's frame 0 on the site's hero. The recording, full bleed, settles into the ONE FRAME box (the settle Prestige's zoom chapters use, fast attack and long damped settle). The site's header appears in it, and the front was the home page. Hold 60 vh while it plays. | the real letters (in the film; nothing set by us) | D5 Home, desktop, the largest asset | **G6** 24.1-28.37 | 240 vh |
| **C** | **Close.** The ground stays on the facade loop (G6 tail, veiled again). D6, the site's own Golden Knights band, stands in the box as the last building. Below it, the two addresses as plain DS type: `Sales` 5530 Rafael Rivera Way, Las Vegas, NV 89118, Mon-Fri 9-7, Sat 9-6 · `Service` 6551 Westwind Road, Suites 125-135, Mon-Fri 8-6, Sat 9-6 (re-read the live footer on build day). Then the next case small on one line, and the footer lying on the film. | none | D6 Golden Knights band | G6 tail | 140 vh |

**Page ≈ 1,150 vh.** Each stop holds twice (level, hold). The peak has the most room, the only unveiled film and the biggest
recording. The silence in front of it is the freeway.

**Type**
- **Signs:** Oswald 300, caps (the site's own case), `#F5F5F5`, no tracking (negative allowed at display size). Size comes
  from the sign's width, never fixed: the pylon's longest word ≈ 50% of the viewport, the marquee spans `--F`, a roof sign
  spans its building. If a headline is too long, the sign uses the page's shorter home H2, never smaller type.
- **Gold `#CEB655`:** only the S2 marquee.
- **Chrome:** the one H1 `VEGAS AUTO GALLERY` in `--t-store-name` (Oswald 500). Under it, one Archivo line in `--t-label`,
  `--tx-muted`: `Las Vegas, NV · 2026 · Live`. It sits foot-left of the first screen and leaves straight up with the first
  scroll.

These are the only words we set besides the addresses. **No chapter labels, numbers, captions, rules, bands or reader boards.**
If a fact line is ever needed, it is proportional Archivo, the fewest words, from the site or own.json only. No fixed-cell
letters, no tracking.

**Ground veil.** A flat ink `#0B0F14` veil, constant within each stop, never animated except at B and the peak. Its opacity is
set per shot by measurement: sign type ≥ 4.5:1 on the composited render over the worst frame of the loop in the sign's area,
while the street must still read as the Strip. The expected range is 35-55%, and the designer measures it. No gradient, no
halo, no grain.

## 7. Opening (first screen, on the work)

No title screen and no black. The G1 poster frame is painted at once (LCP). Within 0.2 s of load the ground plays, and S1's
approach runs **in time, not on scroll** (1.4 s, fast attack, long damped settle). `THE COLLECTION` rises out of the
vanishing point to its right-hand side, and the inventory recording comes up set back behind it, already playing. The H1
chrome stands foot-left. The first scroll continues S1 from the Level phase. Alex's "effective entrance" is the drive itself
arriving.

## 8. Phone 390x844 (authored separately, no projective camera)

The passenger window: everything travels vertically in normal flow. There is no Z and no sideways movement.

- **Ground:** each stop's shot cropped to the phone at 9:19.5 around its subject (check every frame of the loop for a cut
  car), fixed, with a straight cut between stops. Same veil rule.
- **Two layers:** the sign at 1.25x scroll (near), the building at 1.0x (set back). The sign enters below the building's top
  and overtakes it upward, so it is read first and leaves first. The building then holds sticky, alone, for 60 vh (PIN STOP).
  Building = the page's phone recording, 300 x 650, centred, on the frame lines under the header.
- **Signs:** Oswald 300 stacked, the longest word set to 358 px (`COLLECTION` ≈ 78 px). Stop 2's marquee is one gold line
  under its tower. Stop 4 becomes two consecutive stops (Service, then Performance & Upgrades), each with its roof sign one
  line on the building's top.
- **Break:** G5 crop, 80 vh, nothing on it.
- **Peak:** the arrival film full screen in the site's own mobile crop (`Hero-Video-VAG-Website-mobile.mp4` framing). The
  letters are cut exactly as the client's phone site cuts them, which is the truth of the work. Then `m-home` rises, starting
  on the same frame, and settles to 300 x 650.
- **Close:** the Golden Knights band as a phone recording, the addresses stacked, the footer on the film.
- Page ≈ 900 vh. At most two decoders (ground + building); everything off screen is paused and not downloaded until one screen
  ahead.

## 9. Assets: what exists, what is retired, what must be recorded or cut

**In `portfolio/media/case/vegas-auto-gallery/` now**

| File | Size / length | Verdict |
|---|---|---|
| `d-home.mp4` | 1600x1000, 11.9 s | Fallback only. The peak's home is re-recorded (D5) at 1920x1200 with frame 0 = film frame 0 |
| `m-home.mp4` | 600x1298, 13.1 s | **Keep** for the phone peak, if its first frame is the mobile hero's facade (check). Else re-record |
| `p-bank.mp4`, `p-buy.mp4`, `p-off.mp4` | 600x1298 phone composites cutting between pages | Retire. Each stop shows ONE page, so record singles |
| `open-strip.mp4`, `strip.mp4`, `strip-p.mp4` | 3 s Strip cuts | Retire, replaced by G1-G6 |
| `close.mp4` | lifestyle 4.2 s, daylight | Retire (the close is the facade at night) |
| `g-*.mp4`, `wall-*.mp4` | groups and wall composites (round 3) | Retire, the spent wall |
| `*.webp` posters | of the above | Retire with their films |

**Source films.** `Hero-Video-VAG-Website.mp4` (+ `-mobile`) exists **only in the scratchpad**
(`scratchpad/vegas/src/`), which is volatile. Copy it into `portfolio/_src/vegas/src/` (not committed; it is re-downloadable
from the live home's hero `<video>`).

**Ground loops to cut (G1-G6)** from the 1920 source at native size, H.264 High yuv420p, CRF 18-20, +faststart. Slow to 0.5x
with motion interpolation (Technique offer 2), then a 12-frame crossfade at the loop seam. Check every frame for warped cars
and for baked flicker. If interpolation warps a car, use the native speed for that shot and hold its loop longer.
G1 1.6-3.6 · G2 9.6-11.87 · G3 6.6-8.1 · G4 13.37-14.87 · G5 16.37-19.6 · G6 24.1-28.37 (native speed, plays once; loop tail
25.8-28.37). Phone crops from the same cuts: 9:19.5, 780 px wide. Each ≤ 1.5 MB desktop, ≤ 0.8 MB phone.

**Recordings to make, from the LIVE site** (never the preview: its data is demo). CDP virtual time (as on Prestige); the site's
own Lenis respected; desktop 1920x1200 from 2x frames, phone 780x1688, CRF 18-19, H.264 High yuv420p, +faststart. Directed
with holds on composed frames (a section's top under the site's sticky header). The pointer is shown only around a click. The
end dissolves into the start. Frame-jump detector on every file. Before every phone clip, measure that nothing ends right of
`innerWidth`. No placeholder data on screen. Accessibility widget and cookie bar hidden, as in round 3. Record one at a time.

| # | Page | Length | Holds (in order) |
|---|---|---|---|
| D1 | `/used-inventory/` | 12 s | makes row and filters · first row of cars on the wall · a card with a sash |
| D2 | `/sell-your-car/` then `/consignment/` | 14 s | hero H1 held first (matches the sign) · Four steps · the consignment form (demo-safe values) |
| D3 | `/services/` | 10 s | hero with its film, H1 · service list |
| D4 | `/aftermarket-department/` | 10 s | hero · PPF and vinyl · wheels and suspension |
| D5 | `/` home (PEAK) | 16 s | frame 0 = hero film at 0.0 (start the site's video at 0 under virtual time) · H1 · Brands we curate · The Collection · Service · Life at the Gallery |
| D6 | home footer, Golden Knights band | 6 s loop | the band whole, a slow pass over it |
| M1 | one vehicle page, phone (Stop 2) | 12 s | title + first photo · price · photo grid. The car must be in stock on recording day, with a full real photo set: no "Extra Sample", no "Photos coming soon". **Its title becomes the marquee word for word.** |
| M2-M6 | phone: inventory, sell, service, aftermarket, Golden Knights band | 10-12 s | the same holds, phone framing |

## 10. Reduced motion, and no JS

- **Reduced motion:** Lenis is not built and nothing plays. Each stop is a still, stacked in normal flow: its ground as a
  designed still (a composed frame of its shot, veiled), the sign at rest size in its place, and the building as a poster of
  its first hold (not frame 0). The peak is the lit-letters still, then the home poster in the box. No camera, no settle, no
  slides. Signs and buildings never overlap in this path.
- **No JS:** the same column. Every building poster links to its live page. The addresses and the footer are plain.

## 11. Budgets

- **Desktop:** ≈ 1,150 vh. First 5 s ≤ 5 MB (G1, D1, Oswald 300/500, posters). By the peak ≤ 18 MB. Page total ≤ 30 MB.
  Largest asset D5 ≤ 6 MB. LCP < 2.5 s on the G1 poster.
- **Phone:** ≈ 900 vh, ≤ 18 MB total.
- **Decoders:** at most 3 at once (ground + up to two buildings in S4). Elsewhere 2.
- **Frame budget:** transforms and opacity only, on `gsap.ticker` with Lenis (`autoRaf: false`). No filters on moving layers
  (Prestige "morgaet").

## 12. Technique offers (Alex's to accept; the build takes the lightest means)

1. **One projective camera** (≈ 150 lines of JS, no plugin, 2D transforms computed from road z). It serves "the scroll drives
   past them" and makes the signature order come from geometry. Reduced-motion still: §10. Phone answer: two-speed flow, §8.
2. **Ground shots slowed 0.5x with motion interpolation** (ffmpeg `minterpolate` or RIFE, as with the VanDutch film). It
   serves "the ground stays quiet": 1.5-2 s Strip shots become 3-4 s readable loops. Cost: encode time and a frame-by-frame
   check for warped cars. Reduced-motion still: one composed frame per shot. Phone: the same loops, cropped.

## 13. Refused, by name

The wall and every grid of feeds. Banks, diptychs, phone bays. Light/ink bands. `01 / Buy` labels and captions. Reader-board
letter cells (fixed-cell tracking, Alex's ban). Neon tubes, bulb marquees, glow, outline type. A car or any mascot crossing the
page. Sideways strips (Prestige 06). Effects on footage. The lifestyle film. Our own setting of the name VEGAS AUTO GALLERY as
a sign (the real letters are the peak; ours would compete). Counts, metrics, slogans of ours.

## 14. For Alex (genuine calls only)

1. Technique offers 1 and 2 (§12).
2. Nothing else is open. The status is Live, and the Golden Knights block is shown (decided 2026-12-28).

---

# Round 2 (art director, 2026-12-29, after the build ?v=15 and the critics: design 4/10, composition not ready)

The idea Alex chose is kept: "Signs of the Strip". Frames read: `review/design/vegas-r4/`, `review/composition/vegas-r4/`
(`sheet_d0`, `sheet_d1`, `sheet_m0`). The designer's own calls are accepted: L1 is dropped, and the ground plays at native
speed (no interpolation). Round 1's veil and camera are **withdrawn**, as below. Decisions only.

## R2.1 The night at full brightness: the sign becomes a lit cabinet

- **No veil, anywhere, ever.** The client's film plays at its own grade on every stop. The Flamingo is pink, the Sphere is
  blue. Round 1's veil (§6 "Ground veil") is withdrawn. Because the ground no longer has to carry the type, it can be the night.
- **The sign is a physical object: a lit sign cabinet.** A flat face in the client's text white `#F5F5F5` carries the
  headline in **ink `#0B0F14`**, Oswald 300 (400 only if 300 breaks up under 72 px). This is how a real Strip sign reads: a lit
  face with dark letters, and it is the brightest thing in the street without a single pixel of glow. Contrast ink on
  `#F5F5F5` ≈ 18:1 over any frame, so no per-shot measuring of a veil is needed.
- **The cabinet:** square corners (a sign, not a UI card). No radius, shadow, gradient, bulbs or border colour. Its only edge
  is the face itself against the night. The type sits in it with sign margins: inside ≈ 0.35 cap height, never less than
  `--s-5`.
- **The marquee (S2) face is the client's gold `#CEB655`**, ink letters (≈ 10:1). It is the only gold on screen.
- **Every cabinet stands on the ground.** Its foot is on the frame's foot line, or on the building's roof line for a roof sign.
  No cabinet floats in mid-frame (anti-pattern: cut-out object with no ground).
- **The brightest-frame rule still holds:** the peak's real channel letters stay the only unboxed, lit lettering on the page.
  Our cabinets are faces; theirs is the real sign.
- Placement per shot is still checked. The cabinet sits over the darkest calm area of its shot (sky, a dark facade), never
  over the shot's subject car. Placement is not needed for contrast any more, only to keep the street's best moment visible.

## R2.2 Depth: drop the zoom, keep a straight move with real occlusion

The zoom read as a demo because flat cards scaled over a ground that does not move. Real depth cannot come from a video whose
camera we do not own. **Decision: no scaling, no vanishing point, no projective camera** (Technique offer 1 is withdrawn).

**The straight move.** Everything travels vertically with the scroll. Depth comes only from speed and from overlap:

| Layer | Speed | Why it is true |
|---|---|---|
| Ground film | 0, fixed | at infinity, a far background does not move. It is the one depth cue a fixed video gets right |
| Building (recording) | 1.0 | set back from the road |
| Sign cabinet | 1.35 | at the road, nearer, so it is faster and **in front**: its face crosses over the building's edge while both move, and the building is visibly behind it |

This is still the signature: the sign at the road and the building set back, with the near sign read first and passing first.
It is now carried by speed and overlap instead of scale. The cabinet's opaque face over the building's edge is the overlap the
critics found missing. Nothing scales, at any time.

## R2.3 Holds that can be read

Each stop now has **two real pins**:

1. **Sign alone, 60 vh.** The cabinet stands whole on the full-brightness night. No building is on screen yet. Read it.
2. **Overlap, about 25 vh of travel.** The building rises behind it, the faster cabinet crosses its edge and leaves upward.
3. **Building alone, 60 vh.** It stands in the ONE FRAME box, playing.

At 1440 that is 540 px of scroll for each pin, never 200. Stop length becomes ≈ 190 vh.

## R2.4 Four stops, four shapes (no mirrored scheme, no weak mass)

Each stop's composition comes from its sign's shape. Neither the shapes nor the placements repeat.

| Stop | Sign type and shape | Placement | Building |
|---|---|---|---|
| S1 | **Pylon**: a tall narrow cabinet (≈ 1 : 2.4), `THE / COLLECTION` stacked | right third, from the foot line up to ≈ 0.85 FH | D1 Inventory rises left-centre, and its right edge passes **behind** the pylon |
| S2 | **Marquee**: a long low gold band, the car's title on ONE line, full frame width `--F` | on the foot line | **VDP desktop** recording (new D7), at full frame width, standing ON the marquee. The phone tower is dropped: 164x355 was a weak mass, and the VDP is a desktop page first |
| S3 | **Billboard**: the widest cabinet, two lines `YOUR EXOTIC DESERVES / A SERIOUS NUMBER.` | high, across the full frame width, its foot ≈ 0.55 FH | D2 Sell rises **under** it and passes beneath the billboard (the billboard is in front only along its foot) |
| S4 | **Roof signs**: two fitted cabinets, one line each, exactly the width of their building | on each building's roof line, moving with the building (speed 1.0, their only exception) | D3 Service + D4 Aftermarket, side by side, as before |

Vertical, horizontal-low, horizontal-high, fitted. The S2 pause becomes a full-width building on a gold band.

## R2.5 The close

- **D6 is re-recorded as the Golden Knights band only**: element clip from the players' tops to the partner line, with the
  site's header hidden and the footer's address columns excluded. No site header is ever baked into a close recording.
- **Never two site headers on screen.** The home recording has fully left (straight up) before the band enters. The band
  rises into the frame box only after that.
- **Our addresses are the only addresses.** The band carries none, so the `Sales` / `Service` labels no longer repeat.
- **The 170 px of empty band goes away**: the recording is cut to the band's own bounds and stands on the foot line. The
  addresses sit `--s-7` under it, then the next case on one line, then the footer on the film.
- **Phone:** the band is recorded at 390 (M6), never the desktop recording shrunk to 300 px.

## R2.6 Phone and tablet

- **Phone (< 744 px):** the same lit cabinets and the same three phases. **A cabinet never overlaps a recording's text**: on
  the phone the sign pin ends and the cabinet has left before the building's top reaches the cabinet's foot (no overlap phase
  at this width). Cabinets are full width minus the margins: the pylon stacked, the marquee in gold, the billboard two to four
  lines, the roof signs one line each over their building.
- **M1 is re-recorded.** It opens on the car (the first gallery photo with the title), then the price, then the photo grid.
  The disclaimer or legal accordion is never on screen; if the page puts it first, scroll past it before the first frame.
- **Tablet (744-1199 px):** the desktop model at the frame width, with desktop recordings (≥ 700 px wide at 768). The phone
  layout and its 300 px recording are not used at 768.

## R2.7 Assets changed by this round

New or re-recorded:
- **D7** VDP desktop (the 488 Pista or whichever car is in stock, with full real photos): title and gallery, price, photo grid.
- **D6** the Golden Knights band only, desktop.
- **M1** VDP phone, opening on the car.
- **M6** the Golden Knights band, phone.

Dropped: the veil, the projective camera, L1, and the S2 phone tower on desktop. Unchanged: G1-G6 at native speed, D1-D5,
M2-M5, all recording rules. Page ≈ 1,250 vh desktop (four stops × 190 + break 100 + peak 240 + close 150).

## R2.8 Reduced motion

Each stop is a still. The ground's composed frame is at full grade (no veil). The cabinet stands in its place, and the
building poster is beside or under it according to R2.4, never overlapping text. Nothing moves; Lenis is not built.

---

# Round 3 (art director, 2026-12-29, after v16: design-critic 4.5/10, `review/design/vegas-r4b/`)

The idea stays: "Signs of the Strip". Kept from v16 and not to be touched: AIR 48 at the holds, one header at the close, the
Golden Knights band on the phone, the phone VDP opening on the car, nothing crossing under the header, no placeholders. Round 2's
white cabinet (R2.1) and its Oswald 300 sign type are **withdrawn**. Decisions only. Measurements are at 1440x900 unless named
(header line `--hdr` 94 desktop / 64 phone; frame lines 152-1288 at 1440).

## R3.1 What makes it a Strip sign: lamps are objects, light never leaves them

1. **Allowed light sources (each is a physical lamp with a hard edge):**
   - **Bulbs.** A disc with a hard edge: lit `#FFE7A8`, off `#3A3226`. One smaller disc inside it, `#FFF8E6`, offset to the
     upper left, as the filament highlight. Nothing paints outside the disc: no `box-shadow`, no `filter`, no blur, no radial
     fall-off past the edge. The **chaser** is three phases, every third bulb lit, one step per 140 ms, running only while the
     sign is on screen. Reduced motion: all the bulbs are lit and still.
   - **Push-through letters.** The cabinet face is opaque ink `#0B0F14`, and only the letters are lit, in `#FFF1D6`. The light
     is the letterform itself.
   - **Channel letters on a raceway.** Each letter is a lit face `#FFF1D6` with its **return** (the metal side of the can)
     drawn as a solid copy in `#5E4E33`, offset 0.05 em down and right, with no blur. They sit on a raceway bar `#1A1D22` that
     is 0.28 em tall and runs behind the lower third of the letters.
2. **Refused:** neon tubes (without glow a tube is outline type, which is banned), and any halo, bloom, `text-shadow`, gradient
   light or scrim. Also refused: **white or `#F5F5F5` sign faces** (the "For Sale" board) and **thin legs**.
3. **Structure.** Every sign stands on dark steel `#1A1D22`: posts at least 32 px wide (40 px on the pylon), running to the
   stage's bottom edge so they stand in the street, not on our foot line. Square corners. The can's depth shows as an 8 px solid
   `#1A1D22` strip under the face.
4. **Type: Bungee** (David Jonathan Ross, OFL, designed for urban vertical signage). Use Regular only, latin subset,
   self-hosted WOFF2, about 30 KB. It is used for **every** sign form. The client's Oswald stays only in the chrome H1
   (`--t-store-name`) and in the recordings. No tracking. No Oswald 300 anywhere on a sign.

| Stop | Form | Face / light | Bungee size, 1440 (min at 1024 / 390) | Place (1440) |
|---|---|---|---|---|
| S1 | **Vertical blade pylon**. `THE` across the top cap, then `COLLECTION` one letter per line (Bungee's vertical set) | ink face, push-through letters, a bulb border (bulbs 14 px, pitch 26 px) chasing | letter cell 60 px (48 / 46) | cabinet x 1100-1232, top 142 → about 760; a 40 px post from there to the stage bottom |
| S2 | **Marquee canopy**, the car's title on one line | gold `#CEB655` face, ink letters, one row of bulbs along the top edge and one along the bottom, chasing in opposite directions. The only gold on the page | cap 48 px (36 / 26, wrapping to two lines) | x 152-1288, face 740-852; two 32 px posts at 1/6 and 5/6 of its width down to the stage bottom |
| S3 | **Channel letters on a raceway**, two lines `YOUR EXOTIC DESERVES` / `A SERIOUS NUMBER.` | lit faces + return + raceway, no cabinet | the longer line set to the frame width; cap about 60 px (40 / four lines, longest 342 px) | top 142; two 32 px posts from the lower raceway to the stage bottom. **D2 rises between and behind the posts** (near in front of far) |
| S4 | **Roof cabinets**, one line each, fitted to their building | ink face, push-through letters, 8 px can, no bulbs | cap 32 px (28 / 26) | width exactly that of its building; two 8 px brackets `--s-3` tall between the can and the roof line |

The four forms are vertical, low and wide, high and open, and fitted. No two of them share a light (bulb border, bulb rows,
raceway, push-through only).

## R3.2 The arrival (PEAK)

1. **Cut the dead film.** Break B (the freeway) is **deleted**, at every width. S4's exit cuts straight to the peak.
2. The peak film **starts at the first source frame where `VEGAS AUTO GALLERY` stands whole in the frame.** The designer reads
   it frame by frame (expect about 25.5 s), at desktop and in the mobile cut. It plays to 28.37, and the loop tail is that
   span. Nothing is approached and there is no drive in: the cut lands on the lit letters.
3. **Hold: PIN STOP 100 vh** (phone 80 vh) on the letters alone. Nothing of ours is on screen. The letters lie wholly between
   the header line and the stage bottom in every frame of the loop (check the crop at 1024, 1280, 1920 and 390).
4. **The home recording never covers the letters. It comes after them, as the building after the sign.** At the end of the
   hold, the film stage leaves straight up at 1.0, clipped at the header line. D5 follows its foot `--s-7` (48 px) behind, at
   the same speed, on the page ink. It pins in the frame box (152-1288) for 60 vh. D5's first frame is the same facade, now
   small, inside the site. That is the turn: the sign was the site.
5. Dead film on the page after this: **0 px**. Every screen has a sign, a building or the letters on it.

## R3.3 The header over the night: the film starts at the header line

1. **The stage's top is `--hdr`** (94 / 64) on every stop and at the peak. No film pixel and no layer is ever painted above it.
   The header stands on the page's own ink `#0B0F14`. This is not a plate: the header keeps no background of its own. The
   picture simply begins below the header, as Prestige C's 04 cover does. The film covers the stage (`object-fit: cover`); at
   1440 it is shown 1440x806. Check that the crop keeps each stop's subject (the Sphere, the 488, the letters).
2. **Numbers.** The links in `--tx` on `#0B0F14` give 18.9:1, and `--tx-muted` 62% about 7.4:1. **Required: every header glyph
   ≥ 4.5:1 at p5 over all 40 frames** of the sweep, at all seven JS sizes. The expected p5 is ≥ 7:1. v16 measured 1.07-1.34.
3. This also makes "gone before the header line" exact: the stage clips at `--hdr`.

## R3.4 Exits: straight up, always opaque

1. Every sign, post and recording leaves by `translateY` only: signs and posts at 1.35x scroll, buildings at 1.0x, the peak film
   stage at 1.0x. **Opacity stays 1 from entry to exit.** No opacity tween on any sign or recording, ever (v16's 0.25-0.56
   ghosts). Remove the code that fades them.
2. A layer is gone when its bottom edge passes `--hdr`. The clip does that, with no fade.
3. Order inside a stop: the sign leaves first (it is faster), then the building. The next stop's sign does not enter until the
   previous building's bottom is above `--hdr + --s-7`.
4. Roof cabinets (S4) travel with their building at 1.0 and leave with it.

## R3.5 ONE FRAME fixes (the frame box is where every building stands at its hold)

| Width | Frame lines (L-R) | Fix |
|---|---|---|
| 1440 | 152-1288 | **S2 VDP building at its hold = 152-1288** (v16 304-1136). Its height is F / 1.6 = 710, which fits 806 - 2 x 48. The marquee has left before the hold (R2.3), so the two never compete for height |
| 1920 / 1280 / 1024 | by `--F` | the same rule: every building's hold edges sit on the frame lines ±1 px; S4 = two halves with one `--s-5` gap |
| 390 (JS, RM, no-JS) | **24-366** (one phone frame, margin `--s-5`) | S4 Service and Aftermarket, each 24-366 (v16 56-335). RM/no-JS 24-366 (v16 35-355). JS is moved to 24-366 too (v16 26-364): one frame for all three paths |
| 360 | 24-336 | the same |
| 768 | the tablet frame | desktop recordings, at least 700 px wide |

Signs may run past the frame lines only where R3.1 places their posts (S2 and S3 sit exactly on them). Before handing over,
measure every building's hold edges and every sign's edges at 1920x1080, 1440x900, 1280x720, 1024x768, 768x1024, 390x844 and
360x780, in the JS, RM and no-JS paths.

## R3.6 Reduced motion / no JS

The stills stay as in R2.8. The bulbs are all lit and still. The peak still is the letters frame (stage below `--hdr`), then
D5's poster in the frame box under it with the 48 px gap. No B still.

## R3.7 Budget change

Desktop page about 1,150 vh (B's 100 vh removed). Bungee adds about 30 KB. All other budgets as in §11.
