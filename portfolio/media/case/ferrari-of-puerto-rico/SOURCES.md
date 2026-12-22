# Ferrari of Puerto Rico case page: media sources

Every moving picture on `portfolio/ferrari-of-puerto-rico.html` is either Ferrari's own official film, fetched from
ferrari.com's own CDN (thron), or a recording of AAN's own Ferrari of Puerto Rico build. No stock, no generated footage,
no upscaling. Fetched 2026-12-21.

## Ferrari's official films (ferrari.com)

| File | Used in | ferrari.com page | Stream / file fetched | Source | What was done |
|---|---|---|---|---|---|
| `film-amalfi-hero.mp4` / `-m.mp4` | 00 hero | https://www.ferrari.com/en-EN/auto/ferrari-amalfi | `https://ferrari-cdn.thron.com/ios/4AOL2L_VideoLoop_1_STREAMHTTPIOSFULLHD_FK995C.ts/playlist-4300000.m3u8` | 1440 x 1440, 25 fps, 6.52 s (aerial, Amalfi coast and town) | centre crop 1440 x 1080 (desktop), 810 x 1440 scaled to 608 x 1080 (phone); 0.48 s crossfade seam; H.264 High yuv420p, +faststart, no audio |
| `film-amalfi-close.mp4` / `-m.mp4` | close | same | `https://ferrari-cdn.thron.com/ios/3CBBJH_VideoLoop_2_STREAMHTTPIOSFULLHD_GNCE1H.ts/playlist-4300000.m3u8` | 1440 x 1440, 25 fps, 6.59 s (cliffs and sea) | as above; phone crop from the left (the cliff) |
| `film-purosangue.mp4` / `-m.mp4` | 04 Choose | https://www.ferrari.com/en-EN/auto/ferrari-purosangue | `https://ferrari-cdn.thron.com/delivery/public/video/ferrari/59fd54e1-01e6-4bab-8cc9-9c63759ff230/kcye3l/WEBFULLHD/gt-ferrari_purosangue_video_ufficiale_beauty_1920x1080` ("video ufficiale beauty") | 1920 x 1080, 25 fps, 13.19 s | 1.0 to 12.6 s (the near-black first second trimmed); crossfade seam |
| `film-12cilindri.mp4` / `-m.mp4` | 05 Own | https://www.ferrari.com/en-EN/auto/ferrari-12cilindri | `https://ferrari-cdn.thron.com/ios/P9NT9Q_URXMO7_ferrari-12cilindri-official-video_P35EMJ_10_I2PLE6.mp4/P9NT9Q_URXMO7_ferrari-12cilindri-official-video_P35EMJ_10_I2PLE6-4300.m3u8` | 1920 x 1080, 25 fps, 10.06 s | 3.20 to 10.04 s: the single all-white flash frame at 3.16 s is cut out (strobe); crossfade seam |
| `film-ccgt.mp4` / `-m.mp4` | 06 Race (peak) | https://www.ferrari.com/en-EN/corse-clienti/club-competizioni-gt | `https://ferrari-cdn.thron.com/ios/OMJ3RR_30sec_loop_ccgt__1080p_2PYKAP.mp4/OMJ3RR_30sec_loop_ccgt__1080p_2PYKAP-4300.m3u8` | 1920 x 1080, 25 fps, 36.46 s | 0 to 15.48 s (pit lane, wheel change, helmet, aerials, on track, rain: the first eight shots); crossfade seam |

Reduced-motion stills of the films (`still-purosangue-film*.webp` at 11.2 s, `still-12cilindri-film*.webp` at 4.3 s,
the others the loops' first frames) are frames of the same files.

Frame checks done: no baked titles, subtitles, logos or lower thirds in any passage used (the cars' own badges and liveries
are physical). Luma per frame measured; the one strobe (12Cilindri, 3.16 s, Y 235 after Y 20) is cut.

### Looked at and NOT used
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
| `photo-showroom.webp` / `-m.webp` | `img/home/hero-showroom-2000.webp`, `hero-showroom-m-800.webp` |
| `still-purosangue.webp` | `img/inventory/FC329737/13-1600.webp` |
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
