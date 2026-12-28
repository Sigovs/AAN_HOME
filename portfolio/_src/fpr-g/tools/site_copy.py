# G 02: a copy of the Ferrari of Puerto Rico home page on the case page's own origin, so the case page can drive its scroll
# (an iframe of another origin cannot be scrolled from outside). Copies index.html, its css/js/fonts/data and only the images
# the home, its styles, scripts and data refer to. The site's Lenis is left out: the case page's scroll moves the page.
# Rebuild whenever the site changes: python site_copy.py
import os, re, shutil, json
SRC = 'C:/____WORK/FERRARI PROJECTS/FERRARI PUERTO RICO/site-v3/'
DST = 'C:/____WORK/_____GD 2 AAN/ALL AUTONETWORK WEBSITE/portfolio/media/case/ferrari-of-puerto-rico/site/'
os.makedirs(DST, exist_ok=True)

html = open(SRC + 'index.html', encoding='utf8').read()
html = re.sub(r'<script src="https://cdn\.jsdelivr\.net/npm/lenis[^"]*" defer></script>\s*', '', html)
# the case page owns the screen: no "continue on your phone" style popups on arrival inside the frame
html = html.replace('<head>', '<head>\n<script>try{localStorage.setItem("fpr-popup-seen","1")}catch(e){}</script>', 1)
open(DST + 'index.html', 'w', encoding='utf8', newline='\n').write(html)

for d in ['css', 'js', 'fonts', 'data']:
    if os.path.exists(DST + d): shutil.rmtree(DST + d)
    shutil.copytree(SRC + d, DST + d)

# every image path the home can reach: the page, its styles (../img/...), its scripts and the inventory data
texts = [html] + [open(os.path.join(r, f), encoding='utf8', errors='ignore').read()
                  for d in ['css', 'js', 'data'] for r, _, fs in os.walk(SRC + d) for f in fs]
paths = set()
for t in texts:
    for m in re.findall(r'(?:\.\./)?(img/[A-Za-z0-9_./-]+\.(?:webp|jpg|jpeg|png|svg|avif|mp4|webm))', t):
        paths.add(m)
n = 0; size = 0
for p in sorted(paths):
    s = SRC + p
    if not os.path.exists(s): continue
    os.makedirs(os.path.dirname(DST + p), exist_ok=True)
    shutil.copy2(s, DST + p); n += 1; size += os.path.getsize(s)
print('copied', n, 'images', round(size / 1e6, 1), 'MB')
