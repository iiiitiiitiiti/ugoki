# 014. CSS は縮めずに公開する

- 日付: 2026-12-15
- 対象: ビルドの設定（`astro.config.mjs`）

### 決定

`vite.build.cssMinify` を `false` にし、CSS を縮めずに公開する。

### 背景

「読んだ分だけ伸びるバー」を足したとき、開発中は動くのに build した画面ではバーが伸びなかった。build 後の CSS を見ると、次の2行が1つの宣言にまとめられていた。

```css
/* 書いた CSS */
animation: m-read-grow linear both;
animation-timeline: --m-read;

/* 縮めた CSS */
animation: linear both m-read-grow --m-read;
```

Chromium 145 は `animation` の中の時間軸の指定を受け付けない（`CSS.supports('animation', 'linear both foo --bar')` が `false`）。宣言ごと捨てられ、動きが付かなかった。縮めているのは Vite 8.3.4 が使う lightningcss 1.33.0。

同じ理由で、公開済みの次の2つも動いていなかった（公開先で `getAnimations()` が空だった）。

- 一覧のカードが下から現れる動き（2026-11-25 に足した）
- 「幕が開くように出る画像」の画像が寄る動き

`animation` に `var(--ease)` を含む作は、まとめられずに残っていたので動いていた。

### 比較した代替案

| 案 | 却下理由 |
|---|---|
| lightningcss に対象ブラウザを渡す | 試した範囲では Chrome 145 と Safari 26 を渡すとまとめなくなった。ただし版ごとの対応表に頼るので、更新でまた変わりうる。`light-dark()` などほかの書き換えが増えるおそれもある |
| `animation-name` などに分けて書く | 分けて書けばまとめられない。ただし見せるコードが長くなり、次に足す作でうっかり `animation` と書くと、また黙って動かなくなる |
| 縮める道具を esbuild に替える | 依存を1つ足すことになる。esbuild で同じことが起きないかは確かめていない |

### 影響範囲

- 全作の CSS をまとめたファイルが 154KB から 188KB になる（圧縮前）
- 見せているコードと、動いている CSS がほぼ同じ形になる
- 古いブラウザ向けの書き換えは、縮めていた間も行われていなかった（公開中の CSS に `light-dark()` がそのまま残り、`--lightningcss-light` は無い）。縮めるのをやめても、対応するブラウザの範囲は変わらない
- JS が `--duration` を読むときの単位の換算（`600ms` と `.6s`）は残す。コピー先のビルドが縮めることがあるため

### 検証

- build した画面と公開先で、一覧のカード・幕の画像・浮かび上がる見出し・読んだ分だけ伸びるバーに `getAnimations()` が1つずつ返る（2026-12-15）
- バーは、記事の半分まで送ると `scale` が 0.5、読み終えると 1 になる（2026-12-15）

### 関連ファイル

- `astro.config.mjs`
- `docs/DESIGN.md`「スクロールの作」
