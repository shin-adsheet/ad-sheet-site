#!/usr/bin/env python3
"""OGP画像（1200×630）を、ページの1画面目から撮る。 python3 kigen/build.py のあとに実行し、もう一度 build.py を実行する"""
import os, functools, http.server, threading
from playwright.sync_api import sync_playwright
K = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.join(K, 'site')

class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        p = p.split('?')[0].split('#')[0]
        p = p[len('/lp/kigen'):] if p.startswith('/lp/kigen') else '/__none__' + p
        f = SITE + p
        return f + 'index.html' if f.endswith('/') else f
    def log_message(self, *a): pass

COMMON = 'html,body{overflow:hidden!important;height:630px}body>*{display:none!important}'
BRAND = """(sel) => { const b = document.querySelector('.br').cloneNode(true); b.style.cssText = 'display:flex;align-items:center;gap:14px;font-size:25px;font-weight:900;margin:0 0 26px;background:#fff;border-radius:99px;padding:9px 26px 9px 14px;width:max-content;color:#10201c'; b.querySelectorAll('small').forEach(x => x.remove()); b.querySelector('svg').style.cssText = 'width:42px;height:42px;flex:none'; const h = document.querySelector(sel); h.parentNode.insertBefore(b, h); }"""
LP = COMMON + """body>section.fv{display:block!important;height:630px}.fv .w{max-width:none;padding:0 0 0 56px;height:630px;grid-template-columns:510px 1fr!important;gap:22px}
.fv .tx{padding:0!important}h1{font-size:50px!important;line-height:1.3!important}.fv .ld,.fv .bs,.fv .sm{display:none!important}.pc{height:600px!important;align-self:end!important;margin-right:26px}"""
CK = COMMON + """body>main{display:block!important}main>section{display:none}main>section.top{display:block!important;height:630px}.top .w{max-width:none;padding:0 60px 0 56px!important;height:630px;grid-template-columns:1fr 500px!important;gap:44px}
.top .w{align-items:center!important}.box{display:none!important}.rt{padding-top:176px!important;max-width:none!important}.mas{height:330px!important;left:40px!important}
h1{font-size:56px!important;line-height:1.26!important}.top .ld{font-size:26px;line-height:1.6;margin-top:22px;max-width:none!important}.lb{transform:rotate(-2.4deg) scale(1.04)}.lb dl{font-size:17px!important}.lb .dl b{font-size:72px!important}.lb .dl span{font-size:17px!important}.st{font-size:27px!important}.lb svg{height:44px!important}"""

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(**({'executable_path': '/usr/bin/google-chrome'} if os.path.exists('/usr/bin/google-chrome') else {}), args=['--no-sandbox'])
    for path, css, out in (('/lp/kigen/', LP, 'og.png'), ('/lp/kigen/check/', CK, 'og_check.png')):
        pg = b.new_page(viewport={'width': 1200, 'height': 630}, locale='ja-JP', timezone_id='Asia/Tokyo')
        pg.goto(f'http://127.0.0.1:{srv.server_address[1]}{path}', wait_until='load'); pg.wait_for_timeout(500)
        pg.evaluate(BRAND, 'h1'); pg.add_style_tag(content=css)
        if 'check' in path:
            pg.evaluate("document.querySelector('h1').innerHTML='広告の消費期限<br>チェッカー';document.querySelector('.ld').innerHTML='文・CSV・バナー画像・動画から、<br>過ぎた期限を見つけて直す無料の道具';document.querySelector('#l-name').textContent='入会キャンペーン'")
        pg.wait_for_timeout(200); pg.screenshot(path=os.path.join(K, 'src', out)); pg.close(); print(out)
    b.close()
