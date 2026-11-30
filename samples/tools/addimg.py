# 画像をwebpにしてサンプルの assets に入れ、blobs.json に登録する
# 使い方: python3 addimg.py <slug> <key> <src> <width> [quality]
import sys, json, hashlib, os
from PIL import Image
slug, key, src, width = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
q = int(sys.argv[5]) if len(sys.argv) > 5 else 80
W = '/home/claude/work'
d = f'{W}/samples/{slug}'
os.makedirs(f'{d}/assets', exist_ok=True)
im = Image.open(src)
im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') and 'transparency' in im.info or im.mode == 'RGBA' else im.convert('RGB')
if im.width > width:
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
out = f'{d}/assets/{key}.webp'
im.save(out, 'WEBP', quality=q, method=6)
bp = f'{d}/blobs.json'
bl = json.load(open(bp)) if os.path.exists(bp) else {}
h = hashlib.md5(open(out, 'rb').read()).hexdigest()
old = bl.get(key)
bl[key] = [old[0] if old and old[0] != h and len(old[0]) == 32 and old[3:] == [h] else h, f'samples/{slug}/assets/{key}.webp', f'samples/{slug}/{key}.webp']
json.dump(bl, open(bp, 'w'), indent=1, ensure_ascii=False)
print(key, im.size, os.path.getsize(out) // 1024, 'KB')
