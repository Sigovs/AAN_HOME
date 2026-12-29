# Ferrari Genuine Store case: frames -> H.264 High yuv420p (BT.709, limited range, tagged), CRF 18, +faststart, no audio.
# python enc.py <frames_dir> <out.mp4> <W> <H> [xfade_frames=0] [crf=18]
# xfade_frames > 0: a seamless loop; the last K frames dissolve into the first K, and the clip starts at frame K
# (so the end dissolves into the start; never a scroll back). Poster: <out>.webp from the clip's first output frame
# is written separately by the caller.
import sys, os, subprocess, glob

src, out, W, H = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
K = int(sys.argv[5]) if len(sys.argv) > 5 else 0
crf = sys.argv[6] if len(sys.argv) > 6 else '18'
n = len(glob.glob(os.path.join(src, '*.jpg')))
assert n > 2 * K, (n, K)
# ground match (measured 2026-12-28, tools/grey.html): decoded #EDEDEF came back 1-3 levels light (WebKit canvas 239/239/241,
# Chrome 238-240); a gentle curve through 237 -> 234 puts WebKit on 237/237/239 and Chrome within +1/-2. Whites stay 255.
G = int(os.environ.get('FGS_GRADE', '3'))
grade = f",curves=all='0/0 {237/255:.4f}/{(237-G)/255:.4f} 1/1'" if G else ''
sc = f"scale={W}:{H}:flags=lanczos+accurate_rnd+full_chroma_int,format=gbrp{grade}"
tail = f"scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p"
if K:
    fc = (f"[0]{sc},split=3[a][b][c];"
          f"[a]trim=start_frame={K}:end_frame={n-K},setpts=PTS-STARTPTS[m];"
          f"[b]trim=start_frame={n-K},setpts=PTS-STARTPTS[t];"
          f"[c]trim=end_frame={K},setpts=PTS-STARTPTS[h];"
          f"[t][h]blend=all_expr='A+(B-A)*min(1\\,N/{max(1,K-1)})'[x];"
          f"[m][x]concat=n=2:v=1:a=0,{tail}[v]")
else:
    fc = f"[0]{sc},{tail}[v]"
cmd = ['ffmpeg', '-loglevel', 'error', '-y', '-framerate', '30', '-i', os.path.join(src, '%05d.jpg'),
       '-filter_complex', fc, '-map', '[v]', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', crf,
       '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
       '-movflags', '+faststart', '-an', out]
subprocess.run(cmd, check=True)
print(out, n, 'frames ->', n - K if K else n, 'K', K, os.path.getsize(out) // 1024, 'KB')
