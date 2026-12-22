# www.ad-sheet.com の元データ

`main` ブランチ（公開中のファイル）を作るための元データとビルドの仕組みです。

## 中身

| 場所 | 中身 |
|---|---|
| `lp2/project/Main.dc.html` | セカンドオピニオンのページ（/）の元データ（Claude Design の x-dc 形式） |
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

## 新車ディーラー版（/lp/car/）

| 場所 | 中身 |
|---|---|
| `carlp/project/Main.src.html` | ページの元データ（画像は `__B_名前__` の置き換え前） |
| `carlp/blobs.json` | 画像・動画の対応表（Claude Design のアセットID → 元ファイル → 公開パス） |
| `car3d/src/car.js` | 架空の車「HINATA」の3Dモデル（Three.js） |
| `car3d/src/shorts.js` | 縦型動画（9:16）の場面づくり |
| `car3d/render_assets.js` ・ `render_shorts.js` | 360度・横向きの画像と、縦型動画の書き出し |
| `car3d/shorts/` | 書き出した縦型動画（9:16・4:5） |
| `deck_car/project/` | ディーラー向け資料（Claude Slides）の元データ |

## 制作サンプル（/samples/）

5つのLP（`dealer` 新車ディーラー、`clinic` AGAクリニック、`ec` インソール通販、`moving` 引っ越し、`recruit` 採用）と一覧ページです。会社・商品・人物・金額はすべて架空です。

| 場所 | 中身 |
|---|---|
| `samples/<名前>/project/Main.src.html` | ページの元データ（画像は `__B_名前__` の置き換え前） |
| `samples/<名前>/blobs.json` | 画像・3Dの対応表（Claude Design のアセットID、元ファイル、公開パス、md5） |
| `samples/tools/put.py` ・ `samples/gen.py` | 画像・3Dの登録と、`Main.dc.html` の書き出し |
| `lp3d/blender/` | 3Dモデルの元（Python版Blenderで作る。`models/*_raw.glb` を書き出す） |
| `lp3d/glb.mjs` | モデルを軽くして `models/*.glb` にする（街・引っ越し・倉庫は `NW=0.2 node glb.mjs models/street_raw.glb models/street.glb 0.0015` の設定） |
| `lp3d/test/` | 3Dの場面を撮る道具。`recruit_jobs.cjs`＝求人の絵、`recruit_poster.cjs`・`moving_sprites.cjs`・`ec_gallery.cjs`＝静止画、`shot.cjs`＝1場面だけの確認 |
| `lp3d/src/` | ページごとの3D（`drive`・`studio`＝車、`head`・`skin`＝クリニック、`insole3d`＝EC、`room3d`＝引っ越し、`pick3d`＝採用） |
| `lp3d/build.mjs` | `dist/<名前>3d.js` にまとめる |
| `site_build/smp_test.js` | 5ページの操作テスト（3Dあり・なし、スマホ・PC） |
| `site_build/film.js` ・ `smp_thumbs.js` | 一覧に載せる動画とサムネイルの撮影 |
| `site_build/flat.js` | Claude Design のキャンバスでの見え方と高さの確認 |

直すときの順番：`Main.src.html` を編集 → `python3 samples/gen.py <名前>` → `cd site_build && node build.js && node smp_test.js <名前>`。
3Dを直したときは、先に `cd lp3d && node build.mjs <名前>` → `python3 samples/tools/put.py <名前> js3d`。
人形・家具・街の部品を直したときは、その前に `python3 lp3d/blender/toykit.py export`（引っ越し・倉庫）と `python3 lp3d/blender/streetkit.py export`（街）→ `glb.mjs`。
見た目が変わったら、静止画（po など）と一覧の動画（`node film.js <名前>`）・サムネイル（`node smp_thumbs.js`）・OGP（`node og/render_samples.js`）も撮り直す。
iPhone の Safari は canvas の `filter`（ぼかし）に対応していないので、3Dのテクスチャを作るときに使わない。
