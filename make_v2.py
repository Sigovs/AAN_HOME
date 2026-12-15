"""Build the parallel "v2" font variant: the same four pages, set in Big Shoulders Display + Archivo.

Run from the project root:  python make_v2.py
It reads index.html, services/index.html, website-development/index.html and login/index.html and writes
index_v2.html beside each. A v2 page is its original plus the two font links and fonts-new/v2-fonts.css,
with the links between the four pages pointed at the v2 copies. Nothing else differs, so after changing an
original page, run this again and its v2 copy follows. All v2 type rules live in fonts-new/v2-fonts.css.
"""
import io, re

PAGES = ['index.html', 'services/index.html', 'website-development/index.html', 'login/index.html',
         'search-engine-optimization/index.html', 'digital-marketing/index.html',
         'social-media-technology/index.html', 'aan-website-system/index.html']
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600;700&family=Big+Shoulders+Display:wght@100..900&display=swap" rel="stylesheet">\n')
VERSION = '53'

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
    out = page.replace('index.html', 'index_v2.html')
    if page == 'login/index.html':
        # the V2 login is a page of its own (the live 3D roof scene), built by hand: keep it
        print('kept', out, '(hand-built)')
    else:
        io.open(out, 'w', encoding='utf-8', newline='').write(html)
        print('wrote', out)
    # V3: the same pages again, plus fonts-new/v3-home.css. Home: the services as two glass cards on the right.
    # All pages: header and footer in the page column, square plates. Links between the pages go to the v3 copies.
    v3 = html.replace('<html data-v2=', '<html data-v3 data-v2=', 1).replace('index_v2.html', 'index_v3.html')
    v3 = v3.replace('</head>', '<link rel="stylesheet" href="' + up + 'fonts-new/v3-home.css?v=' + VERSION + '">\n</head>', 1)
    out3 = page.replace('index.html', 'index_v3.html')
    io.open(out3, 'w', encoding='utf-8', newline='').write(v3)
    print('wrote', out3)
