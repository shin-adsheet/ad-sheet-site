# 3Dのjsをサンプルの blobs.json に登録する（ファイル名に中身のハッシュを入れて、更新時にキャッシュが残らないようにする）
import sys, json, hashlib, os, shutil
W = '/home/claude/work'
src = f'{W}/lp3d/dist/lp3d.js'
h = hashlib.md5(open(src, 'rb').read()).hexdigest()
for slug in sys.argv[1:]:
    bp = f'{W}/samples/{slug}/blobs.json'
    bl = json.load(open(bp)) if os.path.exists(bp) else {}
    old = bl.get('lp3d')
    keep = old[0] if old and len(old) > 3 and old[3] == h else h
    bl['lp3d'] = [keep, 'lp3d/dist/lp3d.js', f'samples/lp3d.{h[:8]}.js', h]
    json.dump(bl, open(bp, 'w'), indent=1, ensure_ascii=False)
    print(slug, 'lp3d', h[:8])
