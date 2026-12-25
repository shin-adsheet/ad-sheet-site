# クルマ特化のページ（../project/Main.dc.html）を組み立てる： python3 compose_car.py
#   見た目の土台は ../../lp2/parts/top.css（トップと共通）、このページだけの決まりは car.css
import re, json, os, sys
D = os.path.dirname(os.path.abspath(__file__)) + '/'; T = D + '../../lp2/parts/'; R = lambda f: open(D + f, encoding='utf-8').read()
src = open(T + 'compose_top.py', encoding='utf-8').read(); g = {}
exec('\n'.join(l for l in src.split('\n') if l.startswith(('S=', 'LOGO=', 'LINE='))), g); S, LOGO, LINE = g['S'], g['LOGO'], g['LINE']
B = {k: '/_blob/' + v[0] for k, v in json.load(open(D + '../blobs.json')).items()}
# 土台のCSS：トップだけで使う決まりを外す
css = open(T + 'top.css', encoding='utf-8').read(); DROP = re.compile(r'^(\.(top|topg|topc|topl|topr|h1|kc|kin|s75|js \.s75|iss|is|half|bars|js \.bars|js \.on|turn|tri|nd|four|fo|pairw|pair|pa|par|self|lnc|lnbtn|lnqr|lnqb|fv2|bk|vch|bub|rp|rph|rpe|case|dy|say|ngl|kv|gr|pbg|s2|fbt\.x)(?![\w-])|@keyframes (kin|selbox|pop|fv|fh|ngc)|/\*)')
out, depth = [], 0
for l in css.split('\n'):
    if DROP.match(l) and l.count('{') == l.count('}'): continue
    if re.match(r'^@media \(max-width:(380|340)px\)|^@media \(min-width:561px\)', l): l = {'380': '@media (max-width:380px){.fbt.qa svg{display:none}}', '340': '@media (max-width:340px){.ftr .brand{font-size:14px}.fbt{font-size:15px;gap:5px}.rs li{grid-template-columns:118px minmax(0,1fr);gap:12px}}'}.get((re.search(r'max-width:(380|340)px', l) or [0, ''])[1], '@media (min-width:561px) and (max-width:899px){.mvh,.mvn{max-width:460px;margin:0 auto;padding-left:0;padding-right:0}.mvf{max-width:460px;margin:0 auto;border-radius:22px}}' if '.mvh' in l else '')
    if l.strip(): out.append(l)
css = '\n'.join(out); css = re.sub(r'/\* PCの1画面目 \*/\n?', '', css); css = re.sub(r'@media [^{]+\{\s*\}\n?', '', css); m = css.count('{') - css.count('}'); assert m == 0, ('かっこの数', m)
IC = lambda p: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">{p}</svg>'
CAR = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.200 16.500V11c0-.9.500-1.700 1.300-2.100l2.200-1.100 1.400-2.300c.5-.8 1.300-1.300 2.300-1.300h4.400c.9 0 1.700.4 2.200 1.200l1.700 2.600 1.600.9c.7.4 1.100 1.100 1.100 1.900v5.700c0 .6-.5 1-1 1h-.7a2.400 2.400 0 0 1-4.700 0H9.300a2.400 2.400 0 0 1-4.700 0h-.4c-.6 0-1-.4-1-1zM8.900 8.200h2.500V6.100h-.9c-.4 0-.7.2-.9.500zm4.300 0h3.600l-1.200-1.700c-.2-.3-.5-.4-.8-.4h-1.600z"></path></svg>'
# 1分の動画の場面
CH = [(0, 'ショールームは静か？', '#c-aru'), (8, '実際にあったこと', '#c-issue'), (23, '代理店は、そのまま', '#c-seat'), (32, '8か所を点検', '#c-check'), (41, '改善の実績', '#c-me'), (49, '料金', '#c-plan'), (57, 'まずは、無料点検', '#c-book')]; LEN = 64
chaps = '\n'.join(f'<li style="--w: {(CH[i + 1][0] if i + 1 < len(CH) else LEN) - t}"><button type="button" data-t="{t}" data-to="{to}"><span class="t" data-m="0:{t:02d}">{n}</span><span class="b" aria-hidden="true"><i></i></span></button></li>' for i, (t, n, to) in enumerate(CH))
# 点検する8か所：[名前, クルマで言うと, よくある例, 見ること, 絵の上の場所(%)]
SP = [('配信面', 'ヘッドライト', '縦型の動画が、横長の枠にも出ていた', ['どのサイト・アプリ・<wbr />面に出ているか', '配信する地域と時間帯', '縦型と横型の動画の<wbr />出し分け']),
      ('スマホで最初の画面', 'フロントガラス', '予約のボタンが、2回スクロールした先にあった', ['広告から飛んだ先の、<wbr />最初の画面', '来店予約・試乗予約までの<wbr />タップの数', '表示の速さ']),
      ('予算の舵取り', 'ハンドル', '予算を「使い切ること」が目的になっていた', ['予算を決めるときに<wbr />見ている数字', '媒体ごと・車種ごとの配分', 'フェアの前後の増やし方']),
      ('計測', 'タイヤ', '1件の予約が、2件として数えられていた', ['成果の数え方と、<wbr />二重の計上', '来店予約・電話・LINEの記録', '店舗の数字との<wbr />照らし合わせ']),
      ('自動の設定', 'スライドドア', '自動の拡張で、出す面が広がっていた', ['勝手にオンになる設定', '配信面の自動の拡張', '地域の広げすぎ']),
      ('届け先', 'ルーフ', '社内の人ばかりに届いていた', ['地域・車種・家族向けの<wbr />届け方', '年代や興味の絞り込み', '除外の設定']),
      ('予算の消化', '給油口', '月末に単価を上げて、予算を使い切っていた', ['月末の駆け込み', '入札単価の吊り上げ', '日ごとの使い方のムラ']),
      ('画像と動画', 'リアゲート', '同じ画像を、全部の面で使い回していた', ['車種ごとの訴求', '縦横サイズの作り分け', '車の写真の扱い'])]
PP = json.load(open(D + 'pins.json')) if os.path.exists(D + 'pins.json') else [[50, 50]] * 8
pins = ''.join(f'<button type="button" class="pn" data-i="{i}" style="left: {PP[i][0]}%; top: {PP[i][1]}%"{" aria-current=" + chr(34) + "true" + chr(34) if i == 0 else ""} aria-label="{i + 1}：{s[0]}（{s[1]}）"><span>{i + 1}</span></button>' for i, s in enumerate(SP))
eight = '\n'.join(f'<li><p class="t" style="margin: 0; padding: 0; border: 0"><em class="num">{i + 1}</em><span>{s[0]}<small>クルマで言うと：{s[1]}</small></span></p><ul>{"".join("<li>" + x + "</li>" for x in s[3])}</ul><p><b>よくある例</b>　{s[2]}</p></li>' for i, s in enumerate(SP))
FQ = [('メーカーや会社のルールが<wbr />あっても、<wbr />大丈夫ですか？', 'はい。<wbr />車の写真の扱いなど、<wbr />決まっているルールに沿って、<wbr />点検と改善案を出します。', 0),
      ('代理店に知られずに<wbr />相談できますか？', '無料点検と監査は、<wbr />広告アカウントを見るための権限が<wbr />あればできます。<wbr />顧問として定例に同席するときは、<wbr />代理店へのご紹介をお願いしています。', 0),
      ('店舗がいくつもあります。', '店舗ごとの配信エリアや、<wbr />予算の分け方も点検します。', 0),
      ('中古車の広告も、<wbr />見てもらえますか？', 'はい。<wbr />新車と中古車を分けて点検します。', 0),
      ('対応している媒体は？', 'Google広告、Yahoo!広告、<wbr />Meta広告、Microsoft広告、<wbr />TikTok広告、LINE広告など、<wbr />検索からSNS・動画まで<wbr />対応しています。', 1),
      ('広告の知識がなくても<wbr />大丈夫ですか？', 'はい。<wbr />専門用語は使わずに、<wbr />何が起きていて、<wbr />何を決めればいいかを説明します。', 1)]
faqs = '\n'.join(f'<details{" class=" + chr(34) + "fqm" + chr(34) if k else ""}><summary>{q}</summary><p>{a}</p></details>' for q, a, k in FQ)
ARROW = S(22, 22, '<path d="M5 12h14M13 6l6 6-6 6"></path>', '2.8')
rep = {'%SHF%': f'<div class="shf"><a class="btn" href="#c-book" data-go="book"><span>無料点検を予約</span>{ARROW}</a></div>', '%LOGO%': LOGO, '%LINE%': LINE, '%CAR%': CAR, '%ARROW%': ARROW, '%DOWN%': S(18, 18, '<path d="M12 5v13M6 12.500l6 6 6-6"></path>'), '%CHEV%': S(18, 18, '<path d="M6 9.500l6 6 6-6"></path>', '3'), '%CK%': S(20, 20, '<path d="M5 12.500l4.500 4.500L19 7.500"></path>', '4').replace('currentColor', '#ffffff'), '%CLOSE%': S(24, 24, '<path d="M6 6l12 12M18 6L6 18"></path>', '2.8'), '%PREV%': S(22, 22, '<path d="M19 12H5M11 6l-6 6 6 6"></path>', '2.8'), '%NEXT%': S(20, 20, '<path d="M5 12h14M13 6l6 6-6 6"></path>', '3'),
       '%L1%': IC('<circle cx="9" cy="8" r="3.200"></circle><path d="M3 20c0-3.300 2.700-6 6-6s6 2.700 6 6"></path><path d="M17 8h5M19.500 5.500v5"></path>'), '%L2%': IC('<rect x="3" y="5" width="18" height="16" rx="2.500"></rect><path d="M3 10h18M8 3v4M16 3v4M9 15.500a3 3 0 1 0 1-2.300M9 12.500v1.800h1.800"></path>'), '%L3%': IC('<circle cx="12" cy="13" r="8"></circle><path d="M12 9v4l3 2M9 2h6"></path>'), '%L4%': IC('<path d="M12 21v-9M12 12L5 5M12 12l7-7M5 5h4M5 5v4M19 5h-4M19 5v4"></path>'),
       '%CHAPS%': chaps, '%LEN%': str(LEN), '%FAQS%': faqs, '%PINS%': pins, '%EIGHT%': eight, '%TOPURL%': 'https://www.ad-sheet.com/', '%SAMPLE%': 'https://www.ad-sheet.com/samples/dealer/',
       '%HERO%': B['hero'], '%HEROPO%': B['hero_po'], '%HEROPC%': B['hero_pc'], '%HEROPCPO%': B['hero_pc_po'], '%MOVIE%': B['movie'], '%POSTER%': B['movie_po'], '%I1%': B['i1'], '%I2%': B['i2'], '%I3%': B['i3'], '%SEAT%': B['seat'], '%PIT%': B['pit'], '%AV%': B['ad_v'], '%AS%': B['ad_s'], '%AH%': B['ad_h'], '%AV0%': B['ad_v_po'], '%AS0%': B['ad_s_po'], '%AH0%': B['ad_h_po'], '%SIDE%': B['side'], '%ENDS%': B['end_s'], '%ENDP%': B['end_p']}
SLOPE = '<svg viewBox="0 0 300 88" preserveAspectRatio="none" aria-hidden="true"><path d="M0 88V74L300 38V88z" fill="#138275"></path><path d="M0 74L300 38" stroke="#7fe3c8" stroke-width="4" vector-effect="non-scaling-stroke"></path><path d="M8 82L300 50" stroke="#fff" stroke-opacity=".55" stroke-width="2.500" stroke-dasharray="12 11" vector-effect="non-scaling-stroke"></path></svg>'
body = R('car_body.html').replace('%SHEETS%', R('car_sheets.html')); body = re.sub(r'(<div class="gb" aria-hidden="true">)(<i></i>)+', lambda m: m[1] + SLOPE, body)
V = json.load(open(D + 'seat.json')); rep.update({f'%{k}{a}%': f'{V[n][i] * 10:.0f}' for k, n in (('SHIN', 'shin'), ('AG', 'ag')) for i, a in ((0, 'X'), (1, 'Y'))}); rep.update({f'%{k}%': f'{V[n][0] * 10:.0f} {V[n][1] * 10:.0f}' for k, n in (('SHIN', 'shin'), ('AG', 'ag'))}) # 席の札から、かばん・ナビへ引く線
for _ in range(2):
    for k, v in rep.items(): body = body.replace(k, v)
body = body.replace(' <wbr />', '<wbr />'); left = re.findall(r'%[A-Z][A-Z0-9]+%', body); assert not left, left
# 動き：小窓を閉じる・1分の動画は、トップと同じものを使う
tc = open(T + 'top_code.js', encoding='utf-8').read(); a = tc.index('  closeSheet(stay) {'); z = tc.index('  renderVals() {'); code = R('car_code.js').replace('%SHARED%\n', tc[a:z].rstrip() + '\n').replace('%JS3D%', B['js3d']).replace('%SPOTS%', json.dumps([[s[0], s[1], s[2]] for s in SP], ensure_ascii=False))
H = json.load(open(D + 'heights.json')); FONT = re.search(r"FONT='([^']+)'", src)[1]
full = css.strip() + '\n' + R('car.css').strip()
body = body.replace('<section id="c-seat" class="seat">', '<section id="c-seat" class="seat" style="--sb: ' + V['bg'] + '">')
page = f'''<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>新車ディーラー版｜しんのWeb広告セカンドオピニオン</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
<link href="{FONT}" rel="stylesheet" />
<style>
{full}
</style>
</helmet>

{body.strip()}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"accent":{{"editor":"color","default":"#138275","options":["#138275","#1a73e8","#0f1d1b","#c2410c"],"section":"カラー"}},"$preview":{{"width":1440,"height":{H["Main"]}}}}}'>
{code.strip()}
</script>
</body>
</html>
'''
open(D + '../project/Main.dc.html', 'w', encoding='utf-8').write(page); print('Main', len(page), '文字')
