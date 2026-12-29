"""The hero film, cut from Lamborghini's own Revuelto films on lamborghini.com (Meride HLS, best variant, downloaded to
portfolio/_src/lambo/src/, not in git):
  revuelto-patagonia.mp4    Revuelto model page, "Video Presentazione" desktop cover (1920x794, 25 fps, no text)
  revuelto-patagonia-m.mp4  the same film's own vertical cut, mobile cover (1920x3410)
  temerario-launch.mp4      "Lancio Temerario New" (Temerario launch film, 1920x1080; only shots with no line of text)
  revuelto-launch.mp4       Revuelto model page, "Video lancio - integrale" (1920x1080 with scope bars; the legal lines
                            live in the bottom bar, cropped away with it)
Straight cuts only, no effect added, no frame scaled up. Desktop stays at the film's native 1920x794 scope frame.
The phone cut is the film's own vertical edit taken to 1080x1918 (its native 1920x3410 is 6.5 Mpx: no phone shows it).
Run: python3 films.py [d|m|t]   Credit on the page: "Film: Automobili Lamborghini S.p.A." """
import os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, '..', 'src')
OUT = os.path.join(HERE, '..', '..', '..', 'media', 'case', 'lamborghini-miami', 'film')
PAT, PATM, LAU, TEM = (os.path.join(SRC, n) for n in ('revuelto-patagonia.mp4', 'revuelto-patagonia-m.mp4', 'revuelto-launch.mp4', 'temerario-launch.mp4'))
# (source, start, end). Frame-exact at 25 fps; in/out points read off per-frame luma, every flash frame left out.
HERO_D = [(PAT, 0.00, 2.08),      # headlights come at the lens down the tunnel
          (PAT, 2.20, 3.36),      # the tunnel from the car, through the engine bay
          (LAU, 92.08, 92.92),    # head-on, wet floor
          (LAU, 94.60, 95.80),    # the long shot over the water under the white ribs
          (LAU, 96.08, 97.40),    # drift, from above
          (PAT, 4.80, 8.52),      # broadside, the tunnel, the rear, the wheel
          (LAU, 97.44, 98.20),    # tail light
          (LAU, 101.12, 102.44),  # the pass, close
          (PAT, 8.52, 9.48)]      # under the ribs, away: cut back to the headlights
HERO_M = [(PATM, 0.00, 2.08), (PATM, 2.44, 3.36), (PATM, 4.80, 8.52), (PATM, 8.52, 9.48)]
# 03 Model page: the Temerario on the road, night city to desert (each shot checked for the launch film's legal lines)
TEMER = [(TEM, 57.84, 59.24),    # night street, she comes round the corner
         (TEM, 57.16, 57.64),    # the hexagon lamps (out before the flare at 57.68)
         (TEM, 115.02, 116.58),  # headlights down the avenue
         (TEM, 109.68, 110.80),  # desert road, head-on
         (TEM, 110.84, 112.72),  # the pass, and broadside into the low sun
         (TEM, 89.58, 91.92),    # sunset, the slide and away
         (TEM, 75.76, 77.88)]    # the canyon road, gone
def cut(segs, out, size):
    args, f, c = ['ffmpeg', '-loglevel', 'error', '-y'], '', ''
    for n, (src, a, b) in enumerate(segs):   # one seeked input per shot (accurate seek: the output is re-encoded)
        args += ['-ss', '%.3f' % a, '-t', '%.3f' % (b - a), '-i', src]
        pre = 'crop=1920:802:0:140,' if src == LAU else ''
        f += '[%d:v]setpts=PTS-STARTPTS,%sscale=%s:flags=lanczos,setsar=1,fps=25,trim=end_frame=%d[v%d];' % (n, pre, size, round((b - a) * 25), n); c += '[v%d]' % n
    subprocess.run(args + ['-filter_complex', f + c + 'concat=n=%d:v=1:a=0[o]' % len(segs), '-map', '[o]', '-an',
                    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slower', '-crf', '18', '-pix_fmt', 'yuv420p', '-g', '50',
                    '-movflags', '+faststart', out], check=True)
    print(out, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height:format=duration,size', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.split())
a = sys.argv[1:]
if 'm' not in a and 't' not in a: cut(HERO_D, os.path.join(OUT, 'lm-hero-d.mp4'), '1920:794')
if 't' in a: cut(TEMER, os.path.join(OUT, 'lm-temerario-d.mp4'), '1920:1080')
if 't' in a: sys.exit()
if 'd' not in a: cut(HERO_M, os.path.join(OUT, 'lm-hero-m.mp4'), '1080:1918')
