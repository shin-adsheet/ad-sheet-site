# ページに置く絵と短い動画を撮る： python3 stills.py [hero i1 i2 i3 seat end_s end_p og…]   → out/page/
import sys, os, json, base64, subprocess, io
from playwright.sync_api import sync_playwright
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); O = D + '/out/page/'; os.makedirs(O, exist_ok=True); want = sys.argv[1:] or ['hero', 'i1', 'i2', 'i3', 'seat', 'end_s', 'end_p']
SIZE = {'hero': (960, 800), 'hero_pc': (1600, 780), 'i1': (900, 562), 'i2': (900, 562), 'i3': (900, 562), 'seat': (1000, 1000), 'end_s': (1000, 860), 'end_p': (1920, 760), 'og': (1200, 630)}; TEAL = os.environ.get('TEAL', '#0f7a6c')
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files']); p = b.new_page(viewport={'width': 960, 'height': 800}); p.on('pageerror', lambda e: print('ERR', e))
    p.goto('file://' + D + '/stills.html'); p.wait_for_function('window.READY', timeout=90000); p.evaluate('window.READY'); cdp = p.context.new_cdp_session(p)
    def size(w, h): p.set_viewport_size({'width': w, 'height': h}); p.evaluate('v.stage.resize()')
    shot = lambda q=95: base64.b64decode(cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': q, 'optimizeForSpeed': True})['data']); png = lambda: Image.open(io.BytesIO(p.screenshot(type='png'))).convert('RGB')
    for n in want:
        size(*SIZE[n])
        if n in ('hero', 'hero_pc'):
            pc = 'true' if n == 'hero_pc' else 'false'; p.evaluate('SHOT.hero(0,%s)' % pc); png().save(O + n + '.png')
            if os.environ.get('STILL'): p.evaluate('SHOT.hero(%s,%s)' % (os.environ['STILL'], pc)); png().save(O + n + '_t.png'); continue
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-an', O + n + '_src.mp4'], stdin=subprocess.PIPE)
            for f in range(180): p.evaluate('t=>SHOT.hero(t,%s)' % pc, f / 30); ff.stdin.write(shot())
            ff.stdin.close(); ff.wait()
        elif n == 'seat':
            r = p.evaluate('c=>SHOT.seat(c)', TEAL); i = png(); i.save(O + 'seat.png'); c = [i.getpixel(q) for q in ((6, 6), (993, 6), (6, 993), (993, 993))]; print('角の色', c); m = [sum(x[k] for x in c) // 4 for k in range(3)]; r['bg'] = '#%02x%02x%02x' % tuple(m); json.dump(r, open(O + 'seat.json', 'w')); print(r); p.evaluate('SHOT.seatEnd()')
        else: p.evaluate({'end_s': 'SHOT.end(0)', 'end_p': 'SHOT.end(1)'}.get(n, f'SHOT.{n}()')); png().save(O + n + '.png')
        print(n)
    b.close()
