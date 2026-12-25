# 撮影： python3 film.py still <出力.jpg> <秒,秒,…> [倍率] [1段の枚数]  ／  python3 film.py clip <始め> <終わり> <出力.mp4>  ／  python3 film.py meta <出力.json>  ／  python3 film.py frame <出力> <秒>
import sys, json, os, subprocess, time, base64, numpy as np, cv2
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); W, H, FPS = 1080, 1350, 30; mode = sys.argv[1]
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files']); p = b.new_page(viewport={'width': W, 'height': H}); bad = []
    p.on('pageerror', lambda e: bad.append(str(e))); p.on('console', lambda m: m.type == 'error' and bad.append(m.text))
    p.goto('file://' + D + '/index.html'); p.wait_for_function('window.READY', timeout=90000); p.evaluate('window.READY')
    if bad: print('ERR', bad[:3]); sys.exit(2)
    if os.environ.get('PR'): p.evaluate('k=>{v.stage.renderer.setPixelRatio(k);v.stage.resize();}', float(os.environ['PR'])) # 下見用に、3Dだけ粗く描く
    cdp = p.context.new_cdp_session(p); shot = lambda q=94: base64.b64decode(cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': q, 'optimizeForSpeed': True})['data'])
    if mode == 'still':
        T = [float(x) for x in sys.argv[3].split(',')]; k = float(sys.argv[4]) if len(sys.argv) > 4 else .4; per = int(sys.argv[5]) if len(sys.argv) > 5 else 5; L = []; t0 = time.time()
        for t in T: p.evaluate('t=>seek(t)', t); i = cv2.resize(cv2.imdecode(np.frombuffer(shot(), np.uint8), 1), None, fx=k, fy=k, interpolation=cv2.INTER_AREA); cv2.putText(i, f'{t}', (6, 22), 0, .6, (0, 0, 255), 2); L.append(cv2.copyMakeBorder(i, 0, 8, 0, 8, cv2.BORDER_CONSTANT, value=(120, 120, 120)))
        print(f'{(time.time() - t0) / len(T):.2f}s/枚')
        while len(L) % per: L.append(np.full_like(L[0], 120))
        cv2.imwrite(sys.argv[2], np.vstack([np.hstack(L[i:i + per]) for i in range(0, len(L), per)]), [cv2.IMWRITE_JPEG_QUALITY, 90])
    elif mode == 'meta':
        s = p.evaluate('SFX.filter(e=>e.t>=0).sort((a,b)=>a.t-b.t)'); json.dump(s, open(sys.argv[2], 'w')); print(len(s), '音', p.evaluate('TOTAL'), '秒')
    elif mode == 'frame':
        p.evaluate('t=>seek(t)', float(sys.argv[3])); open(sys.argv[2], 'wb').write(shot(96))
    elif mode == 'cost':
        a, z = float(sys.argv[2]), float(sys.argv[3]); n = [p.evaluate('t=>mb(t)', f / FPS) for f in range(round(a * FPS), round(z * FPS))]; print(len(n), 'コマ', sum(n), '枚', {k: n.count(k) for k in sorted(set(n))})
    else:
        a, z, out = float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]; tmp = out[:-4] + '.part.mp4'; f0, f1 = round(a * FPS), round(z * FPS); t0 = time.time(); extra = 0
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd,format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-g', '60', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-threads', '1', '-an', tmp], stdin=subprocess.PIPE)
        for f in range(f0, f1):
            t = f / FPS; n = p.evaluate('t=>mb(t)', t)
            if n == 1: p.evaluate('t=>seek(t)', t); j = shot()
            else: # 速いカメラの動きは、1コマを何枚かに分けて撮って混ぜる（ぶれ）
                acc = np.zeros((H, W, 3), np.uint16)
                for i in range(n): p.evaluate('t=>seek(t)', t + i / n * .5 / FPS); acc += cv2.imdecode(np.frombuffer(shot(90), np.uint8), 1)
                extra += n - 1; j = cv2.imencode('.jpg', ((acc + n // 2) // n).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])[1].tobytes()
            ff.stdin.write(j)
            if (f - f0) % 60 == 0: print(os.path.basename(out), f - f0, '/', f1 - f0, f'{time.time() - t0:.0f}s', flush=True)
        ff.stdin.close(); assert ff.wait() == 0; os.replace(tmp, out); print('OK', out, f'{time.time() - t0:.0f}s', '追加', extra)
    b.close()
