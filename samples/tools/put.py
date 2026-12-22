# 画像・3Dのjsをサンプルに登録する（中身が変わったときだけ、IDを仮のもの＝md5 に戻す）
#   python3 put.py <ジャンル> <キー> <元ファイル> [幅] [画質]     画像は webp にして samples/<ジャンル>/assets/<キー>.webp へ
#   python3 put.py <ジャンル> js3d                                 lp3d/dist/<ジャンル>3d.js を登録
# blobs.json: キー → [Claude Design の画像ID（未アップロードなら md5）, 元ファイル, 公開パス, md5]
import sys, json, hashlib, os
W = '/home/claude/work'; slug, key = sys.argv[1], sys.argv[2]; d = f'{W}/samples/{slug}'; os.makedirs(f'{d}/assets', exist_ok=True)
bp = f'{d}/blobs.json'; bl = json.load(open(bp)) if os.path.exists(bp) else {}
if key == 'js3d':
    f = f'lp3d/dist/{slug}3d.js'; h = hashlib.md5(open(f'{W}/{f}', 'rb').read()).hexdigest(); rel = f'samples/{slug}3d.{h[:8]}.js'
else:
    from PIL import Image
    src = sys.argv[3]; w = int(sys.argv[4]) if len(sys.argv) > 4 else 0; q = int(sys.argv[5]) if len(sys.argv) > 5 else 80
    im = Image.open(src); im = im.convert('RGBA') if im.mode in ('RGBA', 'LA') else im.convert('RGB')
    if im.mode == 'RGBA' and im.getextrema()[3][0] == 255: im = im.convert('RGB')
    if w and im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    f = f'samples/{slug}/assets/{key}.webp'; im.save(f'{W}/{f}', 'WEBP', quality=q, method=6, alpha_quality=int(os.environ.get("AQ", "90"))); h = hashlib.md5(open(f'{W}/{f}', 'rb').read()).hexdigest(); rel = f'samples/{slug}/{key}.{h[:6]}.webp'; print(key, im.size, os.path.getsize(f'{W}/{f}') // 1024, 'KB')
old = bl.get(key); keep = old[0] if old and len(old) > 3 and old[3] == h else h
bl[key] = [keep, f, rel, h]; json.dump(bl, open(bp, 'w'), indent=1, ensure_ascii=False)
