# Ferrari Genuine Store case: the 18 catalogue objects that the store shot on its one grey (237 237 239), keyed out of that grey.
# Difference key against the known ground, unmultiplied, so object + alpha composited back on #EDEDEF reproduces the store's
# photograph exactly (soft floor shadows included); a filled core mask keeps light objects (keyring, white T-shirt) opaque.
# Writes g-obj/<id>.webp (alpha) and g-obj/objects.json: crop size, the object's own box in the crop (floor = its foot), and the
# crop's place in the store's 0.78 tile (fractions), so a cut-out can land exactly on its tile in the shop still.
import json, os, sys
import numpy as np, cv2
from PIL import Image
ROOT = os.path.dirname(os.path.abspath(__file__)) + '/../../../media/case/ferrari-genuine-store/'
SRC = ROOT + 'site/assets/img/products/'
OUT = ROOT + 'g-obj/'
G = np.array([237, 237, 239], np.float32)
# id, file, department, real height in cm (as photographed), used for the still life's honest relative sizes
OBJ = [
  ('suspension', 'dept-parts-suspension.jpg', 'parts', 55), ('studs', 'part-titanium-stud-bolts-purosangue.jpg', 'parts', 9),
  ('battery', 'part-battery-conditioner.jpg', 'parts', 13),
  ('duffle', 'acc-duffle-waxed-leather.jpg', 'accessories', 40), ('pillow', 'acc-pillow-bag-glossy-leather.jpg', 'accessories', 22),
  ('trifold', 'acc-wallet-trifold-tan.jpg', 'accessories', 9), ('carbon', 'acc-wallet-leather-carbon.jpg', 'accessories', 9),
  ('keyring', 'acc-keyring-smooth-leather-white.jpg', 'accessories', 11), ('charm', 'acc-cap-charm-prancing-horse-red.jpg', 'accessories', 14),
  ('jacket', 'app-jacket-quilted-down.jpg', 'apparel', 68), ('polo', 'app-polo-prancing-horse-burgundy.jpg', 'apparel', 70),
  ('tshirt', 'app-tshirt-women-prancing-horse-white.jpg', 'apparel', 62), ('cap', 'app-cap-metal-prancing-horse-red.jpg', 'apparel', 14),
  ('beanie', 'app-beanie-prancing-horse-red.jpg', 'apparel', 22),
  ('taschen', 'col-book-taschen-xl.jpg', 'collectibles', 42), ('yearbook', 'col-book-yearbook-2001.jpg', 'collectibles', 31),
  ('helmet', 'col-helmet-leclerc-mini-1-2.jpg', 'collectibles', 14), ('enzo', 'col-model-enzo-1-18.jpg', 'collectibles', 6),
]
os.makedirs(OUT, exist_ok=True)
meta = []
for oid, f, dept, cm in OBJ:
    im = np.asarray(Image.open(SRC + f).convert('RGB')).astype(np.float32)
    H, W, _ = im.shape
    d = np.abs(im - G).max(axis=2)
    core = (d > 10).astype(np.uint8)
    core = cv2.morphologyEx(core, cv2.MORPH_CLOSE, np.ones((11, 11), np.uint8))
    ff = core.copy(); m = np.zeros((H + 2, W + 2), np.uint8); cv2.floodFill(ff, m, (0, 0), 1)
    core = core | (1 - ff)                                  # holes filled
    core = cv2.erode(core, np.ones((3, 3), np.uint8))
    coreb = cv2.GaussianBlur(core.astype(np.float32), (0, 0), 1.2)
    a = np.clip(np.maximum(d / 26.0, coreb), 0, 1)
    a[d < 1.5] = 0                                           # the ground itself: nothing
    am = a[..., None]
    c = np.where(am > .004, (im - (1 - am) * G) / np.maximum(am, .004), 0)
    c = np.clip(c, 0, 255)
    ys, xs = np.where(a > .02); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    pad = 6; y0, x0 = max(0, y0 - pad), max(0, x0 - pad); y1, x1 = min(H, y1 + pad), min(W, x1 + pad)
    cy, cx = np.where(core > 0); oy0, oy1, ox0, ox1 = cy.min(), cy.max() + 1, cx.min(), cx.max() + 1
    rgba = np.dstack([c, a * 255]).astype(np.uint8)[y0:y1, x0:x1]
    img = Image.fromarray(rgba, 'RGBA')
    s = min(1.0, 1000 / max(img.size))
    if s < 1: img = img.resize((round(img.size[0] * s), round(img.size[1] * s)), Image.LANCZOS)
    img.save(OUT + oid + '.webp', 'WEBP', quality=90, alpha_quality=100, method=6)
    meta.append({'id': oid, 'dept': dept, 'cm': cm, 'w': img.size[0], 'h': img.size[1],
                 'obj': [round((ox0 - x0) / (x1 - x0), 4), round((oy0 - y0) / (y1 - y0), 4), round((ox1 - x0) / (x1 - x0), 4), round((oy1 - y0) / (y1 - y0), 4)],
                 'tile': [round(x0 / W, 4), round(y0 / H, 4), round(x1 / W, 4), round(y1 / H, 4)]})
    print(oid, img.size, os.path.getsize(OUT + oid + '.webp') // 1024, 'KB')
json.dump(meta, open(OUT + 'objects.json', 'w'), indent=0)
