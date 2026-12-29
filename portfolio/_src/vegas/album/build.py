"""Builds portfolio/vegas-auto-gallery.html from page.html (+ the shared chrome). Run from anywhere:
   python3 portfolio/_src/vegas/album/build.py
The view and the motion are the Lamborghini Miami case's (Alex, 2026-12-29: "luchshe kak Lambo"), copied, never shared.
The cars are the dealer's own stock photographs (vegasautogallery.com/used-inventory, 29 Dec 2026), cropped above the
caption plate the site prints into each photo; the names are the site's own titles, no prices (they change)."""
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
# the wall: colour by colour, never two alike side by side (the four cars staged beside the screens are not repeated)
WALL = ['09', '11', '36', '03', '05', '08', '12', '54', '28', '39', '30', '40', '44', '18', '55']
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

def wimg(i):   # the phone has its own wall: a taller 4:3 crop on the car's nose (the cars face left), from the same photograph
    src = (f'<source media="(max-width: 767.98px)" srcset="{M}/cars/p{i}-800.webp?v={V(f"cars/p{i}-800.webp")} 800w, '
           f'{M}/cars/p{i}-1386.webp?v={V(f"cars/p{i}-1386.webp")} 1386w" sizes="calc(100vw - 24px)" width="1386" height="1040">')
    return f'<picture>{src}{img(i, "960px")}</picture>'
wall = ''.join(f'<li class="va-car">{wimg(i)}<p class="va-car-n">{html.escape(CARS[i])}</p></li>' for i in WALL)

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
out = src.replace('{{HEADER}}', hdr).replace('{{FOOTER}}', ftr).replace('{{WALL}}', wall)
out = re.sub(r'\{\{CAR:(\w+)\}\}', lambda m: tile(m.group(1)), out)
out = re.sub(r'\{\{REC:([\w-]+):([^}:]+)(?::(\w+))?\}\}', lambda m: rec(m.group(1), m.group(2), m.group(3) or 'none'), out)
out = re.sub(r'\{\{PH:([\w-]+):([^}:]+)(?::([\w-]+))?\}\}', lambda m: ph(m.group(1), m.group(2), m.group(3) or ''), out)
out = re.sub(r'\{\{V:([^}]+)\}\}', lambda m: V(m.group(1)), out)
out = out.replace('{{M}}', M).replace('{{VCSS}}', ver('vegas-auto-gallery.css')).replace('{{VJS}}', ver('vegas-auto-gallery.js'))
assert '{{' not in out, re.findall(r'\{\{[^}]+\}\}', out)
open(os.path.join(PF, 'vegas-auto-gallery.html'), 'w', encoding='utf-8').write(out)
print('built', len(out))
