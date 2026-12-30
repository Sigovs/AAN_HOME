"""encode.py <frames_dir> <out.mp4> [--crf 18] [--poster N] [--nodissolve] [--drop a-b,c]
Czinger Miami case (copied from the Lamborghini tools). Dissolve the last 12 frames into the first (loop seam), scale desktop 2880x1800 -> 1920x1200,
H.264 High yuv420p +faststart, then run the frame-jump detector and write a webp poster."""
import sys, os, glob, subprocess, json, shutil
from PIL import Image, ImageChops, ImageStat
a = sys.argv; src, out = a[1], a[2]
crf = a[a.index('--crf') + 1] if '--crf' in a else '19'
poster_i = int(a[a.index('--poster') + 1]) if '--poster' in a else None
X = 12
fr = sorted(glob.glob(os.path.join(src, '*.jpg')))
if '--drop' in a:   # frames cut out (raw indices, a-b inclusive): the site films' baked negative / white flashes (Alex rejected baked flicker)
    cut = set()
    for rg in a[a.index('--drop') + 1].split(','):
        x, _, y = rg.partition('-'); cut.update(range(int(x), int(y or x) + 1))
    fr = [f for i, f in enumerate(fr) if i not in cut]
w, h = Image.open(fr[0]).size
tw, th = (1920, 1200) if w > 1500 and '--native' not in a else (w, h)
tmp = src.rstrip('/') + '_enc'; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
fade = {}
if '--fadespikes' in a:   # an instant swap inside the site (gallery arrow) gets a 0.2 s dissolve from the frame before it
    T = [Image.open(f).convert('L').resize((160, 100)) for f in fr]
    dd = [0] + [ImageStat.Stat(ImageChops.difference(T[i], T[i - 1])).mean[0] for i in range(1, len(T))]
    for i in range(2, len(dd) - 1):
        if dd[i] > 4 and dd[i] > 3 * max(dd[i - 1], dd[i + 1], .5):
            for j in range(6): fade[i + j] = (fr[i - 1], (j + 1) / 7)
    print('fades at', sorted(set(k for k in fade if k - 1 not in fade)))
def load(f):
    im = Image.open(f).convert('RGB')
    i = fr.index(f)
    if i in fade: im = Image.blend(Image.open(fade[i][0]).convert('RGB'), im, fade[i][1])
    return im
seq = []
if '--nodissolve' in a: seq = [(f, None, 0) for f in fr]
else:
    N = len(fr)
    seq = [(fr[i], None, 0) for i in range(X, N - X)] + [(fr[N - X + i], fr[i], (i + 1) / (X + 1)) for i in range(X)]
for k, (f, g, al) in enumerate(seq):
    im = load(f)
    if g: im = Image.blend(im, load(g), al)
    if (tw, th) != (w, h): im = im.resize((tw, th), Image.LANCZOS)
    im.save(os.path.join(tmp, '%05d.png' % k), compress_level=1)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', os.path.join(tmp, '%05d.png'), '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slower',
                '-crf', crf, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', out], check=True)
# jump detector on the encoded frame order
th_ = [Image.open(os.path.join(tmp, '%05d.png' % k)).convert('L').resize((160, 100)) for k in range(len(seq))]
d = [ImageStat.Stat(ImageChops.difference(th_[i], th_[i - 1])).mean[0] for i in range(1, len(th_))]
d.append(ImageStat.Stat(ImageChops.difference(th_[0], th_[-1])).mean[0])  # loop seam
spikes = [(i + 1, round(d[i], 1)) for i in range(len(d)) if d[i] > 4 and d[i] > 3 * max(d[i - 1], d[(i + 1) % len(d)], 0.5)]
pi = poster_i if poster_i is not None else 0
pim = Image.open(os.path.join(tmp, '%05d.png' % min(pi, len(seq) - 1))).convert('RGB')
pim.save(out.replace('.mp4', '.webp'), 'WEBP', quality=82, method=6)
res = {'out': os.path.basename(out), 'frames': len(seq), 'sec': round(len(seq) / 30, 1), 'MB': round(os.path.getsize(out) / 1e6, 2),
       'maxdiff': round(max(d), 1), 'seam': round(d[-1], 1), 'spikes': spikes[:20]}
print(json.dumps(res))
shutil.rmtree(tmp)
