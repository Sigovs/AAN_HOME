# Portfolio project details (2026-12-17): the screens and words of every project, taken from its own page on the live
# allautonetwork.com (/portfolio/<slug>/): the heading, the paragraphs, the gallery of screens. The screens are
# re-encoded to webp (1280 wide) into media/detail/<slug>/NN.webp; the palette is SAMPLED from those screens (real
# colours of the site, never chosen by us). Writes details.json, read by _build_c2.py.
# Run: python _build_details.py <scraped details.json> <folder of raw downloads>
import glob, io, json, os, re, sys
from PIL import Image

SRC, RAW = sys.argv[1], sys.argv[2]
D = json.load(open(SRC, encoding='utf-8'))
OUT = {}
W = 1280


def palette(ims, n=4):
    # all screens of the project together, quantised; three dominant colours by area plus the site's accent
    # (the most saturated colour that holds at least 0.4% of the screens), neighbours merged so the swatches differ
    import colorsys
    thumbs = [im.convert('RGB').resize((160, max(1, int(160 * im.height / im.width)))) for im in ims]
    h = sum(t.height for t in thumbs); sheet = Image.new('RGB', (160, h)); y = 0
    for t in thumbs: sheet.paste(t, (0, y)); y += t.height
    q = sheet.quantize(colors=24, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[:72]; counts = sorted(q.getcolors(), reverse=True); total = sum(c for c, _ in counts)
    cols = [(tuple(pal[i * 3:i * 3 + 3]), c) for c, i in counts]
    far = lambda a, B: all(sum((x - y) ** 2 for x, y in zip(a, b[0])) > 38 ** 2 for b in B)
    picked = []
    for rgb, c in cols:
        if far(rgb, picked): picked.append((rgb, c))
        if len(picked) == n - 1: break
    sat = lambda rgb: colorsys.rgb_to_hsv(*[v / 255 for v in rgb])[1] * min(1, colorsys.rgb_to_hsv(*[v / 255 for v in rgb])[2] * 1.6)
    acc = [(rgb, c) for rgb, c in cols if c / total >= .004 and sat(rgb) > .35 and far(rgb, picked)]
    acc.sort(key=lambda t: sat(t[0]) * (t[1] / total) ** .25, reverse=True)
    if acc: picked.append(acc[0])
    else:
        for rgb, c in cols:
            if far(rgb, picked): picked.append((rgb, c)); break
    return [{'hex': '#%02X%02X%02X' % rgb, 'rgb': '%d %d %d' % rgb} for rgb, c in picked]


for slug, v in D.items():
    files = sorted(glob.glob(os.path.join(RAW, slug, '*')))
    os.makedirs(os.path.join('media', 'detail', slug), exist_ok=True)
    shots, ims = [], []
    for k, f in enumerate(files):
        try: im = Image.open(f); im.load()
        except Exception: print('bad', f); continue
        im = im.convert('RGB')
        if im.width > W: im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        name = '%02d.webp' % (len(shots) + 1)
        dst = os.path.join('media', 'detail', slug, name)
        if not os.path.exists(dst): im.save(dst, 'WEBP', quality=72, method=6)
        shots.append([im.width, im.height]); ims.append(im)
    m = re.search(r'/uploads/(\d{4})/', ' '.join(v['shots']))
    OUT[slug] = {'title': v['title'], 'text': v['text'], 'shots': shots, 'pal': palette(ims) if ims else [], 'year': m.group(1) if m else None}
    print(slug, len(shots))
io.open('details.json', 'w', encoding='utf-8').write(json.dumps(OUT, ensure_ascii=False, separators=(',', ':')))
