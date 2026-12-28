# side by side: browser screenshot (left) vs layered frame render (right)
from PIL import Image
import glob, os
for v in 'abc':
    pairs = []
    for f in sorted(glob.glob('ref-' + v + '-*.png')):
        o = 'out-' + f[4:]
        if os.path.exists(o):
            pairs.append((f, o))
    s = Image.new('RGB', (2 * 482, max(1, len(pairs)) * 275), 'white')
    for k, (a, o) in enumerate(pairs):
        s.paste(Image.open(a).convert('RGB').resize((480, 270)), (0, k * 275))
        s.paste(Image.open(o).convert('RGB').resize((480, 270)), (482, k * 275))
    s.save('cmp-' + v + '.jpg', quality=78)
    print(v, len(pairs))
