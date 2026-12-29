# Portfolio FEATURED (Alex, 2026-12-17: "davaj sdelaem featured: Czinger, Puerto Rico Ferrari, Prestige Marine otdel'no,
# Vegas poslednij, Pagani, Ferrari Estore" + duPont, Gunther Werks, Purosangue AGT, Karma, ZT, TARMAC; Rimac "kak preview").
# Every featured project is a full case study. Screens are real renders of each approved build (desktop 1440 + phone 390),
# shot from the project folders in C:\____WORK; facts and colours come from each project's own docs and tokens
# (entry.json per project, written by the capture pass). Rimac: the design screens from AAN's portfolio page (the live
# site was changed by its developers; the design is shown as a preview). Writes own.json + media/detail/<slug>/ + covers.
# Run: python _build_own.py <Puerto Rico shots> <Estore handoff/screens> <featured captures folder> <raw portfolio downloads>
import io, json, os, re, sys
from PIL import Image

PR_DIR, ES_DIR, FEAT, RAW = sys.argv[1:5]
DW, MW = 1280, 600            # stored widths: desktop frame, phone frame
FIRST_MAX = 12000             # a home page is shown whole, up to this height (desktop px at 1440)
ORDER = ["czinger-miami", "ferrari-of-puerto-rico", "ferrari-genuine-store", "prestige-marine", "vegas-auto-gallery", "pagani-of-miami", "lamborghini-miami"]   # + Lamborghini Miami (2026-12-29); trimmed to these six (Alex, 2026-12-17: 'uberi poka vse ostal'nye')


def save(src, dst, width, crop_h=None, crop_w=None, dpr=1):
    im = Image.open(src).convert('RGB')
    if crop_w: im = im.crop((0, 0, min(im.width, crop_w * dpr), im.height))
    if crop_h: im = im.crop((0, 0, im.width, min(im.height, crop_h * dpr)))
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    if im.height > 16000: im = im.crop((0, 0, im.width, 16000))          # webp's own limit is 16383
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, 'WEBP', quality=74, method=6)
    return [im.width, im.height]


def cover(src, dst):
    im = Image.open(src).convert('RGB')
    if im.width / max(1, im.height) > 1.6:        # wider than 16:10 (a 16:9 design board): take the middle
        w = round(im.height * 1.6); x = (im.width - w) // 2; im = im.crop((x, 0, x + w, im.height))
    else:
        im = im.crop((0, 0, im.width, round(im.width / 1.6)))
    im.resize((1440, 900), Image.LANCZOS).save(dst, 'WEBP', quality=78, method=6)


def spec(e, k):
    for a, b in e.get('specs', []):
        if a == k: return b
    return None


def pairs_from(slug, d_dir, pages, dpr_m):
    out = []
    for i, p in enumerate(pages):
        ch = None if i == 0 else 2600
        d = save(os.path.join(d_dir, p['d']), 'media/detail/%s/%02d-d.webp' % (slug, i + 1), DW, ch or FIRST_MAX)
        m = save(os.path.join(d_dir, p['m']), 'media/detail/%s/%02d-m.webp' % (slug, i + 1), MW, int(ch * 1.3) if ch else int(FIRST_MAX * 1.6), 390, dpr_m)
        out.append({'label': p['label'], 'd': d, 'm': m})
    cover(os.path.join(d_dir, pages[0]['d']), 'media/featured/%s.webp' % slug)
    return out


E = {}

# ---- Ferrari of Puerto Rico (site-v3; HANDOFF.md, 19 Nov 2026) ----
pages = [{'label': 'Home', 'd': '01-home-d.png', 'm': '01-home-m.png'}, {'label': 'Pre-owned', 'd': '02-pre-owned-d.png', 'm': '02-pre-owned-m.png'},
         {'label': 'Vehicle page', 'd': '03-vehicle-d.png', 'm': '03-vehicle-m.png'}, {'label': 'Corso Pilota', 'd': '04-corso-pilota-d.png', 'm': '04-corso-pilota-m.png'},
         {'label': 'Our Team', 'd': '05-our-team-d.png', 'm': '05-our-team-m.png'}, {'label': 'Sell or Consign', 'd': '06-sell-or-consign-d.png', 'm': '06-sell-or-consign-m.png'}]
E['ferrari-of-puerto-rico'] = {'slug': 'ferrari-of-puerto-rico', 'name': 'Ferrari of Puerto Rico', 'place': 'San Juan, PR',
    'text': ['The website of the official Ferrari dealer in San Juan, Puerto Rico: pre-owned stock, service and test drives, '
             'motorsports programmes, owners and events, in the Ferrari dealer language.'],
    'specs': [['Client', 'Ferrari of Puerto Rico'], ['Location', 'San Juan, PR'], ['Category', 'Ferrari dealer website'],
              ['Pages', '77'], ['Typeface', 'Ferrari Sans'], ['Year', '2026'], ['Status', 'In preview']],
    'pal': [{'hex': '#181818', 'rgb': '24 24 24', 'name': 'Ground'}, {'hex': '#DA291C', 'rgb': '218 41 28', 'name': 'Rosso Corsa'},
            {'hex': '#8F8F8F', 'rgb': '143 143 143', 'name': 'Grey'}, {'hex': '#D2D2D2', 'rgb': '210 210 210', 'name': 'Light'}],
    'pairs': pairs_from('ferrari-of-puerto-rico', PR_DIR, pages, 2)}

# ---- Ferrari Genuine Store, Cauley Ferrari (mockup v3, approved for build Dec 2026; handoff/HANDOFF.md) ----
es = [('Home', '01-home'), ('Shop', '02-shop'), ('Product, part', '03-product-part'), ('Product, lifestyle', '04-product-lifestyle'),
      ('Bag', '06-bag'), ('Checkout', '07-checkout-delivery'), ('Order confirmed', '09-order-confirmed')]
E['ferrari-genuine-store'] = {'slug': 'ferrari-genuine-store', 'name': 'Ferrari Genuine Store', 'place': 'Cauley Ferrari, Detroit',
    'text': ['An online store for Ferrari Genuine parts, accessories, apparel and collectibles, built inside the Cauley Ferrari site.'],
    'specs': [['Client', 'Cauley Ferrari of Detroit'], ['Category', 'Online store'], ['Platform', 'WooCommerce'],
              ['Flow', 'Shop · Product · Bag · Checkout'], ['Typeface', 'Ferrari Sans'], ['Year', '2026'], ['Status', 'Approved for build']],
    'pal': [{'hex': '#181818', 'rgb': '24 24 24', 'name': 'Grey 900'}, {'hex': '#DA291C', 'rgb': '218 41 28', 'name': 'Red 600'},
            {'hex': '#F7F7F7', 'rgb': '247 247 247', 'name': 'Grey 050'}, {'hex': '#8F8F8F', 'rgb': '143 143 143', 'name': 'Grey 500'}],
    'pairs': pairs_from('ferrari-genuine-store', ES_DIR, [{'label': l, 'd': f + '-1440.png', 'm': f + '-390.png'} for l, f in es], 1)}

# ---- the captured projects (entry.json + shots per folder) ----
# The public words: each project's own facts, shortened for a portfolio reader; internal hand-off wording kept out.
# PAGES: which captured pages are shown (Marine's boat page names a private broker; ZT's inner pages are not yet reviewed).
TEXT = {
    'czinger-miami': 'The home page of Czinger Miami, the only Czinger dealer in Florida: a scroll-scrubbed bench that compares the three 21C expressions, then the engineering, manufacturing and records films and the allocation form.',
    'dupont-registry-select': 'A national luxury and exotic dealer portal: three showrooms, one inventory. Home page, inventory and vehicle page.',
    'ferrari-purosangue-agt': "Ferrari's Purosangue American Grand Tour Atelier Collection on the retailer's own site, in Ferrari's words and films, with a Ferrari Classiche page in the same chrome.",
    'gunther-werks-miami': 'Gunther Werks, the California atelier that re-engineers the air-cooled Porsche 993 in carbon fibre, in Miami: the four programmes in one selector, the atelier, Goodwood, news and events.',
    'karma-of-fuquay': "An updated home page for Karma of Fuquay: Karma's own hero film, a hero rail through the six models and Current Models on black.",
    'pagani-of-miami': 'The site of Pagani of Miami, the official Pagani dealer for the State of Florida: a dark stage of black, white and silver, with a hero film, the lineup and eleven model pages.',
    'prestige-marine': 'Prestige Marine, the Miami boat dealer of the Prestige Imports family: the home page opens on a live sea where you pick a boat seen from above, and her plate and facts arrive beside her.',
    'tarmac-motors': "A dark, mobile-first site for a small independent dealer in Oklahoma City: '80s, '90s and 2000s weekend cars, older classics and plenty of manuals.",
    'vegas-auto-gallery': 'Curated exotic, luxury and collector vehicles in Las Vegas: buying, selling and consigning, service, vehicle sourcing and a VIP experience.',
    'zt-automotive': 'The luxury and exotic house of ZT Automotive: one portal for McLaren, Rolls-Royce, Ferrari, Koenigsegg and Czinger, with showrooms in Charlotte and Minneapolis.',
}
STATUS = {'czinger-miami': 'Handed to developers', 'dupont-registry-select': 'Client approved', 'ferrari-purosangue-agt': 'Classiche client approved',
          'gunther-werks-miami': 'Approved direction', 'karma-of-fuquay': 'Client approved', 'pagani-of-miami': 'Handed to developers',
          'prestige-marine': 'Client approved', 'tarmac-motors': 'Client approved', 'vegas-auto-gallery': 'In preview', 'zt-automotive': 'In client review'}
FIX = {('dupont-registry-select', 'Location'): 'Southern California · Naples · Miami',
       ('tarmac-motors', 'Category'): "Independent dealer, classics and '80s–2000s cars",
       ('ferrari-purosangue-agt', 'Pages'): 'Campaign page, Ferrari Classiche', ('zt-automotive', 'Pages'): 'Home page',
       ('ferrari-purosangue-agt', 'Category'): 'Ferrari retailer campaign pages'}
DROP = {'prestige-marine': {'Boat page'}, 'zt-automotive': {'Inventory', 'Vehicle'}}
for slug in ORDER:
    f = os.path.join(FEAT, slug, 'entry.json')
    if slug in E or not os.path.exists(f): continue
    e = json.load(open(f, encoding='utf-8'))
    specs = [[k, FIX.get((slug, k), STATUS.get(slug, v) if k == 'Status' else v)] for k, v in e['specs']]
    pages = [p for p in e['pages'] if p['label'] not in DROP.get(slug, set())]
    pal = [dict(c, name=re.sub(r'^(cz|color) ', '', re.sub(r'\s*[(/].*', '', c.get('name') or '').lstrip('-').replace('-', ' ')).strip()) for c in e['pal']]   # token name only
    E[slug] = {'slug': slug, 'name': e['name'], 'place': e.get('place'), 'text': [TEXT.get(slug, e['text'][0])], 'specs': specs, 'pal': pal,
               'pairs': pairs_from(slug, os.path.join(FEAT, slug), pages, 2), 'source': e.get('source')}

# ---- Rimac Central Florida: the design, as a preview (the screens from AAN's portfolio page) ----
DET = json.load(open('details.json', encoding='utf-8'))
r = DET.get('rimac-central-florida')
if r:
    raw = sorted(os.listdir(os.path.join(RAW, 'rimac-central-florida')))
    cover(os.path.join(RAW, 'rimac-central-florida', raw[0]), 'media/featured/rimac-central-florida.webp')
    E['rimac-central-florida'] = {'slug': 'rimac-central-florida', 'name': 'Rimac Central Florida', 'text': r['text'], 'shots': r['shots'],
        'specs': [['Client', r['title'] or 'Rimac Central Florida'], ['Category', 'Rimac dealer website'], ['Service', 'Web Site Development'],
                  ['Screens', '%02d' % len(r['shots'])], ['In portfolio since', r['year']], ['Status', 'Design preview']],
        'pal': r['pal'], 'palsrc': 'sampled'}

if 'czinger-miami' in E: E['czinger-miami']['films'] = [{"src": "media/case/czinger-miami/film-b", "label": "Film"}, {"label": "Phone, tablet, phone", "word": "Czinger", "bg": "media/case/czinger-miami/stage-bg-placeholder.webp", "devices": [{"src": "media/case/czinger-miami/home-phone", "kind": "phone", "label": "home page on a phone", "at": "left:0;bottom:-6%;--z:80px;--bob:6s;--ph:0s;z-index:2"}, {"src": "media/case/czinger-miami/home-tablet-l", "kind": "tabletl", "label": "home page on a tablet", "at": "left:10%;top:4%;--z:0px;--bob:7.2s;--ph:-3s;z-index:1"}, {"src": "media/case/czinger-miami/spyder-phone", "kind": "phone", "label": "21C Spyder page on a phone", "at": "right:0;top:18%;--z:150px;--bob:6s;--ph:-6s;z-index:3"}]}, {"src": "media/case/czinger-miami/spyder-scroll", "label": "Scroll, 21C Spyder page"}]   # film B (two directors) + a plain scroll of the Spyder page (Alex, 2026-12-17)

# hand-made entries with no featured/<slug>/entry.json (Lamborghini Miami, 2026-12-29) are kept from the current own.json
if os.path.exists('own.json'):
    for o in json.load(open('own.json', encoding='utf-8')):
        if o.get('slug') in ORDER and o['slug'] not in E: E[o['slug']] = o

OWN = []
for slug in ORDER:
    if slug not in E: print('missing', slug); continue
    e = E[slug]; e['cat'] = spec(e, 'Category') or 'Featured'; OWN.append(e)
io.open('own.json', 'w', encoding='utf-8').write(json.dumps(OWN, ensure_ascii=False, separators=(',', ':')))
print('featured', len(OWN), [o['slug'] for o in OWN])
