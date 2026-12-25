# 公開前の見本（自分だけが開けるページ）用に、トップ・「自分で見る」・新車ディーラー版を1つのフォルダにまとめる
#   node build.js のあとで： python3 preview_page.py <出力フォルダ> [car]    → index.html を、アーティファクトとして置く（car をつけると、新車ディーラー版が最初に開く）
import os, re, shutil, sys
B = os.path.dirname(os.path.abspath(__file__)); D = B + '/dist'; O = sys.argv[1]; shutil.rmtree(O, ignore_errors=True); os.makedirs(O + '/assets/js')
SITE = 'https://www.ad-sheet.com'; used = set(); CAR = 'car' in sys.argv[2:]; TOP, DEALER = ('top.html', 'index.html') if CAR else ('index.html', 'car.html')
def links(s):
    def f(m):
        a, q, u = m.group(1), m.group(2), m.group(3)
        if u.startswith('/assets/'): used.add(u.split('?')[0]); return f'{a}={q}{u.split("?")[0][1:]}'
        if u == '/check/': return f'{a}={q}check.html'
        if u == '/lp/car/': return f'{a}={q}{DEALER}'
        if u == '/': return f'{a}={q}{TOP}'
        return f'{a}={q}{SITE}{u}'
    def g(m): used.add(m.group(1).split('?')[0]); return "'" + m.group(1)[1:] + "'"
    return re.sub(r"'(/assets/[^'?]+)'", g, re.sub(r'(?<![\w-])(href|src|srcset|poster|data-src|data-pc)=(\\?")(/[^"\\]*)', f, s))
def page(src, js, title, desc):
    h = open(f'{D}/{src}', encoding='utf-8').read()
    h = re.sub(r'<title>.*?</title>', f'<title>{title}</title>\n<meta name="claude:search" content="{desc}">', h, flags=re.S)
    h = re.sub(r'<link rel="(?:canonical|icon|apple-touch-icon)"[^>]*>\n?|<meta (?:property="og:|name="twitter:|name="description"|name="robots")[^>]*>\n?|<script type="application/ld\+json">.*?</script>\n?', '', h, flags=re.S)
    t = open(f'{D}/assets/js/{js}.js', encoding='utf-8').read(); open(f'{O}/assets/js/{js}.js', 'w', encoding='utf-8').write(links(t)); h = links(h); used.discard(f'/assets/js/{js}.js'); return h
open(O + '/' + TOP, 'w', encoding='utf-8').write(page('index.html', 'top', 'トップページの見本', '広告のセカンドオピニオンを案内する縦長の紹介ページの見本。1分の動画、当てはまる項目を押すチェック、図、料金、実績、よくある質問が並び、「＋」のボタンでくわしい説明が下から出る。緑と白のスプレッドシート風。LP、ランディングページ。'))
open(O + '/check.html', 'w', encoding='utf-8').write(page('check/index.html', 'check', '自分で見るページの見本', '広告の管理画面のどこを見ればいいかを、検索・ディスプレイ・YouTube・Metaの4つに分けて、画面の図で説明するページの見本。'))
open(O + '/' + DEALER, 'w', encoding='utf-8').write(page('lp/car/index.html', 'car', '新車ディーラー版の見本', '新車ディーラー向けの、広告のセカンドオピニオンの紹介ページの見本。3Dのショールームと街、1分の動画、車で見せる8か所の点検、料金、実績、よくある質問。'))
for u in sorted(used): os.makedirs(os.path.dirname(O + u), exist_ok=True); shutil.copy(D + u, O + u)
for r, _, fs in os.walk(O):
    for f in fs: p = os.path.join(r, f); print(os.path.getsize(p) // 1024, 'KB', os.path.relpath(p, O))
