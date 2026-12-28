# Ferrari of Puerto Rico case page: motion and interaction plan (A Paper, B Rosso, C Index)

Senior creative director, 2026-12-26. I direct here and do not build. Three senior front-end designers build from this, one per
variant. Pages walked at 1440x900 and 390x844 with the wheel (contact sheets:
C:\Users\Sigoff\AppData\Local\Temp\claude\s\449900313162\scratchpad\mp\{a,b,c}1440\sheet-*.jpg and \{a,b,c}390\sheet-0.jpg).

The order that binds everything below: **Ferrari must be felt in everything** (Alex, top priority). Each move is judged
against Ferrari's own digital work: the Amalfi page opener, the stacked Purosangue panels, the car-range line-up. It is also
judged against the car itself: precision engineering, controlled power, and the weight of a real car on its springs. Red is a
decision. Nothing is playful and nothing bounces.

---

## 0. What exists and what this plan keeps

- The three heroes and their entrances are approved work in progress: A "the shutter", B "the red wipe", C "the door".
  **Keep them as built.** This plan adds a hold, pointer depth and an exit to each, but it does not touch the entrance.
- The section order, grounds (light/ink alternation), media and copy stay. Two exceptions, both in C: the three "rest" rows
  become one desktop line-up (C §9). The phone keeps the rows.
- The current motion on all three pages is the same everywhere: timed fades, rises and fills from the foot on
  IntersectionObserver. Every section arrives as one block and leaves as one block. That is what Alex is reacting to.
- Today B is the only page with real overlap (sticky Purosangue panels). A and C have none. None of the three has a pin
  stop, pointer interaction, tilt, or a designed exit.

## 1. The Ferrari motion language (shared, binding for all three)

**A V12 launch:** stillness, then a clean, fast move that settles over a long damped tail. The stillness lives in the
**holds** (pin stops, rest positions). It never comes before the first move: motion starts at once (no dead frames, Alex's
rule).

1. **Fast attack, long damped settle.** Every entrance reaches about 80 % of its travel in the first third of its time or
   range, then spends the rest settling. Nothing arrives at constant speed. Nothing overshoots its position.
2. **Weight and suspension, only on the "vehicles".** Phones and frames are the bodies that travel. When a phone lands, it
   settles once on its springs: a pitch of at most 0.6 deg that damps out in one cycle (see `pa-rock` below). This is the
   only oscillation allowed on the page. It is a rotation, never a position bounce, and it is never applied to type, screens
   or films. Alex's login note applies: "a car that glides is fake; it rocks and settles".
3. **Gear changes for masks.** Doors, curtains, wipes and apertures use an in-out curve: still, decisive, still. That is a
   paddle shift, not a fade.
4. **Exits pull away.** A section leaves **straight up**. Its layers part at different speeds (the phone fastest, the frame
   next, the words lag), the way a car's body squats and pulls away. A title leaves as one line.
5. **Red is a decision, not an effect.** Red appears in motion only where it marks something: A's shutter hairline, B's red
   panel and the rail marker, the next-case hairline. There is no red flash, red glow or red transition colour.
6. **The marks are never touched.** The Cavallino, the shield and the Ferrari wordmark, whether in the client's screens, in
   the films or anywhere else, are never animated alone, masked alone, zoomed into, used as a reveal shape, blurred or
   distorted. A mask may pass over a whole screen that contains a mark, never over the mark as a subject.
7. **Speed lines and whip.** The only whip on the page is the house page transition (services.css stretch, fx/leave.js,
   fx/arrive.js) on Next case and All work. There are no in-page speed lines or motion streaks: at this scale they read as
   cartoon.
8. **Recordings play by themselves.** Scroll moves frames, masks and positions, never a recording's time (scroll-scrubbed
   recordings came out in jerks and are rejected). Films loop on their own.

### Easing tokens (one set for all three pages, as custom properties and their JS twins)

| Token | cubic-bezier | Character | Used for |
|---|---|---|---|
| `--e-launch` | `cubic-bezier(.16, 1, .3, 1)` | V12 launch: about 80 % in the first third, long damped settle | pictures, frames and phones entering (timed), and progress mapping of scroll-linked entrances |
| `--e-settle` | `cubic-bezier(.22, 1, .36, 1)` | a slightly softer attack, the same long tail | type rising out of a mask line, hairlines drawing |
| `--e-shift` | `cubic-bezier(.76, 0, .24, 1)` | gear change: still, decisive, still | masks, apertures, doors, wipes, curtains, the C line-up steps |
| `--e-away` | `cubic-bezier(.5, 0, .75, 0)` | pulling away, accelerating out | the few timed exits (B's red fold phase 2), the progress mapping of scroll-linked exits |
| `--e-ui` | `cubic-bezier(.2, .7, .1, 1)` | already on B and C | hover, press, focus, magnetic return |

The settle on landing, phones only:
```css
@keyframes m-rock {            /* one damped pitch: the car settles on its springs; never on type, screens or films */
  0%   { rotate: 0.6deg; }
  45%  { rotate: -0.15deg; }
  100% { rotate: 0deg; }
}
/* 520 ms, cubic-bezier(.22, 1, .36, 1), transform-origin: 50% 100% (it pivots on its foot, like a body on its axles) */
```

### Durations and stagger

| Token | Value | Use |
|---|---|---|
| `--d-tap` | 160 ms | colour change on press/hover |
| `--d-hover` | 320 ms | hover transforms (bring forward, inner image drift) |
| `--d-draw` | 600 ms | hairlines, the rail marker, palette bands |
| `--d-rise` | 700 ms | a type line rising out of its mask |
| `--d-shift` | 650 ms | a timed mask, door or wipe |
| `--d-launch` | 900 ms | a timed picture/phone entrance (the phone, where scroll-linking is off) |
| `--d-rock` | 520 ms | the landing settle |
| stagger, lines | 80 ms | the lines of one title or lede |
| stagger, layers | 120 ms | frame, then phone, then caption inside one block |
| stagger, cells | 70 ms | grid cells, palette bands |
| chain cap | 600 ms | no block's chained stagger exceeds this: nothing readable waits more than about 1 s |

### Parallax and parting ratios (1.0 = the page)

| Layer | Entering | Leaving (parting) |
|---|---|---|
| film inside its window/mask | 0.82 (the film lags its frame: a window) | 0.82 |
| words column (head, caption) | 0.92 | 0.88 (lags), opacity 1 to 0 over the last 30 % |
| lead screen / recording frame | 1.0 (the anchor) | 1.12 |
| phone | 1.16 | 1.30 (leaves first) |
| small collage still | 1.10 | 1.20 |

The ratios are applied as a translateY offset, `(ratio − 1) × distance travelled through the range`, so every layer is **exactly
at its designed rest position at p = 1**. The shared top and foot lines are measured at rest, as before.

### Rules shared by all three

- **Type is timed and pictures are scroll-linked.** Text never sits half-risen at a stoppable frame (MJ4): titles, ledes and
  captions run a timed entrance once, triggered when the block is 25 % in view, and are never reversed. Frames, phones,
  masks and films are scroll-linked, so reading back up rewinds them.
- **Every scroll-linked entrance has finished before its object reaches reading position.** Its range runs from the
  element's top at 100 % of the viewport height to its top at 55 %. After p = 1 the object is still.
- **Exits are scroll-linked**, over the last 45vh before the section leaves the top of the screen, and always straight up.
- **Nothing crosses the header.** Every moving or pinned stage fades under the header's foot line: `mask-image` on the
  stage, opaque below `--hb + 48px` and transparent at `--hb`, where `--hb` is the header's measured bottom (`.mast-row`), as
  on Prestige Marine ("stages fade under the header line, tied to the screen via --st"). Never a gradient on the header
  itself (Alex).
- **Pins are CSS sticky, never JS pinning.** A pinned block is a wrapper of height `stage + hold` holding a `position: sticky`
  stage at `top: max(var(--hb) + var(--s-6), 100svh − stageH − var(--s-6))`. A stage taller than the screen therefore holds
  with its **foot** on screen: it is read whole, then held (B's rule, already working). The pinned content sits in the
  vertical centre when it fits (Prestige Marine rule).
- **Lenis stays as it is**, built by fx/mobile-chrome.js (lerp .085, wheelMultiplier .9). The driver reads its scroll.
  Pages do not build their own.
- **The driver.** There is one small vanilla driver per page, inline and identical across A, B and C (about 2 KB). It is
  bound by **role attributes, not section ids** (MJ11). **No GSAP or ScrollTrigger.** The pages are build-free vanilla,
  the pins are CSS sticky, Lenis already supplies the damping, and the driver only maps progress to transforms. 40 KB+ of
  library would buy nothing here.
  ```js
  // per [data-m] element: cache top/height on load + resize (ResizeObserver on body), never read layout in the frame
  // each frame, only when Lenis' scroll changed: p = clamp((y + vh*start - top) / (vh*(start-end)))  (start=1, end=.55 default)
  // q = bezier(p) with the role's easing; write el.style.transform = `translate3d(...)` (and opacity/clip-path when the role
  // needs it); skip writes when the rounded value is unchanged; will-change only while 0 < p < 1, removed at rest
  // roles: par, aperture (A), wipe (C), overtake, lap, part, recede (B), window, lineup (C), gauge, magnet
  window.__lenis ? __lenis.on('scroll', tick) : addEventListener('scroll', tick, { passive: true });
  ```
  After load, check that the driver actually attached: count bound elements and `console.info` it in dev. A silent no-op
  looks like success (MJ11).
- **Click to pause (P5, Czinger catalogue) on every recording and film.** The frame is a `button` wrapper (or
  `role="button" tabindex="0"`). Click, Enter or Space toggles it. On hover/focus a small label plate "Pause" (or "Play")
  sits at the frame's lower left. It is Archivo 14/500 on `rgba(24,24,24,.72)`, padded 8 px 12 px (text never touches its
  edge), and fades in over 240 ms. A paused film shows the same plate, held. Under reduced motion it reads "Play", and a
  click plays the film (the visitor chose motion). There is no playhead, timecode or progress bar under any film.
- **Hover never lifts a tile** (Alex: "grubo"). Thumbnails get an inner image drift (scale 1 to 1.035 over 600 ms
  `--e-launch`, the frame fixed) and a red 1 px hairline under the caption title that draws left to right (`--d-draw`).
- **Pointer depth** is on only under `(hover: hover) and (pointer: fine)`, and only while its stage is on screen. It uses a
  lerp of 0.08 per frame toward the target and eases home over 900 ms when the pointer leaves. There is no backdrop-filter
  and no per-frame dimming on anything moving (rejected: "morgaet").
- **Performance.** Only transform, opacity and clip-path. Clip-path animates on **wrappers**, at most one at a time per
  viewport, and is set to `none` at rest. At most 8 driven layers and at most 3 playing videos per viewport. Videos pause
  when off screen or covered (B's `covered()` stays; A and C adopt it where panels overlap). No filter or backdrop-filter
  animation. Budget: 60 fps on a 2020 mid laptop at 1440. Mobile runs no scroll-linked transforms except the header mask.
- **The next case (all three)** gets a magnetic arrow: within 120 px the arrow pulls up to 8 px toward the pointer and
  returns with `--e-ui` over 450 ms. A red 1 px hairline draws under "Ferrari Genuine Store" on hover (`--d-draw`
  `--e-settle`). Click runs the house whip transition. "All work" gets the same transition. The footer never moves.
- **Kit (all three):** the four palette bands fill like a gauge, scaleX 0 to 1 from the left, 600 ms `--e-launch`, 70 ms
  apart, timed once. The Medium "Aa" follows the Regular by 120 ms (it rises out of a mask line). Credits never move:
  they are a reading block.

---

## 2. The three motion ideas and their signature moves

| | One-sentence motion idea | Signature move |
|---|---|---|
| **A Paper** | The page is an editorial sheet that **opens like a camera shutter**: each main picture opens out of a thin line (the red hairline of the hero is the page's grammar), and the phone comes from behind and **overtakes** the screen to tuck into its place, while light and ink sheets lap over one another. | **The overtake.** In each main chapter the phone starts 28vh deeper and tilted −6 deg. It travels faster than the screen (1.16), straightens as it catches up, tucks into its rest place on the shared line exactly as the screen's shutter finishes, then settles once on its springs (`m-rock`). |
| **B Rosso** | Ferrari's Purosangue page with weight: the chapters are **heavy panels that slide over one another**, the covered one sinking back as if lowered off the jack, and the one red decision of the hero **folds into the chapter rail** and travels down the page as the marker of where you are. | **The red fold.** Leaving the hero, the Rosso Corsa panel collapses into a 3 px red vertical line at the rail's position, and from then on that red line is the rail's current-chapter marker in every panel. |
| **C Index** | Precision on rails, a gearbox and not a camera: things move only along the grid's own lines (doors part on the vertical, wipes and phones run on the horizontal, hairlines draw like a needle), and the rest of the site goes past as a **line-up that shifts like a paddle gearbox**: shift, hold, shift. | **The paddle-shift line-up.** "77 pages in all" becomes one pinned horizontal line-up. The vertical scroll moves it one card at a time: 60 % of each step is a decisive `--e-shift` move and 40 % is a hold. It also takes drag and the arrow keys. |

**Tilts: who gets them.** A gets the phone straightening in motion (the overtake). B gets pointer-driven tilt on its lead pair
and hero phone (at most 3 deg). C gets **no tilt, by decision**: C is the precise one, and a tilt would break its
"everything on the grid's lines" idea. No variant keeps a tilt at rest. Phones and frames rest straight, so the shared top and
foot lines hold.

**Peaks** (one per page, taking the longest hold): A: the 2026 range (the film's sky, the curtain, the range recording).
B: the vehicle page. C: the vehicle page (the doors open a second time, at the car).

---

## 3. A "Paper": section by section

Grounds today: hero sheet `#eaeeee` / story ink / Home sheet / Range ink / SRP sheet / Amalfi film / VDP ink / pool sheet /
other pages ink / kit sheet / next. Content width 1248 at 1440.

A-only grammar: **the aperture** (`data-m="aperture"`). The wrapper's clip-path opens from a horizontal slot on the frame's
centre line, `inset(50% 0 50% 0)` to `inset(0)`, scroll-linked with `--e-shift` on progress. On the four main chapters' lead
frames only, a 1 px Rosso Corsa line (`#DA291C`) sits on the slot for the first 30 % of the range, then fades out over 15 %.
It is the hero's hairline, used again as grammar only where the work is shown. Text lines rise out of masks using a small
line splitter that runs once on load and again on resize after a 200 ms debounce. Lines get `aria-hidden` spans over a
visually hidden original, so screen readers read one sentence.

### A0. Hero ("the shutter", keep the entrance)
- **Entrance:** as built (red hairline, shutter, H1 lines, phone up, facts' hairlines). Unchanged.
- **Hold:** the hero stage is sticky for **25vh** after load position (all at rest, the recording playing).
- **Interactivity:** pointer depth, subtle. The frame moves at most 4 px and the phone at most 10 px toward the pointer.
  There is no rotation: A is paper, and its depth comes only from the overlap. Click to pause on both recordings.
- **Exit (scroll-linked, last 45vh, straight up):** phone 1.30, frame 1.12, facts 1.0, the H1 as **one block** 0.88 that
  fades over its last 30 % under the header line. The shutter is **not** closed in reverse: replaying an entrance backwards
  reads cheap.
- **Zahlest:** the ink story band laps over the hero's foot. It gets `margin-top: −12vh`, a higher z-index and a clean
  straight top edge, so the hero's parting layers slide under it.
- **How this feels Ferrari:** a car at rest in the showroom with the engine running (the recording plays through the hold),
  then it pulls away as a body: the phone leaves first, the type last.

### A1. The project (ink) + the building, edge to edge
- **Entrance:** the label is timed, then the lede's lines rise out of their masks (`--d-rise`, 80 ms apart, `--e-settle`).
- **The building:** the frame **widens from the content width to the full bleed** as it scrolls in. Clip-path goes from
  `inset(0 calc((100vw − 1248px)/2))` to `inset(0)`, scroll-linked p 0 to .6, `--e-shift`. The image inside settles from
  scale 1.08 to 1.0 (`--e-launch`), and its window ratio is 0.82. The caption is timed, after the frame reaches full bleed.
  This is a photograph, not a site screen, so full bleed is allowed (site screens never go edge to edge).
- **Pin:** none. This is the opening statement, and a hold here would delay the work.
- **Exit:** the photo keeps its 0.82 window. The Home sheet laps over its foot (−10vh).
- **How this feels Ferrari:** the showroom glass seen as you drive up. The building opens to its full width the way the
  Amalfi page opens on its terrace: calm, architectural, no flourish.

### A2. Home page (sheet), main chapter 1
- **Entrance:** the H2 rises as one line out of its mask, then the body 120 ms later. The lead screen (screen-d-home-3)
  opens with the aperture and the red slot line, scroll-linked. **The overtake:** the phone (screen-m-home-3) starts at
  +28vh and −6 deg, moves at 1.16, straightens to 0 deg over the same range (`--e-launch` on progress) and arrives at its
  rest over the screen's lower right corner at p = 1, together with the shutter. Then it settles once (`m-rock`, fired once
  per downward crossing, never more often than every 2 s). The caption is timed and comes last.
- **Pin stop:** the lead group (screen + phone + caption) holds **60vh**, both films running.
- **Zahlest:** the duo below (home-4, home-7) rises at two rates, left 1.0 and right 1.08, so the right one catches up.
  Both land on one top line and one foot line at rest.
- **Interactivity:** click to pause on the recordings. The phone is already in front, so hover adds nothing here.
- **Exit:** the phone at 1.30 and the screen at 1.12 part. The H2 has already gone.
- **How this feels Ferrari:** the phone pulls out from behind and slots into the corner like a car taking its line on the
  straight, then settles on its springs. Controlled power with a touch of weight.

### A3. The 2026 range (ink), A's PEAK
- **Entrance:** the sky film (fcom-spider-roof) **pins full-bleed for 50vh**. During the hold, "The 2026 / range" rises in the
  empty sky, one line, then the second line 80 ms later (`--d-rise`), never over the car. The film's frame opens with the
  aperture first (a slot 30vh high to full, scroll-linked), and the film settles from scale 1.1 to 1.0 inside it.
- **Zahlest:** at the end of the hold, **the ink band carrying the range recording rises over the film** like a curtain. It
  is a straight edge with no shadow. The film keeps going behind it at 0.6 (it falls behind), so it reads as being left
  below.
- **The recording:** rec-model-range sits as one with the ink (its ground `#1a1a1a` meets the band with at most a
  hairline). It opens with the aperture and the red slot line. The text beside it is timed.
- **Pin stop:** the recording holds **50vh**, so its 13-model cycle is seen.
- **Exit:** straight up. The recording 1.12, the text 0.88.
- **How this feels Ferrari:** this is ferrari.com's own model-page opener (film, headline in the sky), and then the dealer's
  range block takes over from the factory film. That is the dealer world inheriting the brand, in one move.

### A4. Pre-owned inventory (sheet), main chapter 3
- **Entrance:** H2 and body timed. rec-srp opens with the aperture and the red slot line. The phone rec-srp-phone
  overtakes *to the line*: it starts at +28vh and −5 deg, moves at 1.16 and lands on the screen's top and foot lines
  (pa-px pair, no overlap), straight, then `m-rock`. The caption is timed.
- **Pin stop:** 60vh on the pair.
- **Interactivity:** click to pause.
- **Exit:** the pair parts (phone 1.30, screen 1.12).
- **How this feels Ferrari:** two cars on one grid line. The phone arrives later and from deeper, and stops exactly on the
  line.

### A5. Break: Ferrari Amalfi (full-bleed film)
- **Entrance:** the aperture without the red line (red is only for the work). It opens from a 30vh slot to full,
  scroll-linked, and the film settles from 1.1 to 1.0. The caption is timed.
- **Pin stop:** 30vh. The break breathes. It is the page's air, not a chapter.
- **Exit:** the VDP ink band laps over its foot (−10vh). The film falls behind at 0.6.
- **How this feels Ferrari:** daylight after the showroom. One calm, wide breath before the car.

### A6. Vehicle page (ink), main chapter 4
- **Entrance:** a mirrored pair (phone left). The H2 is timed. rec-vdp opens with the aperture and the red line. The phone
  overtakes from the left side: +28vh, **+6 deg** (mirrored), straightening, then `m-rock`.
- **Pin stop:** 60vh.
- **Exit:** the pair parts. The pool sheet follows (no lap here: the breaks need room, and two laps in a row would read as a
  device).
- **How this feels Ferrari:** the overtake comes from the other side, so the rhythm alternates the way a road alternates
  corners. The same car, the opposite line.

### A7. Break: Amalfi Spider, film + still (sheet, collage)
- **Entrance:** the tall film opens with the aperture (no red line). The still (fcom-photo-spider-5) moves at 1.10 against
  the film's 1.0, so it **slides along the film's edge** and lands on the shared foot line at rest (ferrari.com collage). The
  film inside settles from 1.06 to 1.0. The caption is timed.
- **Pin stop:** none.
- **How this feels Ferrari:** ferrari.com's own Amalfi collage: a large image and a small one at staggered heights, with the
  small one arriving a beat later like a second camera.

### A8. The other pages (ink)
- **Entrance:** the H2 and body are timed. The six cells open with small apertures (no red), scroll-linked per row, 70 ms
  apart left to right. Row 2 starts when row 1 is done. Each caption's hairline draws.
- **Interactivity:** hover gets the inner image drift and the red caption hairline. No lift.
- **Pin stop:** none. "The rest" is fast on purpose: priority shows in time on screen as well as size.
- **How this feels Ferrari:** the service bay seen at walking pace. Orderly, each bay opening in turn, nothing dramatic.

### A9. Kit + credits (sheet) / A10. Next case
- Gauge palette, "Aa" pair, credits still (§1). Next case: magnetic, red hairline, house whip.
- **How this feels Ferrari:** the four bands fill like instrument needles sweeping at ignition, once. The next case is a
  clean exit, like the pit-lane release.

---

## 4. B "Rosso": section by section

Grounds: the hero is red + ink. Then a **stack** of sticky panels: Home white / window film / Range ink / window film / SRP
white / window collage / VDP ink. Then the rest (white), the building (photo), the end (white) and the close.

B-only grammar: **the panel with weight.** It extends the existing sticky stack (`--top` = screen height minus the panel's
height).
- **Hold:** after each main panel, insert a spacer of **40vh** (60vh after VDP) before the next panel starts to cover it.
  Today the next one covers immediately. "PIN STOP: each holds before the next comes."
- **Recede (`data-m="recede"`):** as the next panel covers it, the covered panel scales from 1 to 0.96 and translates from
  0 to −3vh (transform-origin 50% 0), scroll-linked over the cover, `--e-shift` on progress. A flat ink veil (a plain
  `#181818` layer, never backdrop-filter) goes from opacity 0 to 0.35 over it. Its films pause once covered beyond 50 %
  (`covered()` exists). **Test the veil at 1440 and 1920 for flicker. If it flickers at all, drop it.** The scale alone
  carries the depth.
- **Landing:** when the incoming panel's top reaches its sticky top, its content block settles once: translateY 6 px to 0
  over 520 ms with `--e-settle`. That is the body touching down. It is not an oscillation and not on type alone: the whole
  content block moves.
- **Rail marker:** the rail's current item carries the red line from the hero fold. When the panel lands, the marker draws
  from the top down (scaleY 0 to 1, 600 ms `--e-launch`). The previous item's line is not drawn in this panel's copy of the
  rail.

### B0. Hero ("the red wipe", keep the entrance)
- **Entrance:** as built.
- **Hold:** 25vh, all at rest.
- **Interactivity:** pointer depth. The frame moves at most 6 px. The phone over the seam moves at most 16 px and **tilts
  toward the pointer up to 3 deg** (rotateX/rotateY, perspective 1200 px on its parent, nothing else 3D). Hovering the phone
  brings it forward: scale 1.04, `--d-hover`, `--e-ui`. Click to pause on both recordings.
- **Exit, THE RED FOLD (signature), scroll-linked over 100vh:**
  - p 0 to .35: the H1 (one block), the lede and the facts leave straight up at 1.0 / 1.1 / 1.2 and fade under the header
    line. The phone (1.30) and the recording frame (1.12) part upward.
  - p .30 to .80: the red panel collapses horizontally to **a 3 px vertical red line** at the rail's x position (the left
    content edge). It is scaleX to 3 / panelWidth, transform-origin left, `--e-shift` on progress. The ink ground to its
    right stays.
  - p .80 to 1: the Home panel slides up over it (the stack). The red line is now the Home rail's current marker, drawn
    in the same x position, so the eye reads one continuous red line.
  - Reading back up reverses it: the red unfolds from the line. This is the one exit that may reverse, because it is the
    page's signature and it is scroll-linked, not a replayed entrance.
- **How this feels Ferrari:** red as a decision that stays. The opening's colour does not leave the page. It becomes the
  thing that tells you where you are, the way Ferrari's red is the indicator and not the wallpaper.

### B1. The home page (white panel), main chapter 1
- **Entrance:** it lands (the stack, plus the landing settle). The rail marker draws, then the H2 rises out of its mask. The
  lead screen fills from its foot (existing `rs-rv`, keep). The phone rises over the lower right edge, from +20vh and
  −6 deg, straightening with the scroll and then `m-rock`. The caption is timed.
- **Pin stop:** 40vh spacer.
- **Interactivity:** pointer depth on the lead pair, the screen 4 px and the phone 12 px with tilt up to 2.5 deg. Hovering
  the phone brings it forward (scale 1.04). Hovering the screen keeps it in place: a screen never lifts.
- **Exit:** the recede under the window.
- **How this feels Ferrari:** the Purosangue page itself: a heavy panel that comes to a stop. It lands on its springs with
  6 px of settle, then holds like a car on the showroom turntable.

### B2. Window: Ferrari Amalfi Spider (film panel)
- **Entrance:** the panel slides over Home. **The film inside is counter-translated so it stays still in the viewport while
  its panel slides** (window ratio 0.82 inside, `data-m="window"`), so you see the coast *through* the panel rather than the
  film arriving. The caption is timed.
- **Pin stop:** 30vh. The roof folds down in that time.
- **Exit:** the recede under Range.
- **How this feels Ferrari:** the window technique of ferrari.com's model pages. The world is always there behind, and the
  panels are the bodywork passing in front of it.

### B3. The 2026 range (ink panel), main chapter 2
- **Entrance:** it lands. The marker draws, the H2 rises, the recording fills from its foot. The caption sits under it,
  timed.
- **Pin stop:** 40vh.
- **Exit:** the recede.
- **How this feels Ferrari:** the line-up on a dark warm ground. The model names in the recording do the moving, and the
  panel stays still and heavy.

### B4. Window: Ferrari Amalfi
- As B2. Pin stop 30vh.

### B5. Pre-owned inventory (white panel), main chapter 3
- **Entrance:** it lands. The marker draws, the H2 rises, rec-srp fills from its foot. The phone recording rises over the
  **lower left** corner (mirrored from Home): from +20vh and +6 deg, straightening, then `m-rock`. The caption is on the
  phone's foot line, timed.
- **Pin stop:** 40vh.
- **Interactivity:** pointer depth on the pair, as B1.
- **How this feels Ferrari:** the same chassis, the opposite corner. The weight is consistent, so the chapters read as one
  machine.

### B6. Window: collage (still + pool film)
- **Entrance:** in the window panel the still moves at 1.10 against the film's 1.0, so it slides along the film's edge and
  lands on the shared foot line. The film inside holds its window. The caption is timed.
- **Pin stop:** 30vh.
- **How this feels Ferrari:** ferrari.com's collage composition, with two cameras on the same car.

### B7. The vehicle page (ink panel), B's PEAK, main chapter 4
- **Entrance:** it lands. The marker draws and the H2 + caption rise. The gallery screen (screen-d-vdp-0) fills from its foot
  at the full content width. Then, inside the same panel as the visitor scrolls, the desktop recording and the phone pair
  rise on one top and one foot line: the phone at 1.16 catching up, landing with `m-rock`.
- **Pin stop:** the longest on the page, a **60vh** spacer. The panel is tall (1907 px at 1440), so it holds with its foot on
  screen.
- **Interactivity:** pointer depth on the pair. Click to pause.
- **Exit:** the stack ends. The rest band (white, not sticky) slides over VDP's foot as the last lap. VDP recedes under it
  (the same recede).
- **How this feels Ferrari:** the car itself, held longest, the way Ferrari gives the single model its own page. Everything
  before it was the approach.

### B8. The rest of the site (white band)
- **Entrance:** the H2 is timed. Cells fill from their foot (existing), 70 ms apart, row by row. Caption hairlines draw.
- **Interactivity:** hover gets the inner image drift and the red caption hairline.
- **Pin stop:** none.
- **How this feels Ferrari:** the accessories catalogue: orderly, quick and quiet after the main event.

### B9. The building at dusk (edge to edge photo) / B10. End + close
- **The building:** the image inside moves at a 0.82 window. The frame does not move. The caption is timed. No pin.
- **End:** gauge palette, "Aa", credits still. Close: magnetic next case, red hairline, house whip.
- **How this feels Ferrari:** you drive away from the dealership at dusk. The page ends on the place, then the pit-lane
  release to the next case.

---

## 5. C "Index": section by section

Grounds: the hero is ink. Then the intro (light), break 1, Home light, Range dark, break 2, Pre-owned light, VDP dark,
break 3, **the line-up (light, replaces the three rest rows on desktop)**, and the kit/close dark.

C-only grammar:
- **The wipe (`data-m="wipe"`):** clip-path goes from `inset(0 100% 0 0)` to `inset(0)`, or mirrored. It is scroll-linked,
  `--e-shift` on progress, and a 1 px `--line-rule` hairline under the frame draws in the same direction over the same
  range. **Breaks alternate direction** (1 left to right, 2 right to left, 3 left to right), like ferrari.com's line-up
  alternating left and right.
- **Registration:** a main chapter's lead frame first draws its hairline frame clockwise from the top left, the four sides
  in sequence, 600 ms total, `--e-shift`. Then the recording is wiped in. Both are timed on IntersectionObserver at 30 % in
  view, because a frame drawing itself at a stoppable half state reads as broken.
- **The rail:** phones and secondary items enter **horizontally** along the row's own line (translateX ±6vw to 0,
  `--e-launch`, scroll-linked) and meet on shared top and foot lines. Entrances may be sideways in C, on the rail.
  **Exits are always straight up.**
- **Type ticks:** lines rise only 8 px out of their masks, 60 ms apart, `--d-rise` 500 ms. The move is short and precise,
  like a digit turning over.
- **Section seams are hard cuts**, not curtains. A 1 px hairline draws across the seam, left to right, over 700 ms
  `--e-shift`, when the seam reaches 60 % of the viewport. C's overlap lives inside the chapters (the phone lapping the frame
  on the rail) and in the line-up, not at the seams. Doing it this way keeps C visibly different from A's sheets and B's
  panels.

### C0. Hero ("the door", keep the entrance)
- **Entrance:** as built.
- **Hold:** 25vh.
- **Interactivity:** click to pause. **No pointer depth.** C's precision is a frame that holds still, and that restraint is
  its character.
- **Exit:** the phone at 1.30 leaves first (straight up, though it arrived from the right), then the door frame at 1.12,
  then the name **as one line** at 0.88, fading under the header line. Then the hard cut to the light intro, with the seam
  hairline drawing.
- **How this feels Ferrari:** the dealership's glass doors part on a sensor, and they are precise, quiet and engineered.
  You leave the way a car leaves a garage: straight out.

### C1. Intro (light)
- **Entrance:** the story's lines tick (8 px, 60 ms).
- **How this feels Ferrari:** the factory's copywriting voice. Plain words appear exactly on their lines, and nothing
  floats.

### C2. Break 1: Amalfi Spider roof (wide film)
- **Entrance:** a wipe from left to right, scroll-linked. The film inside travels from translateX(4 %) to 0 as it is
  uncovered: the car rolls into frame and stops. The hairline under it draws, and the caption ticks.
- **Pin stop:** none. The wipe itself is the moment.
- **How this feels Ferrari:** a car rolling onto the terrace and stopping on its brakes. The motion is horizontal like the
  road and ends dead on its mark.

### C3. Under the first screen / Home (light), main chapter 1
- **Entrance:** the head row ticks (the H2 left, the lede right, 120 ms apart). The lead screen (home-4) registers (frame
  draws, then a wipe). The row below runs on the rail: home-5 from −6vw and the next item from +6vw. They meet on one top
  and one foot line.
- **Pin stop:** the head row and lead screen hold **40vh** (the head stays in its sticky stage above the frame).
- **Zahlest:** during the last half of the hold, the row below enters on the rail and its first item **laps 6 % over the
  lead frame's lower left edge in motion**. It lands clear at rest, on its own lines.
- **Exit:** straight up. The row 1.12, the lead 1.0, the head 0.88.
- **How this feels Ferrari:** measured like a technical drawing. The frame draws itself as if being engineered, then fills.

### C4. Thirteen models in one block (dark), main chapter 2
- **Entrance:** the head ticks. rec-model-range (flush, it sits as one with the ink) is wiped in left to right, with no frame
  draw because the recording has no frame on ink. The hairline under it draws.
- **Pin stop:** 40vh, the recording cycling its models.
- **How this feels Ferrari:** the car-range line-up on a dark ground, where the only motion is the models themselves.

### C5. Break 2: Ferrari Amalfi (wide film)
- **Entrance:** a wipe from **right to left** (alternating). The film travels from translateX(−4 %) to 0. The hairline and
  caption follow.
- **How this feels Ferrari:** the line-up's alternation (left, then right), carried over to the films.

### C6. Nine cars, two filters / Pre-owned (light), main chapter 3
- **Entrance:** the head ticks. rec-srp registers. The row (the phone recording and the SRP screens) runs on the rail from
  the right, the phone first and the next item 90 ms later.
- **Pin stop:** 40vh.
- **Zahlest:** the phone recording laps the lead frame's lower right corner by 18 % of its width **at rest**, as in the hero
  (the one designed overlap per chapter, on the frame's foot line).
- **How this feels Ferrari:** the stock arrives in order, sorted, the way the filters on the page do it. Engineering, not
  theatre.

### C7. One car, the whole page / VDP (dark), C's PEAK, main chapter 4
- **Entrance:** the head ticks. **The doors open a second time:** the lead recording rec-vdp is uncovered from the centre
  outward (`inset(0 50%)` to `inset(0)`), scroll-linked, `--e-shift`, and its hairline frame draws round it, as in the
  hero. It is the only repeat of the hero device: the dealership doors open on arrival and again at the car. The spread row
  of three (the phones) then runs in on the rail from the right, 90 ms apart, landing on one top and one foot line.
- **Pin stop:** the longest on the page, **60vh**.
- **Exit:** straight up, with the layers parting.
- **How this feels Ferrari:** bookends. You arrived through the doors, and the doors open again on the one car. That is the
  appointment moment.

### C8. Break 3: pool film + still (portrait)
- **Entrance:** the still runs in on the rail from the left (−6vw to 0) and lands beside the film's foot. The film is wiped
  in left to right.
- **How this feels Ferrari:** the collage, but on rails. The second camera slides in on a dolly track.

### C9. 77 pages in all: THE PADDLE-SHIFT LINE-UP (signature, desktop ≥ 1024 only)
- **Composition:** one light band. On the left, sticky inside the stage: "77 pages in all", the lede, and a small label
  "Service, 5 of 9" (Archivo 14/500, sentence case, **not a loud number**). On the right, inside the content box, the strip
  shows **nine** items picked from the current eleven (the builder drops the two weakest, e.g. the coffee pair and Value).
  Photos and screens share one top and one foot line, with the card width set so that **exactly three cards fit the strip
  window at every stop**. The strip window is masked at the content box edges with a 1 px `--line-frame` frame. Cards
  enter and leave through that frame and **at rest no card is ever cut** (Alex's repeated complaint). Each card's caption
  sits right under it (gap ≤ `--s-4`).
- **Pin:** the stage is sticky. It has six steps (nine cards, three visible), **28vh per step, plus 30vh entrance hold = about
  200vh**.
- **Motion:** the vertical scroll maps to the strip piecewise. Each step's first 60 % moves exactly one card width with
  `--e-shift` (still, decisive, still), and its last 40 % holds. The card under the strip's centre line shows its caption
  in full. The two neighbours' captions sit at `--tx-muted`. This is a colour change on a static layer, not dimming over a
  moving plane. **No scale differences and no tilt:** C is flat and precise.
- **Interactivity:** drag the strip (pointer-drag maps a card width to one step of scroll and **moves the page's scroll**,
  as Prestige Marine's brand slider does, so the strip and its pin never drift apart). Past 25 % of a card it advances,
  otherwise it snaps back with `--e-ui` over 450 ms. The ← → keys step when the strip has focus (it is focusable, with a
  visible focus frame). The label updates ("Motorsports, 3 of 9"). There is no autoplay, and the strip moves only by the
  visitor's hand (MJ6).
- **Exit:** after the last step the stage releases and goes straight up. The kit band (dark) follows with a hard cut and the
  seam hairline.
- **Removal test (MJ10):** without the line-up, the rest is four small items per row at quarter size. With it, each page is
  seen at a third of the content width with its own caption, in order. The device makes the rest **bigger and readable**,
  and that is what earns the 200vh. If the builder's measured result shows cards smaller than 380 px wide at 1440, cut the
  device and keep the rows.
- **How this feels Ferrari:** the car-range line-up on ferrari.com, driven by a paddle gearbox. Each scroll is a clean
  upshift, then the pause between gears. Mechanical, exact, satisfying.

### C10. Type and colour + credits + next (dark)
- Gauge palette, "Aa", credits still, magnetic next case with the red hairline and house whip.
- **How this feels Ferrari:** the instrument cluster at ignition. Needles sweep once, then the numbers sit still.

---

## 6. Mobile (390): authored separately, lighter

Shared on the phone: **no pins, no scroll-linked transforms, no pointer depth, no recede, no line-up.** Every entrance is
timed once on IntersectionObserver at 20 % in view. The header mask (`--mt`) stays. Videos as now (portrait cuts and posters
where given). Nothing is cut at the frame or viewport edge: one full-width phone per row, or two fully visible.
Tap-to-pause works (tap, no hover label: the label shows for 1.5 s after a tap).

- **A Paper, 390.** Hero as built (the phone mask and H1). Chapters: the **phone material leads**. The phone recording/screen
  opens by a timed aperture (`--d-shift`) and straightens from −4 deg to 0 over the same 900 ms `--e-launch`, then
  `m-rock`. That is the overtake reduced to its essence, one phone and one settle. The desktop screen that follows opens by a
  timed aperture with no red line. Films open by a timed aperture. Sheets keep their static laps (−6vh overlaps of ink over
  sheet, no motion). Titles rise from their masks.
- **B Rosso, 390.** The plain stack (already). The red hero scrolls normally. **No fold.** On the phone the red panel simply
  ends: the fold is a desktop enhancement, and the page is complete without it. Each chapter's first item gets a 3 px red
  marker beside its H2 that draws on entry (600 ms). That is the same idea in one line. Phone recordings fill from their
  foot (existing) with a −4 deg to 0 straighten and `m-rock`. Windows show their portrait/4:3 cuts with no inner
  parallax.
- **C Index, 390.** The hero as built. Lead phone recordings are uncovered by a **timed door** (`inset(0 50%)` to `inset(0)`,
  `--d-shift`). Second items wipe in left to right. Type ticks. **No line-up:** the rest stays as rows of two fully visible
  phones/photos, each wiped in, 70 ms apart. Seam hairlines draw.

## 7. Reduced motion: the designed still per variant

Shared: `html.rm` or `prefers-reduced-motion: reduce` gives no entrances, no parallax, no pins (sticky removed and spacers
collapsed, so there is no dead scroll), no recede, no rock and no pointer depth. Films show their posters with a "Play"
plate: a click plays (the visitor chose it). Everything is visible at once and nothing is hidden. Hover colour changes stay
(they are feedback, 160 ms).

- **A Paper:** the paper laid out. Each phone sits at rest over its screen's corner. The red hairline is not drawn
  (`display: none`, as now). The sheets' static laps remain. The sky film shows its poster with "The 2026 range" already
  in the sky. Check that each poster is a designed frame: rec-srp's poster should show the filtered state or the full
  grid, not a half-loaded frame.
- **B Rosso:** the red panel at its 42 % column, still. The stack becomes a plain sequence of panels. Every chapter's rail
  marker shows as the drawn red line, so the "red decision as indicator" idea survives without the fold. Windows show
  posters at full width.
- **C Index:** every frame drawn, every door open. The line-up becomes the **rows** (the same markup as the phone version,
  shown on desktop), so all nine items are visible with no horizontal travel. Seam hairlines are drawn.

## 8. Priority: the five highest-impact moves per variant, build in this order

**Everyone first (shared, a half day):** the tokens in §1, the driver with role attributes, the header fade mask for stages,
click to pause, and the reduced-motion and mobile switches. Without these, nothing below is consistent across the three.

**A Paper**
1. The overtake on the four main chapters (phone deeper, faster, straightening, `m-rock` on landing).
2. The aperture with the red slot line on the four lead frames.
3. Pin stops: 60vh on Home, SRP and VDP, and the range sequence (sky film pin 50vh, then the ink curtain, then a 50vh hold).
4. The sheet laps (ink over sheet −12vh and −10vh) with the outgoing layers parting under them.
5. The hero's hold + exit parting, and the building widening to full bleed.

**B Rosso**
1. The red fold (hero exit into the rail line) and the rail marker drawing in each panel.
2. Hold spacers in the stack (40vh, 60vh after VDP) and the landing settle.
3. The recede of the covered panel (scale/translate; the veil only if it passes the flicker test).
4. Window films counter-translated in their panels.
5. Pointer depth and tilt on the hero phone and the lead pairs; the phone rising tilted and straightening with `m-rock`.

**C Index**
1. The paddle-shift line-up (desktop), with drag, keys, the "x of 9" label, and no card cut at rest.
2. The doors at the VDP (the second opening) and registration of the four lead frames.
3. Wipes on the three breaks, alternating direction, with the film rolling in.
4. The rail: phones and second items entering horizontally to shared lines, and the 18 % lap of the phone at rest in
   Pre-owned.
5. Pin stops (40vh on main chapters, 60vh on VDP) and the hero's hold + exit.

### What NOT to do (any variant)
- No site elements as tiles on a tilted 3D plane, in any form, including a coverflow in C's line-up. The line-up is flat.
- No tile lifting on hover, no cards lifting out of a screen as copies, no mascots or decoration over the work.
- No scroll-scrubbed recordings. Scroll never sets `currentTime`.
- No full-bleed site screens. A zoom or widening never takes a site screen edge to edge. Only photographs and films go full
  bleed.
- No backdrop-filter or per-frame dimming over anything moving. No glow, no drop shadow under a phone, no tracking.
- No bounce or overshoot on position. The only oscillation is `m-rock` on landing phones, 0.6 deg, one cycle.
- No sideways exits. No title broken into scattered words on its way out. No replaying an entrance backwards as an exit,
  except B's fold, which is the signature.
- No animating, masking, zooming or distorting the Cavallino, the shield or the Ferrari wordmark, in any screen or film.
- No loud numbers: C's "x of 9" is a 14 px label, never a giant counter.
- No in-page speed lines or streaks. The whip lives only in the house page transition.
- No new device just because a section "felt empty". If a move cannot name what it makes bigger or clearer about the
  Puerto Rico site, cut it.

---

## 9. Motion read (as design-dna asks, short)

```
Subject          A dealer website shown as a case: static work presented at a heightened register (the Ferrari brand world;
                 the case's job is to make AAN's work look like Ferrari's own digital work)
Journey          arrive on the playing home recording -> four main chapters (Home, Range, SRP, VDP) -> the rest -> kit -> next
Static verdict   yes: all three pages read with nothing moving (verified on the walk; motion is added, not load-bearing)
Time adds        holds that let the recordings play at full size; overlap that ranks the main chapters above the rest
Register         heightened, because the subject is Ferrari presented at brand level and Alex asked for it explicitly
Primary idea     A the overtake, B the red fold + weighted stack, C the paddle-shift line-up
Stable           type at rest, the marks, the header, the footer, the credits, the recordings' own time
Roles            entrances -> hierarchy; pins -> narrative progression; laps/recede -> continuity; pointer depth/hover/
                 click-to-pause/drag -> feedback and transport; breaks' windows -> atmosphere
Transport        the reader. No hijack; holds are plain sticky scroll; the line-up moves only by scroll/drag/keys
Learning         only C's line-up (drag/keys), and it also works by plain scrolling
Mobile           re-authored: timed, no pins, no line-up, no fold
Reduced motion   designed stills per variant (§7)
Cost             page length +2.5-3.6k px at 1440 (A about 15.5k, B about 16k, C about 17k: measure at 1920 and trim holds
                 to 45vh / 30vh if any page passes 17k); driver CPU on scroll (budget 8 layers/viewport); the line-up's
                 200vh; B's veil may flicker (test, drop if so)
Cut              pointer depth on C (breaks its precision); tilt at rest anywhere (breaks shared lines); scale steps in the
                 line-up (a coverflow look); doors on every C chapter (an overlay must stay an event); a red transition
                 colour; in-page speed lines; a closing shutter in reverse on A's hero; animated palette hex counters;
                 cursor followers
```
