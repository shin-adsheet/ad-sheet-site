#!/bin/bash
# 全部書き出す： bash all.sh   （場面ごとに1ファイル。1つだけ直すときは、out/s*.mp4 のその場面を消してから）
cd "$(dirname "$0")"; mkdir -p out; T=(0 7.4 15.4 21.4 27.4 33.2 41.4 49.4 55.2 64)
for i in 0 1 2 3 4 5 6 7 8; do echo "${T[$i]} ${T[$((i+1))]} s$i"; done | xargs -P ${P:-2} -L 1 bash -c '[ -f out/$2.mp4 ] || python3 film.py clip $0 $1 out/$2.mp4' || exit 1
for i in 0 1 2 3 4 5 6 7 8; do echo "file 's$i.mp4'"; done > out/list.txt
python3 film.py meta out/meta.json && python3 audio.py out/meta.json out/bgm.wav || exit 1
# きれいな元（X・LINEにも使える）と、サイト用の軽いもの
ffmpeg -y -loglevel error -f concat -safe 0 -i out/list.txt -i out/bgm.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart out/lp60.mp4 || exit 1
V="-vf scale=864:1080:flags=lanczos -c:v libx264 -preset medium -b:v 430k -maxrate 1400k -bufsize 2800k -profile:v high -pix_fmt yuv420p -g 90 -color_primaries bt709 -color_trc bt709 -colorspace bt709"
(cd out && ffmpeg -y -loglevel error -i lp60.mp4 $V -an -pass 1 -f mp4 /dev/null && ffmpeg -y -loglevel error -i lp60.mp4 $V -c:a aac -b:a 64k -movflags +faststart -pass 2 web.mp4) || exit 1
python3 film.py frame out/poster.jpg 0 # 動画の最初の1コマ＝読み込み中の絵
ls -la out/lp60.mp4 out/web.mp4 # → site_build/top/movie.mp4・movie.webp に置いて、キャンバスにも上げる（番号は site_build/top/blobs.json）
 ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of compact out/lp60.mp4
