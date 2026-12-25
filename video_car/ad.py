# 作り分けの見本を撮る： python3 ad.py [still]   → out/page/ad_v.mp4・ad_s.mp4・ad_h.mp4 と最初の絵
import sys, os, base64, subprocess, io
from playwright.sync_api import sync_playwright
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); O = D + '/out/page/'; os.makedirs(O, exist_ok=True); still = 'still' in sys.argv; L = []
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'])
    for m, (w, h) in {'v': (540, 960), 's': (600, 600), 'h': (800, 450)}.items():
        p = b.new_page(viewport={'width': w, 'height': h}); p.on('pageerror', lambda e: print('ERR', e)); p.goto('file://' + D + '/ad.html#' + m); p.wait_for_function('window.READY', timeout=90000); p.evaluate('window.READY'); cdp = p.context.new_cdp_session(p); shot = lambda q=95: base64.b64decode(cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': q, 'optimizeForSpeed': True})['data'])
        if still:
            for t in (.9, 3.5, 5.5, 7.6): p.evaluate('t=>seek(t)', t); L.append(Image.open(io.BytesIO(shot())))
        else:
            p.evaluate('t=>seek(t)', 1.0); Image.open(io.BytesIO(p.screenshot(type='png'))).convert('RGB').save(O + f'ad_{m}.png')
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-an', O + f'ad_{m}_src.mp4'], stdin=subprocess.PIPE)
            for f in range(240): p.evaluate('t=>seek(t)', f / 30); ff.stdin.write(shot())
            ff.stdin.close(); ff.wait(); print(m)
        p.close()
    b.close()
if still:
    W = 4 * 300 + 36; o = Image.new('RGB', (W, 533 + 300 + 169 + 24), (90, 90, 90)); y = 0
    for r, h in enumerate((533, 300, 169)):
        for c in range(4): i = L[r * 4 + c].resize((300, h), Image.LANCZOS); o.paste(i, (c * 312, y))
        y += h + 12
    o.save('/tmp/car/ad.jpg', quality=90)
