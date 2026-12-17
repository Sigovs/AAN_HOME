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
    html = re.sub(r'href="((?:\.\./)?(?:services/|website-development/|login/|search-engine-optimization/|digital-marketing/|social-media-technology/|aan-website-system/)?)index\.html"', r'href="\1index_v2.html"', html)
    html = html.replace('<html', '<html data-v2="' + ('home' if page == 'index.html' else 'inner') + '"', 1)
    out = page[:-5] + '_v2.html'
    io.open(out, 'w', encoding='utf-8', newline='').write(html)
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

# THE LOGIN IS COCKPIT 2 (Alex, 2026-12-17: the design list was switched off, so the Login button must open the chosen
# design, Cockpit 2, in every version). login/index*.html, which every Login link on the site points to, are written as
# redirects to k2*.html (query and hash kept). Radar, the first design, lives on as radar*.html.
if not sys.argv[1:] or 'login/index.html' in sys.argv[1:] or 'login/radar.html' in sys.argv[1:]:
    for suf in ('', '_v2', '_v3'):
        to = 'k2' + suf + '.html'
        stub = ('<!doctype html>\n<html lang="en-US">\n<head>\n<meta charset="UTF-8">\n<meta name="robots" content="noindex">\n'
                '<title>Dealer Login | All Auto Network</title>\n'
                '<!-- built by make_v2.py: the login opens Cockpit 2 (' + to + '); Radar is radar' + suf + '.html -->\n'
                "<script>location.replace('" + to + "' + location.search + location.hash);</script>\n"
                '<meta http-equiv="refresh" content="0; url=' + to + '">\n</head>\n<body style="background:#07080b">\n'
                '<a href="' + to + '">Dealer Login</a>\n</body>\n</html>\n')
        io.open('login/index' + suf + '.html', 'w', encoding='utf-8', newline='').write(stub)
    print('wrote login/index.html, index_v2.html, index_v3.html -> Cockpit 2')
