# Ferrari of Puerto Rico case page: media sources

Every moving picture on `portfolio/ferrari-of-puerto-rico.html` is either Ferrari's own official film, fetched from
ferrari.com's own CDN (thron), or a recording of AAN's own Ferrari of Puerto Rico build. No stock, no generated footage,
no upscaling. Fetched 2026-12-21.

## Ferrari's official films (ferrari.com)

| File | Used in | ferrari.com page | Stream / file fetched | Source | What was done |
|---|---|---|---|---|---|
| `film-amalfi-hero.mp4` / `-m.mp4` | 00 hero, and the close (the bookend: the same film opens and ends the page) | https://www.ferrari.com/en-EN/auto/ferrari-amalfi | `https://ferrari-cdn.thron.com/ios/4AOL2L_VideoLoop_1_STREAMHTTPIOSFULLHD_FK995C.ts/playlist-4300000.m3u8` | 1440 x 1440, 25 fps, 6.52 s (aerial, Amalfi coast and town) | desktop: BOTTOM crop 1440 x 1080 (y 360 to 1440, the sea at the foot under the words), 6.04 s with a 0.48 s crossfade seam, CRF 24 (2.9 MB); phone: centre crop 810 x 1440 scaled to 608 x 1080 (unchanged); H.264 High yuv420p, +faststart, no audio |
| `film-purosangue.mp4` / `-m.mp4` | 04 Choose (the signature cut: still, then this film in the same box) | https://www.ferrari.com/en-EN/auto/ferrari-purosangue | `https://ferrari-cdn.thron.com/delivery/public/video/ferrari/d6a32139-6702-41e1-b483-fcd14fc60f4e/bocxuw/WEBFULLHD/ferrari-purosangue-video-uffi` ("FERRARI PUROSANGUE - VIDEO", thron xcontentId d6a32139-6702-41e1-b483-fcd14fc60f4e) | 1920 x 1080 letterboxed, 25 fps, 143.29 s | letterbox cropped (y 132, h 816); three shots in which the car is lit and whole in every frame (frame-checked): 110.96 s + 1.44 s, 113.08 s + 0.87 s, 120.28 s + 1.16 s; desktop 1306 x 816 crops at x 530 / 606 / 472, phone 460 x 816 crops at x 690 / 760 / 740 (third shot 1.30 s); 3.47 s, CRF 22 (1.66 MB desktop, 0.55 MB phone). Posters and the reduced-motion still are its first frame |
| `film-12cilindri.mp4` / `-m.mp4` | 05 Own | https://www.ferrari.com/en-EN/auto/ferrari-12cilindri | `https://ferrari-cdn.thron.com/ios/P9NT9Q_URXMO7_ferrari-12cilindri-official-video_P35EMJ_10_I2PLE6.mp4/P9NT9Q_URXMO7_ferrari-12cilindri-official-video_P35EMJ_10_I2PLE6-4300.m3u8` | 1920 x 1080, 25 fps, 10.06 s | 3.20 to 10.04 s: the single all-white flash frame at 3.16 s is cut out (strobe); crossfade seam |
| `film-ccgt.mp4` / `-m.mp4` | 06 Race (peak) | https://www.ferrari.com/en-EN/corse-clienti/club-competizioni-gt | `https://ferrari-cdn.thron.com/ios/OMJ3RR_30sec_loop_ccgt__1080p_2PYKAP.mp4/OMJ3RR_30sec_loop_ccgt__1080p_2PYKAP-4300.m3u8` | 1920 x 1080, 25 fps, 36.46 s | three passages, no cockpit and no motion-blur shots: 11.50 s + 3.98 s (aerial chase), 16.50 s + 2.20 s (the white car in the wet), 20.52 s + 3.34 s (the yellow and green pair, then the grid); 9.56 s, CRF 27 (3.38 MB, was 4.5 MB); phone 608 x 1080 crop at x 560 (1.24 MB) |

Reduced-motion stills of the films (`still-purosangue-film*.webp` = the Purosangue film's first frame, `still-12cilindri-film*.webp` at 4.3 s,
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
| `still-purosangue.webp` | `img/inventory/FC329737/13-1600.webp` |
| `still-purosangue-p.webp` | the same photograph, a 4:5 portrait crop for the phone (x 473 to 1327, 854 x 1067) |
| `still-12cilindri.webp` / `-p.webp` | `img/warranty/hero-12cilindri-1920.webp`, `hero-12cilindri-p-1536.webp` |
| `still-ccgt.webp` / `-p.webp` | `img/ccgt/hero-1920.webp`, `hero-p-1152.webp` |
| `photo-coffee.webp` | `img/gallery/coffee-event/01-1400.webp` |
| `photo-amalfi-evening.webp` | `img/gallery/amalfi-evening/01-1400.webp` |
| `fonts/Ferrari-Sans*.woff2` | `fonts/` of the build (Regular, Medium: the only two weights) |

## Recordings of the build (`rec-*.mp4`, `tall-home*`)

Source: `/Users/alex/Desktop/WORK/FERRARI PROJECTS/FERRARI OF PUERTO RICO/site/v3/`, served locally. Recorded frame by
frame (Playwright, CDP virtual time, 30 fps, scrollbar hidden, pointer drawn as a transparent circle), H.264 High yuv420p.
Tablet 820 x 1180 (iPad UA), phone 390 x 844 at DPR 2 exported 480 x 1040, desktop 1440 x 900.

Truth CSS injected into every recording: prices hidden (`.pr-vdp__price`, `.pr-car__price`, `.pr-lead__price`), every
"to be confirmed" span hidden (`.pr-todo`), the three photo-less cars (FP264666, FP267208, FP270555) removed wherever they
appear, the home's drafted "Dealership" block (`.pr-feature--about`) removed and the home's section numbers closed up
(1 to 7). No form is sent; the Purosangue tab opened is Standard equipment, never Dealer description; the Sell or
Consign recording stops above the draft terms; gallery.html, blog, news, Team, Event Schedule and XX are not recorded.

`tall-home.webp` / `tall-home-phone.jpg`: the whole home captured in one piece with the site's pinned chapters stood
down (reduced motion), checked for doubled or missing sections.

## 03 Model (`rec-model.mp4`, `rec-model.webp`), 2026-12-22

The 2026 range block after Alex's screen (list of models, the car, four figures, Explore), rebuilt as a recording page and
recorded as the whole screen: the build's own header (index.html at 1900 x 1000) with the block under it, frame by frame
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
