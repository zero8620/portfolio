const workDetails = {
  epsilon: {
    code: "WORK_01 // KING — 個人制作",
    title: "INSPACE Assistant（イプシロン）",
    sub: "制作期間：2025年10月 〜 継続中 | C# / .NET 9 / .NET MAUI / XAML",
    ssHint: "チャット実機画面・思考モニター画面のスクリーンショットを配置予定",
    overview:
      "外部AI APIに依存せず完全ローカルで動作する対話アプリ。固定された1パターンの性格ではなく、ユーザーとの会話履歴や好み・接し方に応じて「友人・恋人・相棒」などその人だけの親愛なる隣人へと関係性が育つ体験を設計。",
    cores: [
      "<strong>5段階・継続思考パイプライン：</strong>NLU（30種以上の発話意図・会話温度感・固有名詞抽出）→ 自律記憶照合 → 感情ベクトル演算 → 動的文合成（Compositional NLG）→ 余韻思考保持（LingeringThought）のサイクルを単体クラス群で分離実装。",
      "<strong>心の軸 × 4感情力学モデル：</strong>「喜び・悲しみ・怒り・愛情」のどこに心の軸を置くかで、謝罪や冷たい言葉に対する怒り・悲しみの増減幅や立ち直り速度が動的に変化する感情エンジンを構築。",
      "<strong>文脈破綻を防ぐ階層型文合成：</strong>複数変数を掛け合わせた際のツギハギ感を防ぐため、前ターンの感情残存値に応じた「余韻前置き」を優先挿入し、記憶スロット・属性語彙フィルターと段階結合する合成ルールを設計。",
      "<strong>思考トレース可視化 ＆ マルチターゲット：</strong>推論根拠（ThoughtTrace）をリアルタイム確認できる専用モニター画面と、JSONによる記憶永続化、Windows / Android実機レイアウト（ソフトウェアキーボード干渉回避）を実装。"
    ]
  },
  wire: {
    code: "WORK_02 // QUEEN — 個人制作",
    title: "ハイスピード・ワイヤーアクション（タイトル保留）",
    sub: "制作期間：2026年10月 〜 継続中 | C++ / HLSL / Direct3D 11 / Direct2D / XAudio2",
    ssHint: "ワイヤーアクション・バレットタイム・斬撃演出のスクリーンショットを配置予定",
    overview:
      "ゲームエンジンを使用せず、Direct3D 11による描画・HLSLシェーダー・XAudio2サウンド基盤から自作した2Dアクション。地形・敵・敵弾のすべてをワイヤーの起点に変え、高速移動と斬撃を繋ぐ手触りを追求。",
    cores: [
      "<strong>優先度付きソフトロック照準補正：</strong>敵 → 設置杭槍アンカー → ステージアンカー → 敵弾の優先順で法線距離・コサイン角・ステージレイキャストを判定し、高速移動中でも狙った対象へ吸いつく照準補正を実装。",
      "<strong>対象別チェーン状態遷移 ＆ 張力拘束：</strong>地形フック時は振り子拘束（ApplyRopeConstraint）で接線速度へ変換し、敵フック時はジップ斬り接近、敵弾フック時はバッシュ弾き返しへと状態遷移。",
      "<strong>ゲームフィール制御：</strong>滞空中のバレットタイム（スローモーション演算）、ヒットストップフレーム制御、武器切り替え攻撃、コンボタイマーを連動させて緩急ある操作感を構築。",
      "<strong>プロシージャル・スケルトン描画：</strong>連番スプライトに頼らず、移動・滞空・斬撃状態から関節座標（頭・肩・肘・膝・足）を毎フレーム算出する棒人間ポーズ制御と速度追従スカーフを実装。"
    ]
  },
  card: {
    code: "WORK_03 // BISHOP — 個人制作",
    title: "一撃必殺パズル型デッキ構築カードバトル（タイトル保留）",
    sub: "制作期間：2026年8月 〜 2026年11月（完成） | C++ / Win32 API / GDI+ / WinMM",
    ssHint: "バトル画面・リーサル/オーバーキル予測UIのスクリーンショットを配置予定",
    overview:
      "「カードのコスト＝ドロー枚数」「1ターンで山札0枚かつ敵HP0で勝利、山札残し撃破はオーバーキル敗北」という逆転ルールのカードゲーム。敵を回復・シールド付与してでも山札枚数を合わせる詰め将棋的駆け引きを設計。",
    cores: [
      "<strong>二重収束ルール ＆ 20種カードシナジー：</strong>山札戻し（リロード）、手札コスト操作（オーバークロック/ダウンクロック）、敵HP回復・敵シールド付与など、枚数調整と火力をパズル的に組み合わせる20種のカード効果を実装。",
      "<strong>事前シミュレーションUI（CardImpactPreview）：</strong>カードホバー時に装甲軽減・シールド貫通・山札0枚条件を加味した予測HP/シールドおよびリーサル・オーバーキル失敗警告をリアルタイム算出・表示。",
      "<strong>9フェーズState管理 ＆ 演出基盤：</strong>タイトル・デッキ構築・バトル・選択待機・報酬・勝敗の9フェーズと山札/捨て札オーバーレイを排他制御し、GDI+ダブルバッファリング＋画面シェイク＋斬撃VFX＋バイナリセーブを実装。"
    ]
  },
  race: {
    code: "AWARD_02 // KNIGHT — 2026年3月10日 HEW 銅賞（チーム制作）",
    title: "アニマルレースゲーム",
    sub: "制作期間：2025年8月ごろ 〜 2026年2月ごろ（マスターアップ） | C++ / DirectX 11 / Assimp / DirectXMath",
    ssHint: "担当したタイトル画面・リザルト画面のスクリーンショットを配置予定",
    overview:
      "チームで制作した3Dレースゲーム。開発途中の仕様見直しを経て、ゲームの入口・出口となるタイトル画面・リザルト画面の実装、および各アニマルの速度・挙動パラメータの微調整を担当しHEW銅賞を受賞。",
    cores: [
      "<strong>タイトル演出 ＆ 3D/2D混在描画制御：</strong>3Dメリーゴーランドモデル（Assimp / FBX読込）の回転・深度テスト切替と、2Dスプライト・ロゴ・アニメーション演出を統合したタイトルステートマシンを実装。",
      "<strong>画面遷移 ＆ BGMフェード連携：</strong>フェードイン/アウト状態管理とサウンドマネージャー（StageBgm）のクロスフェード・SE再生を同期させ、タイトル〜ゲーム〜リザルトの遷移を破綻なく接続。",
      "<strong>仕様変更への対応とバランス調整：</strong>担当パートの仕様変更を受け、チーム全体の完成度を優先して画面UI周りと各アニマルの走行パラメータ調整へ注力しマスターアップを完遂。"
    ]
  },
  tetris: {
    code: "AWARD_01 // ROOK — 2025年3月8日 HEW 意欲賞（個人制作）",
    title: "モノクロテトリス",
    sub: "制作期間：約3ヶ月（1年次） | C++ / conioex.h",
    ssHint: "コンソール版モノクロテトリスのプレイ画面スクリーンショットを配置予定",
    overview:
      "入学1年次に初めて完成させたモノクロ表現のテトリス。7種ミノの4方向回転、ホールド、ネクスト表示、レベル連動の落下速度上昇をコンソール上で実装し、HEW意欲賞を受賞。",
    cores: [
      "<strong>2次元配列盤面 ＆ 4×4回転テーブル：</strong>12×22の盤面バッファと表示用バッファを分離し、7種×4角度のミノ形状配列による回転・移動ロジックを構築。",
      "<strong>めり込み防止衝突判定（isHit）：</strong>移動先・回転後の4×4セルと盤面既存ブロック・壁の論理積を判定し、不正位置への移動・回転をブロックする基礎当たり判定を実装。",
      "<strong>ライン消去・段落下・ゲームサイクル：</strong>揃った行の検出と上段コピーによる段落下処理、ホールドの1ターン1回制限、スコアに応じたレベル/落下間隔制御を実装。"
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("work-modal");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.getElementById("modal-sub");
  const modalSsHint = document.getElementById("modal-ss-hint");
  const modalOverview = document.getElementById("modal-overview");
  const modalCoreList = document.getElementById("modal-core-list");
  const closeBtn = document.getElementById("modal-close");

  function openWorkModal(workId) {
    const data = workDetails[workId];
    if (!data) return;

    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalSub.textContent = data.sub;
    modalSsHint.textContent = data.ssHint;
    modalOverview.textContent = data.overview;
    modalCoreList.innerHTML = data.cores.map((item) => `<li>${item}</li>`).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".work-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      openWorkModal(tile.dataset.workId);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // PC / スマホ表示切替（両方のボタンを同期）
  const viewBtns = document.querySelectorAll(".js-view-toggle");
  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isMobile = document.body.classList.toggle("force-mobile-preview");
      viewBtns.forEach((b) => {
        b.textContent = isMobile ? "表示切替：PC版に戻す" : "表示切替：スマホ版を見る";
      });
    });
  });

  // ライト / ダーク切替
  const themeBtns = document.querySelectorAll(".js-theme-toggle");
  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-terminal");
      themeBtns.forEach((b) => {
        b.textContent = isDark ? "テーマ切替：ライト" : "テーマ切替：ダーク";
      });
    });
  });
});
