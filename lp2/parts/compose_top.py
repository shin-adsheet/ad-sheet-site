# 新しいトップ（Main.dc.html）を組み立てる
import re, json, sys
import os; D=os.path.dirname(os.path.abspath(__file__))+'/'; R=lambda f: open(D+f,encoding='utf-8').read()
css=R('top.css'); body=R('top_body.html'); sheets=R('top_sheets.html'); code=R('top_code.js')
S=lambda w,h,p,sw='2.6',extra='': f'<svg width="{w}" height="{h}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"{extra}>{p}</svg>'
LOGO='<svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true"><g transform="rotate(-90 18 18)" fill="none" stroke-width="5"><circle cx="18" cy="18" r="14" stroke="#EA4335" stroke-dasharray="22 66"></circle><circle cx="18" cy="18" r="14" stroke="#FBBC04" stroke-dasharray="22 66" stroke-dashoffset="-22"></circle><circle cx="18" cy="18" r="14" stroke="#34A853" stroke-dasharray="22 66" stroke-dashoffset="-44"></circle><circle cx="18" cy="18" r="14" stroke="#4285F4" stroke-dasharray="22 66" stroke-dashoffset="-66"></circle></g><rect x="11.5" y="11.5" width="13" height="13" rx="3.5" fill="#34A853"></rect></svg>'
LINE='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.2c5.3 0 9.4 3.3 9.4 7.6s-4.1 7.6-9.4 7.6c-.9 0-1.8-.1-2.6-.3-.9.9-2.4 2-4.5 2.6.7-1.1 1-2.3 1-3.4-2-1.4-3.3-3.8-3.3-6.5 0-4.3 4.1-7.6 9.4-7.6z" fill="currentColor"></path></svg>'
SHEET='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="flex: none"><path d="M5 2h10l5 5v15H5z" fill="#34A853"></path><path d="M15 2v5h5" fill="#1e7e3e"></path><rect x="8" y="10.5" width="9" height="8" fill="#ffffff"></rect><path d="M8 13.2h9M8 15.8h9M11.6 10.5v8" stroke="#34A853" stroke-width="1.2"></path></svg>'
F="font-family=\"'Noto Sans JP',sans-serif\" font-weight=\"900\""
# --- 実例の絵（スマホで幅128px、PCで約330pxになる） ---
PIC1=f'''<svg class="pic" viewBox="0 0 320 240" role="img" aria-label="横向きの画面の真ん中に、縦型の動画が小さく出ている図"><defs><pattern id="hz" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="#5a2a26"></rect><rect width="11" height="22" fill="#c9463a"></rect></pattern><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"></stop><stop offset=".62" stop-color="#ff9d6c"></stop><stop offset="1" stop-color="#d9604e"></stop></linearGradient></defs><rect width="320" height="240" fill="#d5e6e2"></rect><rect x="136" y="196" width="48" height="22" fill="#8fa8a2"></rect><rect x="98" y="212" width="124" height="13" rx="6.5" fill="#8fa8a2"></rect><rect x="16" y="20" width="288" height="180" rx="16" fill="#0f1d1b"></rect><rect x="27" y="31" width="91" height="158" fill="url(#hz)"></rect><rect x="202" y="31" width="91" height="158" fill="url(#hz)"></rect><rect x="118" y="31" width="84" height="158" fill="url(#sky)"></rect><circle cx="160" cy="86" r="21" fill="#fff6da"></circle><path d="M118 148c18-20 32-20 46-6 12-14 26-14 38-2v49h-84z" fill="#7d2f3a"></path><path d="M148 104v30l25-15z" fill="#fff"></path><g {F} font-size="33" fill="#fff" text-anchor="middle"><text x="72.5" y="122">余白</text><text x="247.5" y="122">余白</text></g></svg>'''
PIC2=f'''<svg class="pic" viewBox="0 0 320 240" role="img" aria-label="除外リストが空のまま、未設定になっている図"><rect width="320" height="240" fill="#d5e6e2"></rect><rect x="38" y="20" width="244" height="204" rx="18" fill="#fff"></rect><path d="M56 20h208a18 18 0 0 1 18 18v36H38V38a18 18 0 0 1 18-18z" fill="#0f1d1b"></path><text x="160" y="59" {F} font-size="31" fill="#fff" text-anchor="middle">除外リスト</text><g fill="none" stroke="#a9bab6" stroke-width="5"><rect x="60" y="94" width="26" height="26" rx="7"></rect><rect x="60" y="136" width="26" height="26" rx="7"></rect><rect x="60" y="178" width="26" height="26" rx="7"></rect></g><g fill="#d3deda"><rect x="104" y="100" width="150" height="15" rx="7.5"></rect><rect x="104" y="142" width="118" height="15" rx="7.5"></rect><rect x="104" y="184" width="136" height="15" rx="7.5"></rect></g><g transform="rotate(-9 176 148)"><rect x="84" y="112" width="184" height="72" rx="12" fill="#fff" stroke="#d2372a" stroke-width="8"></rect><text x="176" y="165" {F} font-size="48" fill="#d2372a" text-anchor="middle">未設定</text></g></svg>'''
def coin(x,y): return f'<ellipse cx="{x}" cy="{y+9}" rx="33" ry="12" fill="#c78a00"></ellipse><rect x="{x-33}" y="{y}" width="66" height="9" fill="#c78a00"></rect><ellipse cx="{x}" cy="{y}" rx="33" ry="12" fill="#FBBC04"></ellipse>'
def stack(x,n): return ''.join(coin(x,196-15*i) for i in range(n))
PIC3=f'''<svg class="pic" viewBox="0 0 320 240" role="img" aria-label="1回あたりの単価が、右へ行くほど上がっている図"><rect width="320" height="240" fill="#d5e6e2"></rect><rect x="22" y="206" width="276" height="8" rx="4" fill="#8fa8a2"></rect>{stack(70,2)}{stack(160,5)}{stack(250,9)}<path d="M34 142C92 134 150 108 196 40" fill="none" stroke="#d2372a" stroke-width="15" stroke-linecap="round"></path><path d="M160 46l44-28 8 52z" fill="#d2372a"></path><text x="26" y="58" {F} font-size="44" fill="#0f1d1b">単価</text></svg>'''
# --- 4つの絵 ---
A='stroke="#138275" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'
IC1=f'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="5" y="10" width="54" height="44" rx="8" fill="#e3f2ef" {A}></rect><path d="M5 22h54" {A}></path><path d="M12 16h.01M19 16h.01" {A}></path><path d="M18 45v-8M29 45V33M40 45V28M50 45V38" stroke="#138275" stroke-width="6" stroke-linecap="round"></path></svg>'
IC2=f'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="24" cy="34" r="18" fill="#e3f2ef" {A}></circle><circle cx="41" cy="34" r="18" fill="#fbbc04" fill-opacity=".55" {A}></circle><path d="M12.500 34h4M48.500 34h4" {A}></path><path d="M28 34.500l4 4 6.500-8" {A}></path></svg>'
IC3=f'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="15" y="4" width="34" height="56" rx="8" fill="#e3f2ef" {A}></rect><path d="M24 18h16M24 26h10" {A}></path><rect x="22" y="36" width="20" height="11" rx="5.500" fill="#fbbc04" {A}></rect><path d="M43 45l11 5-5 2.500-2.500 5z" fill="#0f1d1b" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"></path></svg>'
IC4=f'<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M13 6h27l11 11v41H13z" fill="#e3f2ef" {A}></path><path d="M40 6v11h11" {A}></path><path d="M22 26h20M22 34h12" {A}></path><circle cx="38" cy="46" r="7" fill="#fbbc04" {A}></circle><path d="M44 50l12 9M52 56l3-4" {A}></path></svg>'
SELFPIC=f'<svg viewBox="0 0 140 96" aria-hidden="true"><rect x="2" y="2" width="136" height="92" rx="10" fill="#fff" stroke="#0f1d1b" stroke-width="4"></rect><path d="M2 20h136" stroke="#0f1d1b" stroke-width="4"></path><rect x="12" y="30" width="26" height="8" rx="4" fill="#c6d5d1"></rect><rect x="12" y="46" width="26" height="8" rx="4" fill="#138275"></rect><rect x="12" y="62" width="26" height="8" rx="4" fill="#c6d5d1"></rect><rect x="54" y="32" width="72" height="8" rx="4" fill="#c6d5d1"></rect><rect x="54" y="68" width="60" height="8" rx="4" fill="#c6d5d1"></rect><rect x="48" y="46" width="82" height="16" rx="6" fill="#fdecea" stroke="#EA4335" stroke-width="4"></rect></svg>'
CH=[(0,'“好調です”の中身','#s-check'),(8,'よくあるモヤモヤ','#s-problem'),(16,'実際にあったこと','#s-issue'),(28,'代理店は、そのまま','#s-turn'),(34,'見るのは、この4つ','#s-check'),(42,'料金','#s-plan'),(50,'見る人','#s-me'),(56,'まずは、無料診断','#s-booking')]; LEN=64
chaps='\n'.join(f'<li style="--w: {(CH[i+1][0] if i+1<len(CH) else LEN)-t}"><button type="button" data-t="{t}" data-to="{to}"><span class="t" data-m="0:{t:02d}">{n}</span><span class="b" aria-hidden="true"><i></i></span></button></li>' for i,(t,n,to) in enumerate(CH))
FQ=[('代理店を替える必要は<wbr />ありますか？','いいえ。<wbr />今の代理店と契約したままで<wbr />大丈夫です。',0),
('代理店に知られずに<wbr />相談できますか？','無料診断と監査は、<wbr />広告アカウントを見るための権限が<wbr />あればできます。<wbr />顧問として定例に同席するときは、<wbr />代理店へのご紹介をお願いしています。',0),
('どんな会社が<wbr />対象ですか？','広告やLP制作を代理店に任せていて、<wbr />月の広告費が数百万円以上の会社を、<wbr />主な対象にしています。',0),
('広告の知識がなくても<wbr />大丈夫ですか？','はい。<wbr />専門用語は使わずに、<wbr />何が起きていて、<wbr />何を決めればいいかを説明します。',0),
('問題がなかったら、<wbr />どうなりますか？','誠実に運用されていたとわかります。<wbr />そのうえで、<wbr />代理店とは違う角度から、<wbr />予算の配分や見せ方の改善案を出します。',0),
('見つかった問題は、<wbr />どう伝えればいい？','代理店との関係を崩さないよう、<wbr />伝え方と依頼の内容を<wbr />一緒に整理します。<wbr />定例での確認も、代わりに行えます。<wbr />それでも改善しないときは、<wbr />社内で回せる体制づくりも<wbr />ご相談いただけます。',1),
('運用の作業も<wbr />お願いできますか？','顧問の範囲は、<wbr />判断と改善案までです。<wbr />設定の変更などの作業は、<wbr />代理店か社内の担当者が行います。<wbr />ご希望があればご相談ください。',1),
('対応している媒体は？','Google広告、Yahoo!広告、<wbr />Microsoft広告、Meta広告ほか、<wbr />主な広告に対応しています。',1),
('監査の結果を、<wbr />代理店にも共有できますか？','はい。<wbr />代理店と共有しやすい形で、<wbr />気になる点と改善案をまとめます。',1),
('契約の期間は？','顧問は、6か月からのご契約です。<wbr />無料診断と監査は、1回だけです。',1),
('LINEだけの相談でも<wbr />大丈夫ですか？','はい。<wbr />気になった管理画面のスクリーンショットを、<wbr />そのまま送ってください。<wbr />会社名や金額は、<wbr />隠したままで大丈夫です。',2)]
faqs='\n'.join(f'<details{" class=%sfqm%s"%(chr(34),chr(34)) if k else ""}{" data-on=%sline%s"%(chr(34),chr(34)) if k==2 else ""}><summary>{q}</summary><p>{a}</p></details>' for q,a,k in FQ)
SHF='<div class="shf"><a class="btn" href="#s-booking" data-go="book"><span>無料診断を予約</span>%ARROW%</a></div>'
_b={v:k for k,v in json.load(open(D+'../../site_build/top/blobs.json')).items()}; MOVIE,POSTER='/_blob/'+_b['movie.mp4'],'/_blob/'+_b['movie.webp']
rep={'%SHF%':SHF,'%LOGO%':LOGO,'%LINE%':LINE,'%SHEET%':SHEET,'%ARROW%':S(22,22,'<path d="M5 12h14M13 6l6 6-6 6"></path>','2.8'),'%DOWN%':S(18,18,'<path d="M12 5v13M6 12.500l6 6 6-6"></path>'),'%CHEV%':S(18,18,'<path d="M6 9.500l6 6 6-6"></path>','3'),'%CK%':S(20,20,'<path d="M5 12.500l4.500 4.500L19 7.500"></path>','4').replace('currentColor','#ffffff'),'%CLOSE%':S(24,24,'<path d="M6 6l12 12M18 6L6 18"></path>','2.8'),
'%PIC1%':PIC1,'%PIC2%':PIC2,'%PIC3%':PIC3,'%IC1%':IC1,'%IC2%':IC2,'%IC3%':IC3,'%IC4%':IC4,'%SELFPIC%':SELFPIC,'%CHAPS%':chaps,'%LEN%':str(LEN),'%FAQS%':faqs,'%MOVIE%':MOVIE,'%POSTER%':POSTER,
'%CHECKURL%':'Check.dc.html','%TOOLURL%':'https://workspace.google.com/marketplace/app/%F0%9F%9F%A9%E3%82%A2%E3%83%89%E3%82%B7%E3%83%BC%E3%83%88%E5%BA%83%E5%91%8A%E8%87%AA%E5%8B%95%E6%9B%B8%E3%81%8D%E5%87%BA%E3%81%97%E3%83%84%E3%83%BC%E3%83%AB/761670620603','%TOOLATTR%':' target="_blank" rel="noopener"','%CARURL%':'#s-me','%TOPURL%':'Main.dc.html'}
PREV={'Main':9000,'Check':3000}; PREV.update(json.load(open(D+'heights.json'))) if os.path.exists(D+'heights.json') else None
TITLE={'Main':'しんのWeb広告セカンドオピニオン','Check':'先に、自分で見てみる｜しんのWeb広告セカンドオピニオン'}
FONT='https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@600&amp;family=Lato:wght@900&amp;family=Noto+Sans+JP:wght@500;700;900&amp;display=swap'
def page(name,body,css,code):
    for _ in range(2):
        for k,v in rep.items(): body=body.replace(k,v)
    body=body.replace(' <wbr />','<wbr />'); left=re.findall(r'%(?:[A-Z]{3,}[0-9]?|IC\d|CK)%',body); assert not left,left
    out=f'''<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>{TITLE[name]}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
<link href="{FONT}" rel="stylesheet" />
<style>
{css.strip()}
</style>
</helmet>

{body.strip()}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"accent":{{"editor":"color","default":"#138275","options":["#138275","#1a73e8","#0f1d1b","#c2410c"],"section":"カラー"}},"$preview":{{"width":1440,"height":{PREV[name]}}}}}'>
{code.strip()}
</script>
</body>
</html>
'''
    open(D+'../project/'+name+'.dc.html','w',encoding='utf-8').write(out); print(name,len(out),'文字')
page('Main',body.replace('%SHEETS%',sheets),css,code)
# 自分で見るページ：トップと同じ決まりのうち、使うところだけ
use=[]; skip=False
KEEP=re.compile(r'^(body|\.lp|:where|\.num|\.mono|\.in\{|\.sec\{|\.h2|\.note|\.btn|\.hdr|\.hdi|\.brand|\.lead|\.float|@keyframes float|\.lnc|\.lnbtn|\.lnqr|\.lnqb|\.bk|\.mini|\.ftr|\.ftb|\.fbt|\[data-on|@media \((?:min|max)-width:\d+px\)\{\.lp br|@media \(prefers)')
m=re.search(r'\n@media \(min-width:900px\)\{\n(.*?)\n\}\n',css,flags=re.S); pc=m.group(1); rest=css[:m.start()]+'\n'+css[m.end():]
base='\n'.join(l for l in rest.split('\n') if KEEP.match(l)); pcs='\n'.join(l for l in pc.split('\n') if KEEP.match(l))
page('Check',R('check_body.html').replace('%ACC%',R('check_acc.html')),base+'\n@media (min-width:900px){\n'+pcs+'\n}\n'+R('check.css'),R('check_code.js'))
