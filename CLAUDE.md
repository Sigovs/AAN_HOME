# All Auto Network (AAN) website — project rules

Static site, no build step. Edit `index.html` in each folder, then run `python make_v2.py`: it writes
`index_v2.html` / `index_v3.html` and rewrites the links between pages. Review build on GitHub Pages:
https://sigovs.github.io/AAN_HOME/ . Jarvis project #9.

## Before every push or deploy: is the site live?

The site is **live** when either is true:
- a `CNAME` file exists in the repo root (GitHub Pages writes it when a custom domain is connected);
- the Live URL of Jarvis project #9 is no longer on `sigovs.github.io`.

While it is a review build, nothing below is required. Once it is live, do these **before** the push,
without being asked, and say in the report that you did them:
1. **Self-hosted fonts.** Serve Big Shoulders (and any other Google Fonts) as WOFF2 from the repo.
   Remove every `fonts.googleapis.com` / `fonts.gstatic.com` link. (DNA-PRF-03)
2. **No third-party requests before consent.** Add a cookie-consent banner in the AAN tokens. Load
   nothing from another origin (analytics, embeds, fonts, maps) until the visitor agrees. (DNA-PRF-04)

**No pause buttons on autoplay clips.** Alex removed that rule for AAN on 2026-12-14. The studio rule
DNA-MOT-05 in Jarvis does not apply here. Reduced motion still stops all clips.

## Never commit

`3d/`, `fx/lights/`, `lab-lights.html`, `MOOD!!!!/`, `_checkpoints/`, `_screens-*/`, `.claude/`,
`.jarvis-report.json`, `jarvis/`. Add files by name, never `git add -A`. Push only when Alex says so.

## Feedback log

- **Copy**: AAN's own words only. No invented metrics or slogans. Comic sound words (TAP!, BAM!, PUFFF) are fine.
  A headline that is too long gets fewer words, never smaller type.
- **No dead frames**: motion starts at once. Trim slow starts out of clips. A loop never visibly stops.
  Seams close with a print-language transition.
- **Elegance over labels**: a loud number row was "kolhoz". Hints stay small. The kicker is an
  industrial plate with air around it, and the services strip opens full screen.
- **Kicker plate variants** stay as they are: number A/B/C (`?kick=`) and handle 1/2/3 (`?drop=`), default A + 1.
  Alex likes all of them (2026-12-14), so no choice is needed. Don't ask again, and don't remove the switches.
- **Bold and uneven**: panels overlap, tilt and sit at different heights. "Smelee."
- **Three versions**: v1/v2/v3 may differ in ground and scheme. Grounds on page 04: v1 paper `#efeadd`,
  v2 ink `#111113` with a soft blue/red glow, v3 night blue `#0c1627`. v2/v3 use the reverse logo.
  Choices go to Alex as three variants behind a switch.
- **Logos**: one primary and one reverse per version. The reverse is a real knocked-out file,
  never a grey filter.
- **Colour per service**: a colour already owned by another service page is not reused
  (green is 02's, so 01 v2 went violet).
- **Six services, six techniques**: 01–04 built (04 is the living comic). 05 is a Swiss grid, 06 liquid.
- **Clips**: actors are stacked-alpha H.264 joined in WebGL so Safari plays them transparent.
  Use `social-media-technology/tools/encode.sh`.
- **SEO game (02)**: you steer only with the pointer on the arcade screen. Off the screen, the car drives itself.
- **Page 05 (inventory lot)**: real car photos only, never drawn stand-ins; no white scan or light sweep over the lot
  ("imitation"); no rounded "soap-box" selection frames. Step 03 keeps the whole two-row lot as the table. A one-row
  version was tried live: it has its own charm but loses the mood; kept as an option, not now (Alex, 2026-12-14).
- **Login (2026-12-14)**: A (radar grid, wireframe 3D car, glitch type) "from 1990". C (form plate on the left,
  home garage photo on the right, F1 start-light gantry on the plate): idea 5/10, execution and result 2/10, removed. Split-screen form box + gadget = rejected.
  When a page fails, Alex wants a NEW page built from its own idea, not the old one remade from its parts
  ("ne peredelyvat' chto bylo, a sdelat' novyj"). D (the sentence) was the first built that way.
  D (giant type sentence "Welcome back, [name]", fields in the lines, ink ground, no image): 1/10, "weak", deleted.
  A quiet typographic page is not the level; the login must stand with the service pages.
  E (service-page layout, generated film of the home garage: the box opens, the car rolls out): idea 8/10, motion and
  video quality weak; E and B (pit lane) removed. Drive-away test of Porsche #5 on three models (F Kling, G Veo,
  H Seedance). What Alex likes in Kling (nothing else in that clip): at the start the car twitches and rocks a little as it pulls off, which makes the
  motion feel real. Keep that weight and suspension life in any final clip; a car that glides is fake.
  Kling also keeps the detail when the front wheel steers: tread face, rim, a light grey smear on the front tyre like chewing gum
  (rubber pick-up on the slick, or a generation artifact that reads as real). Alex likes that
  close-up detail; the final clip must hold it.
  Kling, third: as the car passes, its red tail lights glow on the asphalt behind it, a soft red reflection on the
  lane. Alex loves it; the final clip keeps the light the car throws on the ground (red behind, white ahead).
  What Alex likes in Veo: the moment the headlights come on and their saturation. Measured: they snap on in about
  0.15 s at 0.5 s into the clip, bright and full but held in the lamps; Seedance floods the frame white at once,
  Kling's barely read. The final clip: a crisp switch-on, rich light, no wash over the frame.
  NEVER (Alex, hard ban): Veo reshapes the car as the lights come on: a new lit bar appears in the bumper intake under
  the headlights and the intakes change shape. The car's body never changes in a clip; light comes only from lamps the
  car already has. Check the nose frame by frame before and after every switch-on.
  What Alex likes in Seedance: particles drifting in the headlight beams (dust, moths, damp night air) that make the
  light a volume in the air. The final clip keeps that, as long as the beam stays held and does not wash the frame.
  Idea (Alex): it is night, so smoke when the car revs and pulls away. Taken as: a short puff of exhaust vapour from
  the tailpipes on the throttle blip, lit red by the tail lights, drifting and thinning in the empty lane after the
  car has gone; a touch of rubber smoke only at the first bite. Not a burnout: the car stays visible.
  Announcement slot (live: an Elementor text widget holding one baked image, e.g. Holiday Hours): must stay, the
  baked red image is not wanted. Pit board (motorsport prop on a pole holding the notice) built on X: REJECTED as a
  repeat of C, a racing gadget dressing a box. No motorsport props as containers for UI (no gantry, no pit board, no
  flag). Messages vary (any holiday, news, outage), so no per-holiday art either.
  Second try, the notice as plain type in the left column between WELCOME BACK and SIGN IN (gold rule, date|status
  rows, folded note): 1/10, "srazu net". Text dropped into the form column is not the answer either.
  Repetition rule (planned for the worst case, since how often dealers see the login is unknown): the film never costs
  the dealer time. Box opens only on the first visit of the day, later visits start on the waiting loop; the
  drive-away is 1-1.5 s and runs while the system loads; the form never waits on the film. OPEN FACT: session length.
  What Alex likes most is the car driving OUT of the garage (it was in E, the Ferrari clip; none of F/G/H has it,
  they start with the car already on the lane). The final story keeps the exit from the box.
  Y Roof (2026-12-14): a live Three.js block model instead of generated film: boxes and pit lane as rough boxes after
  home-bg.jpg, GT3 R model in grey clay, night, wet ground with mirror reflections, fine rain, lightning all the time and
  every strike different, free camera ("Camera" in the bar) to pick the angle. Alex: "ahujenno!!!!". Built without fal.
  Y Roof (2026-12-15): default frame = Alex's pick (36 m up, 24° down, 37 mm, 88 m off the box); the sign-in column
  sits in the vertical centre and the notice card's top follows the headline's top. No sound on this page ("bez zvuka").
  The service car alternates roads AND directions (pit lane away from camera, main straight towards it) and throws
  spray in puddles. Full cycle: the car comes back and the MECHANICS PUSH IT BACK INTO THE BOX ("dazhe luchshe"),
  the door closes behind them, ~3 s later it opens again.
  Blender route (2026-12-15, files in 3d/y-roof/, Alex watches through the bridge in his open Blender): animatic v2
  approved. The 32 s choreography stays. Wide shot at start and end = ?orbit=0,1,4,46.41,45.37,88,36 (63.6 m, 45°,
  37 mm, 88 m). UPDATE (Alex, later the same day): NO crane-in, no close-up. ONE view for the whole loop (~60 m up,
  42 deg down, 37 mm, 88 m) with only a small breath; small details stay soft at that distance, realism goes into the
  far view. Seamless loop: every moving thing (camera breath, blinks, rain, mist, ripples, tracks) must close its loop. Keep it low-key night, never brighten the whole
  environment: "this is still a background for the Login page". Rain too heavy and streaky in the close-up: reduce.
  THE PUDDLES ARE A SIGNATURE ("luzhi prjam 1000000%", "i sirije pjatna"): fresh mirror puddles with crisp ragged
  edges, damp rings drying round them, lighter grainy dry patches between, raindrop rings in the water. Every version
  (browser or Blender) keeps this exact character; port it, never simplify it.
  NEVER put a Blender render on the website without Alex's explicit visual approval (2026-12-15: the V7 animatic
  was integrated as a "fallback" and had to be reverted at once). Animatics are internal previews. The live browser
  scene is the quality baseline; a render replaces it only when it matches or beats it AND Alex approves.
  AI dressing of the block-out loop (2026-12-15): Kling O3 video-to-video, 4 x 10 s segments with key frame A: 1/10
  ("takaja pojebenj"). Kling takes the reference image as the FIRST FRAME, not as a style. Segments that start
  differently from it come back undressed, and the one that took it copied its content and broke the story. The
  segments do not match each other. Never spend on a whole loop before one segment has proved the method in the wide
  frame.
  AI money is spent (2026-12-15): no paid generation until Alex brings it up. K Cockpit (2026-12-16, login/k_v2.html):
  the real AAN driver photo from the live site (aan-web-system-bg.jpg) behind the glass at night, all motion in a
  WebGL shader over it: rain beads, runners wiping the mist, passing headlights, and the engine starting by itself in
  a loop (crank, jolt, idle shiver, cut). Alex: "ideja vrode srabotala". Rules from him: the car never drives off (the
  photo is a standing car), nothing ever gets brighter, no reflections on the helmet, drops in proportion to the photo.
  Next: Alex may supply a new driver and an empty cabin as separate layers (back / driver / front) for body motion.
  EVERY login design keeps the sign-in column in the vertical centre with the notice card's top on the headline's
  top (Alex had to repeat it for both Cockpits, 2026-12-16). A new design inherits it from day one.
  Livery: follow the latest 991 with the green #5 plate (refs in MOOD!!!!/livery). UPDATE 2026-12-30: the home Porsche wears AAN's
  2008 livery after 3D AAN CAR/updated/unnamed.jpg (white, blue checker rear, AAN logo, black 5); partner logos ARE allowed (Alex).
  The aan08 livery painted in the shader by body coordinates (scene.js ?livery=aan08: blue by a diagonal, a checker of
  cells, decal PNGs projected from the side): "vse ochenj slabo i ploho" (Alex, 2026-12-30). A livery drawn by world
  coordinates cannot follow the panels: the checker stretches, the blue is pale baby blue, the logo grey and flat, the
  Manthey's black bonnet stripes and black wings stay. Not to be patched further; a livery is a real texture painted on
  the car's UV map (Blender), after the reference, and checked on the car from front, side and rear before showing.
- **Mobile (2026-12-16)**: the old phone layout "voobshe ne goditsja". Login first ("poka toljko login page"): one screen
  inside the scene (film fixed full screen, form at the foot in thumb reach), the notice folded as a strip under the
  header that opens as a bottom sheet, never a sheet over the form on arrival. The phone header and footer live in
  fx/mobile-chrome.css and WILL go to every page later; build them page-independent.
- **THE LOGIN IS COCKPIT 2 (the racer), decided** (Alex, 2026-12-17: "my zhe reshili chto eto ostavljaem, gonshchika").
  login/index*.html are redirects to k2*.html (make_v2.py writes them); Radar lives on as radar*.html. Never let a
  change (e.g. switching off the design list) leave the Login button on another design.
- **Login = Cockpit 2 with the expert review's fixes** (adopted 2026-12-17, "zameni nashu predydushchuju"): html[data-xp]
  on k2*.html turns them on (still frame in reduced motion, modal notice sheet, chin clamp on every path, no empty
  message slot, 44 px strip / lit dot on short phones, neutral frosted fields, true x, empty Login says what is missing).
- **RULE, header and footer identical on every page** (Alex, 2026-12-17: "header i footer u vsekh stranic odinakovyj"):
  same place and style on every page; no scrollbar anywhere (it shifted the menu 15 px on scrolling pages). Shared rules
  live in fx/mobile-chrome.css, loaded by every page.
- **RULE, page transitions** (Alex, 2026-12-17: "vse dolzhny s tjaguchkoj"): every move between pages of the new site is
  the whip stretch (services/services.css; the home page streaks itself away with fx/leave.js; fx/arrive.js marks arrivals
  from home). No redirect pages on any route (they drop the transition): login/index*.html and portfolio/index*.html are
  real pages. The retired 29-degree "cut" is not to come back.
- **RULE, phone header** (Alex, 2026-12-17, "PRAVILO"): the name "ALL AUTO NETWORK" folds away behind the AAN box
  only on a page that scrolls (taller than the screen and really scrolled). A one-screen page keeps the full logo.
- **Login hand-off (2026-12-17)**: the login went to the backend devs as handoff/login-2026-12-17/ (+ zip). Its links
  are TEMPORARY to the current live www.allautonetwork.com pages until the new site launches; field `username` (the live
  system's). Rebuild and republish the package if the login changes before launch; never link it to GitHub Pages.
- **Portfolio project panel (2026-12-17)**: a project opens ON the page, never a new page: 70 / 30, screens left ("Web Design /
  Desktop & Mobile", Behance), the case right (giant name, facts table with hairlines, steps on a gold line, palette plates).
  Card zoom in, the line draws itself. Alex: "me like it so far, budem dorabatyvat'". No circle nodes on lines. Facts only from
  the live project pages / AAN's own hand-offs; palettes sampled from the screens or from the project's tokens. AAN's own newest
  work (Ferrari of Puerto Rico, Ferrari Genuine Store) lives in C:\____WORK\FERRARI PROJECTS and leads the Ferrari Collection.
  Run kill-ai-slop (design_dna: node external/kill-ai-slop/scripts/scan.mjs <folder>) on new page work.
- **Portfolio versions (2026-12-17)**: Track 1/10, deleted. Pile 3 = Pile 2 with ONE sticky tab bar (Featured / All /
  categories) that swaps the list under it (Alex: the two filter rows were "ne user friendly") and featured cases tilted as
  if pulled off the heap. Calm (no heap, one straight lead screen, level
  grid): "fignja", deleted. A level, template-like grid is not the answer either. Later the same day Pile 3 was deleted too: Pile 2 is THE portfolio, no version switch.
- **Portfolio trimmed (2026-12-17, "uberi poka vse ostal'nye")**: Featured = Czinger, Ferrari of Puerto Rico, Ferrari Genuine
  Store, Prestige Marine, Vegas Auto Gallery, Pagani of Miami (this order). All = only the first two rows (Ferrari Las Vegas,
  Ferrari of Greenwich, Cauley Ferrari, High Rollers Hot Rods, Allegheny Trucks, Vegas Classic Muscle Cars, South Beach
  Classics, Porsche Exchange). Everything else deleted with its media; category lanes with no project are not shown.
- **Case films (2026-12-17)**: recorded frame by frame from AAN's own builds on GitHub Pages (Playwright, fake clock, page's
  own Lenis). Czinger panel leads with film B (cut by two art directors from the site's moments; A and the single clips deleted). A plain,
  human-paced scroll of a whole page (spyder-scroll.mp4, 30 s, top to footer) Alex: "da! eto horosho". Hide the scrollbar
  gutter before recording (it left a dark 14 px strip).
  Czinger is the TEST BED for case media (Alex, 2026-12-17: "v czinger soberem mnogie priemy, potom budem raskidyvat' i
  pereispol'zovat'"). Every technique is built there first, numbered, then reused on other cases. Catalogue so far
  (portfolio/_pd_part.py, data in own.json "films"):
  P1 film: one cut from the site's own moments (two directors, film B). P2 desktop scroll: the whole page top to footer at a
  human pace, slow on scroll scenes, fast on tables. P3 phone/tablet recordings of the same pages (390 / 820, mobile UA).
  P4 device scene: giant project word + dark backdrop (stage-bg-placeholder.webp, Unsplash rock, ALEX REPLACES IT), devices
  on one tilted plane at three depths, each breathing out of step, tablet half hidden behind a phone; the scene follows the
  mouse (word and backdrop move less = depth), the device under the mouse comes IN FRONT of all the others (Alex: "na hover object vihodit vpered pokrivat' drugije") and the others dim. Tilted phone:
  "ooooi krasivo". P5 click on any film pauses it, a second click plays on. Films play only on screen; reduced motion
  shows posters, no float, a still plane.
  REJECTED and deleted (Alex, 2026-12-17: "uberi etu fignju voobshe"): the site's elements as tiles on a tilted plane,
  in every version (static grid, drifting columns, flight levels). Lessons kept: tiles rising on hover read "grubo";
  dimming, per-frame speed easing and backdrop-filter over a moving 3D plane flicker ("morgaet").
  REJECTED: the laptop + glass phone section ("fignja, polnaja"), removed with its code.
  REJECTED (Alex, 2026-12-17: "kartochki vsplyvajushchie ne imeet smysla"): cards lifting out of the screen as copies of
  the block it is showing. A copy of what is already on screen adds nothing. In the three-device scene the two phones bob
  in opposite phase.
  P6 candidate (Alex's reference, 2026-12-18, MOOD!!!!/case-refs/mobile-strip-senva.png, "na budushchee"): phone screens as a
  horizontal strip run sideways by the vertical scroll. Bare screens with no device bezel, on one dark ground, the centre one the largest
  and the others smaller as they move away from it, each a different page of the site (hero, menu open, about, a film, contact).
  Not built yet; try it on Czinger first, like every new case technique.
  Tablets are recorded LANDSCAPE (1180 x 820): at 820 portrait the Czinger spec panel (205 mph / 23% / 30 units) spills off
  the screen ("etot moment vse portit"). Check every recording for panels that overflow at the device width.
- **Case page, a second way to show a case (2026-12-18, Alex: "polnocennuju page ... delaj dlja Prestige Marine")**: portfolio/prestige-marine.html, hand-built (header/footer pasted from _chrome_*.html). The case is read on the client's own sea (marine_blue.js shader ported: azure loop, pointer rings, fish) and her boat sails down the page with the scroll in the lane the words leave free, her wake drawn on the page as the course read so far; the one-scale hull row swaps the boat. Films recorded from the site (stage, phone, brand scroll, Inquire). Small words ride on ice chips (navy on bare azure measures ~3:1). The portfolio card opens it through CASEPAGE in _pd_part.py; ?p=prestige-marine still opens the panel.
  Alex: 3/10, "ochen' slaben'ko, lodka eta tozhe ... ideja mozhet byt', no ispolnenie i prezentacija celogo proekta" (2026-12-18). Lessons: the project itself was shown small (framed films, ice boxes, a strip of thumbnails) and the decoration (a boat sailing over the page) took the stage from the work. A case page presents the WHOLE PROJECT at full size; no mascot gimmick over it. Rebuild as a NEW page, not a patch.
  What Alex called "krasivyj moment" in it: the recorded site in its frame (radius, hairline) floating ON our live sea, so the film's water runs on into the page's water, with the "01 · Home" chip, the big serif title and the ice card beside it. Keep that. Also liked (another screenshot, same day): a CALL label, the number in a dark pill button, the hours beside it and a small dashed "Confirm" tag on an unconfirmed fact. Rebuild chosen by Alex: "Scroll drives the site" (each chapter a large recording scrubbed by the scroll).
  Take 2 notes (2026-12-18): boxes side by side share their top AND bottom lines (Alex: "boxes u tebja vse na raznyh vysotah ... pochemu ne sledish' za akkuratnost'ju"); measure the edges in the browser before showing. The footer lies ON the last video (the surf), never on its own plate under it, and the last section fills the screen to its top with no gap. Check every recording for cut-off content (the Marine plate cards overflowed 390 px; fixed in marine_blue.css, .bplate minmax(0, 1fr)).
  Take 2 scored 6.5/10 ("uzhe luchshe ... poka ne cepljaet"). Its title screen (big name, lede and facts on empty water, no work in sight): 2/10. A case page opens ON the work: the first screen is the recording already playing, the name beside it. The surf at the end stays FULL SCREEN (Alex: "volna v konce byla horosha na polnyj ekran"); what was too loud was the giant "Vegas Auto Gallery" title across half the screen: the next-case name is set small. Full-page screenshots of a site with pinned sections come out stitched (the boat twice, "kakie-to kuski") and short pages leave white below the footer: show pages as recordings, never as long screenshots. The first screen (Alex, 2026-12-18): the site's hero as a film that plays by itself on a loop, at a normal pace, the pointer shown as a transparent circle clicking each pill in turn (Midnight, VanDutch, Iguana, Tecnomar); no playhead or timecode under it. The loop is three periods of the site's 8.04 s water, with a 12-frame crossfade at the seam. No playhead bar or timecode under ANY film (Alex: "uberi polosu pod vsemi video"). Every section has an entrance as it scrolls in (the frame rises out of the water, the picture fills it from the foot up, the title word by word, then chip and words), the first screen most of all, started once the page and its film are ready. Sizes and lines ALWAYS line up across sections ("vsegda dolzhno byt' vyrovneno"): every frame, the phone included, stands on the same top and foot lines; measure at 1280, 1440 and 1920. The generated-artwork disclosure line was removed at Alex's request ("eto naher uberi"). Desktop layout follows the Services pages (Alex, 2026-12-18): the services .wrap width, words on the left (chip, title,
  caption on the film's foot line), the recording on the right, a chapter rail 01/05 with arrows at the right edge; every
  section's content sits in the VERTICAL CENTRE of the screen ("content po centru vertikal'nomu na vseh sekcijah"). Chapter 02
  is the Czinger device scene (P4) reused: tablet + two phones (home, a boat page = the VDP) on one tilted plane over the
  sea, in the box of a landscape frame so it keeps the lines. Recordings with site animations are made under CDP virtual
  time (Emulation.setVirtualTimePolicy pause / advance 33 ms per frame): clock.install does not drive CSS / Web Animations,
  and the boat swap came out 3x too fast ("lodka uletaet"). Take 3 verdict 5/10 (2026-12-18): "we lost the other brands", the site's
  own films unused, the scroll-scrubbed films came out in jerks, no detail, the exclusive feel gone, the search and the VDP
  missing. Rebuilt: every recording now PLAYS BY ITSELF at the site's pace (no scroll scrub); four full-screen brand plates
  (the brands' own films from the site, logo, the site's own line, sticky, one over the other); chapters for In stock now
  (hover side views), Search (the site's own dropdown, filter, Clear search) and the boat page (VDP). Chapter 06: four
  devices, four DIFFERENT screens (home, inventory, VDP, Midnight brand page), no text column, its own spread and tilt
  (Alex: "ne povtorjaj 1:1 czinger"). References Alex gave for accuracy: Behance SENVA, FoundersCard, Voyeur Verite, and the
  work of maxshirko: one large precise picture per screen, few small words, the project inside the brand's own world.
  Motion (Alex, 2026-12-18, ref nsbarbershop.com/barbers "eto kak primer toljko"): sections must not arrive as one block. Every layer moves
  on its own with the scroll (giant outline chapter number, the film sliding up from below and filling from its foot, chip and each
  title word sliding in from the column's side, caption last), and they part at different speeds when leaving. Chapters alternate
  words | work, then work | words ("chereduj"). Intro: the site recording opens large under the header and settles into its frame
  on scroll while the words slide in. Brand plates: a PIN STOP, the words leave upward first, then the next plate covers it.
  Lenis on (lerp .085) with its CSS.
  Take 4 (scroll-led layers, alternating columns, zoom-out intro, plate stops, "As it plays on the site" removed): 6.8/10 (2026-12-18).
  Then (Alex): chapters 02-05 open like the hero (the main visual large first, on scroll it sets into its frame and the words come,
  then the next section); 04 VDP opens full bleed; 07 + 08 merged into one chapter (rec-pages.mp4, no second Contact); brand
  films change SIDEWAYS with an effect inside one held screen (wipe from the right, film travels in, the old one drifts left and dims).
  Then: captions are plain words on the water, no ice card; ?sea=2 / ?sea=3 darken and saturate the sea (words turn light; default
  first stayed azure; Alex then chose sea 3 as THE ground, words plain white with NO glow, "text ne podsvechivaj"; ?sea=1 keeps azure). Brand switch = a wave ("morskaja tema, plavnoje": the next film rolls in from the right behind a moving sea-line edge with soft foam on the crest; blinds tried and replaced); order Midnight, Tecnomar (Lambo second),
  VanDutch, Iguana; the Iguana stacked mark is set larger (76 px) to match the wordmarks; no "Scroll" chip on the hero.
  No glow anywhere: no foam on the wave, no glow behind words (Alex: "bez etogo uzhasnogo glow"). Brand slides slower (180svh per
  brand; "dikaja skorost'"). PIN STOP ALWAYS ("PIN STOP nezabivaj!!!!"): each brand HOLDS with its words for the first 40% of its
  200svh run, then the words leave upward, then the wave brings the next; zoom chapters 01-05 hold the settled frame (--len 150vh). Pantone Color of the Year 2027 scene after the hero (chip falls, rings the sea, floats): copy ONLY from the
  fact as given ("Aqua Splash (PANTONE 14-4812), a refreshing blue-green hue announced on December 1, 2026"); US spelling "Color".
  Brand change NOW (Alex: "ooo davaj takoj slider change!!!"): the 21st.dev "webgl-distortion-slider" shader ported to vanilla
  WebGL on the live brand films (noisy edge sweeps right to left, both pictures stretch towards it, red/blue split on the edge),
  driven by the scroll inside the pin stop; the wave clip-path stays only as the no-WebGL fallback.
  Then Orbit-slider look (21st.dev ref): counter over the title, thumbs + frosted round arrows, a thin ring with the brand names on
  its right arc, a dot with a short ray. The ring is a TIMER (Alex): resting at a stop, the dot travels from its name to the next one along the ring in 3 s (Alex: "3 sekundi"), the arc behind it, then the next
  brand comes; any scroll or drag resets it. The change itself goes THROUGH THE CIRCLE: the next film opens as a growing circle from
  the ring's centre (shader), the old one darkens and pushes back.
  THEN (Alex gave the 21st.dev orbit-slider code itself): rebuilt in vanilla as that component. Each brand is one screen of scroll
  (pin stop); the change plays in time (1.2 s) as a circle opening out of the ring's dot, the old film darkening behind; the ring's
  stroke counts 3 s, then the next brand; three words per brand ride the ring (only from the plates' own copy) and hand over round it;
  the title swaps word by word; a reel of the next three posters; frosted arrows. The WebGL distortion change is gone.
  VanDutch film replaced (Alex: the strobe baked into vd-lines "ochen' razdrazhaet"): brand-vd-56 = the clean first 2.68 s of the
  VanDutch 56 4K drone run (bow towards camera), slowed 2x with motion interpolation, 0.6 s crossfade seam. Check every brand film
  for baked flicker (frame-to-frame luma jumps) and baked text. The giant outline chapter numbers are REMOVED ("uberi cifri na fone").
  Plus (Alex: "dobavj da"): round arrows bottom right, drag/swipe and the keyboard arrows; all of them MOVE THE SCROLL to a brand's
  stop (a full drag width = one brand, past a quarter it changes, else it snaps back), so the change and its stop never run apart.
  Hero film re-recorded: under CDP virtual time the site's WebGL sea froze (rVFC never fires, seeks never finish), so the recording
  feeds the shader the sea video's own frames (texImage2D patched, frames served via route fulfil, 25 fps mapped to 30); boat entry
  slowed to 0.45x (WAAPI playbackRate on the hull), the pointer picks a pill every 4 s; loop 16 s = two water periods.
  2026-12-19: the boat in chapters 03-06 is the VanDutch 56, the one boat page with a FILM in its hero (Alex: "lodku VDP s video
  na hero"; added to the Marine site for this: boats.json "film", brand-vd-56 footage). Search now ends by opening her page; VDP,
  Inquire and the phone are her page. The brand slider sits in a FRAME the size of the chapters' recordings, centred (Alex:
  "razmerom kak i drugie, po centru, ves' slider"); then "po bol'she": the creative director's rule, the whole container at the
  films' 16:9 (1210 x 681 at 1440), centred, one inner inset, ring on the frame's centre; desktop only, the phone keeps it full screen.
  07 is now the Inventory as ONE TALL STRIP (Alex: "2-3 ekrana po dline", "ostavim kak osnovnoj"): window kept at 1440x900 so the
  site's vh stays true, 2700 px captured below it (captureBeyondViewport), the strip travels the page inside; the frame arrives on
  the frames' top line, the pin carries it up to the foot line, the words hold. Only pages without pinned sections can be shown
  this way (brand page and About come out empty). Every clip must be H.264 High yuv420p (rec-pages was 4:4:4, Safari can't play it).
  Close of the page (Alex, 2026-12-19: "my ih vrode vezde ubrali", "ispol'zuj pills"): NO ice cards anywhere; words plain on the water,
  every label a pill (the hero's .chip). Kit in the chapters' columns: title + the two "Aa" on the left, the palette as one frame of four
  bands on the right, facts below a hairline. Hero (Alex: "dobav' mobile version, floating"): the phone home (dev-phone-home.mp4, 16 s,
  a tap per pill every 4 s) floats over the frame's lower left corner; it swims up from under the screen, turned, and lands with the frame
  (one motion with the settle); thin bezel ("okantovku potonshe"); desktop only. Leaving, the hero's layers part (phone fastest, frame, words lag and fade),
  never the whole stage as one block ("ujezd po otdel'nosti"). The exit is STRAIGHT UP, never sideways ("ujezd ne v bok, eto ploho ochen'"):
  layers part (chip, title, caption, film, phone), but a TITLE leaves as one line (scattered words read as broken type).
  Review by art + creative directors and a senior front-end (2026-12-19, both directors 6.5/10). Applied: Pantone slogan line and the brand
  kicker's second phrase cut; headlines without the "every boat" formula (In stock now. / Nine boats to one. / The VanDutch 56. / Inquire,
  the boat already chosen. / Nine boats, one page.); no dead sea screens (06 devices arrive as it comes in and part as it leaves, --len 150vh;
  Pantone words come with the scene); nothing crosses the menu (stages fade under the header line, tied to the screen via --st); 04 cover
  fills BELOW the header; reduced-motion desktop fixed; phone films 480x1040 (21.7 -> 9.8 MB); dead CSS removed. Open for Alex: order
  (07 after 02, Pantone into the close), zoom only on hero + 04, 05 into 04, larger settled frames, phone recordings on the phone. Brand slider timer now 2 s ("interval koroche"; was 3 s). Recording note: the
  Marine sea is WebGL; launch Chromium on the GPU (--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist): SwiftShader gives 2 fps.
  Variant B for comparison (Alex, 2026-12-20: "sdelaj otdel'noj stranicej posmotrim"): portfolio/prestige-marine-b.html, built from
  the main page by portfolio/_build_b.py (+ _build_b_strip06.py), with all seven review changes and no pills (labels as plain tracked capitals). Not linked from
  the portfolio yet; the main page is unchanged until Alex picks.
  B notes (Alex, 2026-12-20): the hero's and 05's entrances were "ochen' slaboje"; 06 (device desk) "slaboje, ochen', peredelaj sovsem".
  Now: hero = a thin horizon line of the site draws out on the sea, rings at its ends, opens to the full frame; 05 = the boat's film waits
  fixed and the chapter's edge uncovers it, holds full screen, then sets, words after the frame (never covered by it); 06 = P6 phone strip
  (bare screens, centre largest, scroll runs it sideways, holds per page, only the centre plays). The hero phone must never cover the
  active pill or the boat ("perekryli aktiv"): it sits in the empty water under the buttons. A wide screen cut the zoomed hero film:
  .ch-stage's mask clips to its box, so the stage spans the full width (content box unchanged).
  ONE FRAME (Alex, 2026-12-21, angry, "povtorjajushchajasja oshibka ... vsegda est' vylezajushchie bloki"): every section sits in the
  box of THE BRANDS, the same left, right, top and foot lines at ANY window size. B: --F (width) / --FH (height) in _build_b.py; the
  brands stage, the chapters (words + work), the close and the shore all use them; the rail sits in a 72 px margin outside; the hero
  phone stands on the foot line. Before showing, measure every section's edges at 1280x720, 1366x768, 1440x900, 1512x860, 1728x1000, 1920x1080.
  Version switch (2026-12-21): quiet A / B in the bottom right corner of the case page (.pm-vs, list V in prestige-marine.html,
  B inherits it through _build_b.py; keeps ?sea). NEXT: a "FINALE" version from Alex's own idea (add it to V). Once the finale is
  Alex then: the new one is called C, not "finale" (prestige-marine-c.html, hand-edited copy of B, in the switch), built SECTION BY
  SECTION from the hero down. When C is done, A and B are deleted.
  DONE (Alex, 2026-12-21: "udaljaj A, B ... delaj C osnovnoj"): A, B, _build_b*.py and the A/B/C switch deleted; C is now
  portfolio/prestige-marine.html, the one case page. 02 Inventory and 04 Boat page are whole site pages in tall frames (copies built by
  portfolio/_build_inv.py; rebuild when the Marine site changes); 06 is the phone strip from B; every chapter's words leave sideways,
  back the way they came; the boats lie carelessly at rest and straighten slowly as they get under way.
  Later the same day, scored 8/10 ("good"): 04 shows the VanDutch 56 page whole WITH her film in the hero (put on the Marine site
  itself, boats.json "film"); 06 strip holds all seven pages (Home, Inventory, Boat detail page, Brand page, Sold, About, Contact),
  damped so the wheel's steps never reach the screens; the brands slider became chapter 07 / Brand pages (art director: the brand's
  own film in the shared frame, nothing over it, the four marks stacked in one column as the only control, the scroll alone changes
  the brand, the next film fills from the foot up); Kit is 08. No tracked capitals anywhere: every label is set like "01 / Hero".
  Pantone card after Alex's reference: white card, soft corners, a window through which the sea shows in Aqua Splash.
  C hero (2026-12-21): the same sea as A/B; Prestige Marine logo centred on top (the vector "Prestige" script from prestige_logo.svg
  + MARINE set in Archivo 300, since the only Marine logo file is a 222 px PNG); three hulls centred at the foot (VD 40.2, ME 52,
  Iguana; one scale by length), only their bow halves on screen on arrival ("snizu na polovinu"), rocking out of step; scroll brings them up whole.
  C hero motion (2026-12-21): the boats come and go ONE BY ONE, never as a group ("po odnoj, po otdel'nosti"): on load they sail in from
  below one after another (Tecnomar, Midnight, VanDutch); on scroll each holds until its turn, then sails off the top under its own power,
  each WITH THE SITE'S WAKE ("so sledom kak na website": marine_blue.js trail ported into C's sea shader, per hull, from its own speed).
  No boat or stern may show on section 2. Seabed shadow only, no reflections. PIN STOP ON EVERY SECTION (hero: all at rest for 0.25
  screen; section 2 holds 70vh). LENIS ON EVERY PAGE of the site: built in fx/mobile-chrome.js (loaded by every page), skipped under
  reduced motion and while html/body is overflow hidden; a page that builds its own keeps it.
- **Ferrari Genuine Store case page (2026-12-21)**: a full case page like Prestige Marine but completely different; our layout,
  Ferrari Sans allowed as the store's world. "NE ZABYVAJ, ETO FERRARI!!!": the bar is Ferrari's own digital work (calm, precise,
  huge real photography, red as a decision); the marks are never distorted or used as a gimmick. The case shows the store
  with no empty "supplied by Cauley" placeholders: missing parts photos are replaced with real, matching ones.
- **Ferrari of Puerto Rico case, three variants (2026-12-26)**: portfolio/ferrari-of-puerto-rico-a/b/c.html (Paper / Rosso /
  Index), not linked yet. Order Alex set: opening -> Home -> Model range -> SRP -> VDP -> the rest. Bright ferrari.com films
  and photos (kit/fcom-*) are the visual breaks, credited to Ferrari S.p.A.; ferrari.com is also the layout reference. Candid
  party snapshots (speech, sax, crowd) are out. The phone SRP clip came out cut off because the client site's own SRP grid
  overflows 390 (site-v3 css/inventory.css:373 `1fr`, needs `minmax(0, 1fr)`); recorded with that fix injected. Before
  recording ANY phone clip, measure that no element ends right of innerWidth, and look at the frames.
  After a creative director and an art director round, B (Rosso) is the proposed final, A and C stay as alternates (Alex has
  not scored them yet). The VDP is shown on the 2024 Roma F301025: the 296 GTB's feed has the placeholder colour "Extra
  Sample". Never show placeholder data ("Extra Sample", "Photos Coming Soon", "Photo to be confirmed") in a case.
  Record clips one at a time: the local server drops CSS and images under parallel load.
  Alex on the Figma export (2026-12-26): case pages ALTERNATE light and dark (ink #181818) grounds, never everything on
  white ("chereduj s temnim fonom"); a screen or recording of the SITE never runs edge to edge ("ne delaj na polnij ekran
  takih"): it sits in the content width; full bleed is for films and photographs only.
  The three title-screen heroes (name + facts + a photo) were "ochenj plohoj": the hero opens ON the work (kit/rec-home.mp4
  + rec-home-phone.mp4 playing) and every case hero has an EFFECTIVE entrance ("dolzhen bitj effektnim"), its own per page.
  ONLY HIGH-QUALITY VIDEO (Alex, 2026-12-26): recordings at 1920x1200 / 780x1688 CRF 18-19 from 2x frames; films at their
  native size from the best source (ferrari.com HLS 4.3 Mbit/s beats the Media Centre WEBFULLHD b-roll at ~1.9 Mbit/s);
  never downscale a film to save weight. Ferrari Media Centre (ferrari.com/en-EN/media-centre, press kits per model) is an
  allowed source. Motion: "vo vsem dolzhno chuvstvovat'sja Ferrari" (stillness, fast attack, long damped settle; marks never
  animated); plan in the scratchpad motion-plan.md, round 7.
  D = THE FPR CASE (Alex, 2026-12-27: "kombinaciju s B i C ... versiju D a ostaljnije udali"): portfolio/ferrari-of-puerto-rico-d.html,
  A/B/C deleted. B's stack, rail and grounds + C's VDP glass doors and paddle-shift line-up + the 296 Challenge model pages (Evo,
  Stradale; built for Cauley, shown with the dealer header hidden, caption claims no client) behind a two-way switch.
  HERO MUST BE STRONG ("kak v versii s video birjuzovim"): Ferrari's turquoise Amalfi coast aerial full screen
  (kit/fcom-amalfi-sea, HQ re-encode), opened by Rosso Corsa doors; the work (tablet + phone) lands at its foot.
  NEVER the photo of the empty building (no cars inside): photo-facade-dusk / -day are out, everywhere.
  Words slide in from the side and slide back out the way they came, gone before the sticky header's line (never under it).
  Devices (Alex: "priblizhenim k realjnosti"): realistic phone and landscape tablet, rounded corners, a browser of NO brand
  inside (status bar, address with the site's domain, toolbar). Every transition smooth.
  PRESENTATION GRADE, at least 8/10 ("eto vse dlja prezentacii designa"): every recording is a story with holds on composed
  frames (a section's top under the site's sticky header), the pointer only around a click, placeholder cards hidden, the end
  dissolves into the start (never a fast scroll back). Case films are cut in Remotion (tools/remotion, SpiderCut) and finished
  with ffmpeg (yuv420p, +faststart). fal.ai: $10 authorised for real quality gains only, never a synthetic car passed as real.
  DEVICES (Alex, 2026-12-27: CSS-drawn phone/tablet 0/10-1/10, "takije ugli 1/10", "davaj s blenderom"): the bodies are Blender
  renders (scratchpad dev3d/devices.py -> kit/dev-tablet.webp, dev-phone.webp; front ortho, space-grey alu with a rounded edge
  that catches the light, black glass, camera, keys; screen cut out transparent), laid OVER the live page; screen corner
  concentric with the body; clip-path on the screen (a playing video escapes a border-radius clip). Never a flat CSS device,
  never a dark device as a hairline outline on ink, no grey rings, no shadow halos.
  EFFECTS ON VIDEO = 1/10 ("kak v detskom sadu"): no doors/wipes/pushes added to footage; straight cuts only.
  SMOOTHNESS INSIDE RECORDINGS ("net plavnosti absolutno"): native smooth scroll (carousels) runs on the real clock and jumps in
  a frame-stepped recording; the recorder animates every behavior:'smooth' scroll on the page clock (0.7-1.4 s) with snap off,
  instant content swaps get a 0.2 s dissolve, and every clip is checked by a frame-jump detector before it ships.
  THE REST OF THE SITE: the paddle-shift line-up in a box was 1/10; it is now an index (numbered list in Ferrari Sans, one pinned
  tablet that crossfades to the active row's page; phone: each page under its row). No placeholder pages (Our team, News).
  E (2026-12-27, Alex's "complete portfolio experience" brief: D "predictable, repetitive"): portfolio/ferrari-of-puerto-rico-e.html,
  a new page from its own idea, D kept as the recoverable version. Idea: Ferrari of Puerto Rico in its own light; the sea opens,
  the San Juan showroom (dealer photos) gives the world, the site is the proof, shown flat and large WITHOUT devices. Scenes: the
  whole home page passing through one window (kit/e-home-long.jpg) with the site's own numbered sections lighting; the ten lineup
  cards as one strip across the screen (kit/e-lineup.webp; the range has TEN models, not 13); SRP and VDP recordings lapping; the
  vehicle page's first line as a macro pan (kit/e-crop-price.webp); the Spider film; 296 diptych; five bare phone screens in a row;
  the index; the dealership evenings; kit; the sea again under the next case. Light chapters arrive as sheets with a rounded top
  (a blended ground went through grey and was dropped). Custom properties for text colour live on the chapter, never on
  ".ex :not(...)" (that turned every light chapter's text white).
  E notes (Alex, 2026-12-27): the macro (an enlarged crop of the VDP's price line panned sideways) 1/10, "skachok": removed.
  A crop of a screenshot reads as a broken picture; never pan a cut-out of a recording. Asked for parallax and "paru overlays":
  [data-par] moves whole frames at their own speed (far k > 0 slower, near k < 0 faster; measured from the frame's place
  without its own shift, so no jumps); 296 = the name on one line behind, the two pages lap only the foot of its letters,
  the Stradale phone floats over the seam (desktop only).
  Alex then: 3/10, "paralax ne chustvujetsja ... overlays tozhe net ... sticky kadrov netu". Subtle is invisible: parallax
  up to k .5, and HELD FRAMES (sticky, the next passes over, the held one darkens via data-held/--cov): the Spider film under
  the 296 sheet, the 296 name under the pages, SRP under VDP, the Amalfi photo under the coffee photos. The stylesheet link
  is versioned by its content hash in build.py (?v=1 never changed, so the browser kept the old CSS).
  E with held frames: 3/10, "ochen' skuchno". Alex chose the direction "Kino" -> F (portfolio/ferrari-of-puerto-rico-f.html,
  sources scratchpad/f/make_f.py builds from E's, E kept): ink everywhere, the phones the one white break; ZOOM SCENES
  (pinned, the work fills the screen and settles into its frame, data-fy keeps a face in the full-screen crop, a second
  picture rises over the first): Pre-owned (SRP, then VDP over it), Events (Amalfi evening, then the coffee photos); each
  chapter's word giant in Ferrari Sans crossing the screen with the scroll (San Juan, Pre-owned, Events); the range's model
  name giant with a red number; the Spider film held under the 296 sheet, the 296 name held under the pages.
  F: 3/10. Asked what is boring, Alex picked ALL FOUR: no living world (Prestige had a sea that answers the pointer), the
  site recordings are dull scrolls (need direction: cuts, close-ups, rhythm), it does not feel like Ferrari, every chapter
  is the same scheme (title + caption + framed recording). -> G (portfolio/ferrari-of-puerto-rico-g.html, scratchpad/g/,
  build_g.py), built SECTION BY SECTION like Prestige C. Opening: the Ferrari Luce live from Ferrari's own configurator
  films (fcom/dl 01, 09-12; five colours frame-aligned, 200 webp frames each in kit/g-luce/): scroll turns it nose -> side ->
  doors open, the pointer turns it a little, five real paints (names from Ferrari's file names) swapped on the same frame,
  colours change by themselves until picked. The ferrari.com library in scratchpad/fcom/dl also has the 849 Testarossa
  engine OFF/ON modules (baked POWERTRAIN text), Luce top view with doors, tail lights coming on, interior ingress, the 2026
  range cover film, 296 Challenge aero focus films: material for the next chapters.
  G opening (2026-12-28): 6.5/10, "mne nravitsja ideja". Not liked: on a wide screen the film's frame showed its edges (the
  studio floor stopped in a hard vertical line), low picture quality, the display size of the name. Fixed: the frame is sized by
  the smaller side and the floor runs on past its edges (outer columns stretched, then an eased fall-off into black, no seam at
  any width; check 2560 and 3440 too); frames re-cut at the film's native 1920 with deband, q86 (1600/q72 blocked in the dark);
  the name at Ferrari's calm scale (max 68 px, was 120): the car is the one large thing on that screen.
  The seam came back THREE times on Alex's screen ("povtorjaju 3 raz"): his browser drew OLD cached 1600 px frames with code
  written for 1920, so the right floor strip read pixels that did not exist. Rules: every re-cut asset gets a new ?v= on its
  URL; canvas code reads naturalWidth/Height, never assumed sizes; the local review server sends no-store
  (scratchpad nocache_server.py on 8791); test with the OLD assets too before saying a fix is done.
  Name block lower ("nado nizhe opustit'"). The foot was "kusok govna iz 1999" / "more sophisticated": now one hairline across
  the column, facts as quiet label + value in the text face with thin dividers (no wide display face in values, no line per
  fact). Paint picker: square chips + underline = "1999"; frosted capsule of glossy beads, then flat dots without a box: both
  "do sih por ploho". Alex's reference (Pinterest "color switch UXUI": tactile toggles, light living inside the knob) -> now a
  dark recessed track with five paint dots and a glossy capsule in the chosen paint, lit from within, sliding to it (fast
  attack, long settle); its light stays on the track; a thin line inside is the 3.6 s timer of the automatic change, gone once
  the visitor picks. The film credit under it is removed for now ("poka mozhno ubrat'"). Opening scored 7/10.
  G 02 Home as a cut film (six shots, close-ups, a beat index beside it): 1/10, "voobshe ne o chem". Alex: show the home
  page WHOLE, FULL SCREEN, FULL LENGTH (this overrides "site recordings never edge to edge" for this case). Now: the real
  page live, a same-origin copy (portfolio/media/case/ferrari-of-puerto-rico/site/, built by scratchpad g/site_copy.py,
  its Lenis left out), full screen; the case page's scroll moves it top to footer 1:1 with all its own motion; it opens out
  of a window in the dark and closes back into one; a frosted pill at the foot names its sections (lit, click to go;
  below 1200 only the current name). Below 992 the stage starts under our fixed header. The local server must serve byte
  ranges (nocache_server.py does).
  That live page alone: 4/10 ("eto prosto sajt", entry/exit weak, details). Now READ: the page rises as a full-screen
  sheet over the car (the car darkens), holds a moment full screen, then sets into a frame on the right (the frame keeps the
  screen's proportion, so the page sees one screen, full or framed); a reading column on the left names the section on
  screen (the one with most of its FLOW span in view: pinned sections stick and fool a box test) and what was done there,
  facts only; a hairline runs from the note to the element, outlined in Ferrari red, never under the site's header.
  Below 1200: full stage, the note on a frosted plate at the foot, no line.
  That (live page + reading notes + hairlines): 3/10. Alex: "sdelaj screen vsej stranici v dlinu i polozhi ego". Now: the
  whole home as ONE long capture (pinned sections unpinned, reveals played, captured in 4000 px parts: one capture taller
  than 16384 device px wraps round to the page top in Chromium; scratchpad g/long.js; tiles in kit/g-home-long/), laid on
  a dark table in perspective, the scroll drawing it past the eye top to footer. Poses behind a quiet A/B switch: A the
  road (straight, running away), B isometric. Phone: the phone capture flat, full width.
  Alex doubted the perspective ("a stoit li ejo tak ukladyvat'"): now FLAT. 02 = the whole capture in the large right
  column scrolling by, the left column held (label, title, a line, the ten sections with the passing one lit, click to go).
  Chapters 03, 04 ... read single sections of the home in detail.
  ferrari.com study (2026-12-28, Alex's links): model pages are React with a "ScrollReel" (rendered 1920x1080 PNG frames
  scrubbed by the scroll, chapter words over it, a vertical chapter index; 12Cilindri has "HOLD ON TIGHT", a press-and-hold
  power button under the V12). In the dealer's range only 12Cilindri and 12Cilindri Spider have reels (284 frames each);
  296 Speciale's reel exists but that car is not on the FPR site (kept out of this case).
  G 03 2026 range (built, not scored): the 12Cilindri reel full screen (kit/g-12c/, 9.6 MB webp), the scroll as camera
  (dark room lights up, orbit, rise, dive into the dark), three stops of words in the free floor lower left (never on the
  car: windows chosen frame by frame), then the dealer's range section with the 12Cilindri card hovered rises in a frame.
  02 approved for now ("poka ostavljaj", refine later). 03's words had no meaning; Alex: phones (mobile versions) floating
  up over the model scroll. Now: three phones in the Blender body (kit/dev-phone.webp) rise through the film one after
  another, right, left, right, slow at the middle of their path and straightening as they pass it: the range on the phone
  (rec-range-phone.mp4 playing), the 12Cilindri card, its test drive form with the car named; a small caption under each.
  The chapter's name opens it and leaves when the first phone comes.
  03 with the floating phones: 3/10, "tak sebe" (2026-12-28). Rebuild as a new idea, not a patch. Alex chose (of three):
  "One buyer's path". Now: one car, the 12Cilindri, from the card to the test drive, in one 16:10 frame of the dealer
  site (captures 1440x900, kit/g3-*.webp): a pointer ring (the buyer) moves with the scroll, finds the card (the site's
  hover), clicks the name, the car's own ferrari.com page rises over it (the 12Cilindri film, frames 22-262, the dark
  ends cut), closes back, clicks "Schedule test drive", the site's own drawer slides in (car, photo and message already
  filled in, a fact of the site), the same form on the phone rises on the frame's foot line at the lower left. Route
  1-2-3 in the site's label language (red number, line fills red) beside one line per step under the frame. Facts:
  the card's name links to ferrari.com, the button opens the drawer on the same page. Static .g3-flat (three steps) for
  no script, reduced motion and below 992.
  03 "One buyer's path" REJECTED (Alex, 2026-12-30): the "adventure" of picking a model that then turns up in a side drawer is
  surplus; execution must be cleaner. Ferrari's video may stay, but no amateur transitions (photo-to-film carry-over, shrink into
  the drawer): if a transition cannot be done professionally, use another way (straight cut, plain hold).
  Same day: 04 Owners phone screen with page text cut by the screen's rounded foot 0.0001/10; 08 calendar row "highlighted" with
  a black box, grey circle and yellow focus ring = "the worst way to show a highlighted section" (no highlight devices drawn over
  captures); from 05 on the scroll-stepped stills (the "gear") JERK: never step pictures by wheel px; normal scroll, or soft
  damped motion only. Everything after 02 goes to a NEW direction (PLAN-03-08.md).
  Car configurator (carconfigurator.ferrari.com): only 5-6 fixed "beautyshot" stills per configuration (served inside its
  session only) and a cloud-streamed 3D mode: no orbit sequence, no GLB. The best orbit sources stay the ferrari.com
  configurator films (Luce, in the hero) and the ScrollReel PNG sequences (12Cilindri in 03).
- **FEATURED CASES, ONE PRESENTATION EACH (Alex, 2026-12-28: "vse eti featured dolzhni imetj raznij vid sborki prezentacii. okonchatelnij")**:
  every featured case gets its own case page with its OWN kind of presentation, final, never a repeat of another's: 1 Prestige
  Marine (done: the client's live sea, recordings floating on it), 2 Pagani of Miami (done: "Il Taccuino", portfolio/pagani-of-miami.html,
  each chapter one screen large + one line naming the decision), 3 Ferrari of Puerto Rico (finish G: live configurator car, buyer's
  path), 4 Vegas Auto Gallery (NEW kind), 5 Ferrari Genuine Store (NEW kind; the current page is replaced). The portfolio pile opens
  each through CASEPAGE in portfolio/_pd_part.py (FPR -> ferrari-of-puerto-rico-g.html, Pagani -> pagani-of-miami.html).
  A new case starts by naming the kinds already spent, so the team does not reuse one.
  Decisions 2026-12-28: Vegas = "Wall of screens" (portfolio/_src/vegas/PLAN.md), status Live, Golden Knights footer block shown.
  Vegas "Wall of screens" (2026-12-29, after 3 rounds of critics): 1/10. Alex named three causes: the wall-of-screens idea
  itself, no Las Vegas in it, and the delivery/type (chapters, captions, light/dark bands read as a template). Rebuild as a
  NEW page from its own idea; the recordings themselves were not the complaint. The page passing every critic is not the bar.
  Vegas "Signs of the Strip" v20 (2026-12-29, after 3 critic rounds, critic 6/10): Alex 1/10, "NUUUU NEEET". Second Vegas idea
  rejected; the critics' 6/10 meant nothing to him. Cause (Alex): it looks CHEAP, "kakoj-to detskij sad, a ne kompanija na million" (Bungee, bulbs, drawn signs, yellow).
  The bar is a million-dollar luxury dealer: restraint, scale, real photography, the work large. Next Vegas = a NEW idea from zero, three directions for Alex to pick.
  Vegas "The Gallery" (r5: the site hung as an exhibition, white walls, museum labels, one black projection room; after a critic
  round that scaled the works up): Alex 2/10 (2026-12-29). Third Vegas idea rejected. Backup of the previous page: scratchpad vegas/r4-final-bak.
  Causes (Alex): boring and dead, just screenshots; "better like Lambo": Vegas is rebuilt in the Lamborghini Miami album view WITH its motion
  (Alex's explicit choice; this overrides the one-kind-per-case rule for Vegas).
  Vegas album (2026-12-30): hero 1/10, 03 "The wall" (15 dealer cars in front of the striped wall) 0.5/10. Hero causes Alex picked:
  the SAME SCHEME as the Lambo hero (film, cut into the site, settle into a frame) and the name and its type. Two case heroes must
  never share one scheme; each hero is its own idea.
  03 cause (Alex): plain inventory photos the visitor is made to scroll through, "pohozhe na used honda dealer". Wanted instead:
  the range as CARDS with the car's name and its ACTUAL price (from the live inventory, never invented), set unevenly, maybe run
  vertically; "ja neznaju no ne eto". 09 (still of the Golden Knights band, 0.5/10): now the live band recorded with its own reveal.
  FGS "Grigio" round 2 (2026-12-29): 5/10. Alex: 02 (the products table) is a sound idea but the delivery is weak:
  polish it, make it cleaner. 04 "Shop by model": the store does not seem to have it, so replace it with a similar idea the
  store really has. The mobile bag looks weak.
  FPR G 05 Corso Pilota (2026-12-29): the captured Fiorano circuit drawing with its turns layer (kit/g5-plan-0/1) is 1/10,
  "polnij pizdec": stripes through the shapes, stray lines, numbered discs scattered. Never ship a captured line drawing
  without looking at it full size; a broken capture of a site's graphic is worse than none. Removed.
  FGS = "Grigio" (portfolio/_src/fgs/PLAN.md) on the store's v3, Ferrari photos may be shown. FPR finish plan
  (PLAN-finish.md: Nine cars / two screens / Every page / Amalfi peak) REJECTED: chapter ideas boring, Amalfi is not the peak.
  The FPR facade WITH cars (site/img/home/hero-showroom-*, people and cars in front) is fine ("vot mashini tut estj"); the ban
  is only on the EMPTY-building photos photo-facade-dusk / -day.
  Lamborghini Miami (Prestige, site PRESTIGE_LAMBO v5, local ~/Desktop/WORK/PRESTIGE/_____LAMBO PRESTIGE/site): a NEW case page in a view
  inspired by artlebedev.ru/web (2026-12-29). When built, add it to Featured in the portfolio pile (CASEPAGE in _pd_part.py) so it can be opened.
  Lambo hero (turntable car + H1 + small recording): "hernja vyshla polnaja" (2026-12-29). Make the hero a PRESENTATION opening with a
  WOW effect, built on Lamborghini's own corporate films (lamborghini.com, credited to Automobili Lamborghini S.p.A.; Alex asked for them).
  Lambo hero take 2 (2026-12-30): 3/10. The CGI studio orbit was out ("plohoje video"), so it became the Revuelto "Patagonia" + tunnels
  film full screen, the name at 118 px, nav on black with no plate, and on the first scroll a straight cut into the dealer site full
  screen that settles into its frame. The earlier note on the site's entrance: "kakto deshevo vigljadit". Rebuild NEW, never patch.
  Causes Alex picked: the idea itself (film then site is no presentation, no WOW move), the name and its type (a big name over
  the film reads as a template), and the move into the site. NOT the film: the Revuelto footage itself may stay.
  Take 3 chosen by Alex (of three): A "Esploso": black first, the dealer hero's own Lamborghini film lights in its slot, the live hero
  comes on whole, the first scroll takes it apart in depth into its real layers (film, headline, controls, lease bar, header), held,
  then they close and the site scrolls on as entry 01. No big name (the dealer's wordmark in its header + one 14/500 caption).
  Lambo page, 2026-12-30: hero = one good Revuelto film, the bull + "Lamborghini Miami", the Prestige logo smaller under it, "Case study",
  one line; everything rises from the foot. FILM INTO PAGE = 10/10 (Alex on 03: "10/10 zatemnenije i bezshovnij perehod", the reference
  for every case): the label and line sit ON the film's foot, a soft black scrim behind them, and the film melts into the next ground by one
  long eased gradient in plain rgba of that ground (11 stops, 1 at 0% to 0 at 86%, lamborghini-miami.css .lm-model). No seam, no band.
  09 held film: ONE light constant dim (black .42) from the start, never changing as content arrives; just enough to read the words.
  Case pages: no solid header plate; the Lambo nav is fixed, transparent, ink over white sections, hides reading down, returns on scroll up.
  Czinger (6th featured) stays as it is for now (Alex, 2026-12-28: "czinger poka ostavj kak estj"): the panel + test bed.
  Czinger REBUILT as a case page (Alex, 2026-12-30): old panel not kept; hero + featured card = live hero slide 2 (photo +
  skeleton x-ray distort shader); the 360 turn is mandatory; the trio film only with the police car cut (in-point 1.7 s).
  Plan "Under the skin" (portfolio/_src/czinger/PLAN.md). In-progress notes from Alex: a logotype/outline index under a recording
  with grey highlight boxes behind labels, empty columns and labels repeating the recording's own pills = "ochenj slabo i ne
  profesionaljno"; a dark film fading into WHITE = "perehod plohoj, belij ne goditsja" (dark film melts into a dark ground only);
  a sidebar of model marks with URL slugs as captions = "ochenj slaboje dizainerskoje reshenije" (no slugs anywhere); a form
  recorded in its validation-error state (red borders, focus ring, empty fields) = 0.0001/10: NEVER record a form invalid,
  empty or focused, and every recording fills its frame with no site chrome (back-to-top, pause, reCAPTCHA).
  Hero entrance with a slanted scan line crossing the car = 1/10, "idiotskaja polosa": no added wipes/scan lines over the
  client's picture; the hero is OUR site's own slide 2 as it plays, the words (client logo, Prestige logo smaller, like
  the Lambo hero) rise from the foot. Hero fading into a grey fog + an empty band before the next section, and section
  headlines written as lists of sections ("Hero, the bench, ... One page.") = "chto s toboj sluchilos'": never.
- **DESIGN SYSTEM (Alex, 2026-12-21: approved; v2 is the main version)**: fx/tokens.css, loaded on every page through
  fx/mobile-chrome.css (tokens for all versions, the rules for v2 only). Every new page takes its type roles, controls
  and spacing from it; layout stays free (the portfolio's featured cases especially). Inventory and the approved
  values: design-system/INVENTORY.md, design-system/PROPOSAL.md. NO TRACKING anywhere for now ("razrjadku ja ne hochu
  poka"): one switch block in tokens.css; negative tracking on large display type is kept. Labels: Archivo 14 / 500,
  sentence case. One H1 on every page (03 Digital waits for a shorter headline from Alex). Header LOGIN blue everywhere.
  Spacing scale 4 8 12 16 24 32 48 64 96 128 (--s-1..--s-10); pages move onto it one at a time, before/after at 1440 and 390.
  The DS IS THE LAW (Alex, 2026-12-21: "naghera delat' DS esli ego ne sobljudat'"): the interface follows it without exception;
  anything off it is fixed on the site or written into the DS on purpose, never left. design-system/index.html shows it live.
  The DS page shows the site's REAL parts at their exact values (2026-12-22: its field had padding 0, so autofill made a box with the
  dots glued to the edge, Alex: "opjat' prilipshij text"; now the login's field, 16 px inside). Fill every demo field before showing.
  Added the same day: two lines only, --line-frame (white 40%, the edge of a control) and --line-rule (white 16%, dividers);
  three text colours --tx / --tx-read 80% / --tx-muted 62%; the plate = gold number + the COMPANY NAME (never its town) at
  14/500 muted, nothing above it (the short gold bars over plates, facts and the login notice are removed); cards side by side
  keep their CTA on one line (text lines reserved). Two zones: the interface vs the artwork of a service (01 car readout,
  02 arcade, 03 ad collage, 04 comic, 05 inventory board) and client recordings, which keep their own type.
- **AIR BETWEEN STACKED ITEMS (Alex, 2026-12-22, furious, "skol'ko raz ob etom govorit'")**: label, title, button and footer never
  press together. Label to title at least --s-4, a block to its neighbours (film, footer) at least --s-7; a button's label stays on ONE
  line (flex: none; nowrap). The next-case name is set small on one line (Ferrari PR close had a 72 px two-line name jammed between
  the film and the footer, and "All work" wrapped to two lines). Measure the gaps on the render at every QA width before showing.
- **NEVER ANYTHING PRESSED TOGETHER, NOT EVEN IN ONE FRAME OF MOTION (Alex, 2026-12-30: "NIKOGDA nedelaj takih prilipanij,
  dazhe v nachale kadra motion")**: a phone, frame or picture never touches or sits on a caption, hairline or another block, at
  rest OR at any moment of its entrance/exit. Check the first, middle and last frame of every move, not only the settled one.
- **PHONE SCREENS ARE REAL PHONES (Alex, 2026-12-30: "uzhasnoje obrezi, ne byvaet takogo na telefonah")**: a site shown in a
  phone never has its header cut by the screen's rounded corners. The screen has a status bar (time, signal, battery) above the
  page, the page starts below it, as on a real phone; corners only round off the status bar band.
- **Rejected**: cheap stock ads, dealership-template looks, drop shadows on tape, a big "00 All services".
- **V2 HOME = THE 3D PIT LANE (2026-12-22)**: index_v2.html shows the live three.js scene from ___INDEX_SCENE_3D/AAN 3 D SCENE/AAN 3D LIVE
  (scroll version, js/scene.js reads media/ through body data-root) behind the page's own header, footer, titles and service panels.
  Built by make_v2.py (home_3d(): fx/home-3d.css + fx/home-3d-body.html); v1 and v3 keep the old hero. The old hero video stays
  in the page inside <template data-old-hero> ("coment put poka"); fx/car-fx.js and car-lights are off on v2. Headline as Alex's
  frame: POSITION IS light / EVERYTHING heavy / WHAT IS YOURS? large light gold (DS token --t-hero-line). Panels: hover swaps the
  headline at once, no animation; the panel not chosen folds to its title on a dark plate, set lower; no slash between them; no
  plate under the header. Only the scene files the home needs are in git (74 MB; GT3 RS glb 47 MB, to be compressed), never .blend.
  Edit the scene in Alex's folder; rebuild with python make_v2.py.
  Hero intro (2026-12-23, "napravlenie nashchupali"): the intro is the scroll. Camera starts tilted up in the sky, the first
  0.7 screen brings it down to box 12, the car drives out and away in ONE run (no park), the page is held until it is gone,
  then a mild turn after it (no close zoom on the car). REJECTED 1/10 the same day and rolled back: the polish round done
  as overlays on the baked panorama (other boxes dimmed and lamps "switched off" in the shader, a flickering lamp,
  darker concrete, stencil number plates incl. Big Shoulders Stencil, stronger lamps, damped suspension). Lighting changes
  to the boxes belong in the Blender bake, not in shader patches over it. KEPT from that round, on Alex's word ("mne nuzhen svet"): the
  bright head and tail lamps (HERO: head x2.2, tail x2.6, their light on the ground x1.8).
  Hero behaviour (2026-12-24, Alex: "da norm"): no wait before scrolling (the scroll is never held); the scroll only brings
  the camera down, it never sends the car: every turn (car out, away, door shuts, reopens) plays by itself; the camera
  follows the car, then comes home to the box once it is gone (never left staring down the empty lane); the mouse looks
  around during the motion and the camera eases back by itself after ~1 s idle; no sudden swing towards the box at a
  restart. NO BLACK SCREEN (Alex, 2026-12-24: "chernij ekran ne dolzhen bitj"; a poster still stays rejected): the scene
  comes up as soon as the backdrop panoramas are in; the car and truck are hidden and their shader programs built a few per
  frame (background compile + one scissored pixel) behind box 12's shut door, then the door opens. Car, reflections and
  the flash pass load only after the backdrop. Cold visit: black ~13 s -> ~3 s (local), 4G ~19 s -> ~12 s.

## WHERE WE STOPPED (2026-12-28, Windows; pick up here)

Pushed to login-v2-wip. Live review build: https://sigovs.github.io/AAN_HOME/
- **FPR case, variant G = the current work** (portfolio/ferrari-of-puerto-rico-g.html, not linked from the portfolio yet).
  Built SECTION BY SECTION from sources in portfolio/_src/fpr-g/ (see its README): edit there, then
  `python portfolio/_src/fpr-g/build_g.py`. 01 Luce opening 7/10; 02 Home (long capture, flat) "poka ostavljaj";
  03 "One buyer's path" just built and QA'd (1920/1440/1280x720/1024 live, 768/390 + reduced motion static), NOT SCORED yet:
  ask Alex for a score first. NEXT: 04 onward, one at a time. D/E/F are kept as recoverable earlier versions.
  Local review: `python portfolio/_src/fpr-g/tools/nocache_server.py . 8791` from the repo root, open
  http://127.0.0.1:8791/portfolio/ferrari-of-puerto-rico-g.html. The ferrari.com source films (for re-cutting frames) were
  on the Windows machine only, not in git; the cut frames ARE in git (kit/g-luce, kit/g-12c, kit/g-home-long).
- Open question for Alex: delete the unused kit/g-home-cut.mp4 and the old 03 assets (rec-range-phone, g-range-12c.webp)?

Earlier (2026-12-22, Mac):
- **v2 home** (index_v2.html): the 3D pit lane hero, see "V2 HOME = THE 3D PIT LANE" above. Last thing done: the panel
  fold (chosen panel whole, the other its title on a dark plate). Alex has not scored it yet. NEXT: compress
  manthey_gt3rs.glb (47 MB; the home loads ~74 MB), then the phone. The Blender sources (AAN 3D CYCLES, .blend, zips) are
  only on the Mac, not in git (too heavy: aan_pitlane.blend is 739 MB). They travel between machines through Dropbox, folder
  AAN GD2/ALL AUTO NETWORK - MAIN/AAN 2026 WEBSITE/3D TO SHARE (Alex uploads by hand; this Mac has no Dropbox app). Work on the
  Mac for now; when the scene work is finished, Alex updates that Dropbox folder.
- **Ferrari of Puerto Rico case** (portfolio/ferrari-of-puerto-rico.html): critics' round done and fixed; 01 Dealer full-screen
  dark photo, sticky, 02 slides over it, facts as plates at its foot; 03 Model frameless block with hairline frame (video
  rec-model-range.mp4, ground #1a1a1a to match the video); 04 Pre-owned film full screen, tablet centred then a translucent
  panel pushes it left; 10 = Events ("The Ferrari Amalfi evening"); 12 site map on a dirty blurred gradient; grain on the
  grounds; NO gradient on the header (Alex), so the nav is below AA over light film frames by his choice. Open: at 1180x820 the
  04 controls are cut; the site map's second-row trunk reads as a double line; offer the 04 panel move for 06.
- **Prestige Marine case**: tablet section without the "About" label and without the blurred film behind it (the page's sea
  shows); tablet lands centred, then a translucent About panel ("Land, Air & now Sea." / "A division of Prestige Imports.")
  slides in and pushes it left.
- **Figma** (file 8blSGfIoEdbHU5dMIqGvu0 "AAN RESSELER 2027", page PORTFOLIO 194:48): FPR 14 frames at x 20628 (ids 234:63...),
  Prestige Marine 12 frames at x 22788 (ids 236:63...), layered 1920. Tools and how-to: tools/figma-export/README.md.
- Still open from earlier: site-map title wording (Alex's call); FGS 07 phone overlap; dash markers inside client
  recordings; login handoff repack; Prestige Marine 07 3.4 px off at 1280x720.
- No emails until Alex asks again.
