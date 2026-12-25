# 画像・動画・3Dを登録する： python3 put.py <名前> <ファイル> [<名前> <ファイル> …]   → ../assets/ に置いて、../blobs.json に書く（番号は、キャンバスに上げるまでは仮のもの）
import sys, os, json, hashlib, shutil
D = os.path.dirname(os.path.abspath(__file__)); A = D + '/../assets/'; J = D + '/../blobs.json'; b = json.load(open(J)) if os.path.exists(J) else {}
for n, f in zip(sys.argv[1::2], sys.argv[2::2]):
    e = os.path.splitext(f)[1]; h = hashlib.md5(open(f, 'rb').read()).hexdigest(); js = e == '.js'; dst = 'lp3d/dist/carlp3d.js' if js else 'carlp/assets/' + n + e
    if not js: os.makedirs(A, exist_ok=True); (os.path.abspath(f) != os.path.abspath(A + n + e)) and shutil.copy(f, A + n + e)
    old = b.get(n); keep = old and len(old) > 3 and old[3] == h; b[n] = [old[0] if keep else h, dst, 'lp-car/' + n + '.' + h[:8] + e, h]; print(n, os.path.getsize(f) // 1024, 'KB', '（そのまま）' if keep else '')
json.dump(b, open(J, 'w'), ensure_ascii=False, indent=1)
