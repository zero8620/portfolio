# ポートフォリオ 自分用調整マニュアル（取説）

後で自分の本名・タイトル・スクリーンショット・細かい文章を書き換えるための手順書です。
編集対象はすべて `portfolio/` フォルダ内のファイルです。

---

## 1. 名前（山田 太郎）を自分の名前に変える
`portfolio/index.html` をテキストエディタ（VS Code やメモ帳など）で開き、`Ctrl + F` で以下を検索して書き換えてください。

1. `<title>山田太郎 // Game Programmer Portfolio</title>`
2. `<span>YAMADA TARO // ARCHIVE</span>`（ヘッダーロゴ）
3. `山田 太郎 <span class="sub-roman">TARO YAMADA</span>`（プロフィール見出し）
4. `<span>YAMADA TARO // PORTFOLIO ARCHIVE</span>`（フッター）

※ GitHubのURLやメールアドレスを載せたい場合は、プロフィール欄（`<section id="top">` 内）に追加できます。

---

## 2. スクリーンショット画像を後から差し込む方法
1. 撮ったスクショ画像を `portfolio/assets/` フォルダに入れます（例：`wire_play.png`、`tetris_play.png`）。
2. `portfolio/index.html` の各作品内にある、以下の「スクショ予定枠」を探します。

```html
<div class="screenshot-slot">
  <span class="screenshot-slot-badge">SCREENSHOT SPACE</span>
  <div class="screenshot-slot-title">〇〇のスクショ予定枠</div>
  <div class="screenshot-slot-hint">後ほど assets/ に画像を配置して差し替え</div>
</div>
```

3. これを以下のように `<img>` タグに書き換えるだけで表示されます。

```html
<div class="screenshot-slot" style="padding: 0; border-style: solid;">
  <img src="assets/wire_play.png" alt="プレイ画面" style="width: 100%; height: auto;" />
</div>
```

---

## 3. タイトル保留の作品名を変える
`index.html` で `（タイトル保留）` を検索し、決まったタイトルに書き換えてください。

---

## 4. PC / スマホの見た目確認と調整のしかた
- **実機で見る場合**：スマホの画面幅（768px以下）になると自動でスマホ専用レイアウト（1列縦並び・コンパクト余白）に切り替わります。
- **PCブラウザ上でスマホの見た目を確認したい場合**：画面右上の **`表示：PC / スマホ切替`** ボタンを押すと、PC上でも390px幅のスマホ表示に切り替えて確認できます。
- 見た目を微調整したいときは `portfolio/styles.css` の一番下にある `@media (max-width: 768px) { ... }`（スマホ用）と、それより上の通常部分（PC用）をそれぞれ編集します。
