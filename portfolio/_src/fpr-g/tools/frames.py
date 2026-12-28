# Ferrari Luce configurator films (ferrari.com) -> scroll frames: every frame, 200 per colour, webp, native 1920x1080,
# debanded (the HLS source is ~1 Mbit/s and blocks in the dark gradients), quality 86 (2026-12-28: 1600/q72 read as low quality)
import subprocess, os
DL = 'C:/Users/Sigoff/AppData/Local/Temp/claude/s/449900313162/scratchpad/fcom/dl/'
OUT = 'C:/____WORK/_____GD 2 AAN/ALL AUTONETWORK WEBSITE/portfolio/media/case/ferrari-of-puerto-rico/kit/g-luce/'
C = {'01': 'rosso', '09': 'grigio', '10': 'blu', '11': 'verde', '12': 'bianco'}
for p, name in C.items():
    f = DL + [x for x in os.listdir(DL) if x.startswith(p + '_')][0]
    d = OUT + name + '/'; os.makedirs(d, exist_ok=True)
    [os.remove(d + x) for x in os.listdir(d) if x.endswith('.webp')]
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f, '-vf', "deband=1thr=0.015:2thr=0.015:3thr=0.015:range=16:blur=1", '-vsync', 'vfr',
                    '-c:v', 'libwebp', '-quality', '86', '-compression_level', '6', d + '%03d.webp'])
    n = len(os.listdir(d)); size = sum(os.path.getsize(d + x) for x in os.listdir(d))
    print(name, n, 'frames', round(size / 1e6, 1), 'MB')
