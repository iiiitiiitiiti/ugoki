# うごき帳

Web 制作でよく使う部品（リンク・ボタン・カード・見出し・タブ・メニュー・よくある質問・ヘッダー・カルーセル・ロゴの帯・実績の数字・お知らせの小窓など）に付ける動きの見本帳です。枠の中で触って試し、作品名から開いた先で HTML・CSS・JS をそのままコピーできます。動きを付けない部品（見出し・お知らせ・カード・年表・表・入力欄・ボタン・ページ送りなど）の見本も置いています。一覧はこの2つをタブで切り替え、分類の見出しへは画面の上端に残るリンクから移れます。

- 公開 URL: https://iiiitiiitiiti.github.io/ugoki/
- コピーしたコードは、このサイトのほかの CSS・JS に頼らず単体で動きます
- 動きのある作の速さと緩急は、各作の CSS 先頭の `--duration` と `--ease` で変えられます

## 作品

| 分類 | 作品 | 仕組み |
|---|---|---|
| ホバー | 下線が伸びるリンク | 擬似要素の `scaleX`。伸びる向きと抜ける向きを `transform-origin` で切り替える |
| ホバー | 浮き上がるカード | カードの `translate`・影の透明度・画像の `scale` |
| ホバー | 矢印が抜けて戻るボタン | 重ねた2本の矢印の `translate`。`transition-delay` で抜けてから入る順にする |
| ホバー | 色が左から塗られるボタン | 塗った色と白い文字を1枚にして重ね、`clip-path: inset()` で切り取る。切り取る左右の端を `@property` で登録した変数にし、乗せたときは右の端、離したときは左の端を動かす |
| スクロール | 浮かび上がる見出しと本文 | `animation-timeline: view()` |
| スクロール | 幕が開くように出る画像 | 名前付きの `view-timeline` と `clip-path: inset()` |
| スクロール | 数字が回って止まる実績表示 | 桁ごとの数字の帯（0〜9 を2周）の `translate`。IntersectionObserver で見えたら時間で回し、左の桁から止める |
| スクロール | 隠れて戻るヘッダー | `position: sticky` のバーの `translate`。スクロールの向きを JS で見て、下向きで隠し、上向きで出す |
| スクロール | 読んだ分だけ伸びるバー | `position: sticky` のバーの `scale`。記事に付けた `view-timeline` の `contain` の範囲に連動させる（JS なし） |
| スクロール | 線が伸びて順に現れる年表 | 項目ごとの `view-timeline` と `view-timeline-inset`。画面を1本の線に見立て、色の線の `scale` と点の `scale` を連動させる（JS なし） |
| 画面切り替え | 広がって詳細になるカード | `document.startViewTransition` |
| 画面切り替え | 下線が滑るタブ | 下線の `transform` と、向きに合わせた左右のスライド（Web Animations） |
| 画面切り替え | 絞り込むと並び替わる一覧 | `document.startViewTransition`。カードごとに名前を付け、残るカードは位置を、外れるカードは `opacity` と `scale` を動かす |
| 画面切り替え | 送信中から完了へ変わるボタン | 3つの中身を同じ場所に重ね、`data-state` で `opacity` と `translate` を切り替える。チェックは `clip-path: inset()` で左から出す。状態は `role="status"` で伝える |
| 開閉 | ×に変わるメニューボタン | 線の `translate` と `rotate` を時間差で動かす。メニューは `clip-path: inset()` で上から開く |
| 開閉 | ふわっと開く小窓 | 小窓の `scale`・`translate`・`opacity` と背景の膜の `opacity`。開いている間は後ろのページを `inert` にする |
| 開閉 | よくある質問の開閉 | `details` の `name` で1つだけ開く。`::details-content` の `grid-template-rows` を `0fr` から `1fr` へ変えて高さを動かす（JS なし） |
| 開閉 | 下から出て消える通知 | `role="status"` の通知の `translate` と `opacity`。出る・留まる・消えるを CSS の `animation` 2本で並べる |
| 開閉 | 横から出るメニュー | 面の `translate` と膜の `opacity`。項目は `transition-delay` で順に入る。開いている間は後ろのページを `inert` にする |
| カルーセル | 囲みが移るドット | 線の丸の `translateX` と、点の色の `opacity` |
| カルーセル | 囲みが消えて現れるドット | 点の色と囲みをまとめた擬似要素の `opacity`（`transition`） |
| カルーセル | 伸びるドット | 点の `clip-path: inset()` と、後ろの点の `translateX` |
| カルーセル | 伸び縮みして移るドット | 帯の `clip-path: inset()`。先頭の端が先に動き、後ろの端が追いつく |
| カルーセル | 時間で満ちるバー | 線の `scaleX`。見終えた分はスクロール量、今の1枚は時間で満ちる |
| カルーセル | 数字が回る番号 | 数字の列の `translateY` |
| ループ | 流れ続けるロゴの帯 | 同じ並びを2つ続けた帯を `translate: -50%` まで繰り返す。乗せている間とボタンで `animation-play-state` を止める |
| ループ | 順に跳ねる読み込み中の点 | 3つの点の `translate` と `opacity`。`animation-delay` を点ごとにずらす。`role="status"` と見えない文で「読み込み中」と伝える |
| ループ | 光が流れる読み込み中の枠 | 形ごとに置いた光の `translate`。幅と距離をコンテナの単位（`cqw`）でそろえ、1本の光に見せる |
| 見出し | 英字つきの見出し | 英字は飾りとして `aria-hidden` にし、読み上げは日本語の見出しだけにする |
| 見出し | 番号つきの見出し | 「STEP 1」を見出しの上に添える。番号は順番を伝えるので読み上げに残す |
| お知らせ | お知らせ一覧 | `time` 要素の日付と分類のラベル。コンテナクエリで、狭い幅は2行・広い幅は1行に並べる |
| お知らせ | 重要なお知らせの帯 | `aside` に名前を付け、見た目の「重要」のラベルは `aria-hidden` にする。行き先の「＞」は CSS で描く |
| カード | 記事カード | 題名のリンクの `::after` をカード全体へ広げる。コンテナクエリで、狭い幅は縦・広い幅は横に並べる |
| カード | お客様の声のカード | `figure`・`blockquote`・`figcaption`。引用の印は飾りとして `aria-hidden` にする |
| リスト | 沿革の年表 | `ol` と `time`。線と点は擬似要素で描く。コンテナクエリで、広い幅は左右交互に並べる |
| リスト | ご利用の流れ | `ol`（`role="list"`）と CSS のカウンター。丸と線は擬似要素で描く。コンテナクエリで、狭い幅は縦・広い幅は横に並べる |
| 表 | 会社概要の表 | `th scope="row"` を使った2列の表。項目名の下線だけアクセント色にする |
| 表 | 料金の比較表 | `th scope="col"` のプラン名と `th scope="row"` の項目名。おすすめの列は色と「おすすめ」のラベルの両方で示す |
| 表 | 横に送れる仕様表 | `overflow-x: auto` の枠に名前と `tabindex` を付ける。左端の列は `position: sticky` で残す |
| フォーム | お問い合わせの入力欄 | `label` と `input`。誤りは `aria-invalid` と `aria-describedby` で伝え、色と文の両方で示す |
| フォーム | 選択肢の入力欄 | `fieldset` と `legend`。`appearance: none` で外した `input` に、丸と四角の印を描き直す |
| ボタン | ボタンの一式 | 主役・控え・文字だけの3種類と `disabled`。色はボタンそのものに持たせ、`a` 要素でも同じ見た目にする（押せない状態は `aria-disabled`） |
| ナビゲーション | パンくずリスト | `nav` と `ol`。区切りは CSS で描き、今いるページに `aria-current="page"` を付ける |
| ナビゲーション | ページ送り | 今のページは `aria-current="page"`。狭い幅では「前へ」「次へ」を見た目から外し、読み上げにだけ残す（コンテナクエリ） |

## 開発（Mac / Windows 共通）

Node.js 22.22 以上が必要です。

```sh
git clone https://github.com/iiiitiiitiiti/ugoki.git
cd ugoki
npm ci
npm run dev          # http://localhost:4321/ugoki/
```

| コマンド | 内容 |
|---|---|
| `npm run check` | 型チェック（astro check） |
| `npm run build` | 本番ビルド（`dist/`） |
| `npm run preview` | ビルド結果を開く |

`main` へ push すると、GitHub Actions が型チェックとビルドを通してから GitHub Pages へ公開します。

## 作品を足す

`src/pieces/<slug>/` にフォルダを作り、次のファイルを置きます。一覧と詳細ページには自動で並びます。

| ファイル | 必須 | 中身 |
|---|---|---|
| `markup.html` | 必須 | デモの HTML。id は使わず class だけにする（一覧と詳細で同じページに並ぶため）。入力欄のように id が欠かせない作だけ、作の名前で始まる id を書く |
| `style.css` | 必須 | その作だけで完結する CSS。class は `m-` で始める |
| `script.js` | 任意 | JS が要る作だけ。ページ内の該当要素をすべて初期化する |
| `meta.ts` | 必須 | 作品名・分類（`hover` / `scroll` / `transition` / `toggle` / `carousel` / `loop` / `heading` / `news` / `card` / `list` / `table` / `form` / `button` / `navigation`）・説明・分類内の順番 |

必須ファイルが欠けると build が止まります。詳細ページに出るコードは、デモで動いているファイルそのものです。

## ファイル構成

| ファイル | 役割 |
|---|---|
| `src/pieces/index.ts` | 全作品のファイルを集め、分類と順番で並べる。分類ごとに一覧のどのタブに入れるかも決める |
| `src/components/PieceStage.*` | デモを置く枠。スクロールの作では枠そのものをスクロール領域にする |
| `src/components/CodeBlock.*` | HTML・CSS・JS のタブとコピー |
| `src/scripts/pieces.js` | 全作品の `script.js` を1本にまとめて読み込む |
| `src/scripts/index-tabs.js` | 一覧の「動くパーツ」「動かないパーツ」のタブと、上端に残るバーの分類リンク |
| `public/index-tabs-init.js` | 描画前に開くタブと位置を決め、詳細ページから戻ったときのちらつきと位置のずれを防ぐ |
| `public/theme.js` | 描画前にテーマを当て、ダークの再読み込みでライトが一瞬見えるのを防ぐ |

設計の全体は [docs/DESIGN.md](docs/DESIGN.md)、判断の記録は [docs/decisions/](docs/decisions/) にあります。
