# Ferrari Genuine Store case page: the plan (art director, 2026-12-28)

Directed from the canonical Design DNA (`/Users/alex/Desktop/WORK/design_dna/TASTE.md`). This file directs only. The
`designer` reviews it for buildability, then builds; `design-critic`, `spacing-critic`, `composition-color-critic` review
before Alex sees it. Target: a NEW page that replaces `portfolio/ferrari-genuine-store.html` (CASEPAGE in `_pd_part.py`
keeps its slug). Keep the current page as `ferrari-genuine-store-old.html` until Alex scores the new one, then delete it.
Evidence (contact sheets): `/private/tmp/claude-501/s/021571233529/scratchpad/fgs/` (scratch, may be cleared).

The Ferrari design guide (`FERRARI PROJECTS/ferrari-design-rules/FERRARI_DESIGN.md`) is confidential. It was read for
principles only. Nothing from it is quoted on the page or in public files.

---

## 1. What is real (inventory)

**The work.** Ferrari Genuine Store, an online store for Ferrari Genuine parts, accessories, apparel and collectibles,
built inside the Cauley Ferrari of Detroit site (own.json: WooCommerce; Shop · Product · Bag · Checkout; Ferrari Sans;
2026; "Approved for build"). Static mockup, same-origin copy at
`portfolio/media/case/ferrari-genuine-store/site/` (source: `FERRARI PROJECTS/ESTORE`).
- Three home versions: `index.html` (v1), `v2/` "Featured", `v3/` "Banner". **Only v3 has bag.html, checkout.html,
  order-confirmed.html.** Record v3 unless Alex names another (open item 2).
- Pages: home, shop (All products, department chips Parts / Accessories / Apparel / Collectibles, sub chips), 25 product
  pages, bag (drawer + page), checkout (2 Delivery, 3 Payment), order confirmed, the "Request information" slide-in.
- Catalogue (`site/data/catalog.json`): a SIMULATED launch catalogue of 25 products in four departments (10 / 6 / 5 / 4);
  six current models in the finder (296, 12Cilindri, Purosangue, Amalfi, Roma, SF90) plus F8 and Past models.
- **Photography, the key fact** (`site/assets/img/products/SOURCES.md`, AAN's own record): every product photo sits on
  ONE ground, #EDEDEF (237 237 239), at ONE ratio, 0.78. Ferrari's parts studio shots were shifted onto that grey on
  purpose. The store's home hero (`hero-store-2400.jpg`) is itself a still life of three catalogue objects (duffle,
  Enzo 1:18, cap) on that grey. Measured: 19 of the 25 launch products are clean cut-outs on #EDEDEF (all accessories,
  apparel, collectibles + suspension corner, stud bolts, car cover, battery conditioner). The other six parts are
  fitted-on-car crops, full bleed, 780 to 908 px wide (carbon aero 296 GTB, front spoiler SF90, filter boxes 12Cilindri,
  overmats 296 GTS, Flag logo Roma / Amalfi, titanium tailpipes F8).
- Checkout copy (the store's own UI, shown in recordings, not restated as claims): guest checkout, Stripe card form,
  FedEx / UPS, ships across the United States including Alaska and Hawaii.
- Existing media (`portfolio/media/case/ferrari-genuine-store/`): Cauley drone films, Ferrari SoHo boutique films,
  rec-* recordings at 30 fps (made 2026-12-21, below today's quality bar: re-record, see §7).

**Never on screen.** Prices (all are placeholders: `$0,000.00`), the words "Placeholder prices", "Part number: TBC",
the hero's promotion slide, any "supplied by Cauley" box. The store's own labels carry a red rule before the kicker
("3 —— NEW IN"), which is banned house-wide (U28): open item 3.

**Gaps (stay gaps).** No live URL, no metrics, no orders, no quote. Image rights: Ferrari Store / ferrari.com photos were
downloaded under dealer authorisation for the mockup, "re-check usage rights before going live" (SOURCES.md): open item 1.

## 2. Kinds already spent (do not reuse)

- Prestige Marine: the client's live sea as ground, recordings floating on it, brand slider, phone strip, device desk.
- Pagani of Miami: "Il Taccuino", sticky dossier, one screen large + one line naming the decision, held-stop peak.
- Ferrari of Puerto Rico G: configurator car scrubbed by scroll, whole home as one long capture, buyer's path card -> film -> form.
- Vegas Auto Gallery: new kind, planned in parallel. **Coordinate before build** so neither page uses "objects resolve into a grid".
- The current FGS page (being replaced): framed recording + big uppercase title + caption per chapter, Ferrari boutique
  films as shutter breaks, department strip, press-to-add peak, row of phones. None of these return.
- Rejected over time: device gimmicks, CSS devices, effects on video, title-screen heroes, dull scrolls, one scheme per chapter.

## 3. References, read live (1440 and 390)

- **store.ferrari.com** (the bar): warm still lifes on dark for departments, then products as studio cut-outs on a pale
  grey, the PDP a grid of the object from many angles with a sticky buy column. Calm, no decoration; the object is the page.
- **teenage.engineering/store** (outside): the catalogue IS the design. One grey ground, tiny type, and a grid whose
  rhythm changes (one, two, three per row, a single dark tile) so it never reads as a template.
- **Pensatori Irrazionali** (vault 3): editorial inventory, numbered chapters with a quiet facts table beside a dominant mass.
- **Organimo** (vault 3): one product held in its own world, words small at the foot. Taken: one object, one world.
- Our own store, v3 at 1440 / 390: white UI, grey tiles, a dark "New in" band, white-on-ink footer.

What is taken: the object as the dominant mass (Ferrari Store, Organimo); a catalogue rhythm that changes (TE).
What is not taken: TE's tiny type, Pensatori's rails and ticker.

## 4. Three kinds, scored

| | Kind | One sentence | Score | Verdict |
|---|---|---|---|---|
| **A** | **Grigio (one ground)** | The store put a suspension corner and a cashmere beanie on the same grey, so the case is built on that grey: Ferrari's objects stand large and still, and the store's screens grow out of the ground around them. | **8.5** | **Selected** |
| B | Banco (shop the case) | The case is shopped, not watched: the visitor uses the store's finder, shelf and bag on our page. | 5.5 | Killed |
| C | Per la tua Ferrari | The store is read through the car the buyer owns: pick a model and the case shows what the store holds for it. | 5 | Killed |

- **B killed**: it repeats FPR G 02's lesson ("eto prosto sajt", 4/10), and every price in the store is a placeholder, so
  shopping it on our page shows fake numbers or blanks. **Carried into A**: one real interaction is allowed, in 04 (the
  visitor may switch the finder's model; everything else is shown, not operated).
- **C killed**: only 10 of 25 products fit a model; apparel and collectibles have no car, the case would be thin and
  car-led, too close to FPR. **Carried into A**: chapter 04 is "fits your Ferrari", the six on-car part photos on ink.

## 5. The winner: Grigio

### Design Read
- Deliverable / audience / family: a portfolio case page for prospective dealer clients and Ferrari's network; AAN's own work; luxury automotive commerce.
- Mandate: NEW KIND on a REDESIGN of an existing case (facts, media rules, header/footer, DS carry; the layout does not).
  Carried untouched: AAN header and footer, DS tokens (fx/tokens.css), Lenis via fx/mobile-chrome.js, the whip page
  transition, labels "01 / Ground" style (Archivo 14/500, sentence case, no tracking, no dash before a label).
- Dialect: Ferrari's own digital register (calm, precise, huge real photography, red as a decision) over the AAN DS.
  Ferrari Sans for the store's world (titles); DS faces for the interface.
- Dimensionality role: ABSENT. Flat, light, still. Depth comes from the objects' own floor shadows only.

### Governing sentence
**The store put a suspension corner and a cashmere beanie on the same grey; the case stands on that grey, the objects large
and still, and the store's screens grow out of the ground around them.**
It could be wrong: if the grey in a recording and the grey of the page differ by even one level, the sentence breaks
on screen (see §8, the one technical risk). Concept Gate notes: CG3, swap "screens grow around a still object" for a
plain fade of a framed screen and the sentence no longer holds, so the device is the idea. CG4, the static build (objects
on grey, then the screen with the object in its place) still says it. CG7, each chapter's carry clause is in §5 chapters.

### Signature move: "the ground holds"
An object stands on the page's #EDEDEF, large and perfectly still. The store's interface (header, title, buy column,
chips) arrives AROUND it, out of the same grey, so the object is suddenly inside its page without having moved a pixel.
No frame edge is ever seen because the screen's grey and the page's grey are the same grey. It is not a zoom, not a
window, not a device: nothing scales, the object never moves. Ferrari motion: the object is the stillness; the interface
is the fast attack (fade + 16 px slide, 400 ms) and the long settle (1000 ms, cubic-bezier(0, 0, .38, 1)). Leaving, the
interface goes first (decelerate curve, 400 ms) and the object is left alone on the grey again.
It is used three times, each larger: 00 (home), 03 (product page), 02 at full size (the peak).

### The peak: 02 "The ground breaks into the catalogue"
The whole launch catalogue's 19 cut-out objects composed as ONE still life across the screen on the grey: grouped by
department left to right (Parts, Accessories, Apparel, Collectibles), honest relative sizes (the jacket and the duffle
tall, the keyring small), all standing on one floor line. It HOLDS (pin stop, a full screen of scroll). Then the scroll
breaks the ground: thin white gutters open between the objects as each object slides (slide only, no scale bounce) to
its tile in the store's shop grid, the grey splitting into 4:5 tiles, and the shop's own UI (header, "All products",
department chips) fades in around them on the white that the gutters became. Hold on the shop. Then the shop recording
takes over: chip Parts, the grid reflows; chip All. It gets the most scroll (2.5 screens), the largest asset budget,
and a quiet screen before it (01 has one pair of objects and one line).

### Feeling curve and chapters (1440). Ground in brackets.

| # | Label | Feeling, then what causes it | Shot, then device | How it carries the sentence | Scroll |
|---|---|---|---|---|---|
| 00 | 00 / Store | Calm recognition: three objects on grey, then the store's home assembles around them and starts playing. | Medium still life, centred in the content width. Signature move on load (not scroll-gated): grey 300 ms, objects already there, home UI arrives, home recording takes over. Case name, client, category to the left under the header line, small. | The first appearance of the move. | 1.0 (hold 0.4) |
| 01 | 01 / One grey | Surprise, then understanding: a suspension corner and a beanie, same height, same floor. | Two objects only, large (about 70% of the screen height), side by side. One line: "Every photograph in the store, Ferrari's parts included, stands on one grey, #EDEDEF, at one ratio." | States it in words, once. | 1.0 |
| 02 | 02 / Catalogue | PEAK. Awe, then order: the whole catalogue as one still life, then the ground breaks into the shop. | Wide still life, held; Flip into the shop grid; shop recording. | The move at its largest. | 2.5 |
| 03 | 03 / Product | Desire: one object alone, its page grows around it, Add to bag, the drawer slides in. | Close: the Waxed Leather Duffle Bag (the Enzo was spent on the old page) at about 60% screen height. Signature move into the v3 PDP still, then the PDP recording: scroll the angles, Add to bag, the bag drawer. | The move on one object. | 1.5 |
| 04 | 04 / Fits your Ferrari | Precision and belonging: on ink, the parts are on the cars. | INK #181818. The finder recording (choose model, the parts that fit) at content width, the six on-car part photos below it at their native size or smaller, uneven heights, the one matching the recording's model lit (the others at 40%). Ends with the "Request information" slide-in for a part not listed. The visitor may change the model (B's carried interaction): the lit photo follows. | The only chapter off the grey, on purpose: the parts are the ones not shot on the grey (the contrast proves the rule). | 1.5 |
| 05 | 05 / Checkout | Trust: bag, delivery, payment, confirmed, with nothing hurried. | Back on grey. The checkout recording large in the content width (bag -> 2 Delivery, the FedEx / UPS choice -> 3 Payment, Stripe -> Order confirmed) and the phone checkout as a bare screen (radius, no device body) standing on the same foot line, both playing. Words left, small. | The confirmation screen shows the bought objects on their grey thumbnails: the ground reaches the receipt. | 1.5 |
| 06 | 06 / Phone | Ease: the same store in the hand. | INK. One bare phone screen (radius, no device body), large and centred (about 80% screen height). The signature at phone size: the screen opens as the cap alone on its grey, the phone PDP grows around it, then the phone journey plays (menu -> shop -> PDP -> add to bag). | The move at hand size. | 1.2 |
| 07 | 07 / Kit | Craft: Ferrari Sans, the four greys and the red. | Grey. Two "Aa" in Ferrari Sans (regular, bold), the palette from own.json as four plates (Grey 900, Red 600, Grey 050, Grey 500) plus #EDEDEF named as the ground, facts table with hairlines. | The ground is named as a colour of the kit. | 0.8 |
| 08 | Close | Exit. | INK. Next case name small on one line, "All work", footer on the same ground. | | 0.6 |

Page budget: about 11.6 screens at 1440 (the old page was 23). Every section's content sits in the vertical centre;
every frame stands on the same top and foot lines (measure 1280x720, 1366x768, 1440x900, 1512x860, 1728x1000, 1920x1080).
Grounds: the first run (00 to 03) is one continuous grey by intention, it IS the idea; then ink, grey, ink, grey, ink.
Words slide in from their side and leave the way they came, gone before the header line. Label to title at least --s-4,
block to neighbour at least --s-7, buttons on one line. Red appears only where the store or the object has it.

### Technique offers (Alex chooses; the build still takes the lightest method)
1. **GSAP Flip + ScrollTrigger** for 02: each object travels from its place in the still life to its measured tile rect
   in the shop still, as one continuous move. Serves "the ground breaks into the catalogue". Cost: GSAP is in the stack;
   tile rects must be measured from the shop capture at every width. Reduced motion: two stills one after the other
   (still life, then shop). Phone: nine objects into the store's two-column phone grid.
2. **Scroll-linked mask of the gutters** (CSS clip-path / mask on a white layer, scrubbed): the white gutters of the shop
   grid grow from 0 to their width, so the grey visibly splits into tiles. Serves the same clause. Cost: one mask
   per width, no library. Reduced motion: the final grid. Phone: the two-column gutters.

### Mobile (390), authored, not shrunk
- 00: the home still life fills the width; the phone home UI grows around it; case name below.
- 01: the corner and the beanie stacked, each 45% of the screen height.
- 02: ten objects (suspension corner, car cover; duffle, wallet, keyring; jacket, cap, beanie; Enzo 1:18, TASCHEN XL)
  as a tall still life, then into the store's two-column phone grid; pin 2 screens.
- 03: the duffle, then the phone PDP around it, then Add to bag (phone recording).
- 04: the phone finder recording, then the six on-car photos as a two-column grid, matching one lit.
- 05: phone checkout only (no desktop recording), full content width.
- 06 merges into 03 / 05 on the phone (the phone is already the device): drop 06 below 992.
- 07 kit stacked, 08 close. No horizontal scroll anywhere; nothing past innerWidth.

### Reduced motion
No pins, no moves. Each chapter shows its end state as one composed frame: 00 home still with the objects in place;
02 the still life, then the shop still under it; 03 the PDP still; recordings replaced by their posters (a composed hold
frame, not frame 0). Lenis not constructed.

## 6. Motion grammar (Ferrari, from the FPR lessons)
Stillness, fast attack, long damped settle. Fade and slide only; nudges 8 / 16 / 32 / 64 px; durations 400 / 600 / 1000 /
1600 ms; entering cubic-bezier(0, 0, .38, 1), leaving cubic-bezier(.62, 0, 1, 1). Marks (Cavallino, Scudetto) never
animated, never cropped, never a gimmick; no F-Lunga, no Ferrari Store lockup. No effects on video: straight cuts. No glow,
no light sweep, no scan, no shadow halos. Pin stop on every chapter. Lenis on.

## 7. Recordings and stills (method, length, holds)
Method: the existing recorder (Playwright, CDP virtual time, 33 ms per frame, the page's own Lenis / WAAPI stepped),
1920x1200 desktop and 780x1688 phone from 2x frames, H.264 High yuv420p, CRF 18-19, +faststart. Before each: hide prices,
"Placeholder prices", part number lines, promo slide; measure that nothing ends right of innerWidth; record one at a time;
pointer only around a click; every scroll on the page clock (0.7-1.4 s), snap off; run the frame-jump detector; the end
dissolves into the start.

| File | Page | Length | Holds |
|---|---|---|---|
| g-home (+ -m) | v3 home | 12 s loop | 3 s on the hero, scroll to departments, 2 s, back by dissolve |
| g-shop (+ -m) | v3 shop | 10 s | 2 s on All, chip Parts (reflow), 2 s, chip All, 2 s |
| g-pdp-duffle (+ -m) | v3 duffle PDP | 12 s | 2 s first screen, angles scroll, 1.5 s, Add to bag, drawer 3 s |
| g-finder (+ -m) | v3 home finder | 3 x 4 s segments | one per model (296, 12Cilindri, Purosangue), cut on the model change; the page plays the segment of the chosen model |
| g-request (+ -m) | slide-in | 6 s | form filled with demo input, 2 s hold, never "sent" |
| g-checkout (+ -m) | bag -> checkout -> confirmed | 22 s | 2.5 s on each step |
| g-phone-journey | phone | 20 s | menu 2 s, shop 2 s, PDP 3 s, bag 3 s |

Stills for the signature move: lossless WebP at 2x of v3 home, shop and duffle PDP, captured at each design width, with
the object area KNOCKED OUT to alpha (the object itself is placed as the product cut-out file underneath at the same
rect). The interface layer is the still; the recording takes over only once the interface has settled, inside the same
rect, cut on a frame where nothing moves.

## 8. The one technical risk: the grey
The whole idea depends on page grey = screen grey. Video is decoded differently by Chrome and Safari (limited range,
BT.601 vs 709): a recording's #EDEDEF may arrive as 236 236 238 or 238 238 240.
- Measure: draw each recording into a canvas in Chrome AND Safari and read the hero / tile grey. Set the page ground from
  the measured value per browser only if both agree within 1 level; otherwise:
- Fallback: the signature always runs on the lossless stills (exact #EDEDEF); the video takes over only inside a rect
  whose border is a white UI edge (the shop's white page, the PDP's white buy column), never on an open grey edge.
- Check the cut-out JPEGs too: their ground is exactly 237 237 239 (measured); the stills must be too.
Show nothing until this is measured at 1440 in both browsers.

## 9. Facts the page may print (AAN records only)
own.json: Client Cauley Ferrari of Detroit · Category Online store · Platform WooCommerce · Flow Shop · Product · Bag ·
Checkout · Typeface Ferrari Sans · Year 2026 · Status Approved for build · palette Grey 900 #181818, Red 600 #DA291C,
Grey 050 #F7F7F7, Grey 500 #8F8F8F. SOURCES.md: one ground #EDEDEF, one ratio 0.78, Ferrari's parts photos shifted onto it.
The store's copy: Four departments (Parts, Accessories, Apparel, Collectibles) with their own descriptions. Do not print
"25 products" as the store's range (it is a simulated launch catalogue); "four departments" is safe.
Credits: product photography © Ferrari S.p.A. (Ferrari Store, ferrari.com), one quiet line in 07.

## 10. Open items for Alex
1. Image rights: Ferrari Store / ferrari.com product photos in a public portfolio (SOURCES.md: re-check before live).
2. Which home version is the approved one (v1, v2 Featured, v3 Banner)? Plan assumes v3 (the only one with checkout).
3. The store's own kickers carry a red rule before the label (U28). Fix it in the store build before recording, or record as is?

---

# Round 2 (art director, 2026-12-28, after the critics' round)

Read live at 1440x900 and 390x844 (own Chrome, whole page, 14 and 13 screens) and the store's v3 home, shop and PDP.
Evidence (scratch, may be cleared): `/private/tmp/claude-501/s/021571233529/scratchpad/fgs2/` (sheet-d.jpg, sheet-m.jpg,
cand.jpg). Grigio stays as the kind. What failed was the execution of it: the store was shown as screenshots in white boxes,
so the grey never became the store, and every chapter used one scheme. Round 2 is rebuilt chapter by chapter from the idea,
not patched.

## R2.1 Governing sentence (sharpened)

**The store puts every Ferrari object on one grey, so the case page is that grey: the objects stand on it at their true
size, and the store is set live around them, in its own type and its own controls, never as a picture of a screen.**

It can be wrong in two places, and both are checked before Alex sees it: a framed screenshot on a grey chapter breaks it
(R2.5), and an object drawn at a size it does not have breaks it (R2.3).

## R2.2 The one large Ferrari moment

**`site/assets/img/mega/mega-parts.jpg`**, the store's own Parts department photograph (the store shows it in its mega
menu): a Ferrari in the dark, the bonnet open, the red cam covers with their Ferrari lettering, the Scudetto on the wing.
Full bleed, full screen, chapter 01, on ink, held. It is the only full-bleed image on the page; nothing else is full bleed.
- 1440: cover crop keeps the bottom (Scudetto whole, never cut) and loses the windscreen at the top. The store's words sit
  in the black on the right third (see 01). Measure contrast on the render.
- 390: a full-width 4:5 crop on the engine only (x from about 41% to 76% of the frame); the Scudetto is left out WHOLE,
  never cut through.
- No push, no zoom, no grain, no effect. It arrives with the scroll and holds.
- **Risk for Alex:** the file is 1600x1200 and its source is not in our records (the products SOURCES.md does not list the
  mega images). It is sharp at 1x, soft on a 2x screen. Before build: find the original on Ferrari's side at 2880 px or
  more and record its source. If none exists, ship it at 1600 and say so.
- Rejected for this moment: the SoHo boutique films (they were the old page's breaks), the Cauley drone films (a building,
  FPR's ground), the Leclerc / Hamilton replica image (people and sponsor logos), the other three mega photographs (one
  moment, not four).

## R2.3 The peak, 02 "All products": the store's filter, performed as a still life

**What is on screen.** One table: the store's cut-outs (`g-obj/*.webp`, alpha) standing on ONE floor line on the page's
#EDEDEF, overlapping front to back the way the store's own two hero photographs do (small things in front, tall things
behind), never in a grid. Around them, in the store's own live type and controls, the shop: the store's "ALL PRODUCTS"
title above, its department chips (All, Parts, Accessories, Apparel, Collectibles, set WITHOUT the counts: the catalogue is a
simulated launch set), and under each object its tile caption in the store's tile type (department in the store's red,
the name). No tile boxes, no white page: the grey is the shop.

**Honest scale, one rule for the whole peak.** One factor k (px per cm, from `objects.json` "cm" and the "obj" crop boxes),
the same in every state: at 1440x900 the tallest object (the polo, 70 cm) is 60% of the viewport height, so k = 0.60 x vh
/ 70 (about 7.7 px/cm). The jacket is 58%, the Taschen 36%, the cap and the 1:2 helmet 12% (they are both 14 cm: equal on
screen because they are equal in life; this is measured, not chosen). Any object that would be drawn under 64 px tall is
left off the table (studs, both small wallets, the Enzo 1:18 at 6 cm high): it stays in the store, not in the picture.
Nothing is enlarged to fill space. Each object keeps its own floor shadow from the store's photograph; if the alpha cut-outs
lost it, the shadow is extracted from the source JPEG on #EDEDEF and laid as a multiply layer. No CSS drop shadow.

**States (1440), in this order, each a full composition:**
| State | Objects on the table | Widest mass |
|---|---|---|
| A. The table, alone (silence after 01) | suspension corner, duffle, jacket, Taschen XL, helmet 1:2, cap | about 1210 px (content width), ~23% overlap |
| B. The store grows around A | same objects; "ALL PRODUCTS", the chips (All lit) and the captions arrive | same |
| C. Parts | suspension corner, battery conditioner | |
| D. Accessories | duffle, pillow bag, cap charm, keyring | |
| E. Collectibles | Taschen XL, 2001 yearbook, helmet 1:2 | |
| F. Apparel (hands over to 03) | jacket, polo, t-shirt, beanie, cap | about 1530 px raw, ~21% overlap |

**How it holds and changes, with no empty frames.** Pinned 2.2 screens. The scroll does NOT scrub objects in flight: each
state owns a stop (A 0.5, B 0.4, C to F 0.3 each), and crossing a stop TRIGGERS a timed change of 1.0 s: the leaving
objects sink below the floor line (clipped at the line, as if into the ground, 400 ms, leaving curve), the arriving ones
rise out of it (1000 ms, the entering curve), the two overlapping by 60%, so every frame of a change holds at least one full
mass. The chip lights at the start of the change (the store's own red fill). The captions swap with their objects. A click
on a chip moves the scroll to that state's stop, so the control and the page never part. Pin stop at every state.

**How the store grows from it.** A to B is the signature ("the ground holds"): nothing on the table moves; the store's title,
chips and captions arrive around it from the same grey (fade + 16 px, 400 ms attack, 1000 ms settle). F to 03 is the same
move again on one object: the jacket stays exactly where it stands, its four neighbours sink, the shop's words leave
upward, and the product page grows around the jacket (03).

**390, composed separately.** The table has two floor lines (two shelves, one above the other, both on screen), at most
three objects per shelf, one k for the whole peak at 390 (about 4.6 px/cm: the jacket about 313 px, 37% of 844).
A = jacket + suspension on the upper shelf, Taschen + duffle on the lower; each department state uses one or two shelves,
same 64 px floor (smaller objects off). Chips wrap onto two lines (no sideways scroll), captions under each object in the
store's phone tile type. Same stops, same timed changes. No object ever touches the screen's edge: 16 px air at least.

**Reduced motion.** No pin, no change: state B as one composed still (the table with the shop around it), then state F
as a second still under it. Not specks: the same k as the live page.

## R2.4 Chapter plan (every chapter a different kind)

| # | Label | Kind of composition | The one asset | Ground | Scroll |
|---|---|---|---|---|---|
| 00 | 00 / Store | **The live page, no frame.** The store's v3 hero set at the full viewport under our header, in the store's own markup and type: its white store bar (Genuine Store, New in, Parts, Accessories, Apparel, Collectibles, Sale), the black plate with "Cauley Ferrari of Detroit / GENUINE STORE", its line and its two buttons, and on the right the store's own hero still life (duffle, Enzo 1:18, cap) on the grey. The case name, client and year as one quiet line at the foot. On scroll the store leaves (bar up, plate out to the left, its words first) and the three objects stay where they were, alone on the page's grey; the case facts arrive where the plate was. The first screen is the work; the second is the idea. | `hero-store-2400.jpg` laid on the page ground (its grey is exactly #EDEDEF, measured) | grey | 1.3 |
| 01 | 01 / Departments | **Full-bleed photograph, held.** Ferrari's car in the dark; on the black right third the store's four department names in the store's mega-menu type, Parts lit, the rest muted; our label and one line small at the foot. | `mega/mega-parts.jpg` (R2.2) | ink | 1.2 |
| 02 | 02 / All products | **PEAK. One table, the store's filter performed** (R2.3). | the 18 cut-outs + `objects.json` | grey | 2.2 |
| 03 | 03 / Product | **One object, its page set live around it.** The jacket where 02 left it (58% vh, left of centre); the store's PDP buy column set live on the right on our grey (department in red, name, In stock, Add to bag, Request information, the hairline facts rows; no price line, no "Placeholder"). At the hold Add to bag presses itself and the store's own bag drawer slides in from the right edge (the store's white, a live component, the only white surface on a grey chapter), holds 0.3 screen, closes. | `jacket.webp` + the store's PDP and drawer markup | grey | 1.2 |
| 04 | 04 / Shop by model | **Half-bleed split.** Right: the on-car part photograph from the section's top to its foot and off the right edge (the six fitted-on-car photos, one at a time, at or below their native 1000 px height). Left, in the content column: our title, the store's own model chips (296 GTB, SF90 Stradale, 12Cilindri, 296 GTS, Roma / Amalfi, F8 Tributo), under them the part's name in the store's tile type and one line. The scroll steps through the six (0.2 screen each, crossfade 600 ms, no wipe); a click on a chip moves the scroll to it. | `site/assets/img/products/part-*.jpg` (six) | ink | 1.4 |
| 05 | 05 / Checkout | **Screens without an edge.** The ground turns to the store's own white (#FFFFFF), so the desktop checkout recording sits in the content width with NO frame, NO radius, NO hairline: its white is the page. The phone checkout as a bare screen (radius, one hairline) on the same foot line, both playing. Words above, small. | `g-checkout.mp4` + `g-checkout-m.mp4` | white (light) | 1.2 |
| 06 | 06 / Phone | **One screen in the centre.** One bare phone screen (radius, no device body) at 82% of the viewport height, centred, playing the phone journey (menu, shop, product, Add to bag). Label and one line at the lower left, nothing else. | `g-journey.mp4` | ink | 1.0 |
| 07 | 07 / Kit | **Specimen.** One very large "Aa" in Ferrari Sans (regular and bold as one pair), the four palette plates from own.json, and the page ground named as the fifth colour by being the section itself: the label "The ground, #EDEDEF" sits on the open grey, not on a plate. Facts table with hairlines. Credit line. | own.json palette + Ferrari Sans | grey | 0.8 |
| 08 | Close | Next case name small on one line, "All work", the footer on the same ink. Section height = its content + footer, no min-height. | | ink | 0.5 |

Page about 10.8 screens at 1440 (round 1: 13.3). Grounds: grey 1.3, ink 1.2, grey 3.4 (02 + 03, one continuous table:
the jacket links them), ink 1.4, white 1.2, ink 1.0, grey 0.8, ink 0.5. The longest grey run is 3.4 screens (was 6.7),
and inside it the composition changes kind (table, then one object).
Kept from the floor rules: every section's content in the vertical centre, ONE FRAME (every chapter's content box on the
same left, right, top and foot lines at 1280x720, 1366x768, 1440x900, 1512x860, 1728x1000, 1920x1080); words slide in from
their side and leave the way they came, gone before the header line; label to title at least --s-4, block to neighbour at
least --s-7; buttons on one line; Lenis on; pin stop on every chapter; red only from the objects, the photographs and the
store's own controls; no glow, no beige, no dash before a label.

## R2.5 How the store stops being a white box on grey

1. **No screenshot or recording on a grey chapter. Ever.** On grey the store appears only as its live components (hero,
   store bar, chips, tile captions, PDP buy column, bag drawer), built from the store's own markup and `store.css`
   (same-origin copy in `site/`), scoped so it cannot touch the AAN DS, sitting directly on our #EDEDEF. There is no edge
   because there is no picture.
2. **Recordings live only where the ground matches them**: on white (05, the store's own page colour, so the recording has
   no edge) or on ink (06, a bare phone screen, where a lit screen on ink reads as a screen, not a box).
3. **The store's zone keeps the store's type exactly** (its uppercase, its tracking, its red); our words keep the DS
   (Archivo, sentence case, no tracking). The store's red rule before its kickers (U28) is removed from every live
   component and every recording.
4. Grey and white are measured on the render in Chrome and Safari before showing: page grey = hero image grey = cut-out
   ground (237 237 239); recording white = page white within 1 level, otherwise the recording gets a white UI edge inside
   its rect (round 1 §8 fallback).

## R2.6 Headline rules and copy drafts

- No two headlines share a shape. Gone: the two-line "black line + grey line" formula and the "X. Y." pair. Some chapters
  have no headline of ours at all: in 01 and 02 the store's own words (its department names, its "ALL PRODUCTS") are the
  headline; ours is the label.
- AAN's plain words, facts only from own.json, SOURCES.md and the store's own copy. One H1 (00). A long headline gets fewer
  words, never smaller type.
- Drafts for Alex (mark **[DRAFT]**, he may cut or change any):
  - 00 H1: "Ferrari Genuine Store". Line: [DRAFT] "An online store for Ferrari Genuine parts, accessories, apparel and
    collectibles, built for Cauley Ferrari of Detroit."
  - 01 line: [DRAFT] "The store opens each department on its own photograph." (Only once the photograph's source is
    recorded may it say "Ferrari's own".)
  - 02 line (under the label, small): [DRAFT] "Every product photograph in the store stands on the same grey, Ferrari's
    parts included."
  - 03 title: [DRAFT] "The bag opens beside the jacket." 
  - 04 title: the store's own words, "Shop by model". Line: [DRAFT] "Every part names the model it fits. A part not listed
    goes to the Cauley parts team as a request."
  - 05 title: [DRAFT] "Guest checkout in four steps". Line: [DRAFT] "Bag, delivery, payment, confirmation. FedEx or UPS,
    across the United States, Alaska and Hawaii included."
  - 06 line: [DRAFT] "On a phone, Add to bag stays at the thumb."
  - 07: label "07 / Kit" only, no headline.

## R2.7 Mobile (390), composed separately, opening on the work

- 00: the store's phone hero live under our header, as the store sets it: the store bar, the grey still life (duffle, Enzo,
  cap) full width, the black plate with GENUINE STORE and "Shop by model" under it. The case line follows below the
  plate. Then the plate scrolls away and the three objects stay (the same move, on the phone).
- 01: the 4:5 engine crop full width (R2.2), the store's department names under it on ink, Parts lit.
- 02: two shelves (R2.3), pinned.
- 03: the jacket on its shelf, the store's phone PDP below it; Add to bag in the store's phone bar at the foot of the screen;
  the store's phone bag sheet rises. Nothing hidden under our header.
- 04: one part photo at a time, full width, 4:5, native size (780 px source at 390 = 2x); the model chips wrap above it;
  the name and line below. No row of small dark photos.
- 05: the phone checkout only, as a bare screen at the content width, on white. The desktop recording is not shown.
- 06: dropped below 992 (the whole page is already on a phone, and 05 is a phone recording).
- 07: kit in at most 900 px: "Aa" pair on one line, plates two per row, facts as two columns.
- 08: no dead tail: the close is its content + footer.
- Measure: nothing ends right of innerWidth; no recording with cut rows (record at the phone width, check every frame).

## R2.8 Technique offers (Alex chooses; the build takes the lightest method)

1. **Stop-triggered states for 02** (GSAP timeline per state, ScrollTrigger only to know which stop is current; no scrub):
   serves "the objects stand on it at their true size". Cost: a layout table per state per width, computed from
   objects.json (k, crop boxes, overlaps), measured in the browser. Reduced motion: two stills (B, F). Phone: two shelves.
2. **The store's components set live on our ground** (its markup + scoped `store.css`): serves "set live around them, in its
   own type and its own controls". Cost: scoping (a wrapper class or a shadow root), Ferrari Sans already loaded, every
   price and placeholder line removed at source. Reduced motion: the final state of each component. Phone: the store's own
   phone breakpoints.

## R2.9 Killed from round 1 (by name; remove the code and the unused media)

- 00: the framed home stack (`g-home-ui.webp`, `g-home-still.webp`, `g-home.mp4`, `-m` versions) and the uppercase
  "FERRARI GENUINE STORE" facts column beside it.
- 01: "One grey. Every photograph." and the suspension + beanie diptych (the beanie is no longer the largest mass anywhere).
- 02: the sparse 3x6 shelf grid, the 14 dimmed items, the four objects flying into tiles, the framed shop still and
  recording (`g-shop-*`), every mid-flight frame of that move.
- 03: the framed PDP still and recording (`g-pdp-*`), the 1 px seam, the jacket at 43%.
- 04: the framed Parts recording on ink, the row of six small photos dimmed to 40%.
- 05: checkout on grey (the white box on grey).
- 06: the small cap card and "One hand. The same store."
- 07: "Ferrari Sans, four colours, one ground." and the ground as a sixth plate.
- Everywhere: the `.fg-st` two-span headline (black + grey), the ~270 px dead tail before Next case, the old rec-*
  recordings below today's bar (2026-12-21, keep only what R2.4 names).
- Kept: the g-obj cut-outs and objects.json, the measured greys, red only from the objects and the store's controls, no
  glow, no beige.

## R2.10 Budgets

- Page about 10.8 screens at 1440, 1 full-bleed image, 3 recordings (g-checkout 1.8 MB, g-checkout-m 1.2 MB, g-journey
  0.6 MB), hero-store and mega-parts as WebP (each at most 400 KB at 1440), cut-outs lazy after 01. Page media at most 8 MB.
- LCP: 00's hero image, at most 2.0 s on the local server, 2.5 s on 4G throttling.
- Largest asset: mega-parts (until a larger original is found).

## R2.11 Open items for Alex

1. The mega-parts photograph: its source is not recorded and it is 1600 px wide (soft at 2x). Find the original or accept.
2. The copy drafts in R2.6.
3. 03 is the jacket again (it was round 1's object): it is the object the peak hands over (Apparel, the tallest, in stock,
   Add to bag works). The alternative is to end the peak on Collectibles and give 03 the Taschen XL, at 36% of the screen
   height, which is too small for a product chapter at honest scale.

# Round 3 (Alex 5/10, 2026-12-29; art director)

Read live in Playwright Chromium at 1440 and 390 (Lenis scrolled), against store.ferrari.com and the store copy
(`media/case/ferrari-genuine-store/site/v3`). Everything else on the page stays as built. No code in this round's plan.

## R3.1 02 All products: same idea, clean delivery

Alex: "the idea with the products is fine, the delivery not so much". What reads as dirty, measured:
two chips lit at once (Parts + Accessories, Apparel + Collectibles), which the store never does; objects
touching and overlapping into a pile; the row 200-330 px tall on a 900 px screen, pushed into the left half with the
right half empty; the row's centre moves between states; captions in red capitals, names wrapping to four lines in
columns of different widths; the label line and the small intro text above "ALL PRODUCTS" say the same thing twice.

The bar, from store.ferrari.com: one object per place, equal air around each, all on one foot line, a name in
sentence case under it, nothing else. Decisions:

- **One department at a time**, as the store's chips work (single select): All, Parts, Accessories, Apparel,
  Collectibles. Five stops, one lit chip per stop. The headline is the store's own title of what is shown (All products,
  then the department name), so the chip and the title always agree.
- **At most four objects per stop.** All = one per department (suspension, duffle, jacket, Taschen, as now). Each
  department its four best by silhouette, never a small item beside a tall one (cap charm, keyring and battery are out of
  this chapter).
- **Scale:** one scale per stop (true relative size inside the stop), the tallest object 56-60% of the screen height
  (about 520 px at 1440x900). The row is centred on the content column and its centre never moves between stops.
- **Air:** objects never touch. Equal gaps between bounding boxes, at least `--s-8`, the same in every stop.
- **Floor and shadows:** no floor line, no reflection. One soft contact shadow under each object, the same softness and
  depth for all (re-cut the g-obj shadows so the baked ones do not differ). The grey stays the measured store grey.
- **Captions:** one line per object, name only, sentence case, the store's tile type at 14 px, `--tx-muted` on grey,
  left edge on the object's left edge, max two lines, never wider than its object. The category line goes (the lit chip
  already says it); only the All stop keeps it, muted, not red. Red is the lit chip and the objects, nothing else.
- **Chips:** the store's own chips with their counts, on the headline's baseline, right edge on the content edge.
- **Change motion:** a pin stop per department (about 70vh each, no scrub). On the step: the outgoing row fades and sinks
  8 px in 0.25 s together; the new row rises 12 px with a fast attack and a long damped settle (0.9 s), 60 ms stagger
  left to right. Nothing slides sideways, nothing re-lays out mid-air. Reduced motion: the All stop and the Parts stop as
  two stills.
- **Removed:** the intro sentence over the headline (the label stays "02 / All products"), the red capitals, the
  overlaps, the second lit chip, the empty half of the screen.
- **Phone:** the same stops, two objects per stop (the store's two-column tile grid at its own scale), chips scroll
  sideways in one row instead of wrapping to two.

## R3.2 04: "Shop by model" is not a store feature. Replaced by the Parts desk

Checked: v3 has no Shop by model. Its home says so in source ("2 Featured (v3: banner slider, replaces Shop by model)");
the Model filter was taken out of Refine (v3 Refine = Department, Availability, Highlights); what is left is a dead
`#shop-by-model` hero button and a `href="#"` menu item (a fix for the store itself, flagged in R3.5). The chips
296 GTB / SF90 Stradale / ... in our 04 imitate a filter the store does not have: they go.

What the store really has, in the same spirit (a part found for the visitor's car):
1. every part names the car it fits, on its tile and in its name ("For 296 GTB", "For 12Cilindri", 9 tiles in shop.html);
2. the **Parts desk**: "Looking for a part that is not listed? The Cauley parts team can check availability for your
   model. Send a request with the model, year and the part you need." with the button "Request a part";
3. the store's request dialog opening on the type "Find a part" (Information / Backorder / Find a part).

04 becomes **"04 / Parts desk"**, title in the store's own words: "Looking for a part that is not listed?". Shot: the
six part photographs keep their current run (one at a time, large, the store's fit line under each: "For 296 GTB" etc.),
no model chips; at the end of the run the store's own request dialog rises over the last photograph with "Find a part"
selected (the store's component, scoped, fields empty, no consent "TBC" line and no "Mockup: nothing was sent" line).
The line under the title, AAN's words: [DRAFT] "Every part names the car it fits. A part that is not listed is one
request to the Cauley parts team." Phone: one photograph, its fit line, then the dialog full screen under our header.

**Hero button (html line 93):** "Shop by model" becomes the store's own "Request a part", pointing to `#ch-04`.
"Browse the store" stays.

## R3.3 03 Your bag on the phone

At 390 now: the bag opens BEFORE the product it belongs to (the sheet comes, then "Add to bag opens the bag."), and it
is a white sheet with one line in the top 200 px and 400 px of empty white before Checkout. No store bar, no product
page behind it: it reads as a blank form.

A strong phone bag here is the store's own v3 drawer, full height, in the store's own order:
- the store's phone product page first (jacket, name, the sticky Add to bag at the thumb), held;
- the tap, then the drawer rises from the foot to the line under our header (fast attack, long settle, 0.5 s), the
  product page dimmed behind it by the store's own scrim, so it is clearly a drawer over a page;
- inside, as the store fills it: "Your bag (3)", the status "Added to your bag: Quilted Hooded Down Jacket", three lines
  (the jacket on top, then the cap and the keyring the store's bag already holds, v3's seed), each with its photo,
  category, name, quantity and Remove; the list fills the height, no empty white;
- the foot pinned at the thumb: Checkout and View bag. The Subtotal row and the "Placeholder prices" note are removed at
  source (no placeholder prices on a case page);
- held one screen, then it closes back down and 04 comes.
Desktop 03 stays as it is.

## R3.4 Floors kept

AAN's and the store's own words only; no glow; no dashes before labels; no tracking (the red capitals go anyway);
Ferrari marks never stretched or animated; type roles, controls and spacing from `fx/tokens.css`; header and footer
as on every page.

## R3.5 For Alex

1. The store itself (v3) still shows "Shop by model" in its hero (dead anchor) and in its menu (`href="#"`). Fix it on
   the store: the hero button to "Request a part", the menu item removed.
2. The 04 line [DRAFT] in R3.2.
