#!/bin/bash
# 全部書き出す（章ごとに1ファイル → つなぐ → 音をつける）   bash all.sh        1章だけ直すときは、そのファイルを消してから実行
cd "$(dirname "$0")"; C=("0 19.8 c1" "19.8 35.8 c2" "35.8 47.8 c3" "47.8 61.8 c4" "61.8 75.8 c5" "75.8 91 c6")
printf '%s\n' "${C[@]}" | xargs -P 2 -L 1 bash -c '[ -f out/$2.mp4 ] || node render.mjs $0 $1 out/$2.mp4'
for n in 1 2 3 4 5 6; do [ -f out/c$n.mp4 ] || { echo "足りない c$n"; exit 1; }; done
for n in 1 2 3 4 5 6; do echo "file 'c$n.mp4'"; done > out/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/list.txt -i out/bgm.wav -map 0:v -map 1:a -c:v copy -af volume=.9 -c:a aac -b:a 192k -shortest -movflags +faststart out/line_video.mp4 && ls -la out/line_video.mp4 && ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,color_space,duration -of compact out/line_video.mp4
