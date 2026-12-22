# Ferrari Genuine Store — case page plan (art direction)

File to build: `portfolio/ferrari-genuine-store.html` (new page, hand-built, chrome from `_chrome_header.html` / `_chrome_footer.html`).
Directed 2026-12-21. Design DNA resolved from the canonical path `/Users/alex/Desktop/WORK/design_dna/TASTE.md`.
This file directs only. The designer builds; design-critic, spacing-critic and composition-color-critic review before Alex sees it.

---

## 0. THE BAR — "ne zabyvaj, eto FERRARI"

Every decision below is judged first against this, before any score.

1. **Ferrari's own digital work is the level.** Measured live on ferrari.com (Amalfi model page, 1440): ground `#181818` (exactly the store's Grey 900) alternating with long light blocks; one full-bleed photograph per screen, never boxed small; Ferrari Sans titles in capitals at modest size (36 px on a 1440 page), tight small body, a great deal of air; the red appears almost nowhere on the page (a control ring, one button). Slow pace: a picture holds a whole screen before anything else arrives.
2. **The sign-off test.** For every direction and every section: *would Ferrari's brand team sign this off?* If not, it is cut, whatever it scores.
3. **Real Ferrari / Cauley photography only, at its best:** full-bleed, sharp, never a thumbnail. No generated scenes, no stock, no drawn stand-ins.
4. **The marks are respected.** The Cavallino, the shield and the wordmark are never distorted, recoloured, cropped in half, tiled as a pattern or animated as a gimmick. In the building photographs the shield is either whole in frame or out of it; a crop that cuts the shield is rejected.
5. **No gimmick takes the stage** (the Prestige Marine boat lesson). Luxury here = calm, precise, expensive; every edge on a shared line.
6. **Ferrari style is the case's voice** (Alex, "ferrari style"). Inside the case: Ferrari's grounds (Grey 900 / Grey 050), its one red, its photography, Ferrari Sans for every headline and every word of the case. **AAN stays only in the chrome**: header, footer, chapter labels and rail, controls (from `fx/tokens.css`).

---

## 1. Creative director pass

### Brief, one paragraph
A portfolio case page for AAN's Ferrari Genuine Store: an online store for Ferrari Genuine parts, accessories, apparel and collectibles, built inside the Cauley Ferrari of Detroit site (WooCommerce; Shop · Product · Bag · Checkout; Ferrari Sans; 2026; approved for build). Audience: other Ferrari and luxury dealers deciding whether AAN can work at the brand's level, and Ferrari's own retail people looking over their shoulder. Constraint: facts only from `own.json` and the store's own words; no prices, no metrics, no slogans. Idea level: execution (one page), but it must read as a position.

### Insight
A Ferrari dealer wants to sell the Ferrari world online, but a dealer site makes everything look like a dealer, because the dealer's store is really its parts counter: an oil filter for a 12Cilindri and a glossy leather pillow bag live on the same shelf. **The store's achievement is that a front skid plate is presented with the same calm as a TASCHEN XL book.** That is what the case must show: one standard, from the part to the collectible, from the first screen to the order confirmation.

### Methods used
Structural (SIT, task unification: let the page's own structure be Ferrari's model-launch structure), collision (bisociation: Lebedev's tablet-in-a-scene × the real Cauley building), inversion (provocation: "the case has no red at all — except once").

### Directions (scored, weighted 0.25 / 0.20 / 0.20 / 0.15 / 0.10 / 0.10)

| | Direction | One sentence | Orig. | Fit | Emotion | Feas. | Scale | Simpl. | **Score** | Ferrari sign-off |
|---|---|---|---|---|---|---|---|---|---|---|
| **E** | **The store, presented like a Ferrari** | The case is laid out the way Ferrari launches a model: one subject per screen, full bleed, Grey 900 and Grey 050 in long blocks, Ferrari Sans, and the subject on every screen is the store itself. | 8 | 9.5 | 8 (pride, quiet) | 8.5 | 9 | 9 | **8.6** | Yes — it is their own grammar used with discipline |
| A | The building | Every page of the store is shown inside the real Cauley Ferrari of Detroit building: the tablet stands against its aluminium skin, its red soffit, its white showroom. | 8.5 | 8.5 | 8 | 7.5 | 7 | 8.5 | **8.1** | Yes, if the photographs lead and the device stays honest |
| C | Red once | A black-and-white case in which the red appears exactly once, at the moment "Add to bag" is pressed in the recording. | 8.5 | 8 | 8.5 (held breath, then release) | 8 | 6 | 9.5 | **8.2** | Yes — red as a decision is Ferrari's own rule |
| B | One shelf | The case as a level catalogue: every product cut-out at one scale on Grey 050, the four departments as four rows. | 4 | 7 | 4 | 9 | 6 | 8 | **5.8** | Doubtful: it repeats the store and reads as a template grid (rejected pattern, Portfolio "Calm") |
| D | Part number | The case as an engineering parts catalogue: exploded drawings, part numbers, drafting lines. | 7 | 5 | 5 | 6 | 5 | 6 | **5.8** | **No** — invented technical drawing over Ferrari products is a costume, not Ferrari |

**Losers, named.** **B** is killed: a level grid of cut-outs is the store re-shown smaller, and Alex has already rejected the template-like level grid. **D** is killed outright by the sign-off test: Ferrari would never draw fake blueprints over its own products, and it is a gimmick taking the stage.
**What the losers did better, carried across:** B's single scale for products survives in the kit (store tiles shown at one size); D's respect for the part number survives as the PDP's own "Part number" row, shown in the recording, never drawn by us.

**Why not a 9.** E risks pastiche of ferrari.com if it copies their components; it is held to their *grammar* (pace, grounds, scale, restraint), never their widgets. A alone is a photograph set with a tablet on top; C alone is one trick. Combined they close each other's gaps.

**Chosen: E, built with A's photography and C's red as its discipline.** Pre-mortem: it fails if (1) the tablet scenes read as cheap mock-ups (fix: real photographs at full bleed, a thin honest bezel, no fake reflections, no tilt-and-float), (2) the red ground at the peak reads as an effect (fix: it happens once, on the click, and stays still), (3) placeholder prices or "copy TBC" slip into a recording (fix: recording rules, §5).

---

## 2. Design Read

- **Deliverable / audience / family:** portfolio case page / dealers and Ferrari retail / automotive luxury, editorial case study.
- **Mandate:** INVENT (new page), inside the fixed AAN chrome and the v2 design system. Carried through untouched: AAN header and footer, whip page transition, Lenis, `fx/tokens.css` labels ("01 / Store", Archivo 14/500 sentence case), `--line-frame` / `--line-rule`, square AAN controls, 14 px floor, 44 px targets, no tracking.
- **Dialect:** none of the house dialects. Inside the case the style source is Ferrari's own (Bar, point 6); recorded as a project-direction yield (rank 3 over the dialect, §0).
- **Dimensionality role:** SUPPORT. Depth only from the photograph behind the device. No 3D, no WebGL, no tilted planes.

**Spent moves this page must not repeat** (from Prestige Marine and Czinger): live shader sea ground; the recording that opens huge and settles into its frame; words sliding in from the side word by word; alternating words | work columns chapter after chapter; the phone strip run sideways; the orbit slider; the tilted device desk (P4); brand plates. Also not repeated: the store's own hero composite (bag, cap, Enzo) as our hero.

---

## 3. Governing sentence, peak, signature move

**Governing sentence.** *We present Cauley's Genuine Store the way Ferrari presents a new car: one full-bleed subject per screen, in Ferrari's black, white and a single red, and the subject is always the store itself, running on a screen set into the real Cauley Ferrari building.*

Concept gate: it can be wrong (it forbids title screens, boxed galleries, multi-colour, invented scenes); the brand cannot be swapped out (Grey 900/050/Red 600, Ferrari Sans, the Cauley building); it decides the section skeleton (one subject per screen) and the ground of every section.

**Feeling curve.**
1. Hero — *arrival, recognition*: the Cauley building at sunset, and the store already running in front of it.
2. Store facts — *calm, assurance*: a Ferrari-style specification row on light ground.
3. Home — *breadth*: the whole home page, top to footer, at full size.
4. Departments — *desire*: the mega menu opening on the four departments, in the white showroom.
5. Find what fits — *being understood*: pick your car, the store narrows to your parts.
6. **Product, Add to bag — the peak: *held breath, then release*.** The click, and the room turns red.
7. Bag and checkout — *ease, trust*: the flow to the order confirmation, nothing in the way.
8. Parts desk — *service*: a part not listed is one request away.
9. Phone — *it is in your pocket too*.
10. Kit — *craft*: Ferrari Sans, the four colours, the store's own components.
11. Close — *exhale*: the building again, the light going.

**The peak:** chapter 06, Product. It takes the largest screen of the page (frame box at its maximum), the most scroll room (240svh), and the quiet before it (chapter 05 ends on light ground with nothing moving for its last 30svh).

**Signature move — "the red is spent once".** The whole case is Grey 900 and Grey 050. In the peak, the product page recording plays (Enzo 1:18, `+` on quantity, the cursor moves to ADD TO BAG and presses); **on the exact frame of the press, the page ground behind the frame cuts from Grey 900 to Red 600 `#DA291C`** — a cut, not a fade, synced to the film's `currentTime` (the press timestamp is measured from the recording and stored as data). The ground holds red until the chapter leaves; it never appears again on the page. No other red anywhere in the case's own layer (AAN's header LOGIN blue stays as it is: chrome).
- Reduced motion: the still is the PDP frame with the bag badge already showing, on the red ground.
- Mobile: the same cut, on the phone recording of the same press.
- Contrast: words on the red ground are `#F7F7F7` Ferrari Sans; measure on the render (white on `#DA291C` is about 4.6:1 — passes AA for normal text; keep every word ≥ 18 px there anyway).

**Technique offers (for Alex, not choices):**
1. Film-time sync of the ground cut (above). Cost: one `timeupdate`/`requestVideoFrameCallback` listener, a timestamp per film. Reduced-motion still: red ground, end frame. Mobile: same.
2. "The shutter": every tablet scene arrives with the photograph first, alone, for 20svh of scroll (Ferrari's pause), and only then the device rises from below the foot line into its place. Cost: CSS transforms on scroll. Reduced-motion still: photograph + device in place. Mobile: device already in place, photograph under it.

---

## 4. The frame system (binding for every section)

- **One frame box**, the same left, right, top and foot lines at any window size (Alex, "ONE FRAME", 2026-12-21). `--F` width = `min(1210px, 84vw, (100svh - var(--hdr) - 2 * var(--s-8)) * 1.6)`; `--FH` = `--F / 1.6`; centred horizontally; its vertical centre is the screen's vertical centre below the header.
- Desktop recordings (1440 × 900, ratio 1.6) fill the frame box exactly: bare screen, radius 10 px, 1 px `--line-rule` edge, no browser chrome, no laptop.
- **The tablet** (recorded landscape 1180 × 820) stands on the same top and foot lines: its outer bezel height = `--FH`, so it is narrower than `--F` and centred on the same axis. Bezel: Grey 900 body, 2.2 % of its width, radius 6 % of its height, a 1 px lighter edge. No reflection, no glare, no shadow beyond one soft contact shadow where it meets a surface in the photograph.
- **Phones** (recorded 390 × 844 at DPR 2, exported 480 × 1040 per the Prestige Marine size lesson) stand on the frame's foot line; their height = `--FH`.
- Words sit in the left margin column outside the frame only at ≥ 1680 px; below that they sit on the frame's foot line, under it, in one line of Ferrari Sans with the AAN label above. **Never boxes or cards for words.**
- Measure every section's edges before showing at 1280×720, 1366×768, 1440×900, 1512×860, 1728×1000, 1920×1080 and 390×844.

**Rail:** the AAN chapter rail (01 / 10 with square arrows) in the 72 px right margin outside the frame, as on Prestige Marine C. AAN chrome, not Ferrari.

---

## 5. Section plan

Every section: **PIN STOP** (it holds settled for at least 40 % of its run), content in the vertical centre, layers enter separately (photograph → device → words → label), and leave **straight up** in the same order with the photograph last. Ground blocks follow Ferrari's long alternation. Section lengths are the scroll budget.

| # | Label (AAN) | Ground | Work shown | Scroll |
|---|---|---|---|---|
| 00 | — (hero) | full-bleed Cauley film | tablet: Home recording | 200svh |
| 01 | 01 / Store | Grey 050 | facts row | 120svh |
| 02 | 02 / Home | Grey 900 | desktop: whole home, tall capture | 260svh |
| 03 | 03 / Departments | full-bleed showroom photo | tablet: mega menu | 180svh |
| 04 | 04 / Find what fits | Grey 050 | desktop: model finder | 180svh |
| 05 | 05 / Shop | full-bleed aluminium-skin photo | tablet: shop + filters | 180svh |
| 06 | 06 / Product | Grey 900 → **Red 600 on the click** | desktop: PDP, Add to bag | 240svh (peak) |
| 07 | 07 / Checkout | Grey 050 | desktop: bag → checkout → confirmed, phone beside | 220svh |
| 08 | 08 / Parts desk | full-bleed staircase photo | tablet: request a part | 160svh |
| 09 | 09 / Phone | Grey 900 | two phones | 180svh |
| 10 | 10 / Kit | Grey 050 | type, colour, components | 160svh |
| — | close | full-bleed Cauley drone film | next case, footer on the film | 120svh |

Page total about 2 200svh; payload target ≤ 24 MB of video, lazy (only the on-screen film plays); largest single file ≤ 4 MB; LCP ≤ 2.5 s on the hero poster.

### 00 Hero — the store, already running, at the building
- **Work:** tablet (landscape) playing `rec-home-tablet` (R1). First frame of the case = the store playing, never a title on empty ground.
- **Backdrop:** `CAULEY FERRARI/video/LOOP ABOUT.mp4` (1920×1080, 22 s, real Cauley footage at sunset: the building, the Ferrari lettering, the red car). Full bleed, under the AAN header. Darken nothing with a scrim; choose the loop's in/out where the lower third (lawn, plaza) stays darkest, and place words there. Loop seam: 12-frame crossfade.
- **1440:** tablet on the frame box's axis, its foot on the frame's foot line, its top under the building's lettering (the lettering and the shield stay whole and visible above it). Words on the foot line, left: "GENUINE STORE" Ferrari Sans Bold, capitals, `--t-h1` size; below it one line Ferrari Sans Regular 18 px: "Cauley Ferrari of Detroit". Label above it: "00 / Case".
- **390:** film full screen (portrait crop centred on the building's corner, shield whole), tablet replaced by the phone recording R9a at frame height 62svh, words at the foot in thumb-free space.
- **Motion:** on load, the film is already playing; the tablet rises 24 px and fades in (600 ms, ease-out), then the title, then the line. On scroll: holds 40 %, then the words leave up, the tablet leaves up faster, the film last.
- **One H1:** "Genuine Store".

### 01 Store — the facts row, Ferrari's specification block
- **Work:** no recording. This is Ferrari's spec row (as under every model hero on ferrari.com), set from `own.json` only.
- **1440:** Grey 050 ground. Left half: the own.json sentence as lede, Ferrari Sans Light 32 px, `#181818`: "An online store for Ferrari Genuine parts, accessories, apparel and collectibles, built inside the Cauley Ferrari site." Right half: the facts table on hairlines (`--line-rule` in dark): Client · Category · Platform · Flow · Typeface · Year · Status, values in Ferrari Sans Regular 18 px, keys in the AAN label role. Both halves on the frame box's top and foot lines.
- **390:** lede, then the table, single column.
- **Motion:** lede by line (not by word), table rows one after another, 60 ms apart. Leave straight up.

### 02 Home — the whole page at full size
- **Work:** R2, the home page as one tall capture travelling inside the frame box (the Prestige "tall frame" technique: window 1440×900, captured 1440 × full height, the strip moves inside a fixed frame driven by scroll), so the whole home is seen top to footer at real size.
- **Placeholder rule:** the home hero slider's "Promotion slot — copy TBC" slide must not appear: capture with slide 01 (Genuine Store) only; `.tile__price` hidden in "New in the store" (see §6). If after the parallel photo agent finishes any "Parts photo supplied by Cauley" tile remains, that tile is not shown — recapture after the photos land.
- **1440:** Grey 900 ground, frame box centred, words on the foot line under it, the store's own only: title "Four departments"; caption from the store: "Ferrari Genuine parts, accessories, apparel and collectibles from our showroom and parts department, shipped across the United States."
- **390:** R2m, the mobile home as a tall strip in a phone-height frame.
- **Motion:** frame arrives on the top line; pin; the strip travels the page at an even pace; frame leaves up.

### 03 Departments — tablet in the showroom
- **Work:** R3, mega menu: hover Parts → Accessories → Apparel → Collectibles; each panel opens with its own picture (`assets/img/mega/*`), 3 s each.
- **Backdrop:** `CAULEY FERRARI/IMAGES/Cauley-Ferrari-Detroit_011.jpg` — the real white showroom with the red counters (2500×1406). Full bleed. Tablet stands centred over the white floor area so the red counters frame it left and right.
- **1440:** photo alone for the first 20svh (the shutter), tablet rises into the frame box, title "Four departments" + label "03 / Departments" on the foot line, left, Ferrari Sans in `#181818` on the white floor (measure contrast on the render).
- **390:** portrait crop on the red counter and stair; tablet becomes the phone recording of the same menu (R3m, the store's mobile menu).
- **Note:** the red counters are photographed architecture, not our red; they do not break the "red once" rule because they are the photograph, not the page.

### 04 Find what fits — the model finder
- **Work:** R4, home "Find what fits your Ferrari": Model select → "Purosangue", Category → "Parts", Search → the shop filtered (4 items). Then the "By model" cards row.
- **1440:** Grey 050 ground, desktop frame. Title (store's own): "Find what fits". Caption (store's own heading): "Shop by model".
- **390:** phone R4m, the same selects as native sheets.
- **End of chapter:** the last 30svh nothing moves (the quiet before the peak), and chapter 05 follows; see order note below.

### 05 Shop — tablet on the building's skin
- **Work:** R5, `shop.html`: department chips (All 25 / Parts 10 / Accessories 6 / Apparel 5 / Collectibles 4) tapped in turn, "Filter" sheet opened, "Sort by: New in first".
- **Backdrop:** `Cauley-Ferrari-Detroit_008.jpg` (the curved aluminium panels against blue sky, shield whole at upper right) or `_006.jpg` (red soffit under aluminium). Choose 008 to keep the red out of the page before the peak. Tablet against the grey panels; the panel seams run behind it like a Ferrari body line.
- **1440 / 390:** as 03.
- **Order note:** 04 then 05 keeps light → photo → dark (peak). The silence before the peak is the last 30svh of 05.

### 06 Product — THE PEAK, the red is spent once
- **Work:** R6, `product-ferrari-enzo-model-in-1-18-scale.html`: page at rest 1.5 s, `+` once (quantity 2), cursor to ADD TO BAG, press → "Added to your bag. View bag" + badge count. Price row hidden (§6).
- **1440:** Grey 900 ground, frame box at its largest (the only section allowed `--F` up to 90vw within the height rule). Words under the frame: title from the store "Add to bag", line from the store's product facts ("Shipping: FedEx or UPS, live rates at checkout. Ships across the United States, including Alaska and Hawaii."). On the press frame: ground cuts to `#DA291C`. Words stay `#F7F7F7`.
- **390:** phone recording R6m of the same press; same cut.
- **Pin:** 240svh; the film plays once on arrival and holds its last frame; the red holds until the chapter leaves up. Scrolling back resets to Grey 900 and the film to its start.
- **Reduced motion:** last frame on red, still.

### 07 Checkout — the flow to the confirmation
- **Work:** R7 (desktop) `v3/bag.html` → Checkout → stepper Delivery (address fields filled at human pace; shipping method FedEx / UPS radios) → Payment (card fields, "Card payments processed by Stripe") → `v3/order-confirmed.html` "Your order is confirmed". All money hidden (§6).
- **1440:** Grey 050 ground. Desktop frame on the frame box; beside it, on the same foot line and overlapping the frame's right edge by 8 % only if it never covers an active field, R7m (the phone checkout). Title from the store: "Your order is confirmed". Label "07 / Checkout". Flow in the AAN label role: "Shop · Product · Bag · Checkout".
- **390:** phone only.

### 08 Parts desk — the part that is not listed
- **Work:** R8, home "Looking for a part that is not listed?" → "Request a part" → the request form filled (model, year, part), "Request sent".
- **Backdrop:** `Cauley-Ferrari-Detroit_012.jpg` (white stairwell with the red framed print; quiet, vertical) for 390; for 1440 `Cauley-Ferrari-Detroit_003.jpg` (dusk facade, window with the red car) cropped so the lettering is whole or out. Confirm with Alex which reads calmer — default 003.
- Title, store's own: "Looking for a part"; caption, store's own: "The Cauley parts team can check availability for your model. Send a request with the model, year and the part you need."

### 09 Phone — the store in the hand's size, without a hand
- **Work:** two phone recordings standing on the foot line, both playing: R9a (mobile home → menu → Parts), R9b (mobile product → Add to bag → bag drawer).
- **1440:** Grey 900 ground, two phones at `--FH` height, 64 px apart, centred. No tilt, no float. No invented title: label "09 / Phone" only, and the store's own "Shop by model" under the left phone, "Add to bag" under the right.
- **390:** one phone at a time, swipe/scroll changes it (no sideways strip).

### 10 Kit — Ferrari Sans, four colours, the store's parts
- **Work:** the type specimen set in the store's own WOFF2 (Light / Regular / Medium / Bold, "Aa" and the name), the palette as one frame of four bands (Grey 900, Red 600, Grey 050, Grey 500 with hex and RGB from own.json), and three real components rendered from the store CSS at one scale: a product tile, the stepper, the ADD TO BAG button.
- **1440:** Grey 050, one frame box split 1/3 type, 1/3 colour, 1/3 components; facts below a hairline.
- **Note:** the Red 600 band here is a specimen, not page ground; it is allowed.

### Close — the building, the light going
- `CAULEY FERRARI/video/Drone-panning-w-Freeze-1.mp4` (1920×1080, 15 s, real) full screen to its top, no gap; next case name small ("Next / Ferrari of Puerto Rico"), the AAN footer lies ON the film. Words `#F7F7F7`, no glow.

---

## 6. Recording list

Server: `http://127.0.0.1:8642/portfolio/media/case/ferrari-genuine-store/site/` (= `S/`). Chromium on the GPU (`--use-angle=metal` on the Mac, `--enable-gpu --ignore-gpu-blocklist`), **CDP virtual time** (`Emulation.setVirtualTimePolicy` pause / advance 33 ms per frame) because the store uses CSS transitions; pointer drawn as a transparent circle that clicks; scrollbar gutter hidden; 30 fps; H.264 High, yuv420p, `+faststart`; no playhead, no timecode.

**Injected CSS for every recording (truth rule):** hide `.tile__price`, `.pdp__price` and its "Placeholder price" label, `.ship__price`, `.sum__total`, `.sum__items` money cells, `.sum__ph`; hide the hero slider's promotion slide ("Promotion slot — copy TBC") and its 01/02 counter. Prices in the build are Ferrari Store reference prices, never Cauley's; they are not shown anywhere. Check each film frame by frame for any "TBC", "Placeholder" or "Parts photo supplied by Cauley" text before use.

| ID | URL | Viewport | Interaction | Length |
|---|---|---|---|---|
| R1 | `S/index.html` | 1180×820 (tablet landscape) | rest on hero 2 s, open "Genuine Store" mega menu briefly, scroll gently to "Four departments", back to top | 16 s loop, 12-frame crossfade |
| R2 | `S/index.html` | 1440×900 window, tall capture 1440×full height (`captureBeyondViewport`) | none (still capture, the strip travels in the page) | image, ~5 000 px |
| R2m | `S/index.html` | 390×844, mobile UA | tall capture | image |
| R3 | `S/index.html` | 1180×820 | hover Parts → Accessories → Apparel → Collectibles in the store sub-nav, 3 s each | 13 s loop |
| R3m | `S/index.html` | 390×844 | open menu, tap each department | 12 s |
| R4 | `S/index.html` (scrolled to #h-model) | 1440×900 | Model → Purosangue, Category → Parts, Search, land on filtered shop | 12 s |
| R4m | same | 390×844 | same | 12 s |
| R5 | `S/shop.html` | 1180×820 | tap All → Parts → Accessories → Apparel → Collectibles, open Filter, Sort by "New in first", close | 16 s |
| R6 | `S/product-ferrari-enzo-model-in-1-18-scale.html` | 1440×900 | 1.5 s rest, `+`, move to ADD TO BAG, press (record the press frame's timestamp to `own.json` films → `pressAt`), toast + badge, hold 2 s | 8 s, plays once |
| R6m | same | 390×844 | same | 8 s |
| R7 | `S/v3/bag.html` → `S/v3/checkout.html` → `S/v3/order-confirmed.html` | 1440×900 | bag 2 s → Checkout → fill delivery (typed at human pace) → FedEx → Continue to payment → card fields → place order → confirmed 2 s | 24 s |
| R7m | same | 390×844 | same | 24 s |
| R8 | `S/index.html#h-desk` | 1180×820 | Request a part → fill model, year, part → send → "Request sent" | 14 s |
| R9a | `S/index.html` | 390×844 | menu → Parts → by model → Purosangue | 12 s |
| R9b | `S/product-baseball-cap-with-metal-prancing-horse.html` (not the duffle: it is sold out) | 390×844 | scroll gallery, Add to bag, bag drawer | 12 s |

Which version of the store: the default `S/` (inside the Cauley site chrome) — the case's point is "built inside the Cauley Ferrari site". The standalone build is not shown. v3 is used only for bag / checkout / confirmed (the only build with those pages).

---

## 7. Tablet-insert scenes — what we take from Lebedev, and what not

Studied live: artemiilebedev.com/work/the-thirty7 (full scroll at 1440); armur and altitude seen as its "More work" tiles.
**Taken:** one device per scene, the device set into its own full-bleed world each time; worlds that change from scene to scene (brand ground, dark lit room, architecture); the device large, straight, readable; 50/50 diptychs used rarely.
**Not taken:** generated or rendered environments (hands from below, cables, stones) — we have no real photographs of them and Bar point 3 forbids inventing them; tilted reflective devices (Armur) — reads as product render, and tilted device planes are a spent Czinger move; tracked mono labels (AAN: no tracking); motion-blurred stills; device mock-up uniformity.

| Scene | Section | Real photograph (source) |
|---|---|---|
| Building at sunset, film | 00 | `/Users/alex/Desktop/WORK/FERRARI PROJECTS/CAULEY FERRARI/video/LOOP ABOUT.mp4` |
| White showroom, red counters | 03 | `.../CAULEY FERRARI/IMAGES/Cauley-Ferrari-Detroit_011.jpg` |
| Aluminium skin, shield whole | 05 | `.../CAULEY FERRARI/IMAGES/Cauley-Ferrari-Detroit_008.jpg` |
| Dusk facade, window with car | 08 (1440) | `.../CAULEY FERRARI/IMAGES/Cauley-Ferrari-Detroit_003.jpg` |
| White stairwell | 08 (390) | `.../CAULEY FERRARI/IMAGES/Cauley-Ferrari-Detroit_012.jpg` |
| Building, drone film | close | `.../CAULEY FERRARI/video/Drone-panning-w-Freeze-1.mp4` |

Held in reserve (real, all Cauley building): `_001` (dusk, wide), `_002` (dusk corner, people), `_009` (red soffit with light lines — a candidate ground for the peak's red if Alex wants a photograph there instead of flat Red 600; default stays flat red), `MichVP-Cauley-Ferrari-Exterior.jpg`.
**Not used:** the F40 detail and blue 488 Spider in the same folder (provenance unconfirmed); `_____MEDIA FERRARI 2025/____AAN FERRARI PAGE/ivaylo_*` (generated — banned); Ferrari press model images in `_MODELS LIST/______FROM FERRARI` (a car launch image would make the case about the car, not the store).
Export: AVIF + JPEG at 2400 / 1440 / 800 widths; films re-encoded 1920 and 1280 wide.

---

## 8. Type

- **Ferrari Sans** (from `site/assets/fonts`, loaded only inside the case, `font-display: swap`): every case headline (Bold, capitals, as Ferrari sets them, at `--t-h1` / `--t-h2` sizes; no tracking added — Alex: no letter-spacing), every lede and caption (Regular / Light), the kit specimen.
- **AAN (Big Shoulders / Archivo from `fx/tokens.css`)**: header, footer, chapter labels ("03 / Departments", Archivo 14/500 sentence case), rail, controls, next-case link.
- Nothing before a label: no dash, no rule, no red bar. Grep for `::before` on labels before showing.
- 14 px floor; captions 18 px on photographs.

---

## 9. What is NOT done

- No title screen on empty ground; no hero that is not the store playing.
- No red anywhere in the case's own layer except the one ground cut in 06 and the kit's colour band.
- No invented copy, metric, slogan, price, review or delivery promise. Every word is from `own.json` or the store's own pages.
- No placeholder ever on screen ("$0,000.00", "Placeholder price", "copy TBC", "Parts photo supplied by Cauley").
- No generated imagery, no fal spend, no stock, no drawn devices in fake scenes, no hands.
- No Cavallino or wordmark used as pattern, watermark, loader, cursor or animated object; no shield cropped.
- No tilted device planes, no floating/bobbing devices, no zoom-out-and-settle intro, no side-sliding word-by-word titles, no phone strip, no slider, no shader ground, no glow, no scrims, no ice cards, no pills from Prestige Marine.
- No stitched full-page screenshots (tall captures only of pages without pinned sections — the store has none).
- No playhead or timecode under any film. No sound.
- No second header: AAN chrome is the only chrome outside the recordings.

---

## 10. Creative mix (planning estimate)

Composition from Ferrari's model page grammar 40 · real Cauley photography 25 · the store's own recordings 30 · motion 5 (one signature cut, layer entrances). Resources considered: Lebedev tablet inserts (INSPIRATION), ferrari.com Amalfi page (INSPIRATION, grammar only), Prestige Marine tall-frame capture and recording pipeline (REUSED, AAN's own), Czinger P4 device scene (REJECTED for this page: spent), 21st.dev sliders (REJECTED).

## 11. Open for Alex (genuinely his call)

1. The peak's red: flat Red 600 (default) or the real red soffit photograph `_009` filling the screen on the click.
2. Section 08 backdrop at 1440: dusk facade `_003` (default) or the stairwell `_012`.
3. Vault pass: ferrari.com, Lebedev and Morningstar were opened live for this plan; the designer completes the live 1440/390 pass of the rating-3 entries most relevant here (rolls-roycemotorcars.com for video integration and pace, lapz.io for the large-type footer, morningstar.ventures for portfolio restraint) before the first build, and names what each gives.
