"""Builds portfolio/lamborghini-miami.html from page.html (+ the shared chrome). Run from anywhere:
   python3 portfolio/_src/lambo/build.py
Rows (entry 04) and the walk-round (06) are written from the data below (PLAN.md section 3 and 6)."""
import os, re, hashlib, html
HERE = os.path.dirname(os.path.abspath(__file__))
PF = os.path.normpath(os.path.join(HERE, '..', '..'))
M = 'media/case/lamborghini-miami'
ROW1 = [('86180', '2024 Revuelto', 'Giallo Metallic'), ('cj2602', '2024 Revuelto', 'Grigio Acheso Matt'),
        ('10914', '2026 Temerario', 'Verde Mercurius Metallic'), ('10881a', '2015 Huracán LP610-4', 'Nero Nemesis Matt'),
        ('10918', '2026 Urus SE', 'Nero Noctis Metallic'), ('cj2622', '2025 Urus SE', 'Grigio Keres Metallic'),
        ('85991z', '2020 Urus', 'Blu Astraeus Metallic'), ('86115x', '2019 Urus', 'Nero Helene Metallic'),
        ('10913a', '2023 Urus S', 'Grigio Hati Metallic')]
ROW2 = [('86104x', '2024 Urus Performante', 'Giallo Auge Metallic'), ('cd2536', '2023 Urus Performante', 'Rosso Mars Metallic'),
        ('86196x', '2024 Urus S', 'Rosso Efesto Metallic'), ('86197j', '2023 Urus S', 'Grigio Keres Metallic'),
        ('cj2630', '2024 Urus S', 'Oro Elios Metallic'), ('86184j', '2024 Urus Performante', 'Giallo Auge Metallic'),
        ('86218', '2024 Urus S', 'Rosso Efesto Metallic'), ('86198x', '2024 Urus Performante', 'Grigio Hati Metallic'),
        ('86073x', '2024 Urus S', 'Nero Helene Metallic')]
WALK = ['front', 'front three-quarter', 'side', 'rear three-quarter', 'rear', 'rear three-quarter, left', 'side, left', 'front three-quarter, left']

def car(c, copy):
    sid, model, paint = c
    hid = ' aria-hidden="true"' if copy else ''
    alt = '' if copy else f'{model} in {paint}, stock {sid.upper()}, on the dealer\'s turntable'
    return (f'<li class="lm-car"{hid}><img src="{M}/rows/{sid}-43-1024.webp" srcset="{M}/rows/{sid}-43-640.webp 640w, {M}/rows/{sid}-43-1024.webp 1024w" '
            f'sizes="(max-width: 767px) 240px, clamp(300px, 30.5vw, 512px)" width="1024" height="768" alt="{html.escape(alt)}" loading="lazy" decoding="async">'
            f'<p class="lm-car-n"><span>{html.escape(model)},</span> <span>{html.escape(paint)}</span></p></li>')

def row(r, k):
    items = ''.join(car(c, True) for c in r) + ''.join(car(c, False) for c in r) + ''.join(car(c, True) for c in r)
    return f'<ul class="lm-row" data-row="{k}" role="list">{items}</ul>'

import glob, json
LD = os.path.join(PF, M, 'long')
meta = json.load(open(os.path.join(LD, 'long.json')))
LW, LH = meta['srp-cut.webp']

# Round 2: one stage tile kind beside the screens (PLAN.md, Round 2, 1): the dealer's own 4:3 photo, whole, its name under it
NAMES = {c[0]: c[1:] for c in ROW1 + ROW2}
def tile(sid, sizes):
    model, paint = NAMES[sid]
    return (f'<figure class="lm-car lm-car--one"><img src="{M}/rows/{sid}-43-1024.webp" srcset="{M}/rows/{sid}-43-640.webp 640w, {M}/rows/{sid}-43-1024.webp 1024w" '
            f'sizes="{sizes}" width="1024" height="768" alt="{html.escape(model)} in {html.escape(paint)}, stock {sid.upper()}, on the dealer\'s turntable" decoding="async">'
            f'<figcaption class="lm-car-n">{html.escape(model)}, {html.escape(paint)}</figcaption></figure>')

def V(rel):
    return hashlib.md5(open(os.path.join(PF, M, rel), 'rb').read()).hexdigest()[:8]
def rec(name, what):
    return (f'<figure class="lm-rec" data-rec><video muted loop playsinline preload="none" data-src="{M}/rec/{name}.mp4?v={V(f"rec/{name}.mp4")}" '
            f'data-src-m="{M}/rec/{name}-m.mp4?v={V(f"rec/{name}-m.mp4")}" poster="{M}/rec/{name}.webp?v={V(f"rec/{name}.webp")}" '
            f'data-poster-m="{M}/rec/{name}-m.webp?v={V(f"rec/{name}-m.webp")}" aria-label="Recording: {what}"></video></figure>')
def ph(name, what, cls=''):
    tag = 'div' if cls else 'li'
    c = f' {cls}' if cls else ''
    return (f'<{tag} class="lm-ph{c}" data-rec><video muted loop playsinline preload="none" data-src="{M}/rec/{name}.mp4?v={V(f"rec/{name}.mp4")}" '
            f'poster="{M}/rec/{name}.webp?v={V(f"rec/{name}.webp")}" aria-label="Phone recording: {what}"></video></{tag}>')
walk = ''.join(f'<li><img src="{M}/walk/w{i + 1}.webp" width="1024" height="768" loading="lazy" decoding="async" alt="The 2024 Revuelto in Grigio Acheso Matt, {w}"></li>' for i, w in enumerate(WALK))

def ver(rel):
    p = os.path.join(PF, rel.split('?')[0])
    return hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]

src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
hdr = open(os.path.join(PF, '_chrome_header.html'), encoding='utf-8').read().strip()
ftr = open(os.path.join(PF, '_chrome_footer.html'), encoding='utf-8').read().strip()
out = (src.replace('{{HEADER}}', hdr).replace('{{FOOTER}}', ftr).replace('{{ROW1}}', row(ROW1, 1)).replace('{{ROW2}}', row(ROW2, 2))
          .replace('{{WALK}}', walk).replace('{{LW}}', str(LW)).replace('{{LH}}', str(LH)))
out = re.sub(r'\{\{CAR:(\w+)\}\}', lambda m: tile(m.group(1), '(max-width: 767px) calc(100vw - 48px), 376px' if m.group(1) in ('cj2630', '86218', '10918') else '(max-width: 767px) calc(100vw - 48px), 512px'), out)
out = re.sub(r'\{\{REC:([\w-]+):([^}]+)\}\}', lambda m: rec(m.group(1), m.group(2)), out)
out = re.sub(r'\{\{PH:([\w-]+):([^}:]+)(?::([\w-]+))?\}\}', lambda m: ph(m.group(1), m.group(2), m.group(3) or ''), out)
out = re.sub(r'\{\{V:([^}]+)\}\}', lambda m: V(m.group(1)), out)
# Round 4: the still of the explode (reduced motion, no-JS) carries its notes as text, placed from its capture (hero/still.json,
# written by the capture with the live explode held, ?lm-ex=1): % of the still's box
ST = json.load(open(os.path.join(PF, M, 'hero', 'still.json')))
def pos(m):
    lst, key = m.group(1), m.group(2)
    k = 'm' if lst == 'm' else 'd'
    x, y, w = ST[k][f'{k}-{key}']
    return f'<li class="lm-ex-n" data-for="{key}" style="--sx:{x}%;--sy:{y}%;--sw:{w}%">'
def place_notes(html_):
    i = html_.index('lm-ex-notes--d'); j = html_.index('lm-ex-notes--m'); k = html_.index('</ol>', j)
    d = re.sub(r'<li class="lm-ex-n" data-for="(\w+)">', lambda m: pos(type('M', (), {'group': lambda s, n: ('d', m.group(1))[n - 1]})()), html_[i:j])
    mm = re.sub(r'<li class="lm-ex-n" data-for="(\w+)">', lambda m: pos(type('M', (), {'group': lambda s, n: ('m', m.group(1))[n - 1]})()), html_[j:k])
    return html_[:i] + d + mm + html_[k:]
if 'lm-ex-notes--d' in out:
    out = place_notes(out)
    h1d, h1m = ST['d']['h1'], ST['m']['h1']
    out = out.replace('<h1 class="lm-ex-h" id="lm-ex-h">', f'<h1 class="lm-ex-h" id="lm-ex-h" style="--sx:{h1d[0]}%;--sy:{h1d[1]}%;--mx:{h1m[0]}%;--my:{h1m[1]}%;--mw:{h1m[2]}%">')
out = (out.replace('{{M}}', M)
          .replace('{{VCSS}}', ver('lamborghini-miami.css')).replace('{{VJS}}', ver('lamborghini-miami.js'))
          .replace('{{VHCSS}}', ver('lamborghini-miami-hero.css')).replace('{{VHJS}}', ver('lamborghini-miami-hero.js')))
open(os.path.join(PF, 'lamborghini-miami.html'), 'w', encoding='utf-8').write(out)
print('built', len(out))
