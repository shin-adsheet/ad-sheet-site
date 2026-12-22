# www.ad-sheet.com のサイト構成と公開手順

2026年11月25日に公開（Googleサイトから GitHub Pages へ移行済み）。

## ページ構成

| URL | 中身 | 元データ |
|---|---|---|
| `/` | しんのWeb広告セカンドオピニオン | Claude Design「しんのWeb広告セカンドオピニオン」 https://claude.ai/artifact/2LWyDGDEwQvFM3YHB33TFR |
| `/lp/car/` | 新車ディーラー版のセカンドオピニオン | Claude Design https://claude.ai/artifact/Quc46tEeZAzTC1CW2UJSya |
| `/samples/` | LP制作サンプルの一覧（5ジャンル） | `build.js` の `samplesIndex()` で生成（下の「制作サンプル」） |
| `/samples/<ジャンル>/` | 制作サンプルLP（架空の会社・商品、検索には出さない noindex） | ジャンルごとの Claude Design（下の表） |
| `/tool/` | アドシート（アドオン）の製品ページ | Claude Design https://claude.ai/artifact/7tzCQxawYXL8m4LSZjJVo4 |
| `/how-to-use/` `/faq/` | 使い方・よくある質問 | 旧Googleサイトの本文をそのまま移したもの |
| `/inquiry/` | お問い合わせ（Googleフォームを埋め込み） | `?type=shindan` で無料診断の案内と入力済みの内容、`&from=car` でディーラー向けの入力内容 |
| `/tos/` `/privacy/` `/tokusho/` | 利用規約・プライバシーポリシー・特商法 | 旧Googleサイトの本文をそのまま移したもの |
| `/ホーム/` | 旧トップのURL。`/tool/` へ転送 | — |

- ディーラー向け資料（Claude Slides・14枚）: https://claude.ai/artifact/S2HDEGmS6dRd3udDZGn6mF
- 架空の車「HINATA」の縦型動画（9:16・4:5）は、リポジトリの `source` ブランチ `car3d/shorts/` にある。

## 制作サンプル（2026-12-23 に5つとも全面的に作り直し）

ユーザーの指摘（図が分かりにくい、単調、3Dをもっと使う、「全部がっつり作り込んで」）を受けて、レイアウト・3D・写真・操作を作り直した版。

| URL | ジャンル | ゴール | 触れるところ | Claude Design |
|---|---|---|---|---|
| `/samples/dealer/` | 新車ディーラー（ひなたモータース・HINATA） | 試乗の予約 | スクロールで進む1日の3D（朝の海沿い → 保育園のスライドドア → 買い物の荷室 → 行き止まりのUターン → 夜の横断歩道）、色えらび、月々の計算、試乗コースの地図 | https://claude.ai/artifact/UuvXCNN7VoiPthQWYgSnYv |
| `/samples/clinic/` | 美容クリニック・AGA（ルミエ ヘアクリニック） | カウンセリングの予約 | 髪を1本ずつ植えた頭の模型（場所を選ぶ＋進み具合のつまみ）、毛が抜けて生えるまでの断面、続けたときの費用 | https://claude.ai/artifact/4q6t2CzKKC2dPKNxvZrZKr |
| `/samples/ec/` | EC・スポーツ用品（AOBA RUN・FOOTFRAME） | 購入 | スクロールでインソールが4枚に分かれ、裏返り、靴に入り、足が乗る3D。足の長さからサイズを選ぶ道具、最終確認画面 | https://claude.ai/artifact/QDV3ayHUHmJPPuStKYBtxK |
| `/samples/moving/` | 引っ越し（ことり引越センター） | 見積もりの依頼 | 部屋の家具を押すと、ことりがトラックに積んで料金の目安が変わる3D。準備の道のり、混む月の箱の山、プランの分担 | https://claude.ai/artifact/9Ndy1LfNwcNc74U6jTUTg3 |
| `/samples/recruit/` | 採用・人材派遣（ひだまりスタッフ） | 応募 | 30秒の倉庫体験ゲーム（伝票の商品を棚から箱へ）、写真漫画の1日、給与明細の見込み、チャット風の質問、短い応募 | https://claude.ai/artifact/UcswFbNGqfB58mSnRF8SzW |

- 会社・商品・金額・求人はすべて架空。お客様の声・実績は作文しない。
- 人物・風景・使用場面の写真は、ユーザーの指示（2026-11-30）で ChatGPT の画像生成で作った架空のもの（24枚）。ページに「AIで作成したイメージ」と書く。担当医（相原 透）と試乗の担当（森 健太）は架空の人物として名前を載せている（載せてよいか確認待ち）。
- 事実の確認先：郵便の転送は届け出から1年・登録に3〜7営業日（日本郵便）、転出届は14日前から・転入届は14日以内、深夜（22時〜5時）の25%増し（労働基準法）、毛の周期の期間（日本皮膚科学会のガイドライン）。
- `/lp/car/` の HINATA は前の3Dモデルのまま（価格250万円・3列目あり）で、サンプルの新しい HINATA と見た目がちがう。そろえるなら `/lp/car/` の画像と動画を撮り直す。

### 3Dの作り方（`source` ブランチの `lp3d/`）

1. `lp3d/blender/*.py`（Python版の Blender で動く）→ `models/*_raw.glb`。車は `car_build.py`、街は `streetkit.py`、人形・家具・倉庫は `toykit.py`、頭は `head_export.py`、インソールは `shell2.py`。
2. `node glb.mjs …` で軽くして `models/*.glb`（街・引っ越し・倉庫は `NW=0.2 … 0.0015`）。
3. `node build.mjs <名前>` → `dist/<名前>3d.js`（730〜1,310KB、gzipで230〜500KB）。ページごとに必要な分だけ読み込む。
4. `python3 samples/tools/put.py <名前> js3d`（画像は `put.py <名前> <キー> <元画像> [幅] [画質]`）で `blobs.json` に登録。
5. `python3 samples/gen.py <名前>` で `Main.src.html` → `Main.dc.html`（`__B_キー__` を画像IDに置き換え）。
6. Claude Design へは、キャンバスごとに `upload_asset` → 返ってきたIDを `blobs.json` に書く → 5をもう一度 → `publish_files`（`project/Main.dc.html` と、高さが変わったら `project/canvas.json`）。

- 3Dが使えない環境では、同じ構図の静止画（`po*.webp`）とふつうのボタンで同じ操作ができる。
- 等倍（1倍）のPCモニターでは1.5倍で描いて縮める。重い端末では細かさを自動で下げる（`core.js` の `_adapt`）。
- iPhone の Safari は canvas の `filter`（ぼかし）に対応していない。3Dのテクスチャを作るときに使わない。
- 画面の高さが2200pxを超えるとき（Claude Design の一覧表示）は、固定スクロールの場面をふつうの高さの場面に切り替える（`flat`）。

### 一覧ページ（/samples/）

- 5つのLPの動く動画（`samples_film/*.mp4`、`node film.js <名前>` で撮影）、サムネイル（`node smp_thumbs.js`）、OGP（`node og/render_samples.js`）。見た目を直したら撮り直して `node build.js`。
- トップページのフッターに「LP制作サンプル」へのリンクあり。`/samples/` はサイトマップに入れている（各サンプルは noindex なので入れていない）。

### 確認の道具（`site_build/`）

- `node smp_test.js [名前…]` … 操作テスト（3Dあり・なし × スマホ390px・PC1440px）。2026-12-23 時点で 226項目すべてOK。
- `node act.js <道> <幅x高さ> <倍率> <出力_%.png> "js@@秒"` … 操作したあとの画面を撮る（`RM=1` で「視差効果を減らす」、`NOGL=1` で3Dなし）。
- `node audit.js <道> 390x844 名前` … 上から順に撮って並べる。`node flat.js` … Claude Design での見え方と高さ。
- 未確認：iPhone・Android の実機。

## リポジトリ

- `shin-adsheet/ad-sheet-site`（Public）。`main` ＝公開中のファイル（ビルド済み）、`source` ＝元データとビルドの仕組み（`README.md` に手順）。
- Claude の GitHub アプリは「選んだリポジトリだけ」の設定。`ad-sheet-site` は 2026-11-25 に追加済み（push できる）。
- 書き出し: `source` の `site_build` で `node build.js`（Playwright の Chromium でサーバー側描画したHTMLを焼き込む）→ `node qa.js`・`node car_qa.js`・`node smp_test.js` で動作チェック → `dist/` を `main` に入れて push（`README.md`・`CNAME`・`.nojekyll` は残す）。push すると GitHub Pages が1分ほどで公開し直す。
- Claude Design の x-dc 形式は、`site_build/src/dc-lite.js`（小さな実行環境）で静的サイトとして動かしている。PCの Chrome では `<canvas>` 要素に文字列の `content` があるため、`n.content.childNodes` があるときだけ template として扱う。
- 点検用の小さなスクリプト（`site_build`）:
  - `node measure.js / 390` … セクションごとの高さ
  - `node netcheck.js /tool/ 1440` … 最初の表示で読み込むファイルと大きさ

## 作りのきまり

- スマホで縦に長くなる横並びのカード（トップの5日間の会話と実績、ディーラー版の6つの事例）は、幅560〜600px以下で横スワイプにして、下に「横にスワイプして…」の案内を出す。
- 画面の下のほうの画像は `loading="lazy"` と `width`/`height` をつける。ディーラー版の動画は `preload="none"` で、見える位置に来てから再生。360度ビューと /tool の3D連番画像は、近づいてから読み込む。
- アドシートのロゴは、表示用に縮小・減色した `adsheet/logo_full_web.png`（640px）と `logo_mark_web.png`（128px）を使う（元の画像は OGP 画像づくりに使う）。
- 規約・FAQ・使い方は、見出しが3つ以上あると「このページの内容」（目次）が自動で入る（7つ以上は開閉式）。
- 3つのメインページに構造化データ（JSON-LD）。ページに書いてある事実だけを入れる。
- 制作サンプルの日本語の改行: 見出しは `keep-all` と `<br>`・`<wbr>` で区切り、本文は `word-break:auto-phrase`（文節で改行）。本文に `keep-all` を使うと「。」「？」だけが次の行に落ちるため。
- 3Dは、画面に見えているときだけ描き、「視差効果を減らす」の設定では自動の回転や登場の動きを止める。縦スクロールのじゃまにならないよう、スマホでは横になぞったときだけ回す。
- ボタンの文字の初期化は `:where(.xx) button{font:inherit}` と書く（ふつうに書くと、ボタンの太さや大きさの指定が負ける）。

## 公開（GitHub Pages）

- Pages の公開元は `main` のルート。カスタムドメインは `www.ad-sheet.com`（`CNAME` ファイルあり）。2026-11-25 に DNS チェック成功、「HTTPSの強制」もオン（http で開くと https に転送される）。
- 「HTTPSの強制」は、DNS チェック成功の直後は「現時点ではその操作を実行できません」で何度か入らず、約1時間後に入った。
- DNS は Squarespace Domains（ad-sheet.com → DNS → カスタムレコード）。`www` の CNAME を `shin-adsheet.github.io` に変更済み（元は Googleサイト用の `ghs.googlehosted.com`）。MX・TXT（SPF・DKIM・サイト確認）はそのまま。
- Squarespace で DNS を保存するときは Google での本人確認が出る。これは本人が行う。
- wwwなしの `ad-sheet.com` は、AdSense の方針どおり今の転送のまま（合格後に www へ転送）。
- HTMLは CDN に最大10分ほど残るため、push 直後は古いページが出ることがある。

## 公開のあとにやること

- Google Cloud の OAuth 同意画面と Marketplace 掲載の「ホームページ」を `https://www.ad-sheet.com/tool/` に変える（トップはセカンドオピニオンになったため）。
- Marketplace の掲載文が古い（ベータ版・Google広告のみ）ので更新する。
- Search Console にサイトマップ `https://www.ad-sheet.com/sitemap.xml` を送る。
- 計測タグ（GA4など）はまだ入れていない。
- 使い方とFAQの画像は旧Googleサイトの画像を直接表示している。Googleサイトは削除しない。
- 特商法はアドシート用の内容。セカンドオピニオン用が必要か確認する。
- 顧問の「更新・解約の条件」は未定のため、FAQから仮置きの文字を外している。
- ディーラー版LP（/lp/car/）の確認待ち: 任されている年間の広告費（合計）、「現場で、大事にしていること」の方向、資料請求の形、トップの他の事例の数字をおおよそにするか、対応できる広告に TikTok・LINE を入れてよいか。
- 制作サンプルの確認待ち: 架空の担当医・試乗の担当の名前を載せてよいか、一覧の最後の見出し「広告やLPのご相談は、こちらから」でよいか、トップページからサンプルへのリンクをフッター以外にも置くか。
