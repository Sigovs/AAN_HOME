# Ferrari Genuine Store case: the signature's layers from each recording's first frame (lossless PNG at 2x).
#   g-<n>-still.webp : the frame as the store shows it (lossless; also the video's poster and the reduced-motion picture)
#   g-<n>-ui.webp    : the same frame with the object's area knocked out to alpha (the interface alone), so the interface can
#                      arrive around the object without the object moving; the badge corner (NEW / SALE) stays in the interface
#   g-<n>.json       : the object rects as fractions of the frame (l, t, w, h), for the page's clip and the catalogue's landing
# python stills.py <frames_dir> <media_dir>
import sys, json, os
from PIL import Image
F, M = sys.argv[1], sys.argv[2]
JOBS = {  # name: (out w, out h, rect key, how many rects)
  'home': (1920, 1200, 'hero', 1), 'home-m': (780, 1688, 'hero', 1),
  'shop': (1920, 1200, 'shot', 4), 'shop-m': (780, 1688, 'shot', 2),
  'pdp': (1920, 1200, 'shot', 1), 'pdp-m': (780, 1688, 'shot', 1), 'journey': (780, 1688, 'shot', 1),
}
BADGE = (76, 34)   # css px kept at a shot's top-left (the store's badge)
for n, (W, H, key, k) in JOBS.items():
    r = json.load(open(f'{F}/{n}-rects.json')); vw, vh = r['vw'], r['vh']
    rects = r['rects'][key][:k]
    im = Image.open(f'{F}/{n}-still.png').convert('RGB').resize((W, H), Image.LANCZOS)
    im.save(f'{M}/g-{n}-still.webp', 'WEBP', lossless=True, quality=100, method=6)
    ui = im.convert('RGBA'); px = ui.load(); sx, sy = W / vw, H / vh
    out = []
    for (l, t, w, h) in rects:
        x0, y0, x1, y1 = round(l * sx), round(t * sy), round((l + w) * sx), min(H, round((t + h) * sy))
        bx, by = (x0 + round(BADGE[0] * sx), y0 + round(BADGE[1] * sy)) if key == 'shot' else (x0, y0)
        for y in range(max(0, y0), y1):
            for x in range(max(0, x0), min(W, x1)):
                if key == 'shot' and x < bx and y < by: continue
                px[x, y] = (0, 0, 0, 0)
        out.append([round(l / vw, 5), round(t / vh, 5), round(w / vw, 5), round(min(h, vh - t) / vh, 5)])
    ui.save(f'{M}/g-{n}-ui.webp', 'WEBP', lossless=True, quality=100, method=6)
    json.dump({'vw': vw, 'vh': vh, 'rects': out}, open(f'{M}/g-{n}.json', 'w'))
    print(n, out, os.path.getsize(f'{M}/g-{n}-ui.webp') // 1024, 'KB')
