"""Build the parallel "v2" font variant: the same four pages, set in Big Shoulders Display + Archivo.

Run from the project root:  python make_v2.py
It reads index.html, services/index.html, website-development/index.html and login/index.html and writes
index_v2.html beside each. A v2 page is its original plus the two font links and fonts-new/v2-fonts.css,
with the links between the four pages pointed at the v2 copies. Nothing else differs, so after changing an
original page, run this again and its v2 copy follows. All v2 type rules live in fonts-new/v2-fonts.css.
"""
import io, re, sys

PAGES = ['index.html', 'services/index.html', 'website-development/index.html', 'login/radar.html',
         'search-engine-optimization/index.html', 'digital-marketing/index.html',
         'social-media-technology/index.html', 'aan-website-system/index.html']
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700&family=Big+Shoulders+Display:wght@100..900&display=swap" rel="stylesheet">\n')
VERSION = '53'
# optional: build only the pages named on the command line, e.g.  python make_v2.py login/index.html
if sys.argv[1:]:
    ARGS = sys.argv[1:] + (['login/radar.html'] if 'login/index.html' in sys.argv[1:] else [])   # the old name still builds the login
    PAGES = [p for p in PAGES if p in ARGS]


# THE V2 HOME IS THE 3D PIT LANE (Alex, 2026-12-22: "ostavljaem toljko novij 3d scene"; the old hero "coment put poka").
# index_v2.html gets the live three.js scene (___INDEX_SCENE_3D/AAN 3 D SCENE/AAN 3D LIVE, the scroll version) behind
# the page's own header and footer: fx/home-3d.css + fx/home-3d-body.html. The old hero's video stays in the page,
# switched off inside <template data-old-hero>, so it can come back; its words and titles stay as they were (Alex,
# 2026-12-22: "verni texti i titles kak bilo"). v1 and v3 keep it.
H3D_ROOT = '___INDEX_SCENE_3D/AAN%203%20D%20SCENE/AAN%203D%20LIVE/'
def _wrap_div(html, start):
    """wrap the <div ...> that begins at `start` (and everything up to its matching </div>) in an inert template"""
    i, depth = start, 0
    while True:
        o, c = html.find('<div', i), html.find('</div>', i)
        if o != -1 and o < c: depth += 1; i = o + 4
        else:
            depth -= 1; i = c + 6
            if depth == 0: break
    return html[:start] + '<template data-old-hero>' + html[start:i] + '</template>' + html[i:]
def home_3d(html):
    html = html.replace('</head>', '<link rel="stylesheet" href="fx/home-3d.css?v=' + VERSION + '">\n'
        '<script type="importmap">{ "imports": { "three": "./' + H3D_ROOT + 'vendor/three/build/three.module.min.js" } }</script>\n</head>', 1)
    html = html.replace('<body class="home ', '<body data-mode="hero" data-root="' + H3D_ROOT + '" class="home ', 1)
    # the old car's effects go (fx/car-fx.js, car-lights.js); the headline is set and swapped plainly by fx/home-3d-body.html
    html = re.sub(r'<script src="fx/car-(?:fx|lights)\.js[^>]*></script>\n', '', html)
    html = re.sub(r'<link rel="stylesheet" href="fx/car-(?:fx|lights)\.css[^>]*>\n', '', html)
    a = html.index('<video id="home-video"'); b = html.index('</video>', a) + len('</video>')
    html = html[:a] + '<!-- the old hero, off for now -->\n<template data-old-hero>' + html[a:b] + '</template>' + html[b:]
    # one screen of hero, then the sections below it (fx/home-sections.html), then the page's footers at the very end
    a = html.index('\t<footer>'); b = html.index('</footer>', html.index('<footer class="foot mc-home">')) + len('</footer>')
    feet = html[a:b]; html = html[:a] + html[b:]
    # the scene's stage sits inside the hero, held (sticky) with its words through the hero's pin stop
    h = html.index('<div class="home-banner-car">') + len('<div class="home-banner-car">')
    html = html[:h] + '\n' + io.open('fx/home-3d-stage.html', encoding='utf-8').read() + html[h:]
    k = html.index('</div>', html.index('</section>', html.index('<div class="home-banner-car">'))) + len('</div>')
    html = html[:k] + '\n<!-- below the hero: fx/home-sections.html -->\n' + io.open('fx/home-sections.html', encoding='utf-8').read() + feet + html[k:]
    body = io.open('fx/home-3d-body.html', encoding='utf-8').read()
    k = html.rindex('</body>')
    return html[:k] + '\n<!-- the 3D hero: fx/home-3d-body.html -->\n' + body + html[k:]

for page in PAGES:
    html = io.open(page, encoding='utf-8').read()
    up = '../' if '/' in page else ''
    extra = ('<!-- v2: Big Shoulders Display + Archivo. Built by make_v2.py from ' + page.split('/')[-1] + '; do not edit by hand -->\n'
             + FONTS + '<link rel="stylesheet" href="' + up + 'fonts-new/v2-fonts.css?v=' + VERSION + '">\n')
    if page == 'index.html':
        extra += '<script src="fx/v2-line.js?v=' + VERSION + '" defer></script>\n'
    head_end = html.index('</head>')
    html = html[:head_end] + extra + html[head_end:]
    # links between the four pages go to the v2 copies
    html = re.sub(r'href="((?:\.\./)?(?:services/|website-development/|login/|portfolio/|search-engine-optimization/|digital-marketing/|social-media-technology/|aan-website-system/)?)index\.html"', r'href="\1index_v2.html"', html)
    html = html.replace('<html', '<html data-v2="' + ('home' if page == 'index.html' else 'inner') + '"', 1)
    out = page[:-5] + '_v2.html'
    io.open(out, 'w', encoding='utf-8', newline='').write(home_3d(html) if page == 'index.html' else html)
    print('wrote', out)
    # V3: the same pages again, plus fonts-new/v3-home.css. Home: the services as two glass cards on the right.
    # All pages: header and footer in the page column, square plates. Links between the pages go to the v3 copies.
    v3 = html.replace('<html data-v2=', '<html data-v3 data-v2=', 1).replace('index_v2.html', 'index_v3.html')
    v3 = v3.replace('</head>', '<link rel="stylesheet" href="' + up + 'fonts-new/v3-home.css?v=' + VERSION + '">\n</head>', 1)
    out3 = page[:-5] + '_v3.html'
    io.open(out3, 'w', encoding='utf-8', newline='').write(v3)
    print('wrote', out3)

# THE LOGIN DESIGNS (Alex, 2026-12-16: "u nas prosto 3 versii"). The login has several designs (Radar, Roof, Cockpit,
# Cockpit 2), and each exists in the site's three versions, so the logo only changes the version and the tray at the
# foot only changes the design. Radar is login/index.html (built above). The others are hand-built as v2 pages
# (login/<name>_v2.html); their v1 and v3 copies are derived here the other way round: v1 drops the v2 fonts and
# points its links at the v1 pages, v3 adds fonts-new/v3-home.css and points them at the v3 pages.
LOGIN_HAND = ['roof', 'k', 'k2']
if not sys.argv[1:] or 'login/index.html' in sys.argv[1:] or 'login/radar.html' in sys.argv[1:]:
    for name in LOGIN_HAND:
        src = 'login/' + name + '_v2.html'
        html = io.open(src, encoding='utf-8').read()
        note = '<!-- built by make_v2.py from ' + name + '_v2.html; do not edit by hand -->\n'
        v1 = html.replace(' data-v2="inner"', '', 1)
        v1 = re.sub(r'<link rel="preconnect" href="https://fonts\.(?:googleapis|gstatic)\.com"[^>]*>\n', '', v1)
        v1 = re.sub(r'<link href="https://fonts\.googleapis\.com/css2[^>]*>\n', '', v1)
        v1 = re.sub(r'<link rel="stylesheet" href="\.\./fonts-new/v2-fonts\.css[^>]*>\n', '', v1)
        v1 = v1.replace('index_v2.html', 'index.html').replace('</head>', note + '</head>', 1)
        io.open('login/' + name + '.html', 'w', encoding='utf-8', newline='').write(v1)
        v3 = html.replace('<html data-v2=', '<html data-v3 data-v2=', 1).replace('index_v2.html', 'index_v3.html')
        v3 = v3.replace('</head>', note + '<link rel="stylesheet" href="../fonts-new/v3-home.css?v=' + VERSION + '">\n</head>', 1)
        io.open('login/' + name + '_v3.html', 'w', encoding='utf-8', newline='').write(v3)
        print('wrote login/' + name + '.html, login/' + name + '_v3.html')

# THE LOGIN IS COCKPIT 2 (Alex, 2026-12-17). login/index*.html, which every Login link on the site points to, are written as
# full copies of k2*.html, not as redirects: a redirect page drops the page transition, and every move between pages
# must stretch (the whip; Alex: "vse dolzhny s tjaguchkoj"). Radar, the first design, lives on as radar*.html.
if not sys.argv[1:] or 'login/index.html' in sys.argv[1:] or 'login/radar.html' in sys.argv[1:]:
    for suf in ('', '_v2', '_v3'):
        page = io.open('login/k2' + suf + '.html', encoding='utf-8').read()
        io.open('login/index' + suf + '.html', 'w', encoding='utf-8', newline='').write(page)
    print('wrote login/index.html, index_v2.html, index_v3.html = Cockpit 2')
