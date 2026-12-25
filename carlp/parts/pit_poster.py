# 点検の3Dの「止まった絵」と、印の場所を作る： python3 pit_poster.py   → ../assets/pit.webp・pins.json（3Dが使えないスマホ・読み込み中に出る）
import os, io, json, tempfile
from playwright.sync_api import sync_playwright
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); W, H = 500, 395
page = f'<!doctype html><meta charset="utf-8"><style>html,body{{margin:0;background:transparent}}#b{{position:relative;width:{W}px;height:{H}px}}canvas{{position:absolute;inset:0;width:100%;height:100%}}</style><div id="b"><canvas id="c"></canvas></div><script src="file://{D}/../../lp3d/dist/carlp3d.js"></script><script>window.READY=(async()=>{{window.p=await LP3D.carPit(document.getElementById("c"),{{color:"sun"}});p.go(-1,true);return true}})()</script>'
f = tempfile.NamedTemporaryFile('w', suffix='.html', delete=False, encoding='utf-8'); f.write(page); f.close()
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files']); c = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, reduced_motion='reduce'); p = c.new_page(); p.on('pageerror', lambda e: print('ERR', e))
    p.goto('file://' + f.name); p.wait_for_function('window.READY', timeout=90000); p.evaluate('window.READY'); p.evaluate('window.p.stage.renderer.setPixelRatio(2);window.p.stage.resize()'); p.wait_for_timeout(1500)
    i = Image.open(io.BytesIO(p.screenshot(omit_background=True))); pins = [[round(q['x'] / W * 100, 1), round(q['y'] / H * 100, 1)] for q in p.evaluate('window.p.pins()')]; b.close()
os.makedirs(D + '/../assets', exist_ok=True); i.save(D + '/../assets/pit.webp', quality=86, method=6); json.dump(pins, open(D + '/pins.json', 'w')); os.unlink(f.name); print(i.size, i.mode, os.path.getsize(D + '/../assets/pit.webp') // 1024, 'KB', pins)
