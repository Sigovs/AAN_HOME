> **REVISED AGAIN 2026-12-30, after the design critic's 4/10 (one scheme repeated in seven chapters). Overrides the notes below.**
> - **Hero presence:** the car is the dominant, about 80 % of the width (desktop), the whole car inside the frame at 768; the
>   lockup is one mass (about 400 px at 1440) in the dark wall; Prestige Imports + "Case study" + the line are a quieter row on
>   the melt at the foot, arriving with the lockup. The page computes one box for the photograph (canvas, still and melts).
> - **Phone hero:** the car across the width at 45 % of the screen, the photograph melting into ink inside the picture (no grey
>   fog band), the marks stacked at the foot, 01's words below on the ink.
> - **Captions:** one statement per chapter about what the site does for the buyer; no narration of the medium; "Drag to turn"
>   appears once, in the 360's own control.
> - **Rhythm, not a list of framed clips:** 01 = the recording wide with the phone standing on its foot line, lapping its corner;
>   02 = the bench alone at the full frame width, its words under it, the 360 straight after on the same grey; 06 = ONE held
>   stage, each model page at the full frame width, the next rising over the held one (which darkens); 07 = three phones at three
>   heights. 05's film melts straight into 06's words.
> - **360:** the car at about 74 % of the width; the studio's radial light taken down to the ground by one smooth exposure field
>   (tools/plate.py + tools/grade.py; originals in the scratchpad), the frame's edge feathered into the ground; controls by
>   colour and weight only (no box), inactive names at 72 % black.
> - **Recordings:** r1 starts past the hero (the case opens on slide 02 itself); quick moves between composed holds; on the
>   model pages the 360 turns with no ring and the site's grab cursor hidden.

> **REVISED 2026-12-30, after Alex's review of the first build. This overrides everything below where they differ.**
> - **The scan line as the signature is dead** ("intro v hero 1/10 ... chto eto za idiotskaja polosa projehala"). No scan
>   entrance, no slanted line, no x-ray band anywhere: hero, featured card and the 360 swap (now a plain dissolve).
> - **Hero = our own slide 02 exactly as the live site plays it** (the site's shader, its distortion and x-ray cycle, its pace).
>   The picture is there from the first frame. The words follow the Lambo hero: the Czinger Miami lockup (the site's own SVG),
>   Prestige Imports smaller under it, "Case study", one line; they rise from the foot, in the dark wall above the car.
> - **No white ground.** Grounds are ink #0A0A0A and the bench grey #CED0D1 only; the Miami film melts only into ink.
> - **Cut:** the bench outline index, the 06 logotype list with URL slugs, the 08 build-sheet chapter (no form in any recording).
> - **06 = the three model pages themselves**, each recorded from its hero film to its 360 and its figures, hung left/right/left.
> - **Recordings hide site chrome** (hero pause, video toggle, back-to-top, reCAPTCHA). Headlines are one statement, never a list.

# Czinger Miami case page: art direction plan (2026-12-30)

Page: `portfolio/czinger-miami.html`. Brief: `portfolio/_src/czinger/BRIEF.md`. The old Czinger panel
(P1-P5 test bed in `_pd_part.py`) is not kept; nothing from it carries over except the spin frames.

Studied live before writing (1440 and 390, Playwright, frames in the art director's scratchpad):
czingerofmiami.com home, /21c-spyder/, /21c-hdf/, /21c-vmax/ (text and section map), hero slide 2 in motion
(the x-ray blocks open over the front axle and the cockpit about every 3.8 s), the trio film frame by frame,
the 36-frame spin sets (checked: the three expressions are shot from the SAME camera, frame N of HDF, VMax and
Spyder is the same angle). Vault: Oil Stain Lab HF-11 (rating 3, live): drag as the way to meet the car, one
calm frame while the content changes under it. Lapz (rating 3): black space, restrained white type, the
product explained by showing what it is made of.

Spent kinds this page must not touch: the client's live world as a ground with recordings floating on it
(Prestige Marine); one screen large + one line (Pagani); a live configurator car + reading the home page
(FPR G); the album view with film into page, recordings paired with phones, isometric fields (Lamborghini,
Vegas); the hero that is a film cut into the site and settling into a frame (Lamborghini, Vegas: two heroes
never share a scheme); products table (FGS Grigio). Also out: exploding the hero into layers in depth
(Lambo "Esploso").

---

## 1. Governing idea

**The case is read the way Czinger shows the 21C: skin first, then what is under it. Each part of the
site is shown at full size together with the real structure that makes it work (the x-ray layer under
the hero photograph, the redrawn outlines under the bench, the 36 frames under the turntable), and one
slanted scan line, taken from the site itself, is the only tool that opens the skin.**

The kind: **"Under the skin"**, a case shown as a scan. A prospective dealer client wants proof that the
site was engineered like the car, not decorated. The proof is the structure, shown honestly. Only real
build artefacts may appear as "structure": files the site ships (skeleton, mask, outlines, spin frames, scrub
frames). Never a drawn wireframe, never boxes or outlines drawn over a recording, never a highlight device
(FPR 08 lesson).

"Under the skin." is the site's own heading for its engineering act, so the sentence is the client's words,
not a slogan of ours.

**Rejected directions**
- **Studio bench**: the whole case on the configurator's light grey floor, every recording standing on it
  like a car on a turntable. Rejected: it is Prestige Marine's kind again (the client's world as a ground,
  the work floating on it), and it turns screens into props.
- **Gold Rush lap sheet**: the case as a timing sheet, chapters as sectors with split times, the track
  outlines as the index. Rejected: a motorsport prop used as a container for UI (banned since the login
  rounds), and it would need numbers about the website that do not exist.
- **Printed layer by layer**: each section builds itself like a laser powder-bed print, layer lines rising
  through the recordings. Rejected: an effect laid onto the work that makes the viewer wait for it, and close
  to Lambo's "Esploso" layering move.

Creative mix (planning estimate): composition 30 (one frame, alternating grounds), image treatment 25
(registered stills, the shader), interaction 20 (the 360, drag), motion language 15 (one scan, straight
rises, straight exits up), typography 10 (Instrument Sans + JetBrains Mono, the site's own). No third-party
library beyond Lenis. The hero shader is AAN's own code ported; the 360 is custom.

---

## 2. The hero: slide 2, live

Built from the site's own files: `hero-desktop-2400.avif/.webp` (check the 2400 webp is only 64 KB: use the
avif or re-export from the 2400 master if it bands at 1920), `hero-skeleton.webp`, `hero-distort-mask.png`,
and the fragment shader in `/Users/alex/Desktop/WORK/PRESTIGE/_____CZINGER PRESTIGE/js/home_v2.js`
(lines ~171-290: the band displacement, the chromatic split, the x-ray windows, CALM 2.4 s / WAVE 1.4 s).
Ported live, untouched in character. One addition: a uniform `uScan` (0..1, the position of a slanted line
across the car box, at the site's bench `SLANT` angle, read from home_v2.js) that mixes "skeleton on
black" ahead of the line with the photograph behind it. It is used for the entrance only.

Full bleed (it is a photograph with code on it, not a recording of a page). Ground #0A0A0A.

**Entrance, frame by frame (desktop 1440x900)**
- **0.00-0.40 s**: black, and at once the x-ray: the skeleton (white chassis, wheels, V8) fades up from 0 to
  1 in its exact registered place. No car yet, no text. Motion starts at frame one (no dead frames).
- **0.40-1.60 s**: the scan. A slanted 1 px hairline (white 56%) crosses the car box left to right, eased
  in-out. Behind it the photograph is painted on: bodywork, the brown paint, the studio floor and its light.
  Ahead of it the skeleton still stands on black. At 1.0 s the line is at the cockpit: half x-ray, half car.
- **1.60-1.80 s**: the line has passed the tail and fades out in 200 ms. The full slide 2 photograph.
- **1.80-2.20 s**: the case label rises 16 px into place at the foot left and fades in; its line follows
  120 ms later.
- **from 2.2 s**: the site's own cycle runs as on the site (calm, then the wave: bands slip, the colour
  splits, x-ray windows open over the front axle and the cockpit, close again). First wave at about 3.0 s,
  then every 3.8 s, forever, only while on screen (IntersectionObserver, visibilitychange, as the site does).

**The case name (small)**: foot left, on the empty studio floor, never on the car:
`Czinger Miami / Case study` (Archivo 14/500, sentence case, the site's mono not used for our labels),
under it one line in 16/400: `czingerofmiami.com, designed and built by All Auto Network. Live.`
No big title anywhere.

**First scroll: the third layer.** The hero pins (pin stop: 0.25 screen at rest first). Scroll brings on the
site's own hero interface over the same photograph, in the site's type at the site's exact positions: the
mono eyebrow `Official Czinger dealer · Florida`, `Czinger Miami` in Instrument Sans 500, the line
`The 21C, from the only Czinger dealer in Florida.`, the gold INQUIRE and `The three expressions`, the
`01 Miami / 02 21C Spyder` controls with 02 lit. The case label leaves straight up as the interface rises.
So the hero tells the whole idea in three layers: structure, skin, interface. The site's header is not
rebuilt (our case nav already sits there and hides when reading down). Scrolling back reverses it.
Hold 0.25 screen, then the hero leaves: interface layer first and fastest, straight up; the photograph
last, melting into chapter 02's ground through the 11-stop long eased gradient (Lambo .lm-model recipe,
in rgba of #CED0D1), never a seam.

**Phone (390x844)**: the same shader (the site switches it off on phones; the case runs it, one quad, DPR
capped at 2). The photo is fitted so the car box (uv x .19-.80) spans the screen width, car centred at 44%
height; the skeleton stays registered because it shares the uv. Same entrance; the case label at the foot.
The interface layer uses the site's phone hero: `Czinger Miami` on one line, `Official dealer · Florida`,
the two CTAs at the foot.

**Reduced motion / no WebGL**: a designed still: the slide 2 photograph split at the slanted line, x-ray
on black to the left of it (front half), the painted car to the right. Label in place, no interface layer.

---

## 3. Section plan (10)

ONE FRAME for all: every frame, column and phone on the same left/right lines and on shared top/foot lines.
Labels like `01 / Home`. Words rise straight up into place and leave straight up. Recordings play by
themselves (no scroll scrub: Prestige take 3 jerked). No playhead or timecode under any film.

| # | Section | Ground | What is shown, at what size | The one motion | The one line (facts only) |
|---|---|---|---|---|---|
| 01 | Hero, under the skin | #0A0A0A, full bleed | Slide 2 live (section 2 above) | The scan entrance, then the site's cycle | `czingerofmiami.com, designed and built by All Auto Network. Live.` |
| 02 | Home | light #CED0D1 | R1 home recording in a 16:10 frame, 8 of 12 columns; P1 phone on the frame's foot line in the 4 right columns, its top lower than the frame's (they never touch) | Frame rises from below once, phone 160 ms later; then still | `Hero, the bench, engineering, records, Miami, the allocation. One page.` |
| 03 | The bench | #0A0A0A | R2 bench recording, full ONE FRAME width, 16:10 (the light bench reads as the one bright mass). Beside its foot, the three redrawn outlines (the site's own inline SVGs from index_v2.html) small in a row, as the chapter's index; the one whose expression is on screen is drawn at 100%, the others at 32% | The outline of the current expression draws itself when the recording reaches it | `One car. Three expressions. Each 21C is redrawn as a line before its photograph builds inside it.` |
| 04 | 360, the peak | light: the spin frames' own studio grey (sample the frame edge), full bleed | The 36-frame turntable, all three expressions, at full screen height; ground extended past the frame edges with an eased fall-off into the sampled grey (check 2560 and 3440: no seam) | Turned by the visitor (drag) and by the scroll; the expression changes under the scan (signature, section 5) | `Drag to turn. 36 studio frames per expression, on all three model pages.` |
| 05 | Engineering | #0A0A0A | R3 recording (the site's "Under the skin." film into the CG chassis scrub, its design and powertrain stops), ONE FRAME width 16:10 | Frame rises; recording plays | `Under the skin. A film, then a CG chassis the scroll takes apart, stopping on design and powertrain.` |
| 06 | Miami | the trio film, full bleed | F1 trio film (cut, section 4), 100svh, label on its foot over a soft black scrim, then the 11-stop gradient into 07's white | None added: the film plays (straight cuts are Prestige's own edit) | `Filmed in Miami for Czinger Miami` (the site's own caption) |
| 07 | Model pages | white #FFFFFF | R4 Spyder page recording, 16:10, 8 columns; beside it a quiet list of the three pages (`21C HDF`, `21C VMax`, `21C Spyder`) with the site's model logotypes (logo-*.webp) | Frame rises; the list stays still | `Hero film, 360, cockpit, specifications, gallery, the other expressions.` |
| 08 | Phone | #0A0A0A | Three real phones (Blender body kit/dev-phone.webp, status bar drawn above the page, page starts below it): P1 home, P2 Spyder page with the 360 turned by a finger, P3 the build sheet. Same scale, one foot line, set at three heights | Phones rise one after another, straight up, 140 ms apart; then still, films playing | `At 390: the name on one line, the car in the middle of the screen, the actions at the foot.` |
| 09 | The allocation | light #CED0D1 | R5 home build sheet with the expression pre-selected (16:10, 8 columns) and R6 the model-page sheet sliding up over the car (16:10, 6 columns), on one top line, never overlapping | Both rise; R6 160 ms later | `Inquire about one expression and the build sheet opens with it already chosen.` |
| 10 | Kit and close | #0A0A0A | Kit: `Instrument Sans` and `JetBrains Mono` set large in their own faces ("Aa"), palette as one frame of four bands (#0A0A0A, #CED0D1, #F2CB8E, #FFFFFF) with hex values; credits; next case set small on one line; our footer | None | `Film and photography © Czinger Vehicles. Miami film © Prestige Imports.` |

Ground rhythm: dark, light, dark, light, dark, film, light, dark, light, dark.

**The 360 in detail (04)**
- Assets: `portfolio/media/case/czinger-miami/spin/{hdf,vmax,spyder}/*-spin-d00..35.webp` (1600x1200, 5.3 MB
  for all 108; preload HDF first, the others when the chapter is one screen away).
- Order: 21C HDF, 21C VMax, 21C Spyder (as the site lists them). They are one car in three expressions; the
  page shows that by never moving the camera: the angle you leave a car at is the angle the next one arrives
  at.
- **Scroll**: the chapter pins for 300vh plus a 25vh hold at each end. Per expression 100vh: 80vh turns it
  one full revolution (36 frames, mapped through a damped value so the wheel's steps never reach the
  picture), then 20vh holds at the reached angle while the scan swaps to the next expression (time-based,
  0.9 s, started at the threshold, reversible on scroll back).
- **Drag**: horizontal drag adds to the angle on top of the scroll (angle = scroll angle + drag offset),
  1 frame per 16 px, inertia with damping, the offset kept on release. `touch-action: pan-y` so a vertical
  swipe on a phone still scrolls the page. Keyboard: the stage is a focusable slider (left/right = one
  frame, aria-valuenow = frame). Cursor: grab / grabbing. A small `Drag to turn` and the site's counter
  `16 / 36` at the foot right (the site's own words and format).
- Expression names `21C HDF / 21C VMax / 21C Spyder` at the foot left above the chapter line, current one
  at full white-on-grey contrast; a click scrolls to that expression's stop (moves the scroll, so the scene
  and its stop never run apart). Above them the site's own tagline swaps with the car: HDF `Downforce without
  compromise.`, VMax `Optimized for top speed.`, Spyder `BioLogic™ Engineering meets the open air.`
- Phone: same, pin 3x70vh, car fitted to the width, words below the car on the floor.
- Reduced motion: no scroll rotation; the frame for the current expression is frame 15 (the site's
  default); drag still works (it is the visitor's own act); expressions change by an instant swap.

**The trio film (06): used, cut.** Source `/Users/alex/Desktop/WORK/PRESTIGE/_____CZINGER PRESTIGE/assets/video/hero-trio-d.mp4`
(check `NEW VIDEO dont git/` for a higher-quality master first). The police SUV is in frame at 0.0 s and its
dark rear is still at the left edge at 1.0 s; the first clean frame is near 1.5 s. In-point **1.60 s**, but
step frame by frame from 1.3 s and take the first frame with no part of the police car, then add 2 frames.
Also remove the inverted negative flash shot (around 3.0-3.6 s, a white-on-cyan frame of a hand): it is a
baked strobe, and Alex has rejected baked flicker before (VanDutch). Close the loop with a 12-frame crossfade
at the new seam. Desktop and phone (9:16 recrop from hero-trio-m.mp4 with the same cuts).

---

## 4. Recordings to make (from the live site)

Rules for all: GPU Chromium (`--use-angle=metal`), the page's own Lenis, CDP virtual time with every smooth
scroll animated on the page clock (FPR lesson), frame-jump detector before shipping. Hide the reCAPTCHA badge
(`.grecaptcha-badge{visibility:hidden}`: it sits on every live frame bottom right) and the scrollbar gutter.
Desktop at 1440x900, device scale 2, delivered 1920x1200 H.264 High yuv420p CRF 18-19, +faststart. Phones at
390 wide, mobile UA, touch, device scale 2, viewport height 797 (844 minus the drawn status bar, so the page
starts below it), delivered 780x1594. Pointer shown only as a transparent ring around a click or drag.
Every recording holds on composed frames (a section's top under the site's sticky header) and dissolves its
end into its start. Check every frame at device width for anything cut off. NEVER submit a form on the live
site (it may send a real lead): fill, pre-select, stop.

| ID | Page | Viewport | What happens | Length |
|---|---|---|---|---|
| R1 | home | 1440x900 | Starts on hero slide 2 (click dot 02 before recording, so the police car never appears) through one glitch wave, then top to footer at a human pace: slow through the bench (all three), the engineering film and scrub stops, Manufacturing, Records list, Miami, the allocation; quick through the form and footer; end dissolves to start | 40 s |
| R2 | home, bench only | 1440x900 | HDF, VMax, Spyder: line drawn, scan builds the photograph, card held 1.5 s each; loops | 14 s |
| R3 | home, engineering | 1440x900 | "Under the skin." film, into the CG scrub E1 to E2 with the design and powertrain stops held | 16 s |
| R4 | /21c-spyder/ | 1440x900 | Top to footer (re-record of spyder-scroll.mp4 at quality); at the 360, a 3 s drag through half a turn (ring visible); roof off / roof on held; specifications quick; gallery one step | 32 s |
| R5 | home | 1440x900 | On the bench, click `Inquire about the 21C Spyder`; the page carries to the build sheet with Spyder selected; type a name only; hold | 10 s |
| R6 | /21c-hdf/ | 1440x900 | Click INQUIRE: the light-glass build sheet slides up over the car with HDF chosen; hold 3 s; close | 8 s |
| P1 | home | 390x797 | Hero slide 2 (dot 02 first), one-line name, scroll through the bench and engineering to Records | 20 s |
| P2 | /21c-spyder/ | 390x797 | Hero, then the 360 turned by a finger drag (CDP touch events, ring for the finger), then cockpit | 16 s |
| P3 | /21c-hdf/ | 390x797 | INQUIRE: the sheet slides up, HDF chosen, scroll the sheet once, hold | 8 s |
| F1 | trio film | native | Cut as in section 3 | ~16 s loop |

Posters: the first frame of each, webp q82.

---

## 5. Signature, peak, stillness

- **Signature move: the expression changes under the scan, at the angle you left it.** In the 360 the
  visitor turns the HDF to, say, the rear three-quarter; scrolling on, the slanted scan line crosses the
  car and behind it the VMax stands at exactly that angle, its longtail growing out under the line; then
  the Spyder loses its roof the same way. It only works because the three sets share one camera, and it
  only belongs to Czinger, one car in three expressions. The same line opens the hero (x-ray to skin) and
  the featured card. Nowhere else.
- **The peak: 04, the 360.** It takes the most scroll room (350vh), the heaviest assets, and the quiet
  before it (03 ends on a held still frame; nothing moves between 03's last recording frame and the turntable
  arriving).
- **What stays still**: all words once in place (no letter or word animation, a title moves as one line);
  the Czinger marks and the model logotypes (never animated, never distorted); every recording frame once
  landed (no parallax on work, no tilt, no float); the kit; the bench outlines that are not current. No glow
  anywhere, no grain, no effects on footage.

**Technique offers** (for Alex; the builder still picks the lightest method)
1. Hero `uScan`: one uniform in the ported shader (serves "skin first, then what is under it"). Cost: ~10
   lines of GLSL, no new asset. Reduced motion: the split still. Phone: same shader, car fitted to width.
2. 360 scan swap: two stacked canvases (current and next expression at the same frame), the top one cut by
   a slanted `clip-path` polygon driven by time (serves "the structure is one car"). Cost: no WebGL needed.
   Reduced motion: instant swap. Phone: same, line at the same slant.

---

## 6. Featured card in the portfolio pile

Slide 2, animated, live: the card runs the same ported shader (small canvas, DPR capped at 2, only while
visible, paused off screen and on visibilitychange), the site's cycle unchanged (calm, then the x-ray wave).
No entrance scan in the card. Crop: the car box centred, the floor below it. Poster and reduced motion: a
frame captured from the shader mid-wave with the x-ray windows open over the front axle and the cockpit (the
look of the live site at about 3.2 s into a cycle, the frame where the chassis shows through the front half
and the rear is painted). CASEPAGE in `portfolio/_pd_part.py` opens `czinger-miami.html`; Featured order
keeps Czinger first.

---

## Budgets

- Scroll: 01 200vh (with holds), 02 150, 03 150, 04 350, 05 150, 06 100, 07 150, 08 150, 09 120, 10 100:
  about 1,670vh. Phone about 1,400vh.
- First screen: photo + skeleton + mask + shader JS + fonts under 450 KB; LCP under 2.0 s on a cold desktop
  visit (the skeleton is the first paint and is 104 KB).
- Largest asset: R1 at most 10 MB; every other recording under 6 MB; the spin set 5.3 MB, loaded lazily.
- Whole page: under 45 MB, everything below the hero loaded when it is one screen away.
- QA widths before showing: 1280x720, 1366x768, 1440x900, 1512x860, 1728x1000, 1920x1080, 2560, 1024,
  768, 390; first, middle and last frame of every move checked for anything pressed together.
