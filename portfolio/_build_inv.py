"""Builds the whole-page copies shown in frames on the Prestige Marine case page C, from the Marine review build:
- media/case/prestige-marine/site-inventory.html, section 02 / Inventory (Alex, 2026-12-21: the page whole, no scrolling inside);
  the 2026 Tecnomar new build is left out ("uberi ... poslednjuju lodku"): 8 boats, two rows of four;
- media/case/prestige-marine/site-vd56.html, section 04 / Boat page, the VanDutch 56 page whole (Alex: "04 ... kak 02 celikom").
Each page's stylesheets are inlined with every vh / svh / dvh / lvh turned into px for a 900 px window, so the page keeps its true
proportions when the frame is as tall as the whole page; everything else (images, scripts, links) resolves to the review build
through <base>.
Run: python3 portfolio/_build_inv.py   (needs network)"""
import re, urllib.request, pathlib
BASE = 'https://sigovs.github.io/PRESTIGE-_MARINE/site/'
OUT = pathlib.Path(__file__).parent / 'media/case/prestige-marine'
H = 900
get = lambda u: urllib.request.urlopen(u).read().decode('utf-8')
def px(m): return f'{float(m.group(1)) * H / 100:g}px'

# a page shown whole in a frame as tall as itself has no scroll of its own, so its scroll-driven entrances stall half way (the
# hero copy, Similar boats, Talk): the copy runs in its own reduced-motion mode, where everything stands in place, and the surf
# in its footer and the film on its first screen are started by hand
STILL = '''<script>(function () { var mm = window.matchMedia.bind(window), no = function () {};
  window.matchMedia = function (q) { return /prefers-reduced-motion:\\s*reduce/.test(q) ? { matches: true, media: q, onchange: null, addListener: no, removeListener: no, addEventListener: no, removeEventListener: no } : mm(q); };
  addEventListener('load', function () { document.querySelectorAll('video[data-surf], video[data-film-loop]').forEach(function (v) {
    v.querySelectorAll('source[data-src]').forEach(function (s) { s.src = s.dataset.src; s.removeAttribute('data-src'); }); v.load(); v.play().catch(no); }); });
})();</script>'''

def build(page, out, drop=None, still=False):
    s = get(BASE + page)
    if drop:
        i = s.index('href="' + drop + '"')
        a = s.rfind('<li class="boat', 0, i); b = s.index('</li>', i) + len('</li>')
        s = s[:a].rstrip(' ') + s[b:].lstrip('\n')
    for href in re.findall(r'href="(assets/css/[^"]+)"', s):
        css = re.sub(r'(?<![\w.-])(-?\d*\.?\d+)(?:s|d|l)?vh\b', px, get(BASE + href))
        css = re.sub(r'url\((["\']?)(?!data:|https?:|/)', lambda m: f'url({m.group(1)}{BASE}assets/css/', css)   # its own images stay on the review build
        s = re.sub(r'<link[^>]*href="' + re.escape(href) + r'"[^>]*>', lambda m: '<style>\n' + css + '\n</style>', s)   # inline: a <base> page cannot point back at our own files
    s = s.replace('<head>', '<head>\n<base href="' + BASE + '">\n<!-- AAN case page copy, built by portfolio/_build_inv.py: '
                  + page + ' whole, vh fixed at a 900 px window. -->' + (STILL if still else ''), 1)
    (OUT / out).write_text(s)
    print(out, 'boats', s.count('<li class="boat'))

build('inventory.html', 'site-inventory.html', 'boat-2026-tecnomar-lamborghini-63.html')
build('boat-2027-vandutch-56.html', 'site-vd56.html', still=True)
