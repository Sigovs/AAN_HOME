"""Round 4 (Esploso): a same-origin copy of the dealer's home HERO, for the case page's opening.
   python3 portfolio/_src/lambo/tools/hero_copy.py      (rebuild whenever the dealer site's hero changes)

Writes portfolio/media/case/lamborghini-miami/hero/index.html from site/index_v5.html: the site's own sprite, its One Pay
Lease bar, its header and its hero with slide 10 of 10 (the Revuelto unveiling film) as the active slide, the ten-dot
control row and the hexagon arrows. The site's own CSS (tokens_v4, main_v4, promo_bar) is copied as is. The menu, the
other nine slides and every script of the site are left out: the case page drives the copy.

One file serves every layer of the explode: index.html#l=film | copy | ctrl | promo | head shows only that layer
(the rest keeps its box, so every layer lines up with the others to the pixel). #l=all shows the whole hero.
The film is the site's own encode, copied byte for byte (no re-encode)."""
import os, re, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
PF = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
SRC = '/Users/alex/Desktop/WORK/PRESTIGE/_____LAMBO PRESTIGE/site/'
DST = os.path.join(PF, 'media/case/lamborghini-miami/hero/')

h = open(SRC + 'index_v5.html', encoding='utf8').read()

def block(start, end):
    i = h.index(start); j = h.index(end, i) + len(end); return h[i:j]

sprite = block('<svg class="sprite"', '</svg>\n')
# the sprite is one <svg> holding <symbol>s; take it up to its own closing tag
i = h.index('<svg class="sprite"'); j = h.index('</symbol>\n</svg>', i) + len('</symbol>\n</svg>'); sprite = h[i:j]
promo = block('<a class="promo"', '</a>\n')
header = block('<header class="site-header"', '</header>')

hero = block('<section class="hero"', '</section>')
# keep slide 10 only, made the first child and active (the CSS shows a non-first slide only under .js, which this copy keeps)
slides = re.findall(r'<article class="hero__slide.*?</article>', hero, re.S)
s10 = [s for s in slides if 'id="hero-slide-10"' in s][0]
s10 = s10.replace('class="hero__slide hero__slide--model', 'class="hero__slide is-active hero__slide--model', 1)
s10 = re.sub(r'data-srcset="', 'srcset="', s10)
s10 = re.sub(r'(<img class="hero__img hero__poster") data-src="', r'\1 src="', s10)
s10 = s10.replace('preload="none"', 'preload="auto"').replace('data-src-d="assets/video/', 'data-src-d="video/').replace('data-src-m="assets/video/', 'data-src-m="video/')
s10 = s10.replace('assets/video/', 'video/')
s10 = re.sub(r'\n\s*<!--.*?-->', '', s10, flags=re.S)
track_start = hero.index('<div class="hero__slides" data-hero-track>')
track_end = hero.index('<div class="hero__controls')
hero = hero[:track_start] + '<div class="hero__slides" data-hero-track>\n        ' + s10 + '\n    </div>\n\n    ' + hero[track_end:]
hero = re.sub(r'\n\s*<!--.*?-->', '', hero, flags=re.S)
# the control row: slide 10 is the current one, its bar running on the slide's own hold (8.8 s, data-hold on the slide)
hero = hero.replace(' aria-current="true"', '')
hero = hero.replace('data-go="9" aria-label="Slide 10 of 10: Lifestyle"', 'data-go="9" aria-label="Slide 10 of 10: Lifestyle" aria-current="true"')
hero = hero.replace('<p class="visually-hidden" data-hero-live aria-live="off" aria-atomic="true"></p>', '')

# links are dropped from the anchors only (the copy is inert); the icons' <use href="#i-..."> stay
A = lambda t: re.sub(r'(<a\b[^>]*?)\s+href="[^"]*"', r'\1', t)
promo = A(promo)
header = A(header)
hero = A(hero)
header = header.replace('src="assets/img/', 'src="img/')

page = f'''<!doctype html>
<html lang="en-US" class="js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Lamborghini Miami, home hero (copy for the case page)</title>
<!-- A copy of the dealer site's home hero (site/index_v5.html), written by portfolio/_src/lambo/tools/hero_copy.py.
     Shown inside the case page as live layers; #l= picks the layer. Not a page of its own. -->
<script>(function (r) {{ var m = /[#&]l=(\\w+)/.exec(location.hash); r.dataset.l = m ? m[1] : 'all'; }})(document.documentElement);</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap" media="print" onload="this.media='all'">
<link rel="stylesheet" href="css/tokens_v4.css">
<link rel="stylesheet" href="css/main_v4.css">
<link rel="stylesheet" href="css/promo_bar.css">
<style>
/* the copy is a picture of the work inside the case page: nothing in it scrolls, takes focus or answers the pointer */
html, body {{ overflow: hidden !important; scrollbar-gutter: auto !important; }}
body {{ pointer-events: none; }}
/* one layer per document: every other part keeps its box (visibility), so the layers line up to the pixel */
html:not([data-l="all"]):not([data-l="film"]), html:not([data-l="all"]):not([data-l="film"]) body,
html:not([data-l="all"]):not([data-l="film"]) .hero, html:not([data-l="all"]):not([data-l="film"]) .hero__slide {{ background: transparent !important; }}
html:not([data-l="all"]) body * {{ visibility: hidden; }}
html[data-l="film"] :is(.hero__media, .hero__media *, .hero__scrim),
html[data-l="copy"] :is(.hero__copy, .hero__copy *),
html[data-l="ctrl"] :is(.hero__actions, .hero__actions *, .hero__controls, .hero__controls *),
html[data-l="promo"] :is(.promo, .promo *),
html[data-l="head"] :is(.site-header, .site-header *) {{ visibility: visible; }}
/* the film layer carries the hero's own black ground and the slide's two vignettes */
html[data-l="film"] .hero__video {{ transition: none; }}
/* the current slide's bar runs on the slide's own hold, as on the site */
@keyframes lm-dot {{ from {{ transform: scaleX(0); }} to {{ transform: scaleX(1); }} }}
.hero__dot[aria-current="true"] .hero__dot-fill {{ animation: lm-dot 8.8s linear infinite; }}
html.lm-still .hero__dot[aria-current="true"] .hero__dot-fill {{ animation: none; transform: scaleX(.62); }}
</style>
</head>
<body inert>
{sprite}

{promo}

{header}

<main id="main">
{hero}
</main>
</body>
</html>
'''
os.makedirs(DST + 'css', exist_ok=True); os.makedirs(DST + 'img', exist_ok=True); os.makedirs(DST + 'video', exist_ok=True)
open(DST + 'index.html', 'w', encoding='utf8', newline='\n').write(page)
for f in ('tokens_v4.css', 'main_v4.css', 'promo_bar.css'):
    shutil.copy2(SRC + 'assets/css/' + f, DST + 'css/' + f)
shutil.copy2(SRC + 'assets/img/bull.svg', DST + 'img/bull.svg')
for f in ('revuelto-launch-loop-d.mp4', 'revuelto-launch-loop-m.mp4', 'revuelto-launch-poster-d.webp', 'revuelto-launch-poster-m.webp'):
    shutil.copy2(SRC + 'assets/video/' + f, DST + 'video/' + f)
print('hero copy written', len(page))
