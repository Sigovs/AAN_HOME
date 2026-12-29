# Vegas Auto Gallery case page: the plan (art director, 2026-12-28)

Directed from the canonical Design DNA (`/Users/alex/Desktop/WORK/design_dna/TASTE.md`, Mac path). Directs only: the `designer`
reviews it for buildability, then builds; `design-critic`, `spacing-critic`, `composition-color-critic` review before Alex sees it.
Film work follows `design_dna/video-production/` in its order (storyboard → cinematography → editor → grading → quality review →
web optimisation). Target: `portfolio/vegas-auto-gallery.html` (+ `.css`), media in `portfolio/media/case/vegas-auto-gallery/`,
opened from the pile through `CASEPAGE` in `portfolio/_pd_part.py` (`'vegas-auto-gallery': 'vegas-auto-gallery.html'`).
Evidence (contact sheets, frames): `/private/tmp/claude-501/s/021571233529/scratchpad/vref/` (scratch, may be cleared).

---

## 0. Kinds already spent (FEATURED CASES, ONE PRESENTATION EACH)

Refused before scoring, and not to come back in any costume:
- **Prestige Marine**: the client's live world (WebGL sea) as the page ground, recordings floating on it in one frame, brand
  slider (ring / circle reveal), scroll-driven phone strip.
- **Pagani of Miami**: "Il Taccuino": dossier template, sticky index, one large mounted screen + one line naming the decision,
  held stops at the peak, desktop → phone recomposition chapter.
- **Ferrari of Puerto Rico G**: live configurator object scrubbed by the scroll, the whole home as one long capture scrolled in a
  column, one buyer's path (card → film → form) with a fake pointer travelling the screen.
- **Also rejected in the log**: devices on a tilted plane, CSS devices, effects on footage (doors, wipes, pushes, distortion),
  title-screen heroes with no work, dull plain scrolls, the same scheme every chapter, mascots / props over the work, motorsport
  props as UI containers (gantry, pit board, flag), cards lifting out as copies, glow, tracked capitals, dash before a label.

---

## 1. What is real (inventory)

**The work.** Vegas Auto Gallery, Las Vegas, NV. Exotic, luxury and collector car dealer. Built by AAN as the "*7 chain".
- Repo `https://github.com/Sigovs/VEGAS_UPD` (preview `https://sigovs.github.io/VEGAS_UPD/`, password gate in `js/gate.js`).
  **The Mac copy `/Users/alex/Desktop/WORK/VEGAS AUTO GALLERY/VEGAS HOME` is 10 commits behind origin and has no `*7` files**
  (it stops at index6). An export of origin/main sits in the scratchpad (`scratchpad/vag/`). For the build use
  `git pull --ff-only` there, or GitHub Pages.
- **The site is LIVE**: `https://www.vegasautogallery.com/` serves the new design ("Powered by All Auto Network"; same home as
  index7: Strip hero film, brand panels Lotus / Czinger / Hennessey, The Collection, Service, Performance & Upgrades, Events &
  Lifestyle, @vegasautogallery / Join the family / YouTube, Life at the Gallery, Golden Knights band, footer). own.json still says
  "In preview": **Alex to confirm the status line** (§10). Live pages checked 200: `/vip-experience/`, `/locations-hours/`,
  `/sell-your-car/`, `/services/`, `/consignment/`, `/luxury-car-sourcing-las-vegas/`, `/used-inventory/`, `/sold-inventory/`,
  `/aftermarket-department/`, `/finance-center/`, `/about-us/`.
- **Real stock on the live site** (2026-12-28): 23 cars in used inventory (488 Pista, Ford GT, Jaguar XJ220, 812 GTS, Revuelto,
  765LT, GT2 RS, Purosangue, Cullinan, G 65 Laundalet ...), 24 in sold. Every car is photographed **on the same slatted grey wall
  with the VEGAS shield**, with the dealer's own caption plate baked bottom right, sashes "SOLD" (red) / "SALE PENDING" (blue) /
  "JUST REDUCED". **Counts are not printed anywhere** (they change daily; the site's own concept bans counts).
- **The preview build has demo data**: SRP "Showing 9 of 42", repeated cars, home collection cards with broken images, VDP = a
  2024 Urus S photo set. **Never record the preview for Home / SRP / VDP**: record the live site. The preview is only used for a
  page that is not live yet (none known; Source a Vehicle is live as `/luxury-car-sourcing-las-vegas/`).
- **Client films** (from the build / live site): Strip at night hero `Hero-Video-VAG-Website.mp4` (+ `-mobile`), lifestyle reel
  `assets/video/lifestyle.mp4` (client's 32.4 s cut), service drone reel `service.mp4` (14 s), aftermarket hero (13.9 s), brand
  films Lotus (8.04 s, 1920), Czinger / Hennessey Blackbird (12.04 s, 1112x834). **Do not use** `hero-showroom.mp4` /
  `VIDEOS/1_hero-A-showroom.mp4` / anything near the `ChatGPT Image ...png` files: provenance unknown, may be generated (GI3).
- **Facts we may print** (own.json): Client Vegas Auto Gallery · Las Vegas, NV · Exotic, luxury and collector car dealer · Pages:
  Home, Sell your car, Service, VIP Experience, Source a Vehicle, Locations & Hours · Typeface Oswald + Roboto Condensed (verify
  computed fonts on the live render) · 2026 · status (Alex) · palette #0B0F14 bg / #131820 surface / #CEB655 gold / #F5F5F5 text.
  Text: own.json sentence verbatim. The brand line "Curated for those who demand only the best" is the site's own H1: may be shown
  inside recordings and quoted as theirs, never written as our claim.
- **Gaps (stay gaps)**: no metrics, leads, traffic, quote; no named team; rights to the client's films, the brand films and the
  Vegas Golden Knights player cut-outs in the site's footer band for a public portfolio: Alex's call (§10).

---

## 2. References, read live (1440 and 390, frames in the scratchpad)

- **lapz.io (vault, rating 3)**. Takes: the **multiview** as a layout grammar: one big program screen with smaller live screens
  beside it in one dark field, all playing at once, the content itself is the interface. At 390 the screens stack, the program
  stays first. Not taken: the 3D living room, AR props, "LIVE" pill, Apple glass panels.
- **oilstainlab.com (vault, rating 3)**. Takes: **the cut**: the picture changes by hard cuts on a beat while the layout holds
  still (their giant type never moves, the film cuts under it: track, mirror, chassis, detail). Our version: the frames hold, the
  picture inside cuts. Not taken: type over footage, orange CTA, glitch transition (an effect on video: banned here).
- **The client's own floor**: the live SRP. Every car on one wall in one light: the site reads as one collection because the
  photography is registered. Takes: the registered frame as the hold (wall cells hold on rows of the SRP).
- semlerpremium.dk showroom (vault 3): blocked by consent wall in headless capture; read from its vault judgement only
  ("curated inventory, editorial SRP"); not used for decisions.

---

## 3. Three kinds, scored; one leaves

**A. Multiview (the wall of screens). 8.5/10. WINNER.** The Gallery does every job a collector needs under one roof (buy, sell
and consign, service and upgrades, sourcing, VIP), so the case plays all of the site's pages at once in one field, like a Las
Vegas wall of screens, and the scroll takes one onto the big screen at a time. From lapz: program + live screens in one field.
From Oil Stain Lab: hard cuts on a beat inside still frames. From the client: registered holds on the wall photography.
Why it wins: it is the only kind of the three that is true of THIS client's offer (breadth under one roof; own.json's own list),
it is Las Vegas without a prop (a sportsbook wall is a grid, not a gadget), it fixes FPR F's "dull scrolls" by directing every
recording with holds and cuts, and it is a presentation kind none of the other four cases uses (simultaneity, not sequence).

**B. Held line, cut picture. 6.5/10. Killed.** The brand line "Curated for those who demand only the best" held huge across the
whole page, one word per chapter, while full-screen straight cuts of the recordings and the client's films run under it (Oil
Stain Lab's grammar). Loses: type over site recordings (illegible over UI, and site recordings never run edge to edge), it is a
film more than a case (Pagani's killed "Arrivo" in a new costume), the decoration is the client's slogan, not our work.
**Carried into A:** the beat. Every cut in the program and on the wall lands on a 2 s grid, and the site's H1 is the first hold
of the opening.

**C. The Wall (the lot as the page). 6/10. Killed.** The dealer's slatted photo wall as the page's ground: real stock photos
registered so the wall stays and the cars swap in place like a flipbook; chapters are cars rolled onto the wall. Loses: the
photographs are the dealer's, not our work (Prestige lesson: decoration takes the stage); shield and camera positions differ per
shoot, so registration is imperfect; baked caption plates; it reads as a mascot over the case. **Carried into A:** the Buy
chapter's program holds on SRP rows where the one wall makes the collection read as one, and the 3x3 peak includes the sold
inventory feed (the record of the floor).

---

## 4. The winner

**Governing sentence.** *Vegas Auto Gallery runs every job a collector needs at once, so the case plays all of its pages side by
side like a Las Vegas wall of screens, and the scroll cuts one to the big screen at a time.*
(It could be wrong: the alternative is one page at a time, larger. The wall says breadth, which is this client's offer.)

**Design Read.** Deliverable: portfolio case page, AAN v2 chrome; audience: luxury and exotic dealers. Mandate: new page on the
existing case pipeline (header, footer, DS tokens, Lenis, whip transition carried untouched). Dialect: none named; the DS is the
law, layout free. Dimensionality: ABSENT (flat recordings, 2D layout motion only; no WebGL, no 3D).

**Grammar (one system, varied per chapter).**
- **Program**: the large frame, 16:10, at the content width's left 8/12 (desktop). Site recordings never edge to edge; films
  (client footage) may go full bleed.
- **Wall**: the other feeds as smaller frames on the remaining 4/12 and the foot row, all playing (muted, looped, only on
  screen). Desktop feeds are 16:10 cells; phone feeds are 9:19.5 cells. Flat frames: radius 6, `--line-frame` hairline,
  no bezel, no device body, no shadow, no glow, no broadcast graphics (no LIVE pill, tally light, timecode, playhead, REC).
- **Labels** as the house sets them: "01 / Home", Archivo 14/500, sentence case, no tracking, no dash. The active feed's label
  and hairline turn gold `#CEB655` (the client's gold is the one accent, used only as "on program").
- **Ground**: ink `#0B0F14` (client bg) for the opening, chapters and peak; ONE light run (`#F5F5F5`, client "text" colour as
  paper, cool not cream) for chapter 04 so the page alternates (Alex's rule "chereduj"); the close on the client's lifestyle film.

**Signature move: the take.** At each chapter the scroll (or a click on any wall feed) takes a feed to program: the feed's frame
travels from its slot to the program box (FLIP, 0.55 s, fast attack + long damped settle), and the feed that was on program drops
into the vacated slot **still running from the frame it was on** (time never resets; the wall keeps living). The picture inside
is never treated: no wipe, push, blur, zoom or distortion on footage. The cut inside a feed is a straight cut.

**Peak: 06 / All at once (the whole wall, one beat).** The scroll pins; program and wall reflow into one 3x3 grid at the full
content width (contained, not edge to edge): six desktop feeds + three phone feeds. It is ONE pre-composited video (cells cut to
one clock in Remotion), so all nine reach their composed hold frames on the same beat, every 2 s, three beats, then move on
together. Silence in front of it: 40 vh of ink with only the label "06 / All at once" and one line. Largest asset budget.

**Feeling curve.** Opening: recognition (the Strip film, then it is the site) · 01 Home: scale (the whole house on one screen) ·
02 Buy: desire (the collection on one wall, then one car) · 03 Sell and consign: trust (a serious number, four steps) · 04
Service and upgrades (light run): competence, calm · 05 Sourcing and VIP: privilege · 06 Peak: awe, everything at once ·
Close: belonging (Life at the Gallery film, footer on it). No two adjacent acts share a feeling.

---

## 5. Section plan, desktop 1440x900 (page ≈ 1,250 vh)

**S0 Opening, ink, 160 vh.** The client's Strip hero film full bleed, already playing on arrival (no title screen). Within the
first 0.6 s of load, not on scroll: the film's box contracts into the program frame and is now the recording of the home page
whose hero is the same footage (the recording's first frame matches the film's frame: continuity, not an effect on video; the
film element is swapped for the recording at the frame match). Then the five wall feeds come on one by one on the 2 s beat
(each frame draws its hairline, then its picture starts at a hold). Left column (4/12, words): label "Vegas Auto Gallery",
H1 = own.json sentence shortened by Alex (draft: "Every job a collector needs, one house in Las Vegas."; Alex approves), facts
(Client, Location, Pages, Typeface, Year, Status) as label + value with `--line-rule`. Words slide in from the left and leave
back the same way before the header line. Pin stop 40 vh after everything is on.
**01 / Home, ink, 160 vh.** Program: R1 home film (§7). Wall: Buy, Sell, Service, Source, VIP feeds. One line under program
naming the decision (draft: "The inventory is a collection: no counts, brand panels first, the floor before the stock.";
CONCEPT.md positioning, Alex approves wording).
**02 / Buy, ink, 180 vh.** Take: SRP feed to program (R2), then a second take inside the chapter: VDP (R3) replaces it, SRP drops
to the wall still running. Holds on SRP rows of the one wall.
**03 / Sell and consign, ink, 150 vh.** Take: R4 (Sell your car → Consignment form with photos uploaded).
**04 / Service and upgrades, LIGHT run #F5F5F5, 170 vh.** The ground turns light as a sheet with a rounded top rising over the ink
(FPR E's sheet: allowed once). The wall rearranges to 2 + 2 (program + one partner feed side by side, equal height: Service R5
and Aftermarket R6), so this chapter is a pair, not program + wall. Words dark `--tx-ink`.
**05 / Sourcing and VIP, ink, 150 vh.** Take: R7 Source a vehicle (path cards → form), wall shows R8 VIP. A tall phone feed of
the sourcing form stands on the program's foot line at the right (same top and foot lines as program).
**Silence, ink, 40 vh.** Label + one line only.
**06 / All at once, ink, PEAK, 220 vh.** Pinned 3x3 composite (R10), three beats, then the grid releases: the cell for Locations &
Hours is taken to program as the last take (two addresses, the page that closes the visit).
**Close, film, 120 vh.** The client's lifestyle reel full bleed (a film), kit set plain on it: two typefaces "Aa" (Oswald,
Roboto Condensed), palette as one frame of four bands, facts once; next case name small on one line; footer lies ON the film.

Every section's content sits in the vertical centre; every frame stands on shared top and foot lines; measure at 1280x720,
1366x768, 1440x900, 1512x860, 1728x1000, 1920x1080 (the ONE FRAME rule from Prestige C).

**Transport.** Click on program: pause / play (P5). Click a wall feed: moves the scroll to that chapter's stop (the take plays
there; the scroll and the take never run apart, as PM's brand controls). Keys: wall feeds are buttons in tab order; Enter takes.
Lenis on (house rule), `gsap.ticker`, `autoRaf: false`.

---

## 6. Phone 390x844 (authored separately)

No wall beside the program. The program sits sticky under the header at 9:19.5 (phone recordings, not desktop shrunk); beneath it
each chapter's line and a 2x2 grid of the chapter's other feeds (phone recordings, still posters until on screen, one plays at a
time). Tap a feed: straight swap with the program (no FLIP travel on phone). Peak on phone: a 2x3 grid of phone feeds as one
composite (R10m), pinned 140 vh, same beat. Opening: the phone hero film full screen, then it is the phone home recording. No
horizontal strips (PM spent), no sideways scroll.

## 7. Recordings to make (from the LIVE site; CDP virtual time; Lenis of the site respected)

All per house rules: 1920x1200 from 2x frames / phone 780x1688, CRF 18-19, H.264 High yuv420p, +faststart; directed with holds on
composed frames (a section's top under the site's sticky header); pointer only around a click (transparent circle); end dissolves
into start (12-frame crossfade); accessibility widget button and any cookie bar hidden for recording (Alex confirms); measure
that nothing ends right of innerWidth before every phone clip; frame-jump detector on every file; no placeholder data on screen.
Holds on the 2 s beat (B carried).

| # | Page (live URL) | Program length | Holds (each 1.6-2.4 s) |
|---|---|---|---|
| R1 | Home `/` | 24 s | H1 over Strip film · brand panels (hover plays Lotus / Czinger / Hennessey clip) · The Collection row · Service split · Life at the Gallery |
| R2 | Used inventory `/used-inventory/` | 16 s | makes row + filters · first row of the wall · a filter applied (chips) · a sash (SALE PENDING) |
| R3 | One VDP (pick a car with full photos, real colour, no "Extra Sample") | 18 s | title + gallery · price card · spec tiles · photo grid |
| R4 | `/sell-your-car/` → `/consignment/` | 18 s | hero "Your Exotic Deserves a Serious Number." · Four steps · form with photos uploaded (fill with demo-safe values, no real person) |
| R5 | `/services/` | 14 s | hero drone reel · service list |
| R6 | `/aftermarket-department/` | 14 s | hero · PPF and vinyl · wheels and suspension |
| R7 | `/luxury-car-sourcing-las-vegas/` | 16 s | hero · two path cards · form (refine panel open) |
| R8 | `/vip-experience/` | 16 s | hero · 01 Buy · 03 Sourcing band · Why choose |
| R9 | `/locations-hours/` | 12 s | two cards · today's status · maps |
| R1m-R9m | the same pages at 390 | 10-14 s | the same holds, phone framing |
| W1-W9 | wall cuts of R1-R9 | 8 s loops | two holds each, 960x600 / 390x844 (cells) |
| R10 | 3x3 composite (6 desktop + 3 phone: Home, SRP, VDP, Sell, Source, VIP + phone Home, phone VDP, Sold inventory) | 6 s x 3 beats, loop | all nine hold on the same frame number; cut in Remotion (tools/remotion), 1920x1200 |
| R10m | 2x3 phone composite | 6 s loop | same beat |

Films used as films (client footage): Strip hero (opening), lifestyle reel (close). Check every film for baked flicker and baked
text (Prestige VanDutch lesson) and grade nothing differently from the site.

## 8. Reduced motion, no JS

Reduced motion: nothing autoplays; every feed shows its designed hold poster (a composed frame, not frame 0); the take is an
instant swap; the peak is a still 3x3 poster; Lenis not constructed; words present without slides. No JS: the chapters as a plain
column, program poster + the wall as a poster grid, every feed a link to its live page.

## 9. Budgets

Desktop page ≈ 1,250 vh. First load ≤ 6 MB (opening film first segment + R1 + wall posters); LCP < 2.5 s on the opening poster.
Simultaneous decoders: max 6 playing (program + 5 wall); everything off screen paused; peak = one composite file (≤ 9 MB).
Wall loops ≤ 1.2 MB each. Total media ≤ 50 MB lazy. Phone: one playing feed + program; composite ≤ 6 MB.

## 10. Technique offers (Alex chooses; the build takes the lightest means)

1. **gsap Flip** for the take (frame travels slot → program). Serves "the scroll cuts one to the big screen". Cost ~ one plugin
   already in GSAP. Reduced motion: instant swap. Mobile: no travel, straight swap.
2. **Remotion composite** for the peak (one clock for nine cells). Serves "all at once". Cost: one render pass + 9 MB. Reduced
   motion: still poster. Mobile: 2x3 phone composite.

## 11. For Alex (genuine calls)

1. Status line: own.json says "In preview", but www.vegasautogallery.com is live in the new design. "Live" or keep "In preview"?
2. Rights: the client's films (Strip hero, lifestyle reel), the makers' brand films, the Golden Knights footer band inside
   recordings: show as they are on the live site, or hide the Golden Knights band?
3. Hide the accessibility widget icon and cookie bar in recordings (presentation), yes/no.
4. H1 and the 01 line wording (drafts in §5).

Not done here: no build, no paid generation, no recordings made.

---
---

# Round 2 (art director, 2026-12-28, after three critics)

Read live with Google Chrome (own Playwright, not the shared MCP) at 1440x900 and 390x844, top to bottom; frames in
`/private/tmp/claude-501/s/021571233529/scratchpad/vad2/` (scratch). Concept kept (Alex: "Wall of screens"). Round 1 never put a
wall on screen, so this round is a **rebuild from the idea, not a patch** of the round 1 stage.

## R2.0 Governing sentence (sharpened)

*Vegas Auto Gallery does every job a collector needs under one roof, so the page builds a wall of screens one job at a time
(one screen, then two, three, four), and after a walk on the Strip the whole wall stands at once, every screen readable, all
cutting on one beat.*

It could be wrong: the alternative is one page at a time, larger. The count is the argument: breadth is this client's offer, and
the visitor watches the wall being assembled before it is shown whole.

## R2.1 The wall's language (one system, used from the first screen)

- **Screens touch.** Cells sit on a 4 px seam of ink (`#0B0F14`), like the mullions of a video wall; ONE outer frame per group
  (radius 6, `--line-frame` hairline on ink, `--line-ink-frame` on light). No radius, hairline or label per cell inside a group,
  no gaps between cells, no bezels, devices, shadows, glow or broadcast graphics.
- **Readability floors (measured on the render, css px at 1440):** a desktop screen (16:10, recorded 1920 wide) is never narrower
  than **500 px** (a 56 px site heading reads at 15 px or more); a phone screen (9:19.5, recorded at 390) never narrower than
  **240 px**, except on the phone's own peak (165 px, below). Every cell whole: nothing cropped by its frame or the viewport edge.
  Anything under the floor is not shown: no thumbnail rows anywhere.
- **The beat.** One page clock, 2 s. Inside every recording the holds land on the beat (round 1's B carried). In grouped cells
  (banks and the wall) the picture changes by straight cuts on the beat between composed holds; never a wipe, push, zoom or blur.
  Each group is ONE composite file cut in Remotion on one clock (exact beat, one decoder per group); groups on screen are started
  from the page clock (`currentTime = (now - t0) % loop`) so separate groups cut on the same frame.
- **Labels**: under each group's foot line, one caption in `--t-label` `--tx-muted` naming the pages left to right
  ("Inventory, Vehicle page"). The gold `#CEB655` is used once per screen at most: the chapter number.

## R2.2 The peak: the whole wall

**Where:** chapter 05 "All at once", after the Strip break (R2.3). **Earned by:** the count 1 → 2 → 3 → 4 the visitor has just
watched in the same seam language, and a full screen of the Strip at night with nothing on it in front of it (the silence). Its
first cell (top left) is the home screen the page opened on, so the wall is recognised as everything already seen plus what was not.

**1440x900: 14 screens in three bays, one wall 1376 px wide (32 px margins), ≈ 2,060 px tall (2.3 screens).** The wall is taller
than the window on purpose: it is not pinned and not shrunk to fit; the visitor walks its length at the page's own pace, like
walking a sportsbook wall. No horizontal motion, no scrub.
- Bay A (666 px): two desktop screens stacked | one phone spanning both rows | two desktop screens stacked.
  Desktop 530 x 331, phone 308 x 666. Home, Inventory | phone Vehicle page | Sell your car, Source a vehicle.
- Bay B (798 px, mirrored rhythm): phone | two desktops stacked | phone. Desktop 635 x 397, phones 369 x 798.
  phone Sold | VIP Experience, Service | phone Inventory.
- Bay C (587 px): five phones in one row, 271 x 587. Home, Sell, Source, Service, Aftermarket.
- Total 6 desktop + 8 phone = 14 screens, all whole, every one above the floor. One caption under the wall, one statement above it.
- Files: three composites (one per bay), each a 6 s loop of three beats, 1.5x the css size (Bay A 2064x1000, B 2064x1197,
  C 2064x881), CRF 22, H.264 High yuv420p, +faststart. Only bays on screen play (max 2 decoders).
- At 1280 the wall is 1216 wide (desktop 468: accepted down to 0.9 of the floor at that one width); from 1728 up the wall caps at
  1600 px and centres. Measure all six QA widths (1280x720 ... 1920x1080) for whole cells and the 4 px seams.

**390x844: 8 phone screens, 2 columns x 4 rows, 171 x 370 each, 4 px seams, ≈ 1,490 px tall.** No desktop cells on the phone
(they would be 170 px wide and unreadable). One composite (replaces peak-m: 2 x 4 cells, encoded 700 px wide), one decoder. The 165-171 px cell is the single exception to the floor, accepted because here the mass of the wall is the reading;
the phone's chapters show each page at 300 px first.

Scroll room: 05 = 340 vh at 1440 (statement 60 vh + wall 230 vh + 50 vh of the wall's foot before the close); 230 vh on the phone.

## R2.3 Chapter plan (each a different kind; one asset each)

Desktop 1440. Numbers renumbered; every group stands in the content width (site recordings never edge to edge; films full bleed).
Words are never beside a big screen again except in the opening (which works and stays).

| # | Chapter | Kind of composition | The asset it rests on | Count | Ground | Scroll |
|---|---|---|---|---|---|---|
| S0 | Opening / Home | **The cut**: the Strip film full bleed, cut on its frame match into the home recording; words left 4/12, screen right 8/12 (kept from round 1, the ONLY words-beside-screen) | open-strip.mp4 → d-home | 1 | ink | 150 vh |
| 01 | Buy | **Diptych**: Inventory and Vehicle page side by side, touching, 670 x 419 each, full content width; words ABOVE as one row (label + statement left 5/12, text right 5/12) | composite `g-buy` (SRP holds: makes, first wall row, filter, a sash; VDP: title + gallery, price, spec tiles) | 2 | ink | 150 vh |
| 02 | Sell, source and VIP | **Bay of phones**: three phone screens touching, 300 x 650 each (908 wide, centred), words BELOW the bay on its foot line, centred column 6/12 | composite `g-off` (m-sell, m-source, m-vip) | 3 | ink | 170 vh |
| 03 | Service and upgrades | **The bank** (mixed formats, preview of the wall): Service over Aftermarket desktops stacked (515 x 322) beside their two phones spanning both rows (298 x 648); words in a column to the RIGHT of the bank (mirror of the opening) | composite `g-bank` (d-service, d-after, m-service, m-after) | 4 | showroom light | 170 vh |
| B | The Strip | **Street break, the silence**: the client's Strip film full bleed, nothing on it, 1 screen held, straight cut in and out by the scroll (no sheet, no fade over words) | client Strip hero film, the road-at-night shot: take it from the full `Hero-Video-VAG-Website.mp4` on the live site (open-strip.mp4 is only its first 4.6 s; `assets/video/herovideo.mp4` in the repo is the Lotus film, not the Strip) | 0 | film | 120 vh |
| 05 | All at once (PEAK) | **The wall**: R2.2 | three bay composites | 14 | ink | 340 vh |
| C | Close | **Kit, then the showroom film**: kit row (Aa in Oswald and Roboto Condensed at `--t-h2`, palette as one frame of four bands, facts), the film directly under it with NO ink gap, next case small on one line, footer lying on the film | close-life (cars-only cut, R2.8) | 0 | ink → film | 130 vh |

Page ≈ 1,230 vh desktop. Chapters 01-03 sit in the vertical centre of the screen when held; each group holds for 40 vh at its
centred position (pin stop on the group only, words included, nothing slides over it). Words enter from the side they sit on and
leave the same way before the header line. Chapter 03 was too short in round 1: every chapter is now at least 150 vh.

Chapter 01 Home (words only) is merged into the opening: the opening IS Home. Sell / consign and Sourcing / VIP are one chapter
(the three jobs that are not the floor). The take (FLIP of a feed to a program box) is gone with the stage.

**Copy (drafts for Alex; AAN's plain words, the site's own page names, no claims, no numbers):**
- Opening: label "Case / 2026", name, line "Curated exotic, luxury and collector vehicles in Las Vegas." (own.json, verbatim
  part), facts Location / Category / Year / Status Live.
- 01 "Buying." / "The inventory and each car's own page: filters by make, year and model, the gallery, the price, the photo set."
- 02 "Selling, sourcing and VIP." / "Sell your car, Source a vehicle and VIP Experience, each built as its own page with its own form."
- 03 "Service and upgrades." / "Service and the Aftermarket Department, each opening on its own film and ending on its appointment form."
- 05 "Every page at once." / no second line.
Banned from round 1: "The whole house on one page", "the floor before the stock", "Every car on one wall, in one light",
"A serious number, in four steps", "For the car that is not on the floor", "Six pages and three phones, one beat".

## R2.4 Ground: where the Vegas light goes (no glow)

Sampled: the Strip film's night sky is `#0B0E11`, the client's own ink is `#0B0F14`; the showroom in the client's lifestyle film
is white-lit (walls about `#AE9D9A` in shadow, near white in light). So the page carries **two real lights of this client, the
street at night and the showroom by day**, and nothing invented:
- **Ink `#0B0F14`** = the Strip at night (opening, 01, 02, the wall). It is the film's own sky, not generic ink, because the
  films that bracket it are that night.
- **Showroom light `#F5F5F5`** (the client's text white used as ground) for chapter 03 only, entered with a straight top edge in
  the normal flow. Words `--tx-ink`, `--tx-ink-read`.
- **The client's films carry the Vegas light at full bleed three times**: the opening (Strip, facade), the street break before
  the wall (Strip, road), the close (showroom). Films are the only full-bleed things. No gradient wash, no halo, no ambient light
  sampled from screens, no grain added.
- The screens themselves are the light of the ink chapters: the wall is the brightest mass on the page by construction.

## R2.5 Type roles (fx/tokens.css; the DS is the law)

| Role | Token | Face / weight / colour |
|---|---|---|
| Case name (the one H1) | `--t-store-name` | **Oswald 500 uppercase** (the client's own heading face, from the kit); not Big Shoulders 300/900 (that was Pagani's title) |
| Chapter statement, ONE line | `--t-statement` / `--t-statement-lh` / `--t-statement-w` | Archivo 500, `--tx` (light: `--tx-ink`); the second span is removed from the statement |
| Chapter text (the former second line) | `--t-text` / `--t-text-lh` | Archivo 400, `--tx-read` (light: `--tx-ink-read`), max 52ch; a separate `<p>`, `--s-4` below the statement |
| Chapter label "01 / Buy" | `--t-label` / `--t-label-w` | Archivo 500, number in gold `#CEB655`, name `--tx-muted`; sentence case, no tracking, no dash |
| Group caption, facts dt | `--t-label` | `--tx-muted` |
| Facts dd | `--t-small` / `--t-small-lh` | `--tx-read` |
| Kit specimens "Aa" | `--t-h2` | Oswald 500 / Roboto Condensed 400 |
| Next case | `--t-next` | one line |
Ratio statement 44 : text 16 at 1440 (was 44 : 44). Spacing: label → statement `--s-4`, statement → text `--s-4`, words → group
`--s-7`, group → caption `--s-3`, chapter to chapter `--s-10` minimum outside the pinned holds.

## R2.6 Phone 390x844 (composed separately, opens on the work)

- **First screen = the work.** Under the header: label "Vegas Auto Gallery / Case 2026" on one line, then the home phone recording
  (m-home, which itself opens on the Strip film) at 300 x 650, centred, playing on arrival. Nothing else above it. Name (H1),
  line and facts follow below it. No title screen.
- **Each chapter: one lead screen that cuts through its pages on the beat** (Oil Stain Lab's grammar; one decoder): 01 cuts
  Inventory ↔ Vehicle page, 02 Sell → Source → VIP, 03 Service → Aftermarket. Lead screen 300 x 650, centred; words above it
  (label, statement at 28, text at 16); under it the pages' names on one line, the one on screen in `--tx`, the others
  `--tx-muted` (driven by the clip's time; text, never thumbnails). The count of the chapter is said by the names and the cuts,
  not by shrinking screens. Never two text blocks in a row: every chapter has its screen.
- 03 on the showroom light, straight edge. Street break: the road shot cropped 4:5 at full width, subject kept in frame (check
  every frame), 100 vh.
- Peak: R2.2 phone wall, 2 x 4. Close: kit stacked, film 4:5, footer on it.
- No sideways scroll, no strips, no tap-swaps needed. Page ≈ 950 vh.

## R2.7 Chapter 03's light: the round 1 sheet is CUT

The sheet that rose with a rounded top over the pinned stage is cut: it leaked the neighbouring chapters, cut the words of 03 and
05 and left an empty strip, and it only existed because the stage was pinned. Round 2 has no stage pinned across chapters, so
03 is a normal section: its showroom ground starts on a **straight top edge** after 02's group has fully left, its words live
INSIDE it, and it ends on a straight edge into the Strip film. Nothing overlaps anything: no section paints over another, no
double exposure at seams (one layer per pixel at every scroll position; check frame by frame across both edges at 1440 and 390).

## R2.8 Weight (measured now → budget)

Now: 24 MB in the first 5 s, 63 MB by the peak. Budget: **first 5 s ≤ 6 MB**, by the peak ≤ 24 MB, page total ≤ 36 MB desktop,
≤ 22 MB phone. Nothing off screen plays or downloads ahead of one screen of scroll.

| Chapter | Files | Budget |
|---|---|---|
| S0 | open-strip.mp4 (2.8 MB, keep) + d-home **recut to 1600x1000 CRF 23, ≤ 3 MB** (now 12.6 MB) + poster | ≤ 6 MB (the first 5 s) |
| 01 | g-buy composite 2 cells, 2064x645 (1.5x), 8 s | ≤ 3 MB |
| 02 | g-off composite 3 phones, 1362x975 (1.5x), 6 s | ≤ 2.5 MB |
| 03 | g-bank composite, 1680x972, 8 s | ≤ 3.5 MB |
| B | Strip road shot, 1920x1080, ≤ 4 s loop, 12-frame crossfade seam | ≤ 2 MB |
| 05 | three bay composites | ≤ 9 MB (A 3, B 3.5, C 2.5) |
| C | close-life cut to its first, cars-only 4 s (the covered car on the showroom floor, no guests), crossfade loop, native 1920 | ≤ 3 MB |

Cut down or retired: d-home 12.6 → ≤ 3; d-srp (10.4), d-vdp, d-sell, d-source, d-vip, d-service, d-after as single files are
RETIRED on desktop (they live only inside composites); all `-w` wall files (640x400) retired; m-* re-encoded to 600 wide CRF 23
(screens are ≤ 300 css px), ≤ 1.5 MB each, used only on the phone; peak.mp4 / peak-m.mp4 replaced. Film quality rule kept: the
client films are not downscaled below 1920, they are shortened instead.

**Faces in the close film:** the second half of close-life shows guests up close. Default the close to the cars-only first half
(covered car on the floor, the parked collection); the guests' half is Alex's call (R2.10).

## R2.9 Killed from round 1, by name

- The pinned `.vg-stage` with words left / big framed screen right in 01, 02, 03, 05 (the same scheme four times).
- The thumbnail row `.vg-row` / `.vg-cell` (153 x 96 screens) and every screen under the readability floor.
- The take (FLIP of a feed to program, "time never resets") and the program / wall split: replaced by the count and the beat.
- 01 / Home as its own words-only chapter (merged into the opening).
- 03 Sell and 05 Sourcing as separate chapters (merged into 02, the bay of phones).
- The 04 light sheet with the rounded top passing over the stage.
- The silence as 40 vh of empty ink with a line (replaced by the Strip film break).
- peak.mp4 / peak-m.mp4 (the collage: mixed scales, cells cut off).
- Big Shoulders 300/900 case title (Pagani's); the two-line 44/44 statement; every round 1 chapter sentence listed in R2.3.
- The 86 px ink gap before the close film.
- `-w` wall loops and the full-size d-* singles on desktop.

## R2.10 For Alex

1. Copy drafts in R2.3 (plain page names), and the H1 in the client's Oswald.
2. Close film: cars only (default) or keep the guests' half.
3. Showroom-white chapter 03 as the one light run (default yes).

Signature move: **the count and the beat**: the wall grows 1, 2, 3, 4 in the same seams and then stands whole at 14, every
screen on the page cutting on the same 2 s clock. Technique offers: Remotion composites per group (one clock, one decoder; cost:
one render pass per group; reduced motion: each group's designed hold poster; phone: single lead screens cutting through pages).
Reduced motion: every group a still poster at a composed hold, no clock, no pin, Lenis not constructed.

---
---

# Round 3 amendment (art director, 2026-12-28, after the round 2 build: design 6.5, composition not ready, spacing Gate 1 blocked)

Read in my own Chrome plus the critics' frames (`review/{design,composition,spacing}/vegas-r2/`). Measured: wall 1325 x 2014 at
1440x900, bay 728 x 552 and bank 980 x 598 at both 1366x768 and 1280x720 (fixed minimums, so the holds overflow the window).
Kept: the count, the cells, the opening cut, phone opening, the weight. Everything below replaces the matching parts of Round 2.

## R3.1 The peak: TEN screens, one view first, then full size

- **The wall is 1 + 2 + 3 + 4 = 10**: exactly the screens of 00-03, all at once (5 desktop: Home, Inventory, Vehicle page,
  Service, Aftermarket; 5 phones: Sell your car, Source a vehicle, VIP Experience, Service, Aftermarket). The count now ends in
  its own sum. Sold, phone Home and phone Inventory leave the wall.
- **Wider than every chapter.** Chapter groups cap at **1120 px**; the wall frame is the window minus 2 x 32 px (1376 at 1440,
  1600 max). The only element on the page outside the chapters' lines, on purpose (declared exception to ONE FRAME: the peak
  outgrows the frame).
- **Full-size packing at 1440 (floors met), three bays, ≈ 1,600 px:** Bay A: Home as one big 2-row cell 861 x 538 | two phones
  249 x 538. Bay B: two desktops stacked 498 x 311 | three phones 288 x 626. Bay C: two desktops side by side 686 x 428. Designer
  may repack; constraints: 5 D + 5 P, every cell whole, floors (R3.5), one composite per bay, 4 px seams.
- **One view first.** The wall arrives already pinned, **scaled to fit the window whole** (≈ 0.52 at 1440x900, all ten cells on one
  screen, centred, label "04 / All at once" only), held 80 vh. Then one scroll-linked **step-in**: the whole frame scales to 1.0,
  anchored on its top edge, over 60 vh (the frame moves, the pictures are never treated), then it unpins and runs its remaining
  ≈ 0.8 screen at full size and holds its foot 40 vh. The one-view state is the declared exception to the floors (like the phone
  peak): every screen in it was just shown at readable size. Reduced motion: the one view as a still, then the full-size wall
  as plain flow. Scroll: 04 = 260 vh.
- **Phone:** 2 x 5 phone screens (the ten pages as phone recordings), one composite, plain flow; at 360 the cell floor is 150.

## R3.2 Words: a different device in every chapter (not only a different arrangement)

No full stop on any heading. One name per group (R3.6).
- 00 Opening: name + line + facts beside the screen (kept, the only words-beside).
- 01 Buy: one row ABOVE the diptych: label + statement left, text right on the statement's baseline.
- 02 Sell, source and VIP: **no heading block**. The three page names are the words, set at `--t-accent` (Big Shoulders 400,
  sentence case per DS) under each phone on the bay's foot line; label "02 / Off the floor" above the bay. No caption.
- 03 Service and upgrades: a column to the RIGHT of the bank, heading FIRST on the bank's top line, text on the bank's foot line
  (fixes the inverted order).
- 04 Wall: label only.

## R3.3 Grounds: real alternation

`00 ink (Strip at night) · 01 SHOWROOM LIGHT · 02 ink · 03 SHOWROOM LIGHT · Strip film · 04 wall on SHOWROOM LIGHT · close: kit on
ink, then the showroom film`. The client's dark screens (#131820) now read as separate objects on white instead of one dark mass;
the peak is "off the Strip, into the gallery" (the white walls of the client's own showroom film). Light = `#F5F5F5`, words
`--tx-ink*`, frames `--line-ink-frame`, seams stay ink 4 px (a video wall on a white gallery wall). Every light/ink change is a
straight edge in the flow, never a sheet. Target: no more than half the 1440 frames over 60% near-black.

## R3.4 Holds on every window (PIN STOP ALWAYS)

Remove the hard minimums (`.vg-bay` 728, `.vg-bank` 980). Every group is sized by BOTH axes:
`height = min(width-derived height, 100svh - header - words - 2 x --s-7)`. On windows under 860 px tall, words move BESIDE the group
(a 3/12 column, 01 and 02 included) so the group gets the full height. Group + its words always fit one window; each holds
40 vh. Measure the hold at 1280x720, 1366x768, 1440x800, 1440x900, 1512x860, 1728x1000, 1920x1080.

## R3.5 Cell floors per range (solved in layout; no question to Alex)

| Window | Desktop cell | Phone cell | Layout |
|---|---|---|---|
| ≥ 1440 wide and ≥ 860 tall | 500 | 240 | as above |
| 1280-1439, or 720-859 tall | 440 | 230 | words beside groups; wall packing unchanged, scaled |
| 992-1279 | 440 (one desktop per row; the diptych and bank stack their desktops) | 230 | wall = ten phone cells, 5 x 2, each ≥ 180 |
| 600-991 | phone composition | 240 | one column |
| < 600 | phone composition | 300 lead / 150 wall at 360 | as Round 2 phone |

### R3.5a Floors lowered on purpose (round 3 fix pass, measured; the page reports them in `window.__vgFloor[id].lowered`)

The hold wins where the hold and a floor cannot both be met. Bands as the page computes them: big = >= 1440 x 860, mid = 700+ tall,
short = under 700 tall.

| Band | Chapter | Floor | Measured at the tightest window | Why |
|---|---|---|---|---|
| big | 03 bank | 470 / 240 (was 500 / 240) | 479 at 1440 x 900 | four screens wide beside the 220 px words column (its minimum); the 1296 box leaves the bank 1044 |
| mid | 03 bank | 410 / 230 (was 440 / 230) | 412 at 1280 x 720 | the same column, 898 left for the bank |
| mid | 01 diptych | 430 / 230 (was 440 / 230) | 435 at 992 x 700 | the stacked diptych beside the words column |
| short | all | none: the hold wins | e.g. 1366 x 657, 1280 x 600, 1100 x 650 | under 700 tall (coordinator's call, round 3); sized to the largest that holds |

The phone lead (< 992) is sized by the screen height minus the header and 112 px (was 128), so 991 x 700 gives 242 (floor 240)
and 390 x 844 gives 309 (floor 300).

### R3.5b ONE FRAME (fix pass)

Every chapter stands on the content box's left line (the AAN logo's) at every width; with words beside, the words take the left line
and the group the right line (01, 02), or the bank the left and its words the right (03); words above share the group's edges (01 at
860+ tall: the diptych fills the box). The wall's whole view and full size stand in the same box. 02 puts its label beside the bay
(left line) and goes above only where beside would miss the phone floor (992-1279 at 768 tall).

### R3.1a The whole view, repacked (fix pass, v9 after the composition spot check)

B (Home desktop + Sell your car phone) is the dominant: 70 % of the view's width on the left line, at k 0.70; A (Inventory +
Vehicle page stacked, Source a vehicle + VIP Experience phones) over C (Service + Aftermarket stacked, their two phones) in the
remaining column on the right line, k 0.29; one top and one foot line. B only shows the home's HERO (two moments of the hero
hold, so any beat of the clock lands on the hero). Full size stacks B, A, C at the box's width. The step keeps the box's lines in
every frame: the column steps down under B (still on the right line), then B grows from the left line and the column from the
right line. The label never moves sideways. Known limit: the view is width-bound (aspect 2.94), so at 1440 x 900 it is 1296 x 441
with ~160 px of ground above and below; B would need a taller composite to close that.

## R3.6 Copy: one name per group

Page names appear ONCE per group: in its caption (01, 03) or as its words (02). Headings name the job, texts say what was built,
neither repeats the names. The wall has NO caption (names in its aria-label only). The kit's "Pages shown" stays the one list.
Drafts: 01 "Buying" / "Filters by make, year and model; each car's page carries its gallery, price and photo set."; 03 "Service and
upgrades" / "Each page opens on its own film and ends on its appointment form."

## R3.7 Lines

- 600-991: chapters AND kit/close share one column on the content lines (no 420 px column beside a 31-737 close).
- **Content aligns to the header's visible elements**: the left content line = the AAN logo's left edge, the right = the LOGIN
  plate's right edge (14 px in from today's lines). Done on this page now; the same shared fix for the other case pages is a
  separate task to raise with Alex, not done silently.

Killed in round 3: the 14-cell wall and its 2014 px run at 1440, Sold / phone Home / phone Inventory in the wall, the wall caption
listing 14 names, the 02 and 03 heading blocks that repeated the names, full stops on headings, `.vg-bay`/`.vg-bank` min widths,
the all-ink sequence after 03.
