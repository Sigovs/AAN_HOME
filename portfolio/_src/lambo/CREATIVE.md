# Lamborghini Miami case: creative direction (2026-12-29)

Creative director round. No code. Next: art-director (governing sentence, shot per entry), then designer.

**Sources read**: `portfolio/_src/alebedev-study.md` + its contact sheet; the Lamborghini Miami site served live
(https://sigovs.github.io/PRESTIGE_LAMBO/site/) and captured top to bottom at 1440 and 390 (home v5, srp, vdp,
model-temerario, ad-personam, our-story; scratchpad `lambo/`); `site/DESIGN_SYSTEM.md`, `site/DATA_SOURCES.md`,
`site/INVENTORY_HANDOFF.md`; every photo in `site/assets/img` looked at on one contact sheet.

**Kinds already spent (not reused)**: Prestige Marine (live sea, recordings floating on it) · Pagani (one screen + one
line per chapter) · FPR G (configurator car turned by scroll, one buyer's path) · Vegas (Strip signage over night film)
· FGS (product table) · Czinger (panel + device scene).

---

## 1. Brief in a paragraph

A featured case page for the Lamborghini Miami dealer site (Prestige Imports; built by AAN). Alex wants it in the
artlebedev.ru/web VIEW: the case as a project album, plain caption + large picture repeated, framed recordings and
long captures, a bare phone row, the client's product staged as an object between screens, plain scroll, one
brand-word or scroll motion, a shared closing block. It must read as Lamborghini (angular, condensed, black and
Giallo, Italian names) and as THIS dealer, survive the Specificity Test, open on the work, and stay inside the house
rules (no glow, no label dashes, no tracking, no CSS devices, no effects on video, no placeholder data).

## 2. Insight

What the site study turned up, the one fact nobody would invent: **every car Lamborghini Miami sells is
photographed in the same place. The same round turntable, the same pleated grey curtain, the same three-quarter
angle, the same small shield in the corner.** 22 stock cars in `assets/img/inv/` (`*-43-*`) and the whole 50-photo
gallery of the VDP Revuelto (CJ2602) come out of that one booth. The dealer already has a house stage. The site's
job (SRP, VDP, range, Ad Personam) is to carry what happens on that turntable out to a buyer in Miami.

Insight, in the format: *a Lamborghini buyer wants to see the exact car, not the model, but a dealer site usually
shows a template full of brochure pictures, because the real stock photos are treated as data, not as the product.*
The case shows the stock photo as the product.

Tension (category): dealer sites promise exclusivity and deliver a grid. Our answer: the grid of the dealer's own
turntable IS the exclusivity, once it is staged at full size like Raketa's watches.

Idea level: execution (one case page) inside a campaign level system (the shared album frame for every featured
case, the closing block reused).

---

## 3. Three directions, scored

Scores: weighted (Originality .25, Strategic fit .20, Emotion .20, Feasibility .15, Scalability .10, Simplicity .10).

### A. "Sul giradischi" / On the turntable — RECOMMENDED

**One sentence**: the album of the dealer's own photo stage: between the screens of the site, the real cars stand on
the Lamborghini Miami turntable at full size, one after another, the way the buyer first meets them.

- Picture rhythm: caption + large picture, ~14 beats, plain scroll. Screens in a thin square-cornered browser frame
  (Lamborghini has no rounded corners; 0 radius is the angular decision, not a 12 px Lebedev frame). Long captures
  for SRP and VDP. Four bare phone screens in a row.
- The staged object: the turntable cars, cut nowhere and never redrawn: the curtain stays, it is the place.
  Two long rows across the full width (supercars in one, Urus in the other) at one scale, captioned only with the
  Lamborghini paint names from the listings (Verde Mercurius, Giallo, Rosso Mars, Blu Astraeus, Oro Elios,
  Grigio Acheso Matt, Nero Noctis). Those names break the Specificity Test for any other brand on their own.
- The one motion: the two rows of turntable cars drift sideways with the scroll in opposite directions (Start's
  two strips), once in the page. Nothing else is scroll-linked. Text never animates. Recordings play on screen,
  pause off it. Lenis on.
- Grounds: long flat bands from the client's own system: `#000` / `#181818` for the screens (the site is dark),
  `#fff` for the staged cars and the archive (the curtain photos are light; the site's own range band is white).
  Hard edges, few changes. Giallo `#FFC000` only where the site itself uses it (inside recordings), never as our ground.
- Type: the H1 "Lamborghini Miami" in the client's display voice (Roboto Flex wdth 25 / 700, the site's Lambotype
  stand-in, upper case as the site sets it); every caption in AAN's DS (Archivo read size, sentence case, no tracking).
- Place: Miami enters through the dealer's own photographs only: the night aerial of the showroom on Biscayne, the
  Revuelto at the building, the 1980s archive.

| Originality | Fit | Emotion | Feasibility | Scale | Simplicity | **Score** | HumanKind |
|---|---|---|---|---|---|---|---|
| 8 | 9 | 7.5 | 9 | 8 | 9 | **8.3** | 7 |

Why not a 9: the staged object is a photo set, not a built object; Raketa's exploded watch is authored, ours is
curated. It earns its place only if the rows are big (cars at 360+ px wide at 1440) and the curtain repeats enough
times to read as a system, not as a gallery. Emotion is Tier 2 (proud, the collector's "line-up") not Tier 3.
Specificity Test: Ferrari of Puerto Rico has no turntable set, no paint names like these; swap the brand and the
page breaks. Passes.

### B. "Dal 1988" / The Biscayne archive — LOSER

The album pairs each page of the new site with a dealer archive picture of the same subject: the 1986 showroom
opening beside the home page, the Countach by the old store beside the range, Irv David beside Our Story, the 2020
showroom beside the night aerial.

| 8 | 7 | 7.5 | 6 | 6 | 7 | **7.0** | 6 |

Killed because: a then-and-now pairing is a timeline, and a timeline is a template (Alex: "level grid", "fignja");
only nine archive photos exist and they are 640 px (`archive-*`, "shown at 320 CSS px or less"), too small for full
size; and the site's work (SRP, VDP) has no archive partner, so the core of the case would sit beside nothing.
Kept as one beat in A (entry 12).

### C. "Taglio" / Cut on the hexagon — LOSER

Every picture cut to Lamborghini's angles: hexagonal and Y-shaped crops of the screens, 30-degree band edges,
yellow wedges between chapters, the site's hexagon arrows enlarged into frames.

| 6 | 6 | 6 | 7 | 6 | 7 | **6.3** | 5 |

Killed because: it decorates the work instead of showing it (Prestige Marine lesson: "decoration took the stage
from the work"); cropping recordings into shapes is an effect on video (1/10, "kak v detskom sadu"); a hexagon
borrowed from the brand drifts towards a distorted mark; and Lebedev's whole lesson is flat ground and plain frames.
What survives in A: square corners and the site's own hexagon arrows, seen inside the recordings where they live.

Also discarded in ideation: the 22 cars spun on the turntable by scroll (spent: FPR G turns a car by scroll);
the curtain as a live backdrop behind every screen (a "world", spent by Prestige Marine); a giant
"LAMBORGHINI" sliding across the page (Kresty one to one, and FPR F already crossed giant words).

---

## 4. Position on PIN STOP

**This case has no pin stops.** "PIN STOP always" was a rule for the directed-film cases (Prestige Marine C and its
heirs). Alex asked for the Lebedev view by name, and its essence is that the reader owns the scroll. A pinned
beat inside an album turns it back into the films we already have. What replaces the hold: each recording itself
holds on composed frames (the recording rule from FPR: holds, pointer only near a click, end dissolves into the
start), and the generous air between beats (DS `--s-9` / `--s-10`). Lenis stays (house rule). If Alex wants a pin
back after seeing it, the one candidate is the turntable rows, nowhere else.

## 5. Recommended direction

**"Sul giradischi": a plain-scroll album of the Lamborghini Miami site, where between the screens the dealer's real
cars stand on its own turntable stage at full size, named by their Lamborghini paint.**

## 6. Album skeleton (14 entries + close)

Captions below are the job of each beat, not final copy (final copy: AAN's own plain sentences, facts from
DATA_SOURCES.md only; nothing reads "live" until the site launches: the site is on GitHub Pages review).

| # | Ground | Caption (the decision it names) | Picture and source |
|---|---|---|---|
| 01 | ink | H1 "Lamborghini Miami" in the client voice + one line: the home opens on ten slides, each a reason to call, with the Lamborghini hexagon arrows. | Recording, framed, content width, ALREADY PLAYING on arrival: `index_v5.html` hero slider at 1440 (slides 01-10, a hold on each, pointer only at the hex arrow). This is the first screen: the work, not a title |
| 02 | full bleed | none or one line | Photo `hero-dealer-revuelto-1920.jpg` (dealer-shot Revuelto at the building) full bleed |
| 03 | ink | The range is one held stage: Revuelto, Temerario, Urus SE, SE Performante, one after another. | Recording of the home `#range` showcase (`showcase-*`, it pins on the site; recorded, not pinned here) |
| 04 | white | Every car the dealer sells is photographed on the same turntable, before the same curtain. | THE STAGED OBJECT, row 1: the supercars on the turntable (`inv/10881a`, `10914`, `86180`, `cj2602`, `cj2607`, ...), one scale, paint names under each. Drifts left with the scroll |
| 05 | white | (continues) | Row 2: the Urus line-up on the same turntable (`inv/86065x`, `86104x`, `cd2536`, `cj2630`, `85991z`, ...), drifts right |
| 06 | ink | The inventory search: every card the same car photo, the price in Giallo, call for price one tap away. | Long capture `srp.html` 1440 in the frame (7210 px), scrolled past |
| 07 | ink | One car, one page: the 2024 Revuelto in Grigio Acheso Matt with its whole gallery. | Long capture `vdp.html` 1440 (CJ2602) in the frame |
| 08 | white | (no caption or one line) | The same car off the screen: `inv/cj2602-43-1024` large, alone on the white band, the curtain photo at its native size (1024 px source: shown at 1x size, never upscaled) |
| 09 | ink | Each model has its own page: figures, design, cockpit, gallery. | Recording of `model-temerario.html` (hero, "In figures", Design, The cockpit, gallery) |
| 10 | ink | On the phone. | Four bare 390 screens in a row: home hero, SRP card, VDP, Temerario model page (recorded at 390, not scaled desktop) |
| 11 | full bleed | Ad Personam, filmed on the client's own Revuelto. | Film `assets/video/adp-hero-loop-d.mp4` (client's Ad Personam reel) full bleed, no effect on it |
| 12 | ink | The Ad Personam page: four steps from the first talk to delivery. | Recording or capture of `ad-personam.html` |
| 13 | white | Since 1977 in Miami, Lamborghini's dealer since 1988. | Archive as objects on white: `archive-1980`, `archive-1983`, `archive-1986` (dealer archive, 640 px, shown small and honest), then a capture of `our-story.html` |
| 14 | full bleed | none | Photo `showroom-aerial-night-1200.jpg` (dealer-shot aerial of the showroom at night): the place |
| close | ink | Shared AAN case close (reused by every featured case) | Credits (AAN roles), dates as facts: first build 30 Sep 2026, client round two 22 Oct 2026 (DATA_SOURCES), "built in N days" only if AAN has the number; More; Next (small, one line); site footer |

Service, collision and one-pay-lease are optional beats 12b-c if the art director needs a dark run between 12 and 13:
`svc-workshop-3226-*` (dealer-shot), `svcf-*` stills (client's service film).

## 7. Staged objects: real photos that qualify

Dealer-real (use):
- **Turntable stock, the hero object**: `assets/img/inv/{10881a,10913a,10914,10918,85991z,86065x,86073x,86104x,86115x,86168x,86180,86184j,86196x,86197j,86198x,86218,cd2536,cj2597,cj2602,cj2607,cj2622,cj2630}-43-{640,1024}`. 22 cars, 1024 px max.
  Before use: each one checked against `research/inventory-capture-live/vehicles.json` (model, paint name) with the
  DATA_SOURCES rule: listing and photo disagree = the car is out. Never stretch, never cut the curtain away, the
  shield stays undistorted or is cropped clear as the site does.
- **The VDP Revuelto's own gallery** (CJ2602, ~50 frames on cdn-ds.com, the same booth): detail beats if wanted.
- Dealer-shot: `hero-dealer-revuelto-*`, `hero-dealer-alex-*`, `showroom-aerial-night-*`, `svc-workshop-3226-*`,
  `service-workshop-*`, `slide-revuelto-aerial-*`, `story-2020-showroom`, `story-2020-brett`.
- Client films and their stills: `adp-{wide,bull,wheel,door}-*` and `adp-hero-loop-*` (Ad Personam reel),
  `svcf-*` (service film), `grand-opening-loop-*`, `revuelto-launch-loop-*`, `prestige-history-*`.
- Dealer archive: `archive-1980/1983/1986-*` (small), `slide-prestige-2/3-*`.

Not staged objects (official Lamborghini press, the brand's not the dealer's): `models/*`, `model-art-*`,
`showcase-*`, `cut-*`, `hero-temerario-*`, `adp-cabin-*`, `svc-hero-*`. They may appear inside recordings of the
site only. `careers.html` is out: its four positions are sample listings written by us (placeholder rule).

## 8. What it takes from artlebedev, what it refuses

**Takes**: the album (caption + large picture, ~14 beats, the case as evidence, not drama); framed recordings and
long captures at the content width; a bare phone row; the client's product staged between screens (here, the
dealer's own turntable); plain scroll with ONE scroll-linked idea (the two drifting rows); the client's flat grounds
in long hard-edged bands; two voices (client display face for the H1 only, AAN's face for every caption); a shared
close for all featured cases.

**Refuses**: the rounded 12 px browser frame (square here); the index mosaic; desktop screens scaled down for the
phone (390 is recorded on its own); likes/share rail and sibling tabs; 21 px centred captions (DS read size, left on
the content column); the red bar by the date (U28); tile flips, rocking objects, hover sound; their no-smooth-scroll
(Lenis stays).

## 9. Risks for the art director

- The turntable rows must be large enough to read as cars, not thumbnails: at 1440 a car ~420 px wide, two rows,
  the curtain repeating edge to edge. Mobile: one row, swipe-free, the drift kept small or replaced by a still row.
- 1024 px sources: never upscale; on 2x screens they are a little soft, so the row stays at 1x size.
- Captions plain, one sentence, no slogans; "a long headline gets fewer words".
- The H1 in Roboto Flex wdth 25 is the site's stand-in for Lambotype; say so nowhere on the page, just use the site's
  own voice.
