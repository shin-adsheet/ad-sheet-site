#!/usr/bin/env python3
"""広告の消費期限（/lp/kigen/ と /lp/kigen/check/）を書き出す。
  python3 kigen/build.py            → kigen/site/（公開用。site_build/build.js が dist/lp/kigen/ へ写す）と kigen/out/
  python3 kigen/build.py artifact   → kigen/out/artifact/（Claude の中だけで見る見本ページ用）
"""
import base64, json, os, re, shutil, sys
from html import escape

K = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(K, 'src'); OUT = os.path.join(K, 'out'); SITE = os.path.join(K, 'site')
O = 'https://www.ad-sheet.com'; NAME = 'しんのWeb広告セカンドオピニオン'
rd = lambda p: open(os.path.join(SRC, p), encoding='utf8').read()
def wr(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf8').write(s)

core, table = rd('core.js'), rd('table.js')
PUB = 'scan, fixText, fixParts, check, lookAt, siblings, pageLimits, group, toDate, norm, days, mk, endOfMonth, addDays'
engine_web = "window.Kigen = (function () {\n'use strict';\n" + core + '\n' + table + '\nreturn { ' + PUB + ' };\n})();'
wr(os.path.join(OUT, 'engine.node.js'), "module.exports = (function () {\n'use strict';\n" + core + '\n' + table + '\nreturn { Kigen: { ' + PUB + ' } };\n})();')
wr(os.path.join(OUT, 'Google広告_期限の見張り.js'), rd('gads.js').replace('/*CORE*/', core))

dot = base64.b64encode(open(os.path.join(SRC, 'dot.woff2'), 'rb').read()).decode()
tiles = lambda c, n: f'<i class="{c}"></i>' * n
lp = rd('lp.html').replace('DOTFONT', dot).replace('TILES108', tiles('d', 49) + tiles('r', 59)).replace('TILES53', tiles('n', 53)).replace('TILES5', tiles('k', 5))
ocr_size = sum(os.path.getsize(os.path.join(SRC, 'ocr', n)) for n in ('parts.wasm', 'dict.txt'))  # 読み込みの進み具合に使う
check = rd('check.html').replace('DOTFONT', dot).replace('/*ENGINE*/', engine_web).replace('/*FILES*/', rd('files.js')).replace('/*APP*/', rd('check.js').replace('0/*OCR_ALL*/', str(ocr_size)))

def head(title, desc, url, ld):
    """公開用の <head> の前半。site_build/build.js の headCommon と同じ並び"""
    t, d = escape(title), escape(desc)
    return '\n'.join([
        '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">',
        '<meta name="format-detection" content="telephone=no,date=no,address=no,email=no">',
        "<script>document.addEventListener('touchstart',function(){},{passive:true})</script>",
        f'<title>{t}</title>', f'<meta name="description" content="{d}">', f'<link rel="canonical" href="{O}{url}">',
        '<meta property="og:type" content="website">', f'<meta property="og:site_name" content="{NAME}">', f'<meta property="og:title" content="{t}">',
        f'<meta property="og:description" content="{d}">', f'<meta property="og:url" content="{O}{url}">', f'<meta property="og:image" content="{O}{url}og.png">',
        '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta property="og:locale" content="ja_JP">',
        '<meta name="twitter:card" content="summary_large_image">', '<meta name="twitter:site" content="@Shin_Adg">',
        '<link rel="icon" href="/favicon.ico" sizes="any">', '<link rel="icon" href="/assets/img/favicon.png" type="image/png">', '<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">',
        '<meta name="theme-color" content="#ffffff">',
        '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + '</script>'])

def site(html, title, desc, url, ld):
    html, n = re.subn(r'<meta charset="utf-8">[\s\S]*?<meta name="claude:search"[^>]*>', lambda m: head(title, desc, url, ld), html, count=1); assert n == 1
    html = html.replace('CHECKER', '/lp/kigen/check/').replace(f'href="{O}/', 'href="/').replace('src="img/', 'src="/lp/kigen/img/').replace("ASSET = 'img/'", "ASSET = '/lp/kigen/img/'").replace("OCR = 'ocr/worker.js'", "OCR = '/lp/kigen/check/ocr/worker.js'").replace('href="ocr/', 'href="/lp/kigen/check/ocr/')
    assert 'claude.ai' not in html, 'Claude の中だけのリンクが残っている'
    return html

SHIN = {'@type': 'Person', '@id': O + '/#shin', 'name': '松崎 慎', 'jobTitle': 'Web広告アドバイザー', 'url': O + '/'}
offer = lambda name, price: {'@type': 'Offer', 'name': name, 'price': price, 'priceCurrency': 'JPY', 'eligibleRegion': 'JP'}
if len(sys.argv) > 1 and sys.argv[1] == 'artifact':
    A = os.path.join(OUT, 'artifact'); shutil.rmtree(A, ignore_errors=True)
    wr(A + '/lp/index.html', lp.replace('CHECKER', os.environ.get('CHECKER', O + '/lp/kigen/check/'))); shutil.copytree(SRC + '/img', A + '/lp/img'); wr(A + '/check/index.html', check)
    for d in ('img', 'ocr'): shutil.copytree(os.path.join(SRC, d), os.path.join(A, 'check', d))
    print('見本ページ用を書き出しました：', A)
else:
    shutil.rmtree(SITE, ignore_errors=True)
    wr(SITE + '/index.html', site(lp, '期限が切れた広告を、毎朝さがして知らせます｜' + NAME,
        'ページの期限は延ばしたのに、広告は先月のまま。Meta・Google・LINEヤフーの広告に残った古い期限と、リンク先のページとの食い違いを毎朝さがして、その日のうちに知らせます。広告は見るだけで、変更はしません。', '/lp/kigen/',
        {'@context': 'https://schema.org', '@type': 'Service', 'name': '広告の期限の見張り', 'serviceType': 'Web広告の点検', 'url': O + '/lp/kigen/', 'areaServed': 'JP', 'provider': SHIN,
         'offers': [offer('一度だけの点検（税別）', 30000), offer('毎朝の見張り・月額（税別）', 29800), offer('多店舗・代理店・月額（税別）', 98000)]}))
    wr(SITE + '/check/index.html', site(check, '広告の消費期限チェッカー（無料）｜' + NAME,
        '広告の文、CSV・Excelの一覧、バナー画像や動画を入れると、過ぎた期限を見つけて、直した文まで作る無料の道具です。Meta・Google・LINEヤフーのCSVのもらい方つき。入れた内容は、ページの外に送りません。', '/lp/kigen/check/',
        {'@context': 'https://schema.org', '@type': 'WebApplication', 'name': '広告の消費期限チェッカー', 'url': O + '/lp/kigen/check/', 'applicationCategory': 'BusinessApplication', 'operatingSystem': 'Any', 'offers': offer('無料', 0), 'author': SHIN}))
    shutil.copytree(SRC + '/img', SITE + '/img'); shutil.copytree(SRC + '/ocr', SITE + '/check/ocr')
    for a, b in (('og.png', 'og.png'), ('og_check.png', 'check/og.png')):
        if os.path.exists(os.path.join(SRC, a)): shutil.copy(os.path.join(SRC, a), os.path.join(SITE, b))
    print('公開用を書き出しました：', SITE)
