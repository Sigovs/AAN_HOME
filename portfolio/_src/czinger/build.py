"""Builds portfolio/czinger-miami.html from page.html (+ the shared chrome). Run from anywhere:
   python3 portfolio/_src/czinger/build.py
Every media URL carries ?v=<content hash> ({{V:path}}), so a re-cut asset is never drawn from an old cache (FPR G lesson).
"""
import os, re, hashlib, html, json, glob
HERE = os.path.dirname(os.path.abspath(__file__))
PF = os.path.normpath(os.path.join(HERE, '..', '..'))
M = 'media/case/czinger-miami'

def V(rel):
    return hashlib.md5(open(os.path.join(PF, M, rel), 'rb').read()).hexdigest()[:8]
def ver(rel):
    return hashlib.md5(open(os.path.join(PF, rel), 'rb').read()).hexdigest()[:8]

def rec(name, what):
    return (f'<figure class="cz-rec" data-rec><video muted loop playsinline preload="none" data-src="{M}/rec/{name}.mp4?v={V(f"rec/{name}.mp4")}" '
            f'poster="{M}/rec/{name}.webp?v={V(f"rec/{name}.webp")}" aria-label="Recording: {html.escape(what)}"></video></figure>')

SB = ('<div class="cz-ph-sb" aria-hidden="true"><span>9:41</span><i class="cz-ph-isl"></i>'
      '<svg viewBox="0 0 66 15"><rect x="0" y="9" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="8" rx="1"/><rect x="10" y="3" width="3" height="11" rx="1"/><rect x="15" y="0" width="3" height="14" rx="1"/>'
      '<path d="M30 4.6a10 10 0 0 1 13 0l-1.3 1.4a8 8 0 0 0-10.4 0zM32.5 7.3a6 6 0 0 1 8 0l-1.4 1.4a4 4 0 0 0-5.2 0zM35 10a2 2 0 0 1 3 0l-1.5 1.6z"/>'
      '<rect x="46" y="1.5" width="18" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/><rect x="48" y="3.5" width="12" height="7" rx="1.5"/><rect x="64.6" y="5.2" width="1.4" height="3.6" rx=".7" opacity=".5"/></svg></div>')
def ph(name, what, tag='div'):
    return (f'<{tag} class="cz-ph" data-rec><img class="cz-ph-body" src="{M}/brand/dev-phone.webp?v={V("brand/dev-phone.webp")}" width="1200" height="2437" alt="" aria-hidden="true">'
            f'<div class="cz-ph-scr">{SB}<video muted loop playsinline preload="none" data-src="{M}/rec/{name}.mp4?v={V(f"rec/{name}.mp4")}" '
            f'poster="{M}/rec/{name}.webp?v={V(f"rec/{name}.webp")}" aria-label="Phone recording: {html.escape(what)}"></video></div></{tag}>')

NAMES = [('hdf', '21C HDF'), ('vmax', '21C VMax'), ('spyder', '21C Spyder')]

src = open(os.path.join(HERE, 'page.html'), encoding='utf-8').read()
hdr = open(os.path.join(PF, '_chrome_header.html'), encoding='utf-8').read().strip()
ftr = open(os.path.join(PF, '_chrome_footer.html'), encoding='utf-8').read().strip()
out = src.replace('{{HEADER}}', hdr).replace('{{FOOTER}}', ftr)
out = re.sub(r'\{\{REC:([\w-]+):([^}]+)\}\}', lambda m: rec(m.group(1), m.group(2)), out)
out = re.sub(r'\{\{PH:([\w-]+):([^}]+)\}\}', lambda m: ph(m.group(1), m.group(2)), out)
out = re.sub(r'\{\{PHL:([\w-]+):([^}]+)\}\}', lambda m: ph(m.group(1), m.group(2), 'li'), out)
out = re.sub(r'\{\{V:([^}]+)\}\}', lambda m: V(m.group(1)), out)
# the turntable reads its frames itself: one version per expression (hash of its 36 files)
spv = {}
for k, _ in NAMES:
    h = hashlib.md5()
    for f in sorted(glob.glob(os.path.join(PF, M, 'spin', k, '*.webp'))): h.update(open(f, 'rb').read())
    spv[k] = h.hexdigest()[:8]
out = out.replace('<section class="cz-spin"', f'<section class="cz-spin" data-base="{M}/spin/" data-v=\'{json.dumps(spv)}\'')
out = out.replace('<canvas class="cz-op-gl"', f'<canvas class="cz-op-gl" data-base="{M}/hero/"')
out = (out.replace('{{M}}', M).replace('{{VCSS}}', ver('czinger-miami.css')).replace('{{VJS}}', ver('czinger-miami.js'))
          .replace('{{VHJS}}', ver('czinger-miami-hero.js')))
assert '{{' not in out, re.findall(r'\{\{[^}]*\}\}', out)[:5]
open(os.path.join(PF, 'czinger-miami.html'), 'w', encoding='utf-8').write(out)
print('built', len(out))
