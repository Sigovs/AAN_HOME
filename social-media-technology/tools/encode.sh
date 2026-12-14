#!/usr/bin/env bash
# Service 04 — encodes the comic's clips. Two kinds:
#
#   actor  a subject that breaks out of its panel. Shot on green (or already with alpha). Written as ONE H.264 MP4 whose
#          frame is twice as tall: the colour on top, the alpha as grey below ("stacked alpha"). comic.js joins the two
#          halves in WebGL, so the transparency plays in every browser, Safari and iPhone included (VP9 alpha does not).
#          Also writes <out>-0.webp and <out>-1.webp, the first and the last frame with real alpha, for the still states.
#   plate  a full-frame picture inside a panel. Plain H.264 MP4 plus <out>-0.jpg and <out>-1.jpg.
#
#   tools/encode.sh actor <src> <out-base> [key-hex|none] [width] [similarity] [blend] [alpha-floor]
#   tools/encode.sh plate <src> <out-base> [width]
#
# e.g.  tools/encode.sh actor "../MOOD!!!!/04 — SOCIAL MEDIA TECHNOLOGY/video/video.mp4" art/r2a 0x38F331 960
#       tools/encode.sh plate street.mp4 art/r2b 960
set -euo pipefail
FF=${FF:-/c/Users/Sigoff/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-8.1.2-full_build/bin/ffmpeg}
kind=$1; src=$2; out=$3

if [ "$kind" = actor ]; then
  key=${4:-0x00FF00}; w=${5:-960}; sim=${6:-0.16}; bl=${7:-0.06}
  if [ "$key" = none ]; then cut="format=rgba"
  else cut="chromakey=$key:$sim:$bl,despill=type=green:mix=0.6:expand=0.1,format=rgba"; fi
  # optional 8th argument: keep only the solid parts. Light over green (a headlight beam, a glow) keys into a muddy
  # half-transparent haze; "0.5" drops every pixel less than half opaque and keeps the drawing crisp
  if [ -n "${8:-}" ]; then cut="$cut,colorlevels=aimin=$8:aimax=$(python -c "print(min(1,$8+0.3))")"; fi
  # colour premultiplied (black where transparent: no green fringe after compression), alpha as grey under it
  "$FF" -v error -y -i "$src" -filter_complex \
    "[0:v]$cut,scale=$w:-2:flags=lanczos,premultiply=inplace=1,format=rgba,split[c][a];[a]format=rgba,alphaextract,format=gray,format=rgb24[m];[c]format=rgb24[k];[k][m]vstack,format=yuv420p[v]" \
    -map "[v]" -an -c:v libx264 -preset slow -crf 24 -g 24 -movflags +faststart "$out.mp4"
  "$FF" -v error -y -i "$src" -vf "$cut,scale=$w:-2:flags=lanczos" -frames:v 1 -c:v libwebp -q:v 82 "$out-0.webp"
  "$FF" -v error -y -sseof -0.3 -i "$src" -vf "$cut,scale=$w:-2:flags=lanczos" -c:v libwebp -q:v 82 -f image2 -update 1 "$out-1.webp"
elif [ "$kind" = plate ]; then
  w=${4:-960}
  "$FF" -v error -y -i "$src" -vf "scale=$w:-2:flags=lanczos:out_range=tv,format=yuv420p" -an -c:v libx264 -preset slow -crf 23 -g 24 -movflags +faststart "$out.mp4"
  "$FF" -v error -y -i "$src" -vf "scale=$w:-2:flags=lanczos" -frames:v 1 -q:v 3 "$out-0.jpg"
  "$FF" -v error -y -sseof -0.3 -i "$src" -vf "scale=$w:-2:flags=lanczos" -q:v 3 -f image2 -update 1 "$out-1.jpg"
else
  echo "usage: encode.sh actor|plate <src> <out-base> ..." >&2; exit 1
fi
ls -la "$out".* "$out"-* 2>/dev/null
