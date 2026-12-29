# FPR G, chapter 03: the new plan (art director, 2026-12-28)

The old 03 scored 3/10 (Alex, 2026-12-28): small recording pinned left with a dead field beside it, a fake pointer clicking
through the UI (a software tutorial), Ferrari's film squeezed into the same small frame, a "1 —— 2 —— 3" route, the phone
added at the end. This replaces it. Subject unchanged: one buyer's path, the 12Cilindri, card → ferrari.com film → test-drive form.

## Idea
The 12Cilindri is the one thing that never leaves the screen: the interfaces change around the same red car, from the
dealer's card, to Ferrari's film, to the photo that heads the test-drive form.
(Fact it rests on: the card photo site/img/lineup-live/12cilindri.webp is the data-img the form puts at its head; Ferrari's
film shows the same red car at the same three-quarter front angle, facing left, around frames 120-160 of kit/g-12c.)

## Signature move: the carry-over
The card's 12Cilindri photo lifts out of its card on the live home-page screen and grows with the scroll while the screen
dims behind it; at ~1.6x card size it cross-fades, in the same box, into Ferrari's film at the matching pose; from then the
film PLAYS BY ITSELF and grows to full bleed. Later the playing film shrinks into the photo at the head of the form drawer,
lands exactly on that rectangle and hands over to the capture.
- The card photo is 924x924: never beyond ~1.6x card size; the 1920 film takes the growth from there (say so in a comment).
- Ferrari's marks are never touched: the whole photo/film scales; the logotype is never isolated.

## Desktop (1440x900; holds measured with the frame at rest)
.g3 ground black #000 (continuous with 02; no grey --ex-ink). One CSS-sticky stage, the existing small driver maps progress
to transforms; easing tokens from motion-plan.md. Frame width --F (content box, ~1248 at 1440), 16:9, vertically centred
below the header; every frame on one top line and one foot line; at 1280x720 the frame is height-limited (--FH).

- S0 Lead-in (not pinned, ~60vh): label "03 / 2026 range" + H2 "One car, from the card to the test drive." flush left on the
  frame's left edge; timed line rise out of a mask (--e-settle, 80 ms stagger); scrolls away before the pin. No words pinned
  over the work.
- S1 The card (pin starts, hold 40vh): g3-card-off at --F, 16:9 crop around the range row, the 12Cilindri card slightly left
  of centre at ~330 px wide, name and "Schedule test drive" readable at 1:1. Entrance: frame rises 1.0, clip opens from the
  foot (--e-launch), done before rest. Caption on the foot line, left: "1 / The card" + "Ten models on the home page. Each card
  offers a test drive." Hold: stillness.
- S2 Carry-over (80vh): p 0-.5 the photo layer (cropped exactly as on the card) grows from the card rect to a centred box
  ~1.6x (--e-launch); screen behind dims to 35% and drifts to 0.97 (--e-shift). p .5-.62 cross-fade to the film, video seeked
  to the matched frame once at p=.5 then plays (scroll never sets currentTime after). p .62-1 the box opens to full bleed
  (100vw x 100svh, clip-path inset to 0), the dimmed screen falls away. Caption swap (timed at .62): "2 / Ferrari's page" +
  "The name opens the car's page on ferrari.com. The film is Ferrari's." White on the film's dark floor, contrast measured.
- S3 PEAK, Ferrari's film full bleed (hold 80vh): plays by itself, loops; click pauses (P5), no playhead; only the caption.
- S4 Into the form (70vh): film shrinks (--e-launch) from full bleed to the exact rect of the car photo at the head of the
  form drawer; g3-form fades up behind at --F (16:9, drawer fully inside). At p .85 cross-fade to the capture's own photo in
  that rect, hold. Caption: "3 / The test drive" + "The form opens on the same page, the car and the message filled in."
- S5 Form and phone (hold 60vh): phone (g-ph-12c-form, thin bezel as Prestige Marine) arrives as S4 finishes, up from below
  at 1.16, lands lower left over the dimmed home page, never over the form, stands on the foot line, m-rock once.
- Exit (45vh, straight up, layers part): phone 1.30, frame 1.12, caption 0.88 fading over its last 30%. Then the end sea.
- Pin budget: 40+80+80+70+60 = 330vh + 45vh exit (old: 580svh).

## Phone (390): no scroll-linked transforms, CSS sticky stacking only
Three windows at full content width (342) 4:5, radius --ex-r, hairline; each sticky under the header so the next covers the
previous; the car sits at the same height (~38% from the top) in every window = the mobile carry-over. No bezel.
1. label + H2, timed rise. 2. Window 1: g-ph-12c-card cropped to the card (name + Schedule test drive), caption "1 / ...",
run 60vh. 3. Window 2: the film 4:5 cover crop on the car, plays by itself only on screen (mobile encode), caption "2 / ...",
run 80vh, the peak. 4. Window 3: g-ph-12c-form cropped from the car photo to the first two fields, caption "3 / ...", run 60vh.
5. Normal scroll into the end sea. The desktop capture is not used on the phone.

## Assets
- NEW, local: kit/g-12c.mp4 from kit/g-12c webp frames (1920x1080, H.264 High yuv420p, 24 fps, ~12 s, +faststart) and
  kit/g-12c-m.mp4 (1080x1350 cover crop, ~2 Mbps); poster = the matched frame. Matched frame by eye in 120-160 (three-quarter
  front, facing left, floor visible, ideally before the logotype is fully on). Check for baked flicker.
- kit/g3-12c-photo.webp = site/img/lineup-live/12cilindri.webp, cropped to the card's aspect read from the live site.
- Recapture with tools/path3.js (fix its Windows paths; dealer site served on :8797): (a) g3-card-off 1440x900@2 with the
  12Cilindri card centred in the row + the card PHOTO rect; (b) g3-form 1440x900@2, drawer fully open, no pointer + the
  drawer's car photo rect. Store both rects as percentages in data attributes.
- Reuse g-ph-12c-card, g-ph-12c-form, the hero phone bezel CSS.
- Retire from 03: g3-card-on, g3-card-td, g3-form-dim, g3-form-drawer, the canvas reel, .g3-pt, .g3-route.

## Reduced motion / no JS / tablet 768-991
No pin, no carry-over. In sequence at --F on the shared lines: card screen + caption 1; film poster at the matched frame, full
bleed, frame-block height, caption 2, click plays; form screen with the phone at its lower left + caption 3. Same static
markup (.g3-flat slot). Phone: the three windows without sticky.

## NOT done
No pointer, click rings or tutorial choreography. No scroll-scrubbed film. No route bar, no rules/dashes between numbers, no
tracking, no glow, no shadow under the phone. No ice cards or plates behind captions. No zoom on or isolation of the Ferrari /
12Cilindri marks. Never upscale the 924 px photo past ~1.6x. The client's screen is never full bleed; only Ferrari's film is.
No phone parked beside the frame. No grey ground. No paid generation, no new copy.

Open call for Alex (not a blocker): may the film open on its own logotype title frame, or start just after it? Default: the
matched three-quarter frame.
