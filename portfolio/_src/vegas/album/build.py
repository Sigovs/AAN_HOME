"""Builds portfolio/vegas-auto-gallery.html from page.html (+ the shared chrome). Run from anywhere:
   python3 portfolio/_src/vegas/album/build.py
The view and the motion are the Lamborghini Miami case's (Alex, 2026-12-29: "luchshe kak Lambo"), copied, never shared.
The cars are the dealer's own stock photographs (vegasautogallery.com/used-inventory, 29 Dec 2026), cropped above the
caption plate the site prints into each photo; the names are the site's own titles. Prices appear only in 03, read from the\nledger prices-2026-12-30.json and dated on the page."""
import os, re, hashlib, html
HERE = os.path.dirname(os.path.abspath(__file__))
PF = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
M = 'media/case/vegas-auto-gallery'
CARS = {
    '00': '2018 Mercedes-Benz G 65 AMG', '01': '2020 Ferrari 488 Pista', '02': '2020 Ford GT', '03': '1993 Jaguar XJ220',
    '05': '2016 Lamborghini Aventador SV', '06': '2023 Ferrari 812 GTS', '08': '2025 Ferrari SF90 Spider',
    '09': '2025 Lamborghini Revuelto', '11': '2022 McLaren 765LT', '12': '2019 Porsche 911 GT2 RS',
    '18': '2025 Ferrari Purosangue', '20': '2021 Ferrari 812 GTS', '22': '2026 Ferrari Purosangue', '25': '2021 McLaren 765LT',
    '28': '2024 Lamborghini Hurac\u00e1n STO', '30': '2019 Porsche 911 Speedster', '36': '2016 Ferrari F12 Berlinetta',
    '39': '2016 Dodge Viper ACR', '40': '2022 Ferrari F8 Tributo', '44': '1991 Porsche 911 Turbo',
    '47': '2024 Lamborghini Hurac\u00e1n EVO', '54': '2026 Lamborghini Temerario', '55': '2024 McLaren 750S'}
W, H = 1848, 1040
LZ = ' loading="lazy"'

def V(rel):
    return hashlib.md5(open(os.path.join(PF, M, rel), 'rb').read()).hexdigest()[:8]

def img(i, sizes, lazy=True):
    alt = f'{CARS[i]}, in front of the dealer\'s wall'
    return (f'<img src="{M}/cars/c{i}-1280.webp?v={V(f"cars/c{i}-1280.webp")}" srcset="{M}/cars/c{i}-640.webp 640w, {M}/cars/c{i}-1280.webp 1280w, '
            f'{M}/cars/c{i}-1848.webp 1848w" sizes="{sizes}" width="{W}" height="{H}" alt="{html.escape(alt)}"{LZ if lazy else ""} decoding="async">')

def tile(i):
    sizes = '(max-width: 767px) calc(100vw - 48px), 376px' if i in ('00', '01') else '(max-width: 767px) calc(100vw - 48px), 512px'
    return f'<figure class="va-car va-car--one">{img(i, sizes, i != "02")}<figcaption class="va-car-n">{html.escape(CARS[i])}</figcaption></figure>'

# 03 In stock: seven cars from the live stock, the dearest first, title and price exactly as vegasautogallery.com printed them
# on 30 Dec 2026; the ledger prices-2026-12-30.json is the only source and this list is read from it.
# Each photograph is cut to the car (CROP: x, y, w, h in the 1848 x 1040 source; the card takes the crop's proportion), so the
# wall and the dealer's shield fall away; PCROP is the phone's cut where it differs. Place and size per layout live in the CSS
# (.va-lot--1 ... --7); each card has its own parallax depth (data-k: the smaller the card, the nearer and faster).
import json
LEDGER = json.load(open(os.path.join(HERE, 'prices-2026-12-30.json'), encoding='utf-8'))
LOT_PHOTO = {'C220752': '03', 'STKA04270': '05', 'V166313': '07', 'V317144': '08', 'VA02682': '09', 'V765018': '11', '155169A': '12'}
CROP = {'03': (100, 300, 1634, 700),     # XJ220, the lead, 21:9, the whole car under the shield
        '05': (940, 140, 720, 900),      # Aventador SV, 4:5, the rear haunch and the wing
        '07': (600, 280, 1140, 760),     # F430 Scuderia, 3:2, front wheel to tail
        '08': (0, 420, 620, 620),        # SF90 Spider, 1:1, the face
        '09': (800, 140, 720, 900),      # Revuelto, 4:5, the door up
        '11': (500, 300, 700, 700),      # 765LT, 1:1, the front wheel and the cockpit
        '12': (560, 250, 1185, 790)}     # GT2 RS, 3:2, front wheel to the wing
PCROP = {'03': (560, 200, 1200, 800)}    # the phone's lead is full width: 3:2, front wheel to tail
LOT_K = ['.22', '-.12', '.1', '-.15', '.02', '-.06', '.16']
ARROW = ('<svg class="va-lot-i" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">'
         '<path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>')

def lot(n, c):
    i = LOT_PHOTO[c['stock']]
    x, y, w, h = CROP[i]; px, py, pw, ph = PCROP.get(i, CROP[i])
    crop = f'--cx:{x};--cy:{y};--cw:{w};--ch:{h};--pcx:{px};--pcy:{py};--pcw:{pw};--pch:{ph}'
    sizes = '(max-width: 767px) 200vw, 120vw'
    pic = (f'<img src="{M}/cars/c{i}-1280.webp?v={V(f"cars/c{i}-1280.webp")}" srcset="{M}/cars/c{i}-640.webp?v={V(f"cars/c{i}-640.webp")} 640w, '
           f'{M}/cars/c{i}-1280.webp?v={V(f"cars/c{i}-1280.webp")} 1280w, {M}/cars/c{i}-1848.webp?v={V(f"cars/c{i}-1848.webp")} 1848w" '
           f'sizes="{sizes}" width="{W}" height="{H}" alt=""{LZ} decoding="async">')
    t, pr = html.escape(c['title']), html.escape(c['price'])
    return (f'<li class="va-lot va-lot--{n + 1}" data-k="{LOT_K[n]}" style="{crop}"><a class="va-lot-a" href="{html.escape(c["vdp"])}" target="_blank" rel="noopener" '
            f'aria-label="{t}, {pr}. Opens its page on vegasautogallery.com in a new tab.">'
            f'<span class="va-lot-ph">{pic}</span><span class="va-lot-c"><span class="va-lot-n">{t}{ARROW}</span>'
            f'<span class="va-lot-p">{pr}</span></span></a></li>')
stock = ''.join(lot(n, c) for n, c in enumerate(LEDGER['cars']))

def rec(name, what, pre='none'):
    d, m = f'd-{name}', f'm-{name}'
    return (f'<figure class="va-rec" data-rec><video muted loop playsinline preload="{pre}" data-src="{M}/{d}.mp4?v={V(d + ".mp4")}" '
            f'data-src-m="{M}/{m}.mp4?v={V(m + ".mp4")}" poster="{M}/{d}.webp?v={V(d + ".webp")}" '
            f'data-poster-m="{M}/{m}.webp?v={V(m + ".webp")}" aria-label="Recording: {what}"></video></figure>')

def ph(name, what, cls=''):
    tag = 'div' if cls else 'li'
    c = f' {cls}' if cls else ''
    return (f'<{tag} class="va-ph{c}" data-rec><video muted loop playsinline preload="none" data-src="{M}/{name}.mp4?v={V(name + ".mp4")}" '
            f'poster="{M}/{name}.webp?v={V(name + ".webp")}" aria-label="Phone recording: {what}"></video></{tag}>')

def ver(rel):
    return hashlib.md5(open(os.path.join(PF, rel), 'rb').read()).hexdigest()[:8]

src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
hdr = open(os.path.join(PF, '_chrome_header.html'), encoding='utf-8').read().strip()
ftr = open(os.path.join(PF, '_chrome_footer.html'), encoding='utf-8').read().strip()
out = src.replace('{{HEADER}}', hdr).replace('{{FOOTER}}', ftr).replace('{{STOCK}}', stock)
out = re.sub(r'\{\{CAR:(\w+)\}\}', lambda m: tile(m.group(1)), out)
out = re.sub(r'\{\{REC:([\w-]+):([^}:]+)(?::(\w+))?\}\}', lambda m: rec(m.group(1), m.group(2), m.group(3) or 'none'), out)
out = re.sub(r'\{\{PH:([\w-]+):([^}:]+)(?::([\w-]+))?\}\}', lambda m: ph(m.group(1), m.group(2), m.group(3) or ''), out)
out = re.sub(r'\{\{V:([^}]+)\}\}', lambda m: V(m.group(1)), out)
out = out.replace('{{M}}', M).replace('{{VCSS}}', ver('vegas-auto-gallery.css')).replace('{{VJS}}', ver('vegas-auto-gallery.js'))
assert '{{' not in out, re.findall(r'\{\{[^}]+\}\}', out)
open(os.path.join(PF, 'vegas-auto-gallery.html'), 'w', encoding='utf-8').write(out)
print('built', len(out))
