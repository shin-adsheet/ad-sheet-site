#!/bin/bash
# くわしい版（2本目・3本目・番外編1〜3＝4〜6）を全部書き出す：  bash all_long.sh 2   （章ごとに1ファイル。1章だけ直すときは out/v2_*.mp4 のその章を消してから）
cd "$(dirname "$0")"; n=$1; export PAGE=index$n.html NODE_PATH=/opt/npm-tools/node_modules; node meta.mjs out/meta$n.json || exit 1
python3 - $n > out/seg$n.txt <<'P'
import json,sys
m=json.load(open(f'out/meta{sys.argv[1]}.json')); q=lambda t: round(round(t*30)/30,6)
c=[0]+[q(t-.3) for t in m['ch']]+[q(m['end']-.1),m['total']]
for i,(a,b) in enumerate(zip(c,c[1:])): print(a,b,f'v{sys.argv[1]}_{i}')
P
xargs -P ${P:-2} -L 1 bash -c '[ -f out/$2.mp4 ] || node render_long.mjs $0 $1 out/$2.mp4' < out/seg$n.txt || exit 1
awk '{print "file \x27" $3 ".mp4\x27"}' out/seg$n.txt > out/list$n.txt; python3 audio_long.py out/meta$n.json out/bgm$n.wav .70 || exit 1
ffmpeg -y -loglevel error -f concat -safe 0 -i out/list$n.txt -i out/bgm$n.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart out/video$n.mp4 && ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -show_entries format=size -of compact out/video$n.mp4
