#!/bin/zsh
# sheet.sh in.mp4 out.jpg [cols] [every_sec]
in=$1; out=$2; c=${3:-4}; e=${4:-2}
ffmpeg -loglevel error -y -i "$in" -vf "fps=1/$e,scale=480:-1,tile=${c}x8:padding=4" -frames:v 1 "$out"
