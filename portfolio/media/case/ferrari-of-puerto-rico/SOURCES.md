# Ferrari of Puerto Rico case page: media sources

Every moving picture on `portfolio/ferrari-of-puerto-rico.html` is either Ferrari's own official film, fetched from
ferrari.com's own CDN (thron), or a recording of AAN's own Ferrari of Puerto Rico build. No stock, no generated footage,
no upscaling. Fetched 2026-12-21.

## Ferrari's official films (ferrari.com)

| File | Used in | ferrari.com page | Stream / file fetched | Source | What was done |
|---|---|---|---|---|---|
| `film-amalfi-hero.mp4` / `-m.mp4` | 00 hero, and the close (the bookend: the same film opens and ends the page) | https://www.ferrari.com/en-EN/auto/ferrari-amalfi | `https://ferrari-cdn.thron.com/ios/4AOL2L_VideoLoop_1_STREAMHTTPIOSFULLHD_FK995C.ts/playlist-4300000.m3u8` | 1440 x 1440, 25 fps, 6.52 s (aerial, Amalfi coast and town) | desktop: BOTTOM crop 1440 x 1080 (y 360 to 1440, the sea at the foot under the words), 6.04 s with a 0.48 s crossfade seam, CRF 24 (2.9 MB); phone: centre crop 810 x 1440 scaled to 608 x 1080 (unchanged); H.264 High yuv420p, +faststart, no audio |
| `film-purosangue.mp4` / `-m.mp4` | 04 Pre-owned (full screen from the chapter's first frame; the tablet lands in the centre, then the words' panel slides in over it and pushes the tablet left) | https://www.ferrari.com/en-EN/auto/ferrari-purosangue | `https://ferrari-cdn.thron.com/delivery/public/video/ferrari/d6a32139-6702-41e1-b483-fcd14fc60f4e/bocxuw/WEBFULLHD/ferrari-purosangue-video-uffi` ("FERRARI PUROSANGUE - VIDEO", thron xcontentId d6a32139-6702-41e1-b483-fcd14fc60f4e) | 1920 x 1080 letterboxed, 25 fps, 143.29 s | letterbox cropped (y 132, h 816); three shots in which the car is lit and whole in every frame (frame-checked): 110.96 s + 1.44 s, 113.08 s + 0.87 s, 120.28 s + 1.16 s; desktop 1306 x 816 crops at x 530 / 606 / 472, phone 460 x 816 crops at x 690 / 760 / 740 (third shot 1.30 s); 3.47 s, CRF 22 (1.66 MB desktop, 0.55 MB phone). Posters and the reduced-motion still are its first frame |
| `film-12cilindri.mp4` / `-m.mp4` | 06 Owners (full bleed, then gives way to the words' column) | https://www.ferrari.com/en-EN/auto/ferrari-12cilindri | `https://ferrari-cdn.thron.com/ios/P9NT9Q_URXMO7_ferrari-12cilindri-official-video_P35EMJ_10_I2PLE6.mp4/P9NT9Q_URXMO7_ferrari-12cilindri-official-video_P35EMJ_10_I2PLE6-4300.m3u8` | 1920 x 1080, 25 fps, 10.06 s | 3.20 to 10.04 s: the single all-white flash frame at 3.16 s is cut out (strobe); crossfade seam |
| `film-ccgt.mp4` / `-m.mp4` | 07 Race (peak) | https://www.ferrari.com/en-EN/corse-clienti/club-competizioni-gt | `https://ferrari-cdn.thron.com/ios/OMJ3RR_30sec_loop_ccgt__1080p_2PYKAP.mp4/OMJ3RR_30sec_loop_ccgt__1080p_2PYKAP-4300.m3u8` | 1920 x 1080, 25 fps, 36.46 s | three passages, no cockpit and no motion-blur shots: 11.50 s + 3.98 s (aerial chase), 16.50 s + 2.20 s (the white car in the wet), 20.52 s + 3.34 s (the yellow and green pair, then the grid); 9.56 s, CRF 27 (3.38 MB, was 4.5 MB); phone 608 x 1080 crop at x 560 (1.24 MB) |

Reduced-motion stills and posters of the films (`still-purosangue-film*.webp` = the Purosangue film's first frame, `still-12cilindri-film*.webp` at 4.3 s,
the others the loops' first frames) are frames of the same files.

Frame checks done: no baked titles, subtitles, logos or lower thirds in any passage used (the cars' own badges and liveries
are physical). Luma per frame measured; the one strobe (12Cilindri, 3.16 s, Y 235 after Y 20) is cut.

### Looked at and NOT used
- Purosangue "video ufficiale beauty" (`59fd54e1-…/gt-ferrari_purosangue_video_ufficiale_beauty_1920x1080`, the film used
  until 2026-12-22): the car is dark or only partly in frame for most of it and whole only at its end, so the cut landed on
  near-black frames. Replaced by the passage above.
- Amalfi `VideoLoop_2` (`film-amalfi-close*`, cliffs and sea): the close used it until 2026-12-22; the close now reuses the
  hero film so the page ends where it began; its files were deleted (nothing referenced them).
- `CAULEY FERRARI/_AUGUST NEW PAGE POURSANG/assets/raw/The Coasts 01 - Conform.mov` (Purosangue, "American Grand Tour"):
  dealer campaign material from the Cauley job; it could not be confirmed on ferrari.com or Ferrari's official channels,
  so by the brief the official ferrari.com Purosangue film is used instead.
- `film 908870e0` (12Cilindri engine-sound graphic, red rings) and `49504b2f` (the V12 turning on black): official, on the
  12Cilindri page, but the first is abstract red graphics and the second centres the engine exactly where the tablet stands.
- Amalfi `VideoLoop_3` (open sea, boats): its foot is too bright for words (Y mean 150).
- The other films the plan lists as rejected (640 x 360 Corso Pilota, baked subtitle Luce, preview-only 296 Challenge,
  unknown-provenance 296 GT Modificata, generated clips).

## The dealer's own photographs (from the build, `site/v3/img/`)

| File | Source |
|---|---|
| `photo-showroom.webp` | `img/home/hero-showroom-2000.webp` |
| `photo-showroom-m.webp` | `img/home/hero-showroom-2000.webp`, a true 4:5 crop (x 930 to 1650, 720 x 900) with the "Ferrari" and "PUERTO RICO" lettering whole |
| `fonts/Ferrari-Sans*.woff2` | `fonts/` of the build (Regular, Medium: the only two weights) |

## Recordings of the build (`rec-home-*`, `rec-race-*`)

Source: `/Users/alex/Desktop/WORK/FERRARI PROJECTS/FERRARI OF PUERTO RICO/site/v3/`, served locally. Recorded frame by
frame (Playwright, CDP virtual time, 30 fps, scrollbar hidden, pointer drawn as a transparent circle), H.264 High yuv420p.
Tablet 820 x 1180 (iPad UA), phone 390 x 844 at DPR 2 exported 480 x 1040, desktop 1440 x 900.

Truth CSS injected into every recording: prices hidden (`.pr-vdp__price`, `.pr-car__price`, `.pr-lead__price`), every
"to be confirmed" span hidden (`.pr-todo`), the three photo-less cars (FP264666, FP267208, FP270555) removed wherever they
appear, the home's drafted "Dealership" block (`.pr-feature--about`) removed and the home's section numbers closed up
(1 to 7). No form is sent; the Purosangue tab opened is Standard equipment, never Dealer description; the Sell or
Consign recording stops above the draft terms; gallery.html, blog, news, Team, Event Schedule and XX are not recorded.

Retired 2026-12-22 with the page's rebuild into one chapter per home section, and deleted (nothing referenced them):
`tall-home*` (the whole home in one piece), `rec-menu*`, `rec-choose-*`, `rec-own-*`, `rec-form-*`, `rec-owners-*`,
`photo-coffee.webp`, `still-12cilindri.webp` / `-p.webp`.

Removed the same day at Alex's request, and deleted (grep: nothing else referenced them): `still-purosangue.webp` / `-p.webp`
(04's still opener, "etu sekciju uberi"), `still-ccgt.webp` / `-p.webp` (07's framed opener: 07 now opens on its film,
"etu kartinku prosto tak nam tozhe ne nado"), `photo-amalfi-evening.webp` / `-m.webp` (B2, the full-screen evening break
between 07 and 08, "eta kartinka nam prosto tak ne nuzhna"; 08 now follows 07).

## 03 Model (`rec-model-range.mp4`, `rec-model-range.webp`), 2026-12-22

Replaced the same day (Alex: the range block standing straight on the page ground, no frame, no site header, no seams):
`rec-model-range.mp4` is recorded from the scratch block alone, 1580 x 740, 12 s loop, the same four models; its ground is
matched to the page's #181818. Re-recorded later the same day with NO light behind the car (Alex: "ne dolzhno byt' takogo
boxa vnutri"): the ground is plain. Chrome plays that ground back as 26,26,26, so the section's own ground is #1a1a1a to
match (measured: section and video both 26,26,26, no edge). The client's
"2026 RANGE" marker with its red line is kept at Alex's request ("slova range tol'ko ostav' tozhe"); the Explore button is
dropped. The page lays a 3-4 % edge fade over it so H.264 drift never shows the rectangle. The whole-screen recording below
(`rec-model.mp4` / `.webp`) was deleted (nothing referenced it). The figures and car cut-outs are the same as below.

Earlier version, deleted:

The 2026 range block after Alex's screen (list of models, the car, four figures, Explore), rebuilt as a recording page and
recorded as the whole screen: the build's own header (index.html at 1900 x 1000), set as on Alex's screen (address in capitals, the horse centred in the top bar, (787) 296-9996, News & Events, the EN language switch), with the block under it, frame by frame
(Playwright, 30 fps, 12 s loop, pointer drawn as a transparent circle), H.264 High yuv420p, CRF 20 (0.6 MB). The page clicks four models in turn: Amalfi, 296 GTB, 849 Testarossa,
12Cilindri, and returns to the Amalfi so the loop closes on its first frame.

Car cut-outs: the build's own `site/img/models/` (amalfi.png, 296-gtb.png, 849-testarossa-cauley.png, 12cilindri.png).
Figures: ferrari.com/en-US model pages, read from the pages' own spec data on 2026-12-22; cc rounded to litres, km/h
converted to mph:

| Model | Engine | 0-100 km/h | Max power | Top speed |
|---|---|---|---|---|
| Amalfi | 3855 cc → 3.9L | 3.3 s | 640 cv | 320 km/h → 199 mph |
| 296 GTB | 2992 cc → 3.0L | 2.9 s | 830 cv (hybrid) | > 330 km/h → >205 mph |
| 849 Testarossa | 3,990 cc → 4.0L | < 2.3 s | 1,050 cv | > 330 km/h → >205 mph |
| 12Cilindri | 6496 cm3 → 6.5L | 2.9 s | 830 cv | > 340 km/h → >211 mph |

Labels as on Alex's screen of the site ("0-60 MPH", "hp"), by his instruction (2026-12-22); the numbers are Ferrari's 0-100 km/h
times and cv figures under those labels.

## Home, one section per chapter (`rec-s-*`), 2026-12-22

Chapters 02 and 04 to 10 each show one section of the build's home page (`index.html`) on a tablet, and the same section
on the phone, as a loop. Source: the build above, served locally. Recorded frame by frame with Playwright: the page clock
installed and stepped 33.3 ms per frame, every running CSS / Web Animation paused and set to the same time, 30 fps; the
site's Lenis not loaded (scroll set directly, eased in the scenario); the pointer drawn as a transparent 30 px circle; on
the phone, touches sent as real touch events. Same truth CSS as above, plus the home's section numbers closed up after the
removed block (6, 7, 8 shown as 5, 6, 7). No form is sent. Tablet: iPad UA, DPR 2, 1180 x 820 landscape or 820 x 1180
portrait; phone: iPhone UA, 390 x 844 at DPR 2, exported 480 x 1040. H.264 High yuv420p, +faststart, no audio, CRF 24 to 29; a 12-frame crossfade closes every loop except Home and Service, which end where they start.
Each poster (`.webp`) is the clip's first frame. Seams measured (mean luma step last frame to first, 0 to 255): 0.7 to 2.8.

| File (tablet / phone) | Chapter | Size | Length | What it shows |
|---|---|---|---|---|
| `rec-s-hero-tab` / `-phone` | 02 Home | 1180 x 820, 0.74 MB / 0.33 MB | 10.0 s | the home's hero, the pointer over Discover and Our team (no click) |
| `rec-s-cpo-tab` / `-phone` | 04 Pre-owned | 1180 x 820 / 480 x 1040, 0.89 MB / 0.50 MB | 14 s | re-recorded 2026-12-22 at ONE fixed page level (tablet scrollY 1655, phone 1559, logged on every frame, no drift): the section heading and whole cards stay still while the rail is dragged left twice and back twice; then More details opens the Purosangue and her page's hero holds 3.6 s; a 12-frame crossfade closes the loop. The three cars without photographs are left out, as in every recording of the build |
| `rec-s-service-tab` / `-phone` | 05 Service | 1180 x 820, 0.79 MB / 0.47 MB | 10.0 s | the Service & Maintenance band, the pointer on Schedule Service and Contact Service Team (no click) |
| `rec-s-owners-tab` / `-phone` | 06 Owners | 820 x 1180, 0.35 MB / 0.77 MB | 12.0 s | the four ownership tiles with their hover rings; the page opened is Ferrari Factory Warranty (phone: scroll through the tiles, tap Explore Warranty) |
| `rec-s-news-tab` / `-phone` | 08 News | 1180 x 820, 0.43 MB / 0.29 MB | 11.6 s | the news slider stepped by its dots back to the first card (its autoplay stopped so the loop closes) |
| `rec-s-value-tab` / `-phone` | 09 Value | 1180 x 820, 0.30 MB / 0.15 MB | 14.0 s | Get Estimate to the valuation form; intent "Know its value", year 2024, Model typed "296 GTB" (tablet also Trim "Assetto Fiorano"); native select popups do not render in a recording, so the chosen value is shown; never sent |
| `rec-s-events-tab` / `-phone` | 10 Events | 820 x 1180, 1.23 MB / 1.30 MB | 14.0 s | `gallery-amalfi-evening.html` (the dealer's Amalfi evening album, 28 Aug 2026, 12 photographs): the top of the album, a scroll down to the showroom facade (photograph 4), the facade opened full screen in the site's own lightbox, Next to photograph 5, Close, the scroll back to the top; the last frame is the first. Recorded 2026-12-22 like the others (fake clock, 30 fps, DPR 2, Lenis not loaded, every photograph and its full-size file loaded first; phone taps as real touch events), CRF 24. It replaces `rec-s-moments-*` (the Instagram grid: six 118 px tiles with no hover or lightbox, nothing to act on; Alex: "hrenovoe video vyshlo ... vzjat' s events"), deleted. |

## Grain (`grain.png`), 2026-12-22

Generated by us (All Auto Network), not from any source: a 256 px tile of fine monochrome noise at low alpha, laid over the
page's plain #181818 ground (Alex: "add some noise on backgrounds"), the 04 words' panel included. Films, recordings and the
tablets sit above it and stay clean; the site map keeps its own grain (an inline SVG turbulence in the page's CSS).
