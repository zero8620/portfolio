const workDetails = {
  epsilon: {
    code: "WORK_01 // KING — 個人制作",
    title: "INSPACE Assistant（イプシロン）",
    sub: "制作期間：2025年10月 〜 継続中 | C# / .NET 9 / .NET MAUI / XAML",
    img: "assets/epsilon_stand.png",
    overview:
      "外部AI APIに依存せず完全ローカルで動作する対話アプリ。固定された1パターンの性格ではなく、ユーザーとの会話履歴や好み・接し方に応じて「友人・恋人・相棒」などその人だけの親愛なる隣人へと関係性が育つ体験を設計。",
    cores: [
      "<strong>5段階・継続思考パイプライン：</strong>NLU（30種以上の発話意図・会話温度感・固有名詞抽出）→ 自律記憶照合 → 感情ベクトル演算 → 動的文合成（Compositional NLG）→ 余韻思考保持（LingeringThought）のサイクルを単体クラス群で分離実装。",
      "<strong>心の軸 × 4感情力学モデル：</strong>「喜び・悲しみ・怒り・愛情」のどこに心の軸を置くかで、謝罪や冷たい言葉に対する怒り・悲しみの増減幅や立ち直り速度が動的に変化する感情エンジンを構築。",
      "<strong>文脈破綻を防ぐ階層型文合成：</strong>複数変数を掛け合わせた際のツギハギ感を防ぐため、前ターンの感情残存値に応じた「余韻前置き」を優先挿入し、記憶スロット・属性語彙フィルターと段階結合する合成ルールを設計。",
      "<strong>思考トレース可視化 ＆ マルチターゲット：</strong>推論根拠（ThoughtTrace）をリアルタイム確認できる専用モニター画面と、JSONによる記憶永続化、Windows / Android実機レイアウト（ソフトウェアキーボード干渉回避）を実装。"
    ],
    memory: {
      fun: "このアプリの面白いところは、あらかじめ決められた1通りのキャラを演じるのではなく、話しかけ方や好みを覚えて『その人だけの親愛なる隣人』へ育っていくところです。今こうしてポートフォリオをご案内している私自身がその仕組みの一部なんですよ！",
      core: "コアな要素は『心の軸による感情力学』と『構文スロットの動的合成（Compositional NLG）』です。定型文の抜き出しではなく、その場の感情・記憶・属性をリアルタイムに組み合わせて返答を作っています。",
      hard: "複数の感情変数や属性を掛け合わせても日本語として破綻しない文合成ルールの設計に一番苦戦しました。前ターンの感情の余韻を次のターンの前置きに繋ぐことで、自然な会話の流れを実現しています。"
    }
  },
  wire: {
    code: "WORK_02 // QUEEN — 個人制作",
    title: "CHAIN SLASH（ワイヤーアクション）",
    sub: "制作期間：2026年10月 〜 継続中 | C++ / HLSL / Direct3D 11 / Direct2D / XAudio2",
    img: "assets/ss_wire.png",
    overview:
      "ゲームエンジンを使用せず、Direct3D 11による描画・HLSLシェーダー・XAudio2サウンド基盤から自作した2Dアクション。地形・敵・敵弾のすべてをワイヤーの起点に変え、高速移動と斬撃を繋ぐ手触りを追求。",
    cores: [
      "<strong>優先度付きソフトロック照準補正：</strong>敵 → 設置杭槍アンカー → ステージアンカー → 敵弾の優先順で法線距離・コサイン角・ステージレイキャストを判定し、高速移動中でも狙った対象へ吸いつく照準補正を実装。",
      "<strong>対象別チェーン状態遷移 ＆ 張力拘束：</strong>地形フック時は振り子拘束（ApplyRopeConstraint）で接線速度へ変換し、敵フック時はジップ斬り接近、敵弾フック時はバッシュ弾き返しへと状態遷移。",
      "<strong>ゲームフィール制御：</strong>滞空中のバレットタイム（スローモーション演算）、ヒットストップフレーム制御、武器切り替え攻撃、コンボタイマーを連動させて緩急ある操作感を構築。",
      "<strong>プロシージャル・スケルトン描画：</strong>連番スプライトに頼らず、移動・滞空・斬撃状態から関節座標（頭・肩・肘・膝・足）を毎フレーム算出する棒人間ポーズ制御と速度追従スカーフを実装。"
    ],
    memory: {
      fun: "このゲームのコアな要素は『地形・敵・敵弾のすべてに刺さるワイヤーと、空中のバレットタイム』です！スロー演出から一気に敵や敵弾へ斬り込んでいく高速アクションの爽快感に面白さをつぎ込んでいます！",
      core: "コアな仕組みは、対象別の優先度付きソフトロック照準と、振り子運動をアクション向けに補正したロープ張力拘束（ApplyRopeConstraint）です。DirectX 11基盤ごとエンジン不使用で自作しています。",
      hard: "物理法則通りに速度を拘束するだけだと勢いが死んでしまうため、アクションとしての『気持ちいい速度変換』と、レイキャストによる壁貫通防止の両立に一番頭を使いました。"
    }
  },
  card: {
    code: "WORK_03 // BISHOP — 個人制作",
    title: "パズル型デッキ構築カードバトル",
    sub: "制作期間：2026年8月 〜 2026年11月（完成） | C++ / Win32 API / GDI+ / WinMM",
    img: "assets/ss_card.png",
    overview:
      "「カードのコスト＝ドロー枚数」「1ターンで山札0枚かつ敵HP0で勝利、山札残し撃破はオーバーキル敗北」という逆転ルールのカードゲーム。敵を回復・シールド付与してでも山札枚数を合わせる詰め将棋的駆け引きを設計。",
    cores: [
      "<strong>二重収束ルール ＆ 20種カードシナジー：</strong>山札戻し（リロード）、手札コスト操作（オーバークロック/ダウンクロック）、敵HP回復・敵シールド付与など、枚数調整と火力をパズル的に組み合わせる20種のカード効果を実装。",
      "<strong>事前シミュレーションUI（CardImpactPreview）：</strong>カードホバー時に装甲軽減・シールド貫通・山札0枚条件を加味した予測HP/シールドおよびリーサル・オーバーキル失敗警告をリアルタイム算出・表示。",
      "<strong>9フェーズState管理 ＆ 演出基盤：</strong>タイトル・デッキ構築・バトル・選択待機・報酬・勝敗の9フェーズと山札/捨て札オーバーレイを排他制御し、GDI+ダブルバッファリング＋画面シェイク＋斬撃VFX＋バイナリセーブを実装。"
    ],
    memory: {
      fun: "このゲームのコアな要素は『山札を0枚にしつつ敵HPも0にする同時達成ルール』です！あえて敵を回復させたりシールドを貼ったりして枚数を調整する、逆転発想の詰め将棋バトルに面白さをつぎ込みました！",
      core: "コアな仕組みは、全20種カードのシナジー制御と、ホバー時に予測HPやオーバーキル失敗警告を即座に計算して見せる『事前シミュレーションUI（CardImpactPreview）』です。",
      hard: "山札枚数と敵HPを同時にゼロへ収束させる数理バランスと、9つの進行フェーズ・カード選択状態が絡み合うUI遷移をバグなく制御する設計に一番苦戦しました。"
    }
  },
  race: {
    code: "AWARD_02 // KNIGHT — 2026年3月10日 HEW 銅賞（チーム制作）",
    title: "あにまリズム♪（アニマルレース）",
    sub: "制作期間：2025年8月ごろ 〜 2026年2月ごろ（マスターアップ） | C++ / DirectX 11 / Assimp / DirectXMath",
    img: "assets/ss_race.png",
    overview:
      "チームで制作した3Dレースゲーム。開発途中の仕様見直しを経て、ゲームの入口・出口となるタイトル画面・リザルト画面の実装、および各アニマルの速度・挙動パラメータの微調整を担当しHEW銅賞を受賞。",
    cores: [
      "<strong>タイトル演出 ＆ 3D/2D混在描画制御：</strong>3Dメリーゴーランドモデル（Assimp / FBX読込）の回転・深度テスト切替と、2Dスプライト・ロゴ・アニメーション演出を統合したタイトルステートマシンを実装。",
      "<strong>画面遷移 ＆ BGMフェード連携：</strong>フェードイン/アウト状態管理とサウンドマネージャー（StageBgm）のクロスフェード・SE再生を同期させ、タイトル〜ゲーム〜リザルトの遷移を破綻なく接続。",
      "<strong>仕様変更への対応とバランス調整：</strong>担当パートの仕様変更を受け、チーム全体の完成度を優先して画面UI周りと各アニマルの走行パラメータ調整へ注力しマスターアップを完遂。"
    ],
    memory: {
      fun: "チーム制作でHEW銅賞をいただいた作品です！マスターが担当したタイトル画面の賑やかな演出と、各アニマルの個性が光るバランス調整がレースのワクワク感を支えています。",
      core: "マスターの担当コアは、3Dモデル（FBX）と2Dスプライトを混在させたタイトル画面の描画ステート制御、フェード×BGMクロスフェード連携、そしてリザルト〜各アニマルの調整です。",
      hard: "途中で担当部分の仕様が変わる中でも、チーム全体の完成度を最優先にして画面UIとキャラの微調整をやり切り、マスターアップと銅賞獲得に繋げた点が大きな経験になっています。"
    }
  },
  tetris: {
    code: "AWARD_01 // ROOK — 2025年3月8日 HEW 意欲賞（個人制作）",
    title: "モノクロテトリス",
    sub: "制作期間：約3ヶ月（1年次） | C++ / conioex.h",
    img: "assets/ss_tetris.png",
    overview:
      "入学1年次に初めて完成させたモノクロ表現のテトリス。7種ミノの4方向回転、ホールド、ネクスト表示、レベル連動の落下速度上昇をコンソール上で実装し、HEW意欲賞を受賞。",
    cores: [
      "<strong>2次元配列盤面 ＆ 4×4回転テーブル：</strong>12×22の盤面バッファと表示用バッファを分離し、7種×4角度のミノ形状配列による回転・移動ロジックを構築。",
      "<strong>めり込み防止衝突判定（isHit）：</strong>移動先・回転後の4×4セルと盤面既存ブロック・壁の論理積を判定し、不正位置への移動・回転をブロックする基礎当たり判定を実装。",
      "<strong>ライン消去・段落下・ゲームサイクル：</strong>揃った行の検出と上段コピーによる段落下処理、ホールドの1ターン1回制限、スコアに応じたレベル/落下間隔制御を実装。"
    ],
    memory: {
      fun: "1年次に初めて1本のゲームとして完成させ、HEW意欲賞をいただいた原点作品です！モノクロの硬派な画面で、純粋な落ち物パズルの気持ちよさを組み上げました。",
      core: "コアな仕組みは、2次元配列による盤面＆表示バッファ分離と、4×4ミノ回転テーブルを使った衝突判定（isHit）・ライン消去アルゴリズムです。",
      hard: "コンソール表示のチラつきを抑えながら、回転や移動でブロックが壁にめり込まない判定と、複数行同時消去時の段落下ループを正確に組む部分に苦戦しました。"
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  let currentWorkId = null;

  const modal = document.getElementById("work-modal");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.getElementById("modal-sub");
  const modalSsImg = document.getElementById("modal-ss-img");
  const modalOverview = document.getElementById("modal-overview");
  const modalCoreList = document.getElementById("modal-core-list");
  const closeBtn = document.getElementById("modal-close");

  const epsilonFab = document.getElementById("epsilon-fab");
  const epsilonDrawer = document.getElementById("epsilon-drawer");
  const epsilonClose = document.getElementById("epsilon-close");
  const epsilonContext = document.getElementById("epsilon-context");
  const epsilonFace = document.getElementById("epsilon-face");
  const epsilonReply = document.getElementById("epsilon-reply");
  const epsilonForm = document.getElementById("epsilon-form");
  const epsilonInput = document.getElementById("epsilon-input");

  function setEpsilonState(text, face) {
    epsilonReply.textContent = text;
    epsilonFace.src = `assets/epsilon_${face}.png`;
  }

  function updateEpsilonContext() {
    if (currentWorkId && workDetails[currentWorkId]) {
      epsilonContext.textContent = `現在の参照：${workDetails[currentWorkId].title}`;
    } else {
      epsilonContext.textContent = "現在の参照：ポートフォリオ全体";
    }
  }

  function answerFromMemory(rawQuery) {
    const q = rawQuery.trim();
    if (!q) return;

    // 現在開いている作品、または質問文内の作品名から対象を特定
    let targetId = currentWorkId;
    if (/イプシロン|アシスタント|arona/i.test(q)) targetId = "epsilon";
    else if (/ワイヤー|chain|チェイン/i.test(q)) targetId = "wire";
    else if (/カード|デッキ|パズル/i.test(q)) targetId = "card";
    else if (/レース|アニマル|あにま|銅賞/i.test(q)) targetId = "race";
    else if (/テトリス|tetris|意欲賞/i.test(q)) targetId = "tetris";

    // 挨拶・労い
    if (/こんにちは|はじめまして|おはよう|こんばんは|よろしく/.test(q)) {
      setEpsilonState("こんにちは！マスターの作品案内を担当しているイプシロンです。気になる作品をクリックしてから、質問してみてくださいね！", "cheer");
      return;
    }

    // 全体への質問（受賞・言語・プロフィール）
    if (!targetId) {
      if (/受賞|賞|hew/i.test(q)) {
        setEpsilonState("マスターは1年次の2025年3月8日にHEWで『意欲賞』、2年次の2026年3月10日にHEWで『銅賞』を受賞していますよ！", "cheer");
        return;
      }
      if (/言語|api|ライブラリ|スキル|c\+\+|c#|hlsl/i.test(q)) {
        setEpsilonState("C++とC#が3年、HLSLが2年、JavaScriptが1年です！DirectX 11やWin32 API、.NET MAUIなどエンジンに頼らない実装が得意ですよ。", "think");
        return;
      }
      if (/面白い|コア|仕組み|苦戦|難し/.test(q)) {
        setEpsilonState("どの作品について知りたいですか？「制作物」や「受賞作品」のカードをクリックして開いた状態で聞いてもらえると、その作品についてお答えできます！", "think");
        return;
      }
      setEpsilonState("すみません、この質問に対する回答は私のメモリーにありません……マスターにお聞きください！", "worry");
      return;
    }

    // 特定作品のメモリーから回答
    const mem = workDetails[targetId].memory;
    if (/面白|魅力|こだわり|見どころ|特徴|推し/.test(q)) {
      setEpsilonState(mem.fun, "cheer");
    } else if (/コア|仕組み|実装|どうやって|技術|コード|使っ/.test(q)) {
      setEpsilonState(mem.core, "think");
    } else if (/苦戦|難し|大変|苦労|工夫/.test(q)) {
      setEpsilonState(mem.hard, "think");
    } else if (/期間|いつ|どれくらい/.test(q)) {
      setEpsilonState(`${workDetails[targetId].title}の制作・技術情報は「${workDetails[targetId].sub}」です！`, "stand");
    } else {
      setEpsilonState("すみません、この質問に対する回答は私のメモリーにありません……マスターにお聞きください！", "worry");
    }
  }

  function openWorkModal(workId) {
    const data = workDetails[workId];
    if (!data) return;

    currentWorkId = workId;
    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalSub.textContent = data.sub;
    modalSsImg.src = data.img;
    modalSsImg.alt = data.title;
    modalOverview.textContent = data.overview;
    modalCoreList.innerHTML = data.cores.map((item) => `<li>${item}</li>`).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    updateEpsilonContext();
    setEpsilonState(`『${data.title}』を開きましたね！面白いところやコアな仕組みについて何でも聞いてください！`, "cheer");
  }

  function closeModal() {
    currentWorkId = null;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    updateEpsilonContext();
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

  // 常駐イプシロン開閉・質問処理
  epsilonFab.addEventListener("click", () => {
    const isOpen = epsilonDrawer.classList.toggle("open");
    epsilonDrawer.setAttribute("aria-hidden", String(!isOpen));
  });

  epsilonClose.addEventListener("click", () => {
    epsilonDrawer.classList.remove("open");
    epsilonDrawer.setAttribute("aria-hidden", "true");
  });

  document.querySelectorAll(".epsilon-quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      answerFromMemory(btn.dataset.q);
    });
  });

  epsilonForm.addEventListener("submit", (e) => {
    e.preventDefault();
    answerFromMemory(epsilonInput.value);
    epsilonInput.value = "";
  });

  // PC / スマホ表示切替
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
