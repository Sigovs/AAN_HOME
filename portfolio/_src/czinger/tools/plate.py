# 1) a clean plate of the studio's radial light, from the HDF and Spyder frames (dark and orange cars key cleanly against it)
# 2) every frame: where a pixel matches the plate (same colour within a few levels), the plate's excess over the ground is taken
#    away, so the radial halo becomes the flat #CED0D1 ground. The car never matches the plate, shadows are darker: untouched.
import sys, os, glob, cv2, numpy as np
SP = sys.argv[1]; OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
G = np.array([209, 208, 206], np.float32)
def bgmask(im):
    L = im.mean(2); sat = im.max(2) - im.min(2); Lb = cv2.GaussianBlur(L, (0, 0), 1.2)
    grad = np.hypot(cv2.Sobel(Lb, cv2.CV_32F, 1, 0), cv2.Sobel(Lb, cv2.CV_32F, 0, 1))
    cand = (sat < 10) & (grad < 14) & (L > 196)
    solid = cv2.morphologyEx((~cand).astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
    n, lab = cv2.connectedComponents((1 - solid).astype(np.uint8), connectivity=4)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    m = np.isin(lab, list(border)).astype(np.uint8)
    return cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
S = None; C = None
for f in sorted(glob.glob(f'{SP}/hdf/*.webp') + glob.glob(f'{SP}/spyder/*.webp')):
    im = cv2.imread(f).astype(np.float32); m = bgmask(im).astype(np.float32)
    if S is None: S = np.zeros_like(im); C = np.zeros(im.shape[:2], np.float32)
    S += im * m[..., None]; C += m
P = np.where(C[..., None] > 3, S / np.maximum(C, 1)[..., None], G)
P = cv2.GaussianBlur(P, (0, 0), 2)
cv2.imwrite(f'{OUT}/plate.png', np.clip(P, 0, 255).astype(np.uint8))
print('plate coverage', float((C > 3).mean()))
EX = np.maximum(P - G, 0)
for f in sorted(glob.glob(f'{SP}/*/*.webp')):
    im = cv2.imread(f).astype(np.float32)
    d = np.abs(im - P).max(2)
    w = np.exp(-(d / 5.0) ** 2)
    w = cv2.GaussianBlur(cv2.medianBlur((w * 255).astype(np.uint8), 5).astype(np.float32) / 255, (0, 0), 1.5)
    out = im - EX * w[..., None]
    k = f.split('/')[-2]; os.makedirs(f'{OUT}/{k}', exist_ok=True)
    cv2.imwrite(f'{OUT}/{k}/' + os.path.basename(f), np.clip(out + .5, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
print('done')
