# FPR G: the plan to the finish, chapters 04 to the close (art director, 2026-12-28)

Directs only. The builder works from this one chapter at a time, as with 01-03 (build, QA, Alex scores, then the next).
Walked live before writing: 1440x900 and 390x844, wheel scroll top to footer (current page: 1440 = 14 018 px / 15.6 screens;
390 = 17 094 px / 20 screens, of which 02 alone is 12 screens on the phone).

## Design Read

- Deliverable / audience / family: a featured case page in AAN's portfolio, read by dealer principals and Ferrari-network
  marketing people. Automotive, luxury, Ferrari.
- Mandate: FINISH G. 01 (7/10), 02 ("poka ostavljaj") and 03 (not scored yet) carry through untouched. Chapters 04 onward are new.
- Dialect: none of the house dialects. Ferrari's own digital work is the bar (calm, precise, huge real pictures, red as a
  decision). The motion language is motion-plan.md §1, unchanged (fast attack, long damped settle; marks never animated).
- Dimensionality role: SUPPORT. Films and frame sequences carry the depth; no 3D scene.

## The governing sentence (kept from G, written down once)

**Ferrari's world plays live on this page, and each chapter shows the dealer's site carrying a piece of that world to
one buyer in San Juan.**

Concept Gate: passes. It can be wrong: a chapter that shows a site screen with no piece of Ferrari's world, or Ferrari's
world with no site screen, breaks it. 01 (Ferrari's car, live) and 03 (Ferrari's film carried into the dealer's form) already
obey it. Every chapter below names its piece of the world and its piece of the site.

## Moves already spent (do not reuse on this page or from other cases)

- In G: 01 scroll-turned frame sequence + paint picker. 02 left index column + long flat capture scrolling. 03 one object
  carried across interfaces (photo grows into film, film shrinks into the form).
- Other featured cases: Prestige Marine (recordings floating on the client's live sea, phone strip running sideways, brand
  slider, kit of "Aa" + palette frame). Pagani "Il Taccuino" (one screen large + one line naming the decision).
- Rejected in D-F, never back: CSS devices, doors/wipes/pushes on footage, held sticky sheets that darken, giant chapter words
  crossing the screen, zoom-into-frame scenes, macro pan of a crop, perspective table, the empty-building photo, parallax
  clusters of photos, title + caption + framed recording as the repeated scheme, scroll-scrubbed recordings.

## Feeling curve (one line per act; the emotion first)

| Act | Feeling | What causes it |
|---|---|---|
| 01 Luce (built) | desire | Ferrari's newest car turning under your scroll, in a paint you pick |
| 02 Home (built) | scope | the whole home page passing, ten sections |
| 03 One car (built) | pursuit | the 12Cilindri carried from the card into Ferrari's film and into the test-drive form |
| 04 Nine cars | abundance, then a choice | the dealer's real stock cut one car after another on its own studio grey; the page turns light |
| 05 One car, two screens | trust | the same vehicle page on desktop and phone playing on one clock, beat for beat |
| 06 The site map | reach | every page of the site named, any one shown at the pointer |
| silence | anticipation | 40vh of empty ink |
| 07 Amalfi (PEAK) | arrival | Ferrari's Amalfi film cut straight to the same car on the San Juan floor that evening, then the site's own article |
| 08 Close | rest | the kit in two lines, the credits, the sea, the next case set small |

No two adjacent acts share a feeling. 04 is the only light chapter on the page (Alex: grounds alternate); everything else
stays ink, so the light arrives as an event, not as a pattern.

## The peak: 07 Amalfi, the match cut

One peak, 07. It takes the most scroll room (240vh), the silence in front of it, and the one full-bleed film after the hero.
03's full-bleed 12Cilindri film is the high point of its own chapter, not the page's; if Alex scores 03 high and asks for
more there, 07's budget is defended, not split.

## Signature move: the straight match cut from Ferrari's film to the dealer's floor

Ferrari's Amalfi film plays full bleed; at the end of a loop (time-based, armed when the scroll passes half the hold) it cuts
STRAIGHT, with no dissolve and no wipe, to the dealer's own photograph of the same model on the San Juan showroom floor at
the Amalfi evening, same full-bleed frame, same height of the car in the frame. One cut, once, on the page. It is the page's
sentence made into a single edit: Ferrari's world arrives in San Juan. It is not a parameter of any device used above:
01 scrubs, 03 morphs, 04 cuts by time inside one held frame; 07 is a single cut between two sources of two owners.

Technique offers (for Alex, not choices; the build still picks the lightest method):
1. Match by picture, not by geometry: pick the film frame whose car height and horizon sit closest to the photo's (by eye,
   frames listed in the build notes), end the loop on it. Cost: one re-cut of the film (ffmpeg trim, native size, no
   re-scale). Reduced motion: the photo alone with the film's poster above it as two stills. Mobile: the 9:16 Ferrari
   crop (fcom-amalfi-sea-m style re-cut of the Amalfi film) cut to the portrait photo, which is already portrait.
2. Sound-free hard cut timed to a beat of the film (the moment the car stops), for a cut that "lands". Cost: nothing extra;
   only possible if the film has a settle at its end. Same still and mobile answers.

---

## 04 Nine cars (Pre-owned / SRP). The light chapter.

Piece of the world: the dealer's own studio photography of its nine cars (the feed: ferraripuertorico.com, read 22 Oct 2026,
9 cars). Piece of the site: the SRP with its two filters.

Composition, kind: MONTAGE IN ONE HELD FRAME (time-based straight cuts), on a ground continuous with the photos.
- The page ground turns to the studio grey sampled from the feed photos (measure the photos' floor and sweep; expect about
  #e4e5e7). The change of ground is a straight cut at the chapter's top edge (the chapter's own background), no gradient
  through grey (E's blend went muddy).
- The lead photo of each car (photo 1 of each stock number, the same studio and angle) stands CENTRED with no frame: its
  grey meets the page's grey through an eased fall-off mask on all four sides (like 01's floor). The car is the one large
  thing: about 64vw wide at 1440, never upscaled past 1.25x device pixels (see Assets; at 1600 px sources that caps it,
  so fetch the largest source first).
- The nine cars cut one after another at 650 ms each, straight cuts, playing BY THEMSELVES once the frame is fully in view
  (pinned 120vh). Order: as the SRP lists them. The sequence ends on the Roma F301025 (the car 05 opens) and holds it 2 s,
  then loops while pinned. No scroll scrub.
- Under the car, one line on the foot line, changing on each cut: year, model, stock number (from the feed). No prices
  (four cars have none in the feed; a line that sometimes has a price reads as a gap). The 2024 296 GTB shows no colour
  anywhere: its feed colour is the placeholder "Extra Sample".
- Words: label "04 / Pre-owned" + one H2 above the montage, flush to the frame's left line, rising once (--e-settle).
  H2 from the site's fact: "Nine cars in stock." (copy owner: Alex may replace).
- After the pin releases, the SRP RECORDING rises on the same grey at --F, framed (radius + hairline), 16:10: the directed
  recording below. Caption on the foot line: "Two filters, model and year. The grid answers at once." (only if the site's
  two filters are model and year: check the live SRP; write the caption from what they are).
- Exit straight up, layers part: recording 1.12, caption 0.88. The ground cuts back to ink at the chapter's foot edge.

Recording (new, rec-srp-g.mp4 + -phone): Playwright on the dealer site copy, CDP virtual time, 1920x1200 from 2x frames,
CRF 18, H.264 High yuv420p, +faststart. Storyboard: hold the grid under the sticky header 2.0 s; open the Model filter;
pick SF90 Stradale (three cars), hold 1.6 s; clear (0.2 s dissolve on the swap); pick Roma (two cars), hold 1.6 s; hover
the F301025 card (the site's own hover), hold 1.2 s; the end dissolves into the start. Pointer only around clicks.
Measure no element right of innerWidth at 390 (the 1fr grid fix, CLAUDE.md) and run the frame-jump detector.

Mobile (390): the montage at full content width, 3:2, the same cuts, not pinned (plays while on screen); the line under it.
Then the phone SRP recording as a bare screen (no device), full content width, radius, its own story (filter sheet open,
SF90, back). Grey ground on the phone too.
Reduced motion: the Roma still in the montage frame + the nine as one quiet row of small stills under it (the only place a
row appears, and only here); SRP poster at the Roma hover frame.
Budget: 60vh lead-in + 120vh pin + 120vh recording + 30vh exit = 330vh (3.3 screens at 1440). Phone: about 3.5 screens.

## 05 One car, two screens (VDP)

Piece of the world: the car itself, the 2024 Roma Spider F301025 (Certified, Rosso Imola per the site, Nero interior,
654 miles, V8 3.9 L, 27 photos: roof down, then roof up, in the dealer's studio). Piece of the site: its vehicle page on
desktop and on the phone.

Composition, kind: SYNCHRONISED PAIR AT TRUE SCALE. Two recordings of the same storyboard, one clock, standing on one foot
line, ink ground.
- Left: the desktop VDP recording at about 70% of --F (16:10). Right, at TRUE relative scale (390 css against 1440 css, so
  the phone screen is 27% of the desktop recording's width and nearly its height), the phone VDP recording, bare screen with
  the house radius, no device body. Both start together and are re-aligned on every loop by one clock (one controller owns
  both; currentTime of the phone follows the desktop's at each loop seam, never on scroll).
- The beats land at the same moment on both: gallery steps (roof down, roof up), the price line, Inquire opened with the car
  named. One caption line under the pair swaps on the beat (three captions, facts only, e.g. "Twenty-seven photographs, roof
  down and roof up." / "Certified, with the factory warranty named on the page." / "Inquire opens with this car named."
  Each checked against the VDP before it ships).
- Words: label "05 / Vehicle page" + H2 ("The Roma Spider, F301025." or Alex's line) on the left line above the pair.
- Entrance: the desktop frame rises (--e-launch, 1.0 s); the phone lands 180 ms later and settles once (m-rock). Pinned
  130vh: one full loop plays while the pair holds. Exit straight up, the phone fastest.

Recordings (new, rec-vdp-g.mp4 1920x1200 and rec-vdp-g-phone.mp4 780x1688): ONE storyboard script driving both widths,
identical beat timestamps (the script waits on the clock, not on the page), CDP virtual time, ~16 s, holds 1.2-2 s on every
composed frame (a section's top under the site's sticky header), carousels scrolled on the page clock (0.7-1.4 s, snap off),
content swaps with a 0.2 s dissolve, end dissolves into start. Check: no "Photos Coming Soon", no "Extra Sample", no
placeholder text in any frame; frame-jump detector on both.

Mobile (390): the phone recording alone, large (full content width, bare screen), the caption under it swapping on the same
beats; the desktop recording follows below at full width 16:10, unpinned. Sync is a desktop composition; the phone shows
the phone.
Reduced motion: both posters at the Inquire beat, the three captions as three lines.
Budget: 50vh lead-in + 130vh pin + 30vh exit = 210vh. Phone: about 3 screens.

## 06 The site map

Piece of the world: the Ferrari groups the site is built in (New model range, Pre-owned, Service, Financing, Motorsports,
Owners, About us, Events & media: the site map's own eight headings). Piece of the site: every finished page.

Composition, kind: FULL-WIDTH TYPE FIELD WITH A PREVIEW AT THE POINTER. The opposite of 02's quiet left column: here the type
IS the picture.
- The eight group headings as eight columns across the full content width, their page names under them in Ferrari Sans
  (the site's face, allowed as the store's world), white 80% on ink, one size (about 20 px), Ferrari's calm.
- Pointer over a page name: that page's first screen appears beside the pointer (16:10, about 460 px wide, radius +
  hairline), following it with a damped lag (--e-ui), straight swap between names (no crossfade over 120 ms). The name lights
  to full white with a red hairline under it. A click does not link out (client pages change); it pins the preview,
  larger, until the next click.
- Touch and no hover: the page name crossing the eye line (40% of the screen) lights and its preview sits fixed in the empty
  lower right corner.
- Only finished pages are named. Placeholder pages (Our team, News as placeholders) are left out. The count is NOT stated
  unless recounted from the site map at build (hero says 77 pages; the local site map lists 39 linked files: reconcile before
  any number is printed anywhere, CP rule).
- Words: label "06 / Every page" + H2 above, left line. Not pinned; 06 is read at the visitor's own pace.
- Ends in 40vh of empty ink (the silence before the peak). Nothing in it.

Captures (new, kit/g6/<slug>.webp): every finished page's first screen at 1440x900 @2, sticky header in place, popups and
consent closed, recapture with reveals played (long.js approach), q82, ~120 KB each, lazy. No recording.

Mobile (390): the eight groups as eight accordion-free stacked lists (headings + names); a fixed 16:10 preview under the
header shows the page of the name at the eye line. Phone captures (390x844 @2) for the preview.
Reduced motion: no following; the preview sits fixed at the right and swaps on hover/focus only.
Budget: about 160vh of content + 40vh silence = 200vh. Phone: about 4 screens (the list is long; cap the type at 16 px).

## 07 PEAK: Amalfi, from Ferrari's film to San Juan

Piece of the world: Ferrari's Amalfi film (kit/fcom-amalfi-intro, 1920x1080, ferrari.com). Piece of the site: the Events
article of the Ferrari Amalfi evening (28 Aug 2026, published as an article in Events: blog-amalfi-evening.html and its
gallery page).

Composition, kind: FULL-BLEED FILM -> ONE STRAIGHT CUT -> THE SITE CARRYING THE PHOTOS.
- S1 (pin 100vh): out of the silence, Ferrari's film full bleed, playing by itself, native size; nothing on it but a small
  caption on the foot line, lower left: "Ferrari Amalfi. Film: ferrari.com".
- S2 the cut (the signature): armed when the scroll passes half of S1, it lands at the film's next loop end: straight cut to
  the dealer's photo photo-amalfi-car (the Amalfi on the showroom floor that evening, a guest at its door), full bleed,
  cropped landscape with data-fy holding the car and the guest. Caption swaps on the cut: "The same car in San Juan,
  28 Aug 2026." Hold 80vh. Scrolling back up re-arms it; scrolling down past S2 without waiting performs the cut at once
  (the visitor keeps the transport).
- S3 (60vh): the site's article recording rises on ink at --F, framed: the visitor sees the very photograph from S2 inside
  the dealer's page (the proof). Caption: "Published as an article in Events, with its gallery." A second dealer photo
  (photo-amalfi-guests-car or -father-son) may stand at the frame's foot right, not full bleed, if the recording does not
  already show it. Candid party snapshots (speech, sax, crowd) stay out.
- Exit: straight up, layers part; the cars and coffee photos are NOT added here (the peak has one subject).

Recording (new, rec-amalfi-article.mp4 + -phone): the article page and its gallery, directed: hold the title screen 2 s,
scroll to the photo of S2, hold 1.6 s, open the gallery, step three photos on the page clock, end dissolves into the start.
Film re-cut: fcom-amalfi-intro trimmed to end on the chosen match frame, native 1920, deband check, no re-scale.

Mobile (390): Ferrari film 9:16 crop full screen (re-cut of the same film, -m) -> straight cut to the portrait photo (its
native orientation, no crop) -> the phone recording of the article as a bare screen.
Reduced motion: film poster, then the photo, as two full-width stills in sequence; the article poster framed.
Budget: 100 + 80 + 60 + 30 exit = 270vh (the largest chapter, as the peak must be). Phone: about 3.5 screens.

## 08 Close

Composition, kind: TWO LINES AND THE SEA. Not Prestige's kit (no "Aa" pair, no palette frame).
- On ink, one hairline across the content width, then two quiet rows of label + value in the text face: Type (Ferrari Sans
  Regular / Medium, the site's two weights, set in themselves) and Colour (the site's tokens as small square chips in a row,
  each with its hex from the site's css, sampled, never guessed). Then the credits line: "Films and photographs of the
  Ferrari Amalfi, the 12Cilindri and the Luce: Ferrari S.p.A., ferrari.com. Showroom and event photographs: Ferrari of
  Puerto Rico." (check every credit against the media actually on the page at build).
- Then the existing end, unchanged: the Amalfi sea full screen, "Next case" + Ferrari Genuine Store set small on one line,
  the footer lying on the film. Note: that sea film is Ferrari's coast, so the page ends where 07 left the world.
Budget: 60vh + the end's 100vh. Phone: about 2 screens.

## Page length

| | 1440 | 390 |
|---|---|---|
| 01-03 built | 13.2 screens | 18.3 screens |
| 04 | 3.3 | 3.5 |
| 05 | 2.1 | 3.0 |
| 06 + silence | 2.0 | 4.0 |
| 07 | 2.7 | 3.5 |
| 08 + end | 1.6 | 2.0 |
| Total | about 25 | about 34 |

Too long on the phone. The fix is in 02, not in the new chapters: 02 is 12 screens at 390 because the phone capture is
shown at full height. Proposal for Alex (02 is "poka ostavljaj", so his call): on the phone the capture runs inside a fixed
window under the header at 2.5x the scroll (5 screens instead of 12). That brings the phone to about 27 screens.
Payload: 04 nine photos (~1.4 MB) + 2 recordings (~9 MB); 05 two recordings (~10 MB); 06 captures lazy (~5 MB, only those
hovered load full size; the rest from 480 px thumbnails); 07 film (~4 MB) + photo + recording (~6 MB). Every video plays only
on screen, preload none until 1 screen away. LCP stays 01's.

## Assets list (new)

- Feed lead photos, nine, at the LARGEST size the source serves (check the photo URLs behind inventory.json; the local copy
  is 640 px, the feed lists 1600 px). If 1600 is the ceiling, 04's car width is capped by it; say so in a comment.
- kit/rec-srp-g(.mp4, -phone.mp4), kit/rec-vdp-g(-phone), kit/rec-amalfi-article(-phone): recorder from tools/ with CDP
  virtual time, one at a time (the local server drops files under parallel load).
- kit/g6/*.webp first screens (desktop + phone) of every finished page.
- kit/fcom-amalfi-intro re-cut to the match frame (+ a 9:16 -m crop). Source: the ferrari.com film (on the Windows machine;
  if not available on the Mac, re-download from ferrari.com, never upscale the 1920 copy).
- Every re-cut asset gets a new ?v=; canvas or layout code reads naturalWidth/Height.

## Rules every chapter keeps (from CLAUDE.md, listed so the builder does not have to hunt)

- Words slide in and leave the way they came, gone before the sticky header's line; a title leaves as one line.
- A site screen never runs edge to edge; only Ferrari's films and the dealer's photographs go full bleed.
- No playhead or timecode under any film; click pauses (P5); no pause buttons.
- No effects on footage: straight cuts only; the only dissolves are the 0.2 s content swaps inside recordings.
- No dashes or rules before labels; labels like "04 / Pre-owned"; no tracking; no glow; no shadow halos.
- Every frame on the shared top and foot lines; measure at 1280x720, 1366x768, 1440x900, 1512x860, 1728x1000, 1920x1080, and
  390 / 768; air between stacked items (label to title >= --s-4, block to neighbours >= --s-7).
- No placeholder data in any recording; the empty-building photo nowhere.
- Lenis stays on (fx/mobile-chrome.js); reduced motion = the designed stills above.
- Review chain before Alex: design-critic, spacing-critic, composition-color-critic; video-quality-review on every clip.

## Calls that need Alex

1. 02's own first screen shows the dealer's home hero, which is the facade photo. It is the site as built, not our choice of
   image, but CLAUDE.md says the empty-building photo is out "everywhere". Keep (it is the proof) or start the capture below it?
2. 02 on the phone: run the capture at 2.5x inside a fixed window (12 screens -> 5)?
3. The 296 Challenge pages (built for Cauley) are left out of G: they are not this dealer's pages. The 296 GT Modificata page
   that IS on this site appears in 06 only.
