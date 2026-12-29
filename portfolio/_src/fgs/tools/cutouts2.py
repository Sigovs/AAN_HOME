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
OUT = ROOT + 'g-obj/'   # round 3 alpha (no baked shadow); the page asks for ?v=4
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
    lum = im @ np.array([.299, .587, .114], np.float32); chroma = im.max(axis=2) - im.min(axis=2)
    lumG = float(G @ np.array([.299, .587, .114], np.float32))
    # round 2 (2026-12-28 review: ragged light fringe on the duffle's strap over the jacket, a translucent T-shirt sleeve):
    # the body is OPAQUE everywhere (no partial alpha inside an object), its 1 px ground-blended rim is cut and its colour
    # is filled in from the inside, and the floor shadow is a separate soft black (multiply-like) that never turns grey.
    shadowish = (lum < lumG - 1) & (lum > lumG - 42) & (chroma < 5)
    light = oid in ('tshirt', 'keyring')                    # light objects: their folds are as grey as a shadow, keep them all
    core = ((d > 4) if light else ((d > 6) & ~shadowish)).astype(np.uint8)
    core = cv2.morphologyEx(core, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    core = cv2.morphologyEx(core, cv2.MORPH_CLOSE, np.ones((7, 7) if light else (13, 13), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(core, 8)
    keep = np.zeros_like(core)
    big = st[1:, cv2.CC_STAT_AREA].max() if n > 1 else 0
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] >= max(400, .02 * big): keep[lab == i] = 1
    core = keep
    ff = core.copy(); m = np.zeros((H + 2, W + 2), np.uint8); cv2.floodFill(ff, m, (0, 0), 1)
    core = core | (1 - ff)                                  # holes filled
    if light:   # a white object: everything the bare ground cannot reach from the border is the object
        # round 2b: measured on a blurred difference, so the JPEG's 8 px blocks no longer step the sleeve's edge
        db = np.abs(cv2.GaussianBlur(im, (0, 0), 1.6) - G).max(axis=2)
        g = (db <= 2.2).astype(np.uint8); g = cv2.morphologyEx(g, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        n2, lab2 = cv2.connectedComponents(g, connectivity=4)
        border = set(np.unique(np.concatenate([lab2[0], lab2[-1], lab2[:, 0], lab2[:, -1]]))) - {0}
        outside = np.isin(lab2, list(border))
        sil = (~outside).astype(np.uint8); sil = cv2.morphologyEx(sil, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
        n3, lab3, st3, _ = cv2.connectedComponentsWithStats(sil, 8)
        core = (lab3 == 1 + int(np.argmax(st3[1:, cv2.CC_STAT_AREA]))).astype(np.uint8)
        core = (cv2.GaussianBlur(core.astype(np.float32), (0, 0), 2.5) > .5).astype(np.uint8)   # a smooth contour
    # the ground-blended rim: 1 px on most objects; 2 px on the white T-shirt (its grey thread) and the glossy pillow (a light rim)
    eb = 2 if oid in ('tshirt', 'pillow') else 1
    inner = cv2.erode(core, np.ones((3, 3), np.uint8), iterations=eb + 1)
    body = cv2.erode(core, np.ones((3, 3), np.uint8), iterations=eb)
    ab = np.clip(cv2.GaussianBlur(body.astype(np.float32), (0, 0), .7) * 1.15, 0, 1)
    ab[body > 0] = 1                                         # opaque body, a sub-pixel soft rim only
    rim = ((ab > 0) & (inner == 0)).astype(np.uint8)
    col = cv2.inpaint(np.clip(im, 0, 255).astype(np.uint8), rim, 3, cv2.INPAINT_TELEA).astype(np.float32)
    col[inner > 0] = im[inner > 0]
    # floor shadow: only near the object's foot, black at the strength that reproduces the photograph's darkening
    cy, cx = np.where(core > 0); oy0, oy1, ox0, ox1 = cy.min(), cy.max() + 1, cx.min(), cx.max() + 1
    near = cv2.dilate(core, np.ones((41, 41), np.uint8)) > 0
    rows = np.zeros_like(core, bool); rows[max(0, oy1 - int(.18 * (oy1 - oy0))):, :] = True
    sa = np.clip(1 - lum / lumG, 0, .55) * (near & rows & (core == 0))
    sa = cv2.GaussianBlur(sa.astype(np.float32), (0, 0), 1.0)
    # round 3: no baked floor shadow at all; the page draws one identical contact shadow under every object
    sa = sa * 0
    A = ab + sa * (1 - ab)
    a = A
    c = np.where(A[..., None] > .004, (col * ab[..., None]) / np.maximum(A[..., None], .004), 0)
    c = np.clip(c, 0, 255)
    ys, xs = np.where(a > .02); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    pad = 6; y0, x0 = max(0, y0 - pad), max(0, x0 - pad); y1, x1 = min(H, y1 + pad), min(W, x1 + pad)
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
