# Art. Lebedev Studio web portfolio: live study (2026-12-29)

Studied live in Playwright Chromium at 1440x900 and 390x844 (mobile UA): the index
https://www.artlebedev.ru/web/ and six case pages, picked to differ:

| key | page | kind |
|---|---|---|
| kresty | /kresty/site/ | public space, light, giant brand type, many sections |
| raketa | /raketa/site/ | watch factory, white page, framed recordings + product objects |
| kerranova | /kerranova/ | ceramic tile brand, warm ground, chapter heads, materials as objects |
| start | /start/site/ | online cinema, dark, many screens, mobile + TV |
| rgkaero | /rgk-aero/ | airport, brand-blue ground, illustration and parallax landscape |
| sestroretsk | /sestroretsky-kurort/site/ | resort, the short "old" format: one film + text column |

Captures (full length at both widths, first screen, hover, contact sheet):
`/private/tmp/claude-501/s/021571233529/scratchpad/alebedev/` (`contact-sheet.jpg`, `<key>-1440.png`,
`<key>-390.png`, `ov/` overview strips). Scratchpad, not durable.
Measured data (fonts, sizes, media boxes, motion probe) in `data.json` there.

---

## 1. The index

- **One title, one count, four filters.** "Сайты от А до Я" in their serif at ~50 px, "1265 работ" in italic
  below, four category links with counts in small grey figures. That is the whole header. No intro text.
- **A mosaic, not a grid.** Tiles of three sizes on a 12 px gutter, full width: two halves (702x527), a half +
  two quarters (347x520), and now and then one full-width tile (1447x724) that carries a short paragraph.
  The rhythm changes row to row, so the list never reads as a template.
- **Each tile is a poster, not a screenshot.** The cover is an art-directed key visual of the project (logo on
  brand colour, a product object, a mood film), about half of them short muted video loops. It is almost never
  a browser screenshot of the site. The site is shown inside the case, the tile only sells the mood.
- **Title on a colour fade.** The project's own colour runs up from the tile's foot as a gradient, and the title
  sits on it in small white text ("Сайт компании «...»") with a like count. No category label, no year.
- **Hover does almost nothing**: cursor, a colour change on text. No zoom, no lift. Videos play when on screen.
- **Infinite feed**: scrolling loads more (the page grew past 56 000 px).
- **390**: one column, every tile full width, same order, the halves become full tiles; filters fold into two
  drop-downs ("Сайты", "Все теги").

## 2. The case page, top to bottom

Every case uses the same frame and a free middle.

**Frame (identical on every case)**
1. Studio header, then a breadcrumb row ("Сайты / Ракета").
2. **Sibling tabs** for the client's other projects with the studio: "Айдентика / Уличные фонари / **Сайт** /
   Навигация" or "Видеоролик / **Сайт**". The site is shown as one part of a whole relationship.
3. A right-edge rail (likes, share, stats). Fixed.
4. End: **credits row** (art director, designer, modeller... as small label/value pairs) + "Дата выпуска"
   + "Сделано за 92 дня" in italic, on the right with a short red bar.
5. **"Еще"**: a small grid of other works under three or four topic tags (Интерьеры, Торговля, Санкт-Петербург...),
   scaled up from 0.9 as it arrives.
6. **"Далее"**: the next item in the studio's feed (any discipline), its name in the serif and a two-line
   description. Then the footer. The next case is offered quietly, small and centred.

**The middle (free per project)**
- **Opening**: either the brand's own film full width under the header (Kresty light rays, Raketa red grid,
  Kerranova tile fan), or a title-led cover (Start: logo + huge title in the client's display face + paragraph).
  The H1 is set **in the client's typeface** when the cover is the client's (Start 86 px wide grotesque,
  Kerranova 84 px Sirius, Kresty in their brand serif), or in the studio's serif when plain (Sestroretsk 48 px).
- **Rhythm = one short paragraph, one large picture, repeat.** 9 to 20 beats per case. The paragraph is
  centred, ~880 px measure, 21 px (Kerranova 28 px), 2 to 4 lines, plain sentences that say *what this part
  does and why* ("Карточка с технической информацией вписывается в модульную сетку и напоминает чертежи").
  Whole case = 250 to 550 words. No headings in most cases; Kerranova alone adds chapter heads
  ("Главная / Каталог / Карточка товара / Готовые решения") at 50 px.
- **How the site is shown**, mixed freely inside one case:
  - **Framed recordings**: a 1200 px (Raketa, Start) or 1354 px (Kresty) browser window, thin top bar with
    the domain, soft shadow, rounded corners. Video plays only while on screen and pauses off screen.
  - **Long captures**: a whole page as one tall image in the same frame (Kresty: four 1354x1800-2070 strips
    back to back; Start: 1192x3842 home; Raketa: none). No scroll-scrub, you just scroll past it.
  - **The site's parts as objects off the screen**: the product taken out of the UI and set as an object on
    the page ground: watch parts exploded across the whole width, a watch on its own backdrop, ceramic
    samples as 3D blocks, tile planes fanned, 3D map isometrics, genre icons tumbling, cards scattered.
    This is the single most characteristic move: **the case shows the thing the site sells, staged by the
    studio, between the screens**.
  - **Mobile**: one row of 3 to 4 phone screens side by side, bezel-less or with a hairline, at real phone
    proportions (Raketa, Start). Not in device mock-ups. Never a tablet.
  - **Diagrams and drawings**: technical drawing (Raketa), parking scheme (RGK), floor plans (Kresty) at
    full width as illustrations, not as UI.
- **Backgrounds**: each case takes the client's ground and keeps it for long runs (Start ink #0e050c the whole
  way, RGK brand blue, Kerranova warm beige with long charcoal chapters, Raketa white with one black
  chapter for the mechanism). Colour changes are full-width bands, hard edges, few per page.
- **Sizes**: everything centres on ~1200 px; objects and films may go full bleed (1440). Hard edges between
  bands, generous vertical air (150 to 250 px between beats), no cards, no boxes around text.
- **Typography**: two voices. The studio's own (ALS Artemius Sans/Serif) for all captions and frame; the
  client's display face only for the H1 and inside the work. Text is never large except the H1 and one
  brand-type moment (Kresty's giant "КРЕСТЫ" sliding across the screen; Kresty's statement paragraph at ~40 px).
- **390**: the same sequence in one column; captions left-aligned, ~17 px; desktop screens and captures are
  simply scaled to the column width (no separate phone recordings), objects scaled too. The phone page is
  a faithful, smaller copy, nothing removed.

## 3. Motion

- **No pinned sections, no sticky stops, no smooth-scroll library.** The browser's own scroll. Only the studio
  header and the side rail are fixed.
- **What moves is inside the pictures**: recordings play when on screen and pause when off it; cover films loop.
- **A few scroll-linked drifts per case, one idea each**: Kresty's giant brand name slides sideways with the
  scroll; Start's two wide strips slide in from opposite sides; RGK's background landscapes move slower than
  the page (vertical parallax ~300 to 400 px); Kerranova's tiles flip in a mosaic and a 3D book of tiles rocks
  on hover (with sound when hovered).
- **Text never animates.** Captions are there when you arrive: no word-by-word, no slide-in.
- **Index**: no hover motion, tiles static except their own videos.
- "Еще" block scales 0.9 -> 1 and fades in as it enters; tags lift 2 % on hover. That is all of the UI motion.

## 4. Why it feels different from our case pages

Ours (Prestige Marine C, Pagani "Il Taccuino", FPR G) are **directed films**: pinned stops, zoom-settle
entrances, words sliding in and out, a living world behind (sea, configurator car), one chapter per screen,
every transition authored. Lebedev's are **a printed book of the project read at the reader's own pace**:

- The reader owns the scroll. Nothing holds, nothing waits; you can skim a 30 000 px case in seconds or stop
  anywhere. Ours spend scroll on choreography; theirs spends it on more work.
- **Volume of evidence.** 10 to 25 large pictures per case, covering home, catalogue, product page,
  mobile, admin, even HR pages. Ours show 5 to 8 chapters and dramatise each.
- **The product as an object between screens.** They stage what the client sells (watch parts, tiles,
  rooms) in the studio's own hand; we stage the site (frames, devices, recordings on a world).
- **Text is a caption, not a headline.** One plain sentence per picture about a decision. Ours set titles,
  chips, kits and labels; theirs has almost no labels at all.
- **One frame for every case, the middle free.** Sibling tabs, credits, "made in N days", "Еще", "Далее" are
  the same everywhere and make 1265 cases feel like one archive. Ours are each a separate production with
  its own chrome and close.
- **The client's world is the ground, flat.** Long single-colour bands in the client's palette, hard edges,
  no gradients, no glow, no depth effects except one parallax idea.

## 5. Moves worth taking (and not)

**Take**
1. **Caption + large picture, repeated, no pins.** A case as a long sequence of beats: one 2 to 3 line plain
   sentence naming a decision, then the work large. Normal scroll (Lenis stays, per house rule), no pinned
   stops. This is the "view" itself and the strongest contrast with our other featured cases.
2. **The dealer's product staged between screens.** For a dealer: the cars (and their details) cut out and set
   on the page ground as objects, a line-up across the full width, a wheel or badge as a still life, a
   spec sheet drawn as a technical drawing. The site's inventory becomes the studio's artwork. Real car
   photos only (Page 05 rule).
3. **Long captures in one quiet browser frame**, several pages back to back (home, SRP, VDP), at the content
   width with a thin domain bar. Recordings in the same frame play only on screen. No device bodies.
4. **Phones as a bare row**: three or four phone screens side by side at one scale, one hairline each.
5. **The client's ground in long flat bands**: the dealer's own colours, few hard band changes per case,
   light/dark alternation from the client's palette (fits the Figma rule "chereduj s temnim fonom").
6. **H1 in the client's display face, everything else in ours**: two voices, no labels.
7. **One shared frame for every case-page ending**: credits (who did what), launch date, "built in N days"
   (only if AAN has the fact), then "More" by topic and a small "Next" with one line. Reusable for all six
   featured cases.
8. **One brand-type scroll moment per case at most**: the dealer's name giant, drifting sideways once
   (Kresty). One parallax idea, not more.

**Do not take**
- **Their index mosaic as is**: our portfolio is Pile 2, approved; a bento grid of posters would be a
  template look Alex rejected ("Calm", "level grid"). The poster-cover idea (key visual, not screenshot) can
  inform covers, not the layout.
- **Scaled desktop screens on the phone**: on 390 their captures become unreadable thumbnails. We author
  mobile separately (DNA rule, and our past notes).
- **Likes / share / stats rail, sibling tabs**: studio-archive furniture; AAN cases do not have sibling
  projects to tab, and the rail adds fixed chrome over the work.
- **Captions at ~21 px centred over every picture**: fine for Russian prose, but our DS caps type roles;
  use the DS read size and the content-width column.
- **Tile flip, rocking 3D book, hover sound**: product gimmicks specific to tiles; for cars they would read
  as "kak v detskom sadu" effects.
- **The cookie banner wording, red bar before the date**: the short red bar beside "Дата выпуска" is a rule
  near a label; banned here (U28).

**One-line read for the team**: a case page that reads like a catalogue of the work, not a film about it:
plain caption, big picture, the dealer's cars staged as objects between the screens, the reader's own scroll.
