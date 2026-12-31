# the studio's radial light taken down to the #CED0D1 ground as ONE smooth exposure field (multiplicative, the same for every
# frame and model): no mask, so nothing on the car or the floor can go blotchy; the car's centre is ~9 % darker at most.
import sys, os, glob, cv2, numpy as np
SP, OUT, k = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else .8
G = np.array([209, 208, 206], np.float32)
P = cv2.imread(f'{os.path.dirname(OUT)}/out/plate.png').astype(np.float32)
hole = (np.abs(P - G).max(2) < .6).astype(np.uint8)          # never seen: under the car in every frame
ex = np.maximum(P.mean(2) - G.mean(), 0)
small = cv2.resize(ex, (160, 120), interpolation=cv2.INTER_AREA); hs = cv2.resize(hole, (160, 120), interpolation=cv2.INTER_NEAREST)
small = cv2.inpaint(np.clip(small * 8, 0, 255).astype(np.uint8), hs, 9, cv2.INPAINT_TELEA).astype(np.float32) / 8
EXs = cv2.GaussianBlur(cv2.resize(small, (1600, 1200), interpolation=cv2.INTER_CUBIC), (0, 0), 30)
gain = (G.mean() / (G.mean() + k * EXs))[..., None]
cv2.imwrite(f'{OUT}_gain.png', np.clip((1 - gain[..., 0]) * 2550, 0, 255).astype(np.uint8))
print('max darkening', float(1 - gain.min()))
for f in sorted(glob.glob(f'{SP}/*/*.webp')):
    im = cv2.imread(f).astype(np.float32)
    d = f'{OUT}/' + f.split('/')[-2]; os.makedirs(d, exist_ok=True)
    cv2.imwrite(d + '/' + os.path.basename(f), np.clip(im * gain + .5, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
