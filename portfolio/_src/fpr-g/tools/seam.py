# largest column-to-column brightness step in the floor band (rows 55%-85% of the height), ignoring the foot's text rows
import sys
from PIL import Image
import numpy as np
for f in sys.argv[1:]:
    a = np.asarray(Image.open(f).convert('L'), dtype=np.float32)
    H, W = a.shape
    band = a[int(H * .5):int(H * .8)]
    prof = np.median(band, axis=0)  # median over rows: text and lamps do not count
    step = np.abs(np.diff(prof))
    i = int(step.argmax())
    print(f'{f.split("-")[-1][0]}: max step {step.max():.1f} at x={i}/{W} (floor level {prof[max(i-5,0)]:.0f}->{prof[min(i+5,W-1)]:.0f})', end='  ')
