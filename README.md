# www.ad-sheet.com の元データ

`main` ブランチ（公開中のファイル）を作るための元データとビルドの仕組みです。

## 中身

| 場所 | 中身 |
|---|---|
| `lp2/parts/` | セカンドオピニオンのページ（/）と「自分で見る」（/check/）の部品。**直すのはここ**（下の「トップと『自分で見る』の直し方」） |
| `lp2/project/Main.dc.html` ・ `Check.dc.html` | 上の部品から作られる元データ（Claude Design の x-dc 形式）。手で直さない |
| `video_lp/` | トップに置く「1分でわかります」の動画の元（64秒・4:5） |
| `adsheet/project/Main.dc.html` | アドシートのページ（/tool/）の元データ |
| `site_src/pages/` | 旧Googleサイトから移した本文（利用規約・プライバシー・特商法・FAQ・使い方・お問い合わせ） |
| `site_build/src/dc-lite.js` | x-dc を静的サイトで動かす小さな実行環境 |
| `site_build/build.js` | 書き出し（サーバー側で描画した HTML を焼き込む） |
| `site_build/qa.js` | 動作チェック（ハイドレーション・クリック操作・スマホ表示など） |
| `site_build/og/` | OGP画像のもと |

## 書き出し方

```sh
cd site_build
node build.js   # dist/ に書き出し（Playwright の Chromium を使います）
node qa.js      # 動作チェック
```

`dist/` の中身を `main` ブランチのルートにコピーして push すると公開されます。
公開の前に、かならず `git pull` で `source` と `main` の両方を新しくします（`/lp/kigen/` のように、別の作業で足されたページを消さないため。`main` にだけあるファイルが出たら、消さずに確かめる）。

## トップと「自分で見る」の直し方

スマホで見やすいように、トップは「読まなくても伝わるもの」だけにしてあります（390×664 で約14画面。くわしい説明は「＋」のボタンで開く小窓の中）。足すときは、小窓か `/check/` に入れます。

```sh
cd lp2/parts
python3 compose_top.py                 # Main.dc.html と Check.dc.html を作る（絵・よくある質問・動画の章もこの中）
node preview.js 390 664 名前           # 部品のまま撮って確かめる（LINE=1 でLINE入り、SHEETS=1 で小窓も）
cd ../../site_build && node build.js && node qa.js && node car_qa.js
python3 preview_page.py /tmp/preview   # 公開前に、本人だけが開ける見本ページにするときのまとまり
```

| 部品 | 中身 |
|---|---|
| `top_body.html` ・ `top.css` ・ `top_code.js` | トップの本文・見た目・動き |
| `top_sheets.html` | 「＋」で開く小窓（調査、5日間のやり取り、見る項目、顧問でやること、実績）。`data-sheet="d-…"` のボタンで開く |
| `check_body.html` ・ `check_acc.html` ・ `check.css` ・ `check_code.js` | 「自分で見る」ページ |
| `heights.json` | Claude Design に置くときの高さ |

- `data-on="line"` ＝ LINEのURLがあるときだけ残す。`data-on="noline"` ＝ ないときだけ残す。
- `data-go="book"` ＝ 無料診断の予約へ（`/shindan/` か `/inquiry/?type=shindan`）。`data-go="ask"` ＝ 相談・質問へ（`/inquiry/?type=soudan`）。
- カードが下から上がる動きは、透明にはしない（ページ全体を1枚で撮ったときに空白になるため）。

### 1分の動画（`video_lp/`）

- `bash video_lp/all.sh` で書き出し → `out/lp60.mp4`（1080×1350・音つき。XやLINEにも使える）と `out/web.mp4`（864×1080・約4MB）。`web.mp4` と最初の1コマを `site_build/top/movie.mp4`・`movie.webp` に置く（番号は `site_build/top/blobs.json`）。
- 1つの大きなスプレッドシートの上を、カメラが移動する作り。`kit.js`＝動かす部品、`pics.js`＝絵、`story.js`＝場面と文字、`audio.py`＝BGMと効果音。1場面だけ直すときは `out/s番号.mp4` を消してから。
- 場面の時刻を変えたら、`lp2/parts/compose_top.py` の `CH`（章の一覧）と `LEN` も合わせる。
- 音は、画面を押すまで出ない（自動の再生は音なし）。画面の外に出ると止まる。

## LINEの導線と、LINEで配る動画

トップには、LINEの公式アカウントへ誘導する部分（追従フッターの左のボタン、1画面目の2つ目のボタン、「見るのは、この4つ」の下のカード、よくある質問の1つ）が入っています。「自分で見る」（/check/）にも同じカードがあります。
友だち追加のURLが決まるまでは、`build.js` がまとめて外して書き出します（追従フッターの左は「相談・質問する」→ `/inquiry/?type=soudan`）。「先に、自分で見てみたい方へ」→ `/check/` は、どちらのときも出ます。

```sh
# URLが決まったら：build.js の LINE_URL に入れる（または下のように渡す）→ 書き出し → qa.js → main へ
LINE_URL=https://lin.ee/xxxxxxx node build.js   # QRコードも自動で入る（python3 の segno を使う）
CANVAS=1 node build.js                          # Claude Design のキャンバスと同じ中身で書き出す（確認用。公開しない）
```

## 無料診断の予約ページ（/shindan/）

日時は Google カレンダーの予約ページ（予約スケジュール）を埋め込みます。URLが決まるまでは作られず、「無料診断を予約」はお問い合わせフォームへ進みます。

```sh
# URLが決まったら：build.js の BOOKING_URL に入れる（または下のように渡す）→ 書き出し → qa.js と car_qa.js → main へ
BOOKING_URL=https://calendar.google.com/calendar/appointments/schedules/xxxx node build.js
BOOKING_URL=mock LINE_URL=https://lin.ee/xxxxxxx node build.js   # 日時の所だけ見本にして見た目を確かめる（公開しない）
```

入れると、`/shindan/` ができ、トップ・「自分で見る」・ディーラー版の予約ボタンがすべて直接そこへ進み、`/inquiry/?type=shindan` で来た人も移ります。ページの中身は `site_build/shindan.js`。

## LINEの下に出るメニュー（リッチメニュー）

`line_menu/menu.html` を `node line_menu/render.mjs` で書き出します（`out/menu.jpg` 2500×1686 と、トーク画面での見え方のイメージ）。

| 場所 | 中身 |
|---|---|
| `video_line/` | LINEで配る動画3本（1080×1920・30fps）の元。`engine.js`＝時計を1コマずつ進める仕組み、`parts.js`＝管理画面などの共通部品 |
| 1本目「見る」（91秒） | `index.html`、`scenes.js`＝上下の枠、`story.js`＝場面と文字、`audio.py`＝BGMと効果音 |
| 2本目「読む」・3本目「聞く」 | `index2.html`＋`story2.js`、`index3.html`＋`story3.js`。`long.js`・`long.css`＝くわしい版の部品（せりふを `say()` で順に並べると、時刻が自動で決まる）、`audio_long.py`＝BGMと効果音 |
| 番外編1「広告費の外掛けに注意」（2分15秒） | `index4.html`＋`story4.js`。X にも使える長さ（140秒以内）。「手数料20%」で120万円と思ったら、請求は125万円だった話。金額は `AD` と `RATE` から計算し、合わないと止まる。早見表の画像も `story4.js` の最後にある |
| 番外編2「Microsoft広告、甘く見てませんか？」（2分18秒） | `index5.html`＋`story5.js`＋`extra.js`。割合は `HIS`・`CO`・`GA` に置き、合わないと止まる。保存版の画像も最後にある |
| 番外編3「あなたのサイトに、チャットボットっていりますか？」（2分5秒） | `index6.html`＋`story6.js`＋`extra.js`。画面の絵は架空の「車のお店」。保存版の画像も最後にある |
| `video_line/all_long.sh` | `bash all_long.sh 2` 〜 `6` で書き出し → `out/video2.mp4` など。章ごとに1ファイルなので、1章だけ直すときは、その章の `out/v2_*.mp4` を消してから実行 |
| `video_line/all.sh` | 1本目の書き出し（章ごとのファイル → つなぐ → 音をつける）→ `out/line_video.mp4`。1章だけ直すときは、その `out/c?.mp4` を消してから実行 |
| `video_line/still.mjs` ・ `sheet.mjs` | 静止画と、流れの確認（2本目は `PAGE=index2.html` をつける。時刻は `#せりふの番号+秒` でも指定できる）。`index.html?play` をブラウザで開くと再生できる |
| `video_line/pics.mjs` ・ `cards_long.mjs` | 表紙と、動画のあとに送る「保存版の1枚」の画像 |
| `site_build/line/` | 動画の見本（9秒・音なし）とポスター画像。短くしたトップでは使っていない |

## 新車ディーラー版（/lp/car/）

トップと同じ「短く・絵で伝わる」形です（390×664 で約16画面。くわしい説明は「＋」の小窓の中）。見た目の土台は、トップの `lp2/parts/top.css` をそのまま使います。

```sh
cd carlp/parts
python3 compose_car.py                 # ../project/Main.dc.html を作る（点検の8か所・よくある質問・動画の章もこの中）
cd ../../site_build && node build.js && node car_qa.js
python3 preview_page.py /tmp/preview car   # 公開前に、本人だけが開ける見本ページにするときのまとまり（クルマのページが最初に開く）
```

| 場所 | 中身 |
|---|---|
| `carlp/parts/car_body.html` ・ `car.css` ・ `car_code.js` | 本文・見た目・動き |
| `carlp/parts/car_sheets.html` | 「＋」で開く小窓（あと3つと直し方、8か所で見ること、車の広告で守っていること） |
| `carlp/parts/put.py` ・ `carlp/blobs.json` | 画像・動画の登録と、対応表（Claude Design のアセットID → 元ファイル → 公開パス）。素材を替えたら `put.py` → キャンバスへ上げてIDを書き込む → `compose_car.py` |
| `carlp/parts/pit_poster.py` | 点検の3Dの「止まった絵」と、印の場所（3Dが使えないとき用） |
| `lp3d/src/pitcar.js` | 触れる点検の3D（`node build.mjs carlp` → `dist/carlp3d.js`）。番号ごとに、カメラが回りこんで部品が動く |

### 1分の動画と、ページの絵（`video_car/`）

ミニチュアの街（`lp3d/src/town.js` ・ `cartown.js`、`node build.mjs town`）を、架空の車 HINATA がひと回りする64秒です。部品は `lp3d/blender/dealerkit.py` で作っています（直したら `python3 lp3d/blender/dealerkit.py export lot` → `cd lp3d && NW=0.2 node glb.mjs models/lot_raw.glb models/lot.glb 0.0012` → `node build.mjs town`。`lot` は駐車場・社員証・ナビ・座席、`deal` はショールームと看板、`pit` は点検ピット）。

**3Dの人は置きません。** お客さまの少なさとにぎわいは駐車場の案内板「空」「満」と車の数で、社内の人が押した“いいね”は社員証で、運転席（いまの代理店）と助手席（しん）は仕事かばんと道案内の画面で伝えます。

```sh
cd video_car
python3 film.py still out/look.jpg 3,12,28,36,45,54,62   # 下見（PR=.4 で3Dだけ粗く）
bash all.sh                 # 8秒ごとに書き出し → つなぐ → 音 → out/car60.mp4（音つきの元）と out/web.mp4。1か所だけ直すときは、その out/s?.mp4 を消してから
python3 stills.py hero hero_pc i1 i2 i3 seat end_s end_p   # 1画面目の動く絵（スマホ・PC）と、ページの絵
python3 ad.py               # 縦・四角・横の、作り分けの見本（8秒）
python3 pack.py             # 軽くして carlp/assets/ と blobs.json へ
```

| 場所 | 中身 |
|---|---|
| `car3d/` | 前の形の HINATA（Three.js）と、縦型動画（`car3d/shorts/`、9:16・4:5）。いまの `/lp/car/` では使っていない |
| `deck_car/project/` | ディーラー向け資料（Claude Slides）の元データ |

## 広告の消費期限（/lp/kigen/ と /lp/kigen/check/）

期限が切れた広告を毎朝さがして知らせるサービスの案内ページと、無料のチェッカーです。x-dc は使わず、できあがったHTMLをそのまま置きます（`build.js` が `kigen/build.py` を動かして `dist/lp/kigen/` へ写す）。

```sh
python3 kigen/build.py                 # kigen/site/（公開用）と kigen/out/（Google広告スクリプトなど）
node kigen/test/engine.test.js         # 期限の読み取りのテスト（よくある書き方と、間違えやすい文）
node kigen/test/gads.test.js           # Google広告スクリプトのテスト（まねた環境）
python3 kigen/og.py && python3 kigen/build.py   # OGP画像を撮り直す
```

| 場所 | 中身 |
|---|---|
| `kigen/src/lp.html` | 案内ページ。料金と約束ごともここ（料金は `build.py` の `offer(...)` にも書いてある） |
| `kigen/src/check.html` ・ `check.js` | チェッカーの画面と動き。入れた内容は外に送らない。「CSVのもらい方」の文と手順は `check.js` の `GUIDE`（媒体の公式ヘルプで確かめたもの） |
| `kigen/src/core.js` ・ `table.js` | 期限の読み取りと直した文、表（CSV・TSV）の読み取り。チェッカーとスクリプトで同じ `core.js` を使う |
| `kigen/src/files.js` | Excel（.xlsx）・ZIP・文字コードの読み取り |
| `kigen/src/ocr/` | 画像と動画の中の文字の読み取り。画像を入れたときだけ読み込む（約13MB）。`parts.wasm` は `ocr_pack.py` で3つの部品をまとめたもの。ライセンスは `LICENSE.txt` |
| `kigen/src/gads.js` | Google広告スクリプト「期限の見張り」の元。`out/Google広告_期限の見張り.js` を管理画面に貼る |

## 制作サンプル（/samples/）

5つのLP（`dealer` 新車ディーラー、`clinic` AGAクリニック、`ec` インソール通販、`moving` 引っ越し、`recruit` 採用）と一覧ページです。会社・商品・人物・金額はすべて架空です。

| 場所 | 中身 |
|---|---|
| `samples/<名前>/project/Main.src.html` | ページの元データ（画像は `__B_名前__` の置き換え前） |
| `samples/<名前>/blobs.json` | 画像・3Dの対応表（Claude Design のアセットID、元ファイル、公開パス、md5） |
| `samples/tools/put.py` ・ `samples/gen.py` | 画像・3Dの登録と、`Main.dc.html` の書き出し |
| `lp3d/blender/` | 3Dモデルの元（Python版Blenderで作る。`models/*_raw.glb` を書き出す） |
| `lp3d/glb.mjs` | モデルを軽くして `models/*.glb` にする（街・引っ越し・倉庫は `NW=0.2 node glb.mjs models/street_raw.glb models/street.glb 0.0015` の設定） |
| `lp3d/test/` | 3Dの場面を撮る道具。`recruit_jobs.cjs`＝求人の絵、`recruit_poster.cjs`・`moving_sprites.cjs`・`ec_gallery.cjs`＝静止画、`shot.cjs`＝1場面だけの確認、`poster_sp.cjs`＝スマホの静止画 |
| `lp3d/src/` | ページごとの3D（`drive`・`studio`＝車、`head`・`skin`＝クリニック、`insole3d`＝EC、`room3d`＝引っ越し、`pick3d`＝採用） |
| `lp3d/build.mjs` | `dist/<名前>3d.js` にまとめる |
| `site_build/smp_test.js` | 5ページの操作テスト（3Dあり・なし、スマホ・PC） |
| `site_build/film.js` ・ `smp_thumbs.js` | 一覧に載せる動画（PC用と、`node film.js <名前> sp` のスマホ用）とサムネイルの撮影 |
| `site_build/phone.js` | スマホの見え方の点検（下の「スマホの確認」） |
| `site_build/touch.js` | 指の操作のテスト（3Dの上からの縦スクロール、つまみ、横になぞる、3Dが止まったとき） |
| `site_build/webkit/check.py` | Safari と同じ系統のエンジンでの見え方と改行の点検 |
| `site_build/phrase/` | Safari・Firefox 用の、文節で折り返す部品の元（`node build.mjs` で `src/phrase.js` を作る） |
| `site_build/src/phone.css` | トップ・ディーラー向け・アドシート・使い方などの、スマホ共通の改行と押しやすさ |
| `site_build/flat.js` | Claude Design のキャンバスでの見え方と高さの確認 |

直すときの順番：`Main.src.html` を編集 → `python3 samples/gen.py <名前>` → `cd site_build && node build.js && node smp_test.js <名前>`。
3Dを直したときは、先に `cd lp3d && node build.mjs <名前>` → `python3 samples/tools/put.py <名前> js3d`。
家具・倉庫・街の部品を直したときは、その前に `python3 lp3d/blender/toykit.py export`（引っ越し・倉庫）と `python3 lp3d/blender/streetkit.py export`（街）→ `glb.mjs`。
**3Dの人は置きません**（どのページも。人形の部品は、モデルからも外してある）。新車ディーラーはボールと荷物、引っ越しはことり、採用は商品・箱・帽子で見せます。人が要る所は写真（AIで作成したイメージ）を使います。クリニックの頭の模型とインソールの足は、説明の図なので残しています。
見た目が変わったら、静止画（po など）と一覧の動画（`node film.js <名前>`）・サムネイル（`node smp_thumbs.js`）・OGP（`node og/render_samples.js`）も撮り直す。
iPhone の Safari は canvas の `filter`（ぼかし）に対応していないので、3Dのテクスチャを作るときに使わない。

### スマホの確認

スマホのブラウザは、上下のバーの分だけ画面が低くなります（iPhone 12〜16 の Safari で、バーが出ているとき 390×664、引っ込むと 390×745）。画面いっぱいの 390×844 だけで見ると、文字と3Dの重なりや、下のボタンに隠れる所を見落とします。

```sh
cd site_build
node phone.js all ip,ip+,se,an shots   # 見える高さで上から下まで点検（+ はバーが引っ込んだとき）→ qa/phone/
node touch.js                          # 指の操作
python3 webkit/check.py shots dealer   # Safari系エンジンで撮る → qa/webkit/
python3 webkit/check.py lines all…     # 改行（行の頭の「。」や、1〜2文字だけの行）
```

- 画面に固定する3Dは `height:100lvh`、文字は `100svh` の中に置く（`--lb` が下のバーの高さ）。バーが引っ込んだときに、下に帯が出ない。
- スマホの3Dは、ページから `setFree([上, 下])` で「文字のない所」を受け取り、その真ん中に置く。文字の量や位置を変えたら、カメラは自動で合う。静止画だけ `lp3d/test/poster_sp.cjs` で撮り直す。
- Safari と Firefox は文節での改行（`word-break:auto-phrase`）がない。サンプル・アドシート・使い方などのページでは、`site_build/src/phrase.js`（文節に切る部品。モデルは BudouX、Apache License 2.0）が、見えない切れ目（U+200B）を入れる。Chrome では読み込まない。効いているあいだは `<html class="ad-phrase">` になる。作り直すときは `cd site_build/phrase && node build.mjs`。
- トップとディーラー向けは、切れ目を `<wbr>` か U+200B で手で決めている。Safari では「、」「。」のうしろにも `dc-lite.js` が切れ目を足す。つなげたい所（「HINATA」と、重い物も など）には U+2060 を入れる。
- 改行をならす指定は `text-wrap-style:balance / pretty` で書く。`text-wrap:…` と書くと `white-space:nowrap` まで上書きされて、1行のはずの文字が折れる。
- `:hover` は `@media (hover:hover)` の中に書く（スマホで押したあとに色が残るため）。
