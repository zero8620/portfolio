# ポートフォリオ 自分用調整マニュアル（取説）

後で自分の本名・自己開示・動画・タイトルを書き換えるための手順書です。
編集対象はすべて `portfolio/` フォルダ内のファイルです。

---

## 1. 「山田 太郎」や自己開示（好きな惣菜など）を自分の情報に変える
`portfolio/index.html` を開き、`Ctrl + F` で以下を検索して書き換えてください。

1. `山田 太郎`（タイトル・サイドバー・プロフィール見出し）
2. `好きな惣菜・食べ物` の行にある `（※例：唐揚げ・コロッケ / 深夜作業のお供）` を自分の好きなものに書き換え
3. `https://github.com/zero8620`（GitHubアカウントURLに合わせて確認・変更）

※ イプシロンに「好きな惣菜は？」と聞かれたときの返答もカスタマイズしたい場合は、`portfolio/script.js` 内の `惣菜|食べ物` を検索してセリフを書き換えてください。

---

## 2. プレイ動画（MP4）を追加する方法（Steam風ギャラリーの先頭に自動表示されます）
1. Windows標準の **`Win + G`**（Xbox Game Bar）や OBS で、各ゲームを15〜30秒ほど録画します。
2. 録画した `.mp4` ファイルを以下のファイル名にして `portfolio/assets/` フォルダに入れます。

| 作品 | 配置する動画ファイル名 |
| :--- | :--- |
| イプシロン | `portfolio/assets/video_epsilon.mp4` |
| CHAIN SLASH（ワイヤー） | `portfolio/assets/video_wire.mp4` |
| パズル型カードバトル | `portfolio/assets/video_card.mp4` |
| あにまリズム♪（アニマルレース） | `portfolio/assets/video_race.mp4` |
| モノクロテトリス | `portfolio/assets/video_tetris.mp4` |

ファイルを置くだけで、モーダルを開いた一番最初に自動再生されるようになります（HTMLやJSの編集は不要です）。

---

## 3. 追加のスクリーンショットを増やす場合
`portfolio/script.js` の各作品にある `media: [ ... ]` 配列に `{ type: "image", src: "assets/ファイル名.png", label: "説明" }` を1行足すだけで、下のサムネイルが増えて切り替えられるようになります。
