const workDetails = {
  epsilon: {
    code: "個人制作（最注力作品）",
    title: "INSPACE Assistant（イプシロン）",
    download: { url: "downloads/epsilon_android.apk", label: "Android版 APK (31.9 MB)", srcUrl: "downloads/epsilon_src.zip", srcLabel: "ソースコード ZIP (7.6 MB)", note: "Android実機用APKとC#/.NET MAUIソース一式をダウンロードできます" },
    sub: "制作期間：2025年10月 〜 継続中 | C# / .NET 9 / .NET MAUI / XAML",
    specs: [
      { label: "制作形態", value: "個人制作（100%）" },
      { label: "コード規模", value: "約 6,680 行" },
      { label: "対応環境", value: "Windows / Android実機" },
      { label: "開発ツール", value: "Visual Studio / dotnet CLI" }
    ],
    media: [
      { type: "image", src: "assets/epsilon_stand.png", label: "立ち絵（通常）" },
      { type: "image", src: "assets/epsilon_cheer.png", label: "立ち絵（笑顔）" },
      { type: "image", src: "assets/epsilon_think.png", label: "立ち絵（思考）" },
      { type: "image", src: "assets/epsilon_worry.png", label: "立ち絵（心配）" },
      { type: "image", src: "assets/epsilon_sleepy.png", label: "立ち絵（眠気）" }
    ],
    diagram: [
      { step: "STEP 1", title: "NLU解析", desc: "30種以上の意図・温度感・固有名詞を抽出" },
      { step: "STEP 2", title: "自律記憶", desc: "好み・進行中作業を学習し連想照合" },
      { step: "STEP 3", title: "感情力学", desc: "心の軸に基づき4感情ベクトルを増減" },
      { step: "STEP 4", title: "動的文合成", desc: "属性×感情×記憶から文節を新規合成" },
      { step: "STEP 5", title: "余韻・可視化", desc: "次ターンへ残る余韻と思考ログを記録" }
    ],
    background:
      "AIのAPIを繋げば賢い返事は返ってきますが、通信やコストを気にせずいつでも隣に居られる存在を作りたかったのがきっかけです。1通りのキャラを演じるのではなく、ユーザーとの会話や好みによって「友人・恋人・相棒」など、その人だけの親愛なる隣人へ育つ体験を目指して制作を続けています。",
    overview:
      "外部AI APIに依存せず完全ローカルで動作する対話アプリ。意図解析（NLU）・自律記憶学習・感情力学・動的文合成（NLG）のパイプラインをすべてC#で構築し、WindowsとAndroid実機の両方で動作します。",
    cores: [
      "<strong>ver1 → ver2 への設計刷新：</strong>単一クラスのキーワード分岐だったver1から、NLU / CognitiveMemory / Emotion / CompositionalNlg の疎結合パイプライン（ver2）へ再設計。",
      "<strong>心の軸 × 4感情力学モデル：</strong>「喜び・悲しみ・怒り・愛情」のどこに心の軸を置くかで、謝罪や冷たい言葉に対する怒り・悲しみの増減幅や立ち直り速度が動的に変化する感情エンジンを構築。",
      "<strong>文脈破綻を防ぐ階層型文合成：</strong>複数変数を掛け合わせた際のツギハギ感を防ぐため、前ターンの感情残存値に応じた「余韻前置き」を優先挿入し、記憶スロット・属性語彙フィルターと段階結合する合成ルールを設計。",
      "<strong>思考トレース可視化 ＆ マルチターゲット：</strong>推論根拠（ThoughtTrace）をリアルタイム確認できる専用モニター画面と、JSONによる記憶永続化、Windows / Android実機レイアウトを実装。"
    ],
    codeFile: "Services/DialogueEngine/ThoughtEngine.cs",
    codeBody: `public string ThinkAndRespond(string input, MemoryService? memory)
{
    var nlu = _nlu.Analyze(input);
    LastTone = nlu.Tone;
    _state.UpdateOnUserTurn(nlu);

    _cognitive.LearnFromTurn(input, nlu, _state, memory);
    string emotionDelta = _emotionEngine.UpdateEmotion(nlu, Emotion);

    return _nlg.Synthesize(
        nlu, Emotion, _state, _cognitive, memory,
        out string strategyUsed, out string reasonUsed);
}`,
    memory: {
      fun: "このアプリの面白いところは、あらかじめ決められた1通りのキャラを演じるのではなく、話しかけ方や好みを覚えて『その人だけの親愛なる隣人』へ育っていくところです。今こうしてご案内している私自身がその仕組みの一部なんですよ！",
      bg: "APIの通信や料金を気にせず、いつでも隣に居てくれる存在を作りたくて2025年10月から作り始めました。現在も一番時間をかけて育てている作品です。",
      core: "コアな要素は『心の軸による感情力学』と『構文スロットの動的合成（Compositional NLG）』です。定型文の抜き出しではなく、その場の感情・記憶・属性をリアルタイムに組み合わせて返答を作っています。",
      hard: "複数の感情変数や属性を掛け合わせても日本語として破綻しない文合成ルールの設計に一番苦戦しました。前ターンの感情の余韻を次のターンの前置きに繋ぐことで、自然な会話の流れを実現しています。",
      deep: "最初はver1として1つのファイルに全部書いていましたが、拡張しづらくなったためver2で思考エンジンを5つの専門クラスに分けました。Android実機でもキーボードで入力欄が隠れないようレイアウト調整までやり切っています！"
    }
  },
  wire: {
    code: "個人制作（2Dワイヤーアクション）",
    title: "CHAIN SLASH（ワイヤーアクション）",
    download: { url: "downloads/chain_slash.zip", label: "Windows版 ZIP (51.8 MB)", srcUrl: "downloads/chain_slash_src.zip", srcLabel: "ソースコード ZIP (126 KB)", note: "解凍して CHAIN_SLASH.exe を起動すると遊べます（C++/HLSLソースも同梱可）" },
    sub: "制作期間：2026年10月 〜 継続中 | C++ / HLSL / Direct3D 11 / Direct2D / XAudio2",
    specs: [
      { label: "制作形態", value: "個人制作（100%）" },
      { label: "コード規模", value: "約 11,170 行" },
      { label: "ボリューム", value: "全3フロア / 武器4種 / HLSL" },
      { label: "主要演算", value: "水面波動反射 / 張力拘束" }
    ],
    media: [
      { type: "video", src: "assets/video_wire.mp4", label: "プレイ動画" },
      { type: "image", src: "assets/ss_wire_play1.png", label: "プレイ画面1" },
      { type: "image", src: "assets/ss_wire_play2.png", label: "プレイ画面2" },
      { type: "image", src: "assets/ss_wire.png", label: "タイトル画面" }
    ],
    diagram: [
      { step: "優先度 1", title: "敵（Enemy）", desc: "高速ジップ接近斬りへ移行" },
      { step: "優先度 2", title: "設置杭槍", desc: "プレイヤーが置いた支点へ長距離移動" },
      { step: "優先度 3", title: "地形アンカー", desc: "振り子ロープ拘束で加速スイング" },
      { step: "優先度 4", title: "敵弾（Bullet）", desc: "敵弾をフックして弾き返しバッシュ" }
    ],
    background:
      "普段使っているゲームエンジンの便利さに頼るだけでなく、描画や物理計算の仕組みを自分の手でゼロから組んで「ハイスピードに空間を飛び回る気持ち良さ」を突き詰めたいと思い制作を始めました。",
    overview:
      "ゲームエンジンを使用せず、Direct3D 11による描画・HLSLシェーダー・XAudio2サウンド基盤から自作した2Dアクション。地形・敵・敵弾のすべてをワイヤーの起点に変え、高速移動と斬撃を繋ぐ手触りを追求しています。",
    cores: [
      "<strong>HLSL水面反射 ＆ 1次元波動シミュレーション：</strong>オフスクリーンレンダーターゲットへシーンを描画後、161列の波動配列をテクスチャ化し、カスタムシェーダー（waterPS.hlsl）でフレネル反射・波紋歪み・雨粒の水輪をリアルタイム合成。",
      "<strong>優先度付きソフトロック ＆ 対象別チェーン制御：</strong>敵 → 設置杭槍 → ステージアンカー → 敵弾の順でRaycast照準補正を行い、地形フック時は張力拘束（ApplyRopeConstraint）、敵はジップ斬り、敵弾はバッシュへ遷移。",
      "<strong>3フロア構成 ＆ チェックポイント／BGM連携：</strong>全3階層ステージ・チェックポイント再挑戦・ボス戦遷移・タイトル/ステージ/ボスBGMの切替と、バレットタイム・ヒットストップ等のゲームフィール制御を実装。",
      "<strong>布ノード物理 ＆ プロシージャル描画：</strong>連番スプライトに頼らず関節座標を計算する棒人間ポーズ（StickmanPose）と、雨・火花パーティクル・布物理スカーフ（ClothNode）を描画。"
    ],
    codeFile: "assets/waterPS.hlsl & Game/Chain.cpp",
    codeBody: `// waterPS.hlsl : 波動テクスチャによる水面フレネル反射・波紋歪み
float slope = clamp((hR - hL) * 2.5f, -0.15f, 0.15f);
float distortX = clamp(slope * 0.025f + ripple * (0.4f + depthFade * 0.8f), -0.009f, 0.009f);
float3 reflCol = g_SceneTex.Sample(g_Sampler, float2(clamp(uv.x + distortX, 0.002f, 0.998f), reflY)).rgb;
float fresnel = lerp(0.72f, 0.25f, depthFade);
float3 color = lerp(deepWater, reflCol * float3(0.84f, 0.86f, 0.95f), fresnel);`,
    memory: {
      fun: "このゲームのコアな要素は『地形・敵・敵弾のすべてに刺さるワイヤーと、空中のバレットタイム』です！さらに最近はタイトル画面にHLSLの水面反射シェーダーや雨・スカーフ物理も入れて、雰囲気ごと一新したんですよ！",
      bg: "ゲームエンジンを使わず、自分の数式とDirectX 11基盤だけでどこまで気持ちいいハイスピードアクションが作れるか挑戦したくて作り始めました。",
      core: "コアな仕組みは、対象別の優先度付きソフトロック照準・ロープ張力拘束に加え、オフスクリーン描画と161列の波動テクスチャを使ったHLSL水面反射シェーダー（TitleWater）です。",
      hard: "物理法則通りに速度を拘束するだけだと勢いが死んでしまうため『気持ちいい速度変換』に頭を使ったのと、水面反射がキツすぎず自然に揺らぐフレネル係数・歪み量の調整にこだわりました。",
      deep: "コード規模も約11,170行まで成長して、今は全3フロア構成・チェックポイント制・4種の武器（剣/双爪/槍/投げナイフ）とBGM切替までしっかり組み込まれているんですよ！"
    }
  },
  card: {
    code: "個人制作（パズルカードバトル）",
    title: "パズル型デッキ構築カードバトル",
    download: { url: "downloads/card_battle.zip", label: "Windows版 ZIP (10.7 MB)", srcUrl: "downloads/card_battle_src.zip", srcLabel: "ソースコード ZIP (67 KB)", note: "解凍して PuzzleDeckBattle.exe を起動するとそのまま遊べます" },
    sub: "制作期間：2026年8月 〜 2026年11月（完成） | C++ / Win32 API / GDI+ / WinMM",
    specs: [
      { label: "制作形態", value: "個人制作（100%）" },
      { label: "コード規模", value: "約 5,000 行" },
      { label: "ボリューム", value: "5ステージ×3F / カード20種" },
      { label: "基盤", value: "Win32 / GDI+ ダブルバッファ" }
    ],
    media: [
      { type: "video", src: "assets/video_card.mp4", label: "プレイ動画" },
      { type: "image", src: "assets/ss_card_play1.png", label: "バトル中（回復）" },
      { type: "image", src: "assets/ss_card_play2.png", label: "バトル中（展開）" },
      { type: "image", src: "assets/ss_card.png", label: "基本盤面" }
    ],
    diagram: [
      { step: "条件 A", title: "山札 0枚", desc: "カードコスト＝ドロー枚数で山札を削り切る" },
      { step: "条件 B", title: "敵 HP 0", desc: "山札が残った状態で倒すとオーバーキル敗北" },
      { step: "戦術調整", title: "回復・盾付与", desc: "あえて敵を回復・延命させて枚数を合わせる" },
      { step: "UI支援", title: "予測プレビュー", desc: "ホバー時に予測HPと成否を即座に表示" }
    ],
    background:
      "よくある「高火力カードを連打して敵を倒せば勝ち」というカードゲームにひねりを加え、あえて「敵を倒しすぎても負け、山札が0枚でなければ負け」という詰め将棋のようなルールを作ったら面白いのではないか、という発想から制作しました。",
    overview:
      "「カードのコスト＝ドロー枚数」「1ターンで山札0枚かつ敵HP0で勝利、山札残し撃破はオーバーキル敗北」という逆転ルールのカードゲーム。全5ステージ×3フロア、20枚デッキ編集、バイナリセーブまで1本のゲームとして完成させています。",
    cores: [
      "<strong>二重収束ルール ＆ 20種カードシナジー：</strong>山札戻し（リロード）、手札コスト操作（オーバークロック/ダウンクロック）、敵HP回復・敵シールド付与など、枚数調整と火力をパズル的に組み合わせる20種のカード効果を実装。",
      "<strong>事前シミュレーションUI（CardImpactPreview）：</strong>カードホバー時に装甲軽減・シールド貫通・山札0枚条件を加味した予測HP/シールドおよびリーサル・オーバーキル失敗警告をリアルタイム算出・表示。",
      "<strong>9フェーズState管理 ＆ 演出基盤：</strong>タイトル・デッキ構築・バトル・選択待機・報酬・勝敗の9フェーズと山札/捨て札オーバーレイを排他制御し、GDI+ダブルバッファリング＋画面シェイク＋斬撃VFX＋バイナリセーブを実装。"
    ],
    codeFile: "BattleManager.cpp",
    codeBody: `void BattleManager::CheckPostActionState() {
    int nowDrawPile = m_player.GetRemainingDrawPile();

    if (m_enemy.IsDead() && nowDrawPile == 0) {
        SoundFX::Play(SoundFX::SFX_VICTORY);
        AddVfx(4, 980.0f, 260.0f, Color(255, 255, 230, 90), 0.55f);
        TriggerShake(0.28f, 10.0f);
        m_phase = (m_currentFloor < MAX_FLOORS)
            ? PHASE_FLOOR_CLEAR_DELAY : PHASE_VICTORY;
    }
}`,
    memory: {
      fun: "このゲームのコアな要素は『山札を0枚にしつつ敵HPも0にする同時達成ルール』です！あえて敵を回復させたりシールドを貼ったりして枚数を調整する、逆転発想の詰め将棋バトルに面白さをつぎ込みました！",
      bg: "『敵を倒しすぎたら負け』という逆転の発想をカードゲームに落とし込みたくて、2026年8月から11月にかけて1本のゲームとして完成させました。",
      core: "コアな仕組みは、全20種カードのシナジー制御と、ホバー時に予測HPやオーバーキル失敗警告を即座に計算して見せる『事前シミュレーションUI（CardImpactPreview）』です。",
      hard: "山札枚数と敵HPを同時にゼロへ収束させる数理バランスと、9つの進行フェーズ・カード選択状態が絡み合うUI遷移をバグなく制御する設計に一番苦戦しました。",
      deep: "ただのカードバトルではなく、20枚のデッキ構築画面・クリアランク判定・バイナリ形式のセーブ/ロードまで1本のゲームサイクルとして完全に仕上げているのが強みです！"
    }
  },
  race: {
    code: "2026年3月10日 HEW 銅賞（チーム制作）",
    title: "あにまリズム♪（アニマルレース）",
    download: { url: "", label: "", srcUrl: "downloads/race_result_src.zip", srcLabel: "担当ソースコード ZIP (4 KB)", note: "実行版は容量（約547MB）の都合上非公開ですが、担当したリザルト画面のソースコードはダウンロード可能です" },
    sub: "制作期間：2025年8月ごろ 〜 2026年2月ごろ（マスターアップ） | C++ / DirectX 11 / Assimp / DirectXMath",
    specs: [
      { label: "制作形態", value: "チーム制作" },
      { label: "受賞実績", value: "2026.03.10 HEW 銅賞" },
      { label: "担当箇所", value: "リザルト画面 / キャラ調整" },
      { label: "使用技術", value: "DirectX 11 / Assimp / FBX" }
    ],
    media: [
      { type: "video", src: "assets/video_race.mp4", label: "プレイ動画" },
      { type: "image", src: "assets/ss_race_play1.png", label: "レース開始" },
      { type: "image", src: "assets/ss_race_play2.png", label: "プレイ画面" },
      { type: "image", src: "assets/ss_race.png", label: "ゲーム画面" }
    ],
    diagram: [
      { step: "担当 1", title: "タイム集計・ランク", desc: "走行タイムの合算とResultRank判定" },
      { step: "担当 2", title: "段階演出・SE連携", desc: "タイマー連動の順次表示とペン書きSE再生" },
      { step: "担当 3", title: "ランキング比較", desc: "過去記録との比較・自己ベスト更新演出" },
      { step: "担当 4", title: "キャラ微調整", desc: "各アニマルの速度・挙動パラメータの最終調整" }
    ],
    background:
      "2年次の学内コンテスト（HEW）に向けてチームで制作したレースゲームです。開発中盤の仕様見直しによって当初の担当パートが没になる中、チーム全体の完成度を引き上げるためにリザルト画面の実装と各動物のバランス調整を引き受けて仕上げました。",
    overview:
      "複数人のチームで制作した3Dレースゲーム。レース終了後のリザルト画面（タイム集計・ランク判定・ランキング更新・段階演出）の実装、および各アニマルの速度・挙動パラメータの微調整を担当し、HEW銅賞を受賞しました。",
    cores: [
      "<strong>リザルト段階演出 ＆ ランク判定（result.cpp）：</strong>各ステージタイムの順次表示、ペン書きSE・トータル確定SEのタイミング同期、トータルタイムに応じたランク（ResultRank）算出とフェード演出を実装。",
      "<strong>ランキング更新 ＆ スライドUI制御：</strong>外部ランキングデータ（RankingData）との照合による自己ベスト判定、ページスライド・ランキングスライドの補間アニメーションを構築。",
      "<strong>仕様変更への対応とバランス調整：</strong>担当パートの仕様変更を受け、チーム全体の完成度を優先してリザルトUIと各アニマルの走行パラメータ調整へ注力しマスターアップを完遂。"
    ],
    codeFile: "2年時_アニマルレースゲーム/result.cpp",
    codeBody: `static constexpr double RESULT_DELAY = 1.0;
static constexpr double TOTAL_DELAY  = 1.0;
static constexpr float  FADE_DURATION = 0.6f;

enum class ResultRank { Dachou, Basilisk, Musasabi };

// タイム順次表示・ランキング照合・ランク確定フェードをタイマーで段階制御`,
    memory: {
      fun: "チーム制作でHEW銅賞をいただいた作品です！マスターが担当したリザルト画面の達成感ある演出と、各アニマルの個性が光るバランス調整がレースの手触りを支えています。",
      bg: "2年次のHEWに向けたチーム制作です。途中で担当パートが没になる経験もしましたが、リザルト画面とキャラ調整へ切り替えて最後までやり切りました。",
      core: "マスターの担当コアは、タイム順次表示やランク判定・自己ベスト演出を含むリザルト画面の実装と、各アニマルの走行パラメータ微調整です。",
      hard: "途中で担当部分の仕様が変わる中でも、チーム全体の完成度を最優先にしてリザルトUIとキャラの微調整をやり切り、マスターアップと銅賞獲得に繋げた点が大きな経験になっています。",
      deep: "リザルト画面では数字がポンと出るだけでなく、ペンで書き込むSEやスライドアニメーションと同期させて気持ちよく振り返れる演出を組んでいるんですよ！"
    }
  },
  tetris: {
    code: "2025年3月8日 HEW 意欲賞（個人制作）",
    title: "モノクロテトリス",
    download: { url: "downloads/monochrome_tetris.zip", label: "Windows版 ZIP (40 KB)", srcUrl: "downloads/monochrome_tetris_src.zip", srcLabel: "ソースコード ZIP (16 KB)", note: "解凍して MonochromeTetris.exe を起動すると遊べます" },
    sub: "制作期間：約3ヶ月（1年次） | C++ / conioex.h",
    specs: [
      { label: "制作形態", value: "個人制作（100%）" },
      { label: "受賞実績", value: "2025.03.08 HEW 意欲賞" },
      { label: "盤面設計", value: "12×22 2次元配列" },
      { label: "実装機能", value: "7種ミノ / Hold / Next / Level" }
    ],
    media: [
      { type: "video", src: "assets/video_tetris.mp4", label: "プレイ動画" },
      { type: "image", src: "assets/ss_tetris_play1.png", label: "プレイ画面1" },
      { type: "image", src: "assets/ss_tetris_play2.png", label: "プレイ画面2" },
      { type: "image", src: "assets/ss_tetris.png", label: "タイトル画面" }
    ],
    diagram: [
      { step: "管理", title: "盤面バッファ", desc: "12×22配列と表示バッファを分離管理" },
      { step: "判定", title: "isHit 衝突判定", desc: "4×4ミノ配列と壁・固定ブロックを照合" },
      { step: "消去", title: "ライン段落下", desc: "揃った行を検出し上段を順次シフト" },
      { step: "進行", title: "レベル連動", desc: "スコア上昇に応じて落下間隔を短縮" }
    ],
    background:
      "入学1年次に、プログラミングの基礎を身につけながら初めて自分の力だけで1本のゲームを完成させようと挑戦した作品です。装飾を削ぎ落としたモノクロ画面の中で、純粋にゲームロジックを正確に動かすことを目標にしました。",
    overview:
      "7種ミノの4方向回転、ホールド、ネクスト表示、レベル連動の落下速度上昇をコンソール上で実装したテトリス。2025年3月8日のHEWにて意欲賞を受賞しました。",
    cores: [
      "<strong>2次元配列盤面 ＆ 4×4回転テーブル：</strong>12×22の盤面バッファと表示用バッファを分離し、7種×4角度のミノ形状配列による回転・移動ロジックを構築。",
      "<strong>めり込み防止衝突判定（isHit）：</strong>移動先・回転後の4×4セルと盤面既存ブロック・壁の論理積を判定し、不正位置への移動・回転をブロックする基礎当たり判定を実装。",
      "<strong>ライン消去・段落下・ゲームサイクル：</strong>揃った行の検出と上段コピーによる段落下処理、ホールドの1ターン1回制限、スコアに応じたレベル/落下間隔制御を実装。"
    ],
    codeFile: "1年次_TETRIS/game.cpp",
    codeBody: `bool isHit(int argMinoX, int argMinoY, int argMinoType, int argMinoAngle)
{
    for (int i = 0; i < MINO_HEIGHT; ++i)
    {
        for (int j = 0; j < MINO_WIDTH; ++j)
        {
            if (minoShapes[argMinoType][argMinoAngle][i][j] &&
                field[argMinoY + i][argMinoX + j])
                return true;
        }
    }
    return false;
}`,
    memory: {
      fun: "1年次に初めて1本のゲームとして完成させ、HEW意欲賞をいただいた原点作品です！モノクロの硬派な画面で、純粋な落ち物パズルの気持ちよさを組み上げました。",
      bg: "1年次の学内イベント（HEW）に向けて、初めて自分の手だけで1本のゲームを最後まで作り切るために制作しました。",
      core: "コアな仕組みは、2次元配列による盤面＆表示バッファ分離と、4×4ミノ回転テーブルを使った衝突判定（isHit）・ライン消去アルゴリズムです。",
      hard: "コンソール表示のチラつきを抑えながら、回転や移動でブロックが壁にめり込まない判定と、複数行同時消去時の段落下ループを正確に組む部分に苦戦しました。",
      deep: "ただのテトリスではなく、時間制限を示す『燃焼ゲージ』やレベル上昇による落下速度変化も入っていて、限られたコンソール環境の中でしっかり遊べる手触りを作ったのが原点です！"
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  let currentWorkId = null;
  let lastTopic = null;
  let chatCount = 0;

  const modal = document.getElementById("work-modal");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const modalSub = document.getElementById("modal-sub");
  const modalSpecGrid = document.getElementById("modal-spec-grid");
  const modalDownloadBar = document.getElementById("modal-download-bar");
  const galleryStage = document.getElementById("gallery-stage");
  const galleryThumbs = document.getElementById("gallery-thumbs");
  const modalBackground = document.getElementById("modal-background");
  const modalDiagramBox = document.getElementById("modal-diagram-box");
  const modalOverview = document.getElementById("modal-overview");
  const modalCoreList = document.getElementById("modal-core-list");
  const modalCodeDetails = document.getElementById("modal-code-details");
  const modalCodeFile = document.getElementById("modal-code-file");
  const modalCodeBody = document.getElementById("modal-code-body");
  const closeBtn = document.getElementById("modal-close");

  const epsilonFab = document.getElementById("epsilon-fab");
  const epsilonDrawer = document.getElementById("epsilon-drawer");
  const epsilonClose = document.getElementById("epsilon-close");
  const epsilonContext = document.getElementById("epsilon-context");
  const epsilonTrace = document.getElementById("epsilon-trace");
  const epsilonFace = document.getElementById("epsilon-face");
  const epsilonReply = document.getElementById("epsilon-reply");
  const epsilonQuickBtns = document.getElementById("epsilon-quick-btns");
  const epsilonForm = document.getElementById("epsilon-form");
  const epsilonInput = document.getElementById("epsilon-input");

  function setEpsilonState(text, face, traceText) {
    epsilonReply.textContent = text;
    epsilonFace.src = `assets/epsilon_${face}.png`;
    if (traceText) {
      epsilonTrace.textContent = traceText;
    }
  }

  function renderQuickButtons() {
    if (!currentWorkId) {
      epsilonQuickBtns.innerHTML = `
        <button class="epsilon-quick-btn" type="button" data-action="jump" data-target="epsilon" data-msg="一番頑張っているのは私、イプシロン（INSPACE Assistant）です！2025年10月からずっと育ててくれているんですよ。詳細を開きますね！">一番頑張った作品は？</button>
        <button class="epsilon-quick-btn" type="button" data-action="jump" data-target="wire" data-msg="実装の理論で一番頭を抱えていたのは『CHAIN SLASH』のワイヤー物理とソフトロック補正ですね。画面を開きます！">一番苦労した作品は？</button>
        <button class="epsilon-quick-btn" type="button" data-action="ask" data-q="君は何者？">君は何？</button>
        <button class="epsilon-quick-btn" type="button" data-action="ask" data-q="マスターはどんな人？">マスターってどんな人？</button>
      `;
    } else {
      epsilonQuickBtns.innerHTML = `
        <button class="epsilon-quick-btn" type="button" data-action="ask" data-q="このゲームの面白いところは何？">面白いところは？</button>
        <button class="epsilon-quick-btn" type="button" data-action="ask" data-q="なぜ作ろうと思ったの？">制作背景は？</button>
        <button class="epsilon-quick-btn" type="button" data-action="ask" data-q="コアな仕組みはどう組んでる？">コアな仕組みは？</button>
        <button class="epsilon-quick-btn" type="button" data-action="ask" data-q="もっと詳しく教えて！">もっと詳しく</button>
      `;
    }

    epsilonQuickBtns.querySelectorAll(".epsilon-quick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.action === "jump") {
          openWorkModal(btn.dataset.target);
          lastTopic = btn.dataset.target;
          setEpsilonState(
            btn.dataset.msg,
            "cheer",
            `[思考ログ] 意図: 代表作案内(${btn.dataset.target}) | 感情: 喜び+15 | 行動: モーダル展開`
          );
        } else {
          answerFromMemory(btn.dataset.q);
        }
      });
    });
  }

  function updateEpsilonContext() {
    if (currentWorkId && workDetails[currentWorkId]) {
      epsilonContext.textContent = `現在の参照：${workDetails[currentWorkId].title}`;
    } else {
      epsilonContext.textContent = "現在の参照：ポートフォリオ全体";
    }
    renderQuickButtons();
  }

  function showGallerySlide(item, index) {
    galleryThumbs.querySelectorAll(".gallery-thumb-btn").forEach((b, idx) => {
      b.classList.toggle("active", idx === index);
    });

    if (item.type === "video") {
      galleryStage.innerHTML = "";
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      galleryStage.appendChild(video);
    } else {
      galleryStage.innerHTML = `<img src="${item.src}" alt="${item.label}" />`;
    }
  }

  function renderGallery(mediaList) {
    galleryThumbs.innerHTML = "";
    mediaList.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-thumb-btn" + (index === 0 ? " active" : "");
      if (item.type === "video") {
        btn.textContent = `▶ ${item.label}`;
      } else {
        btn.innerHTML = `<img src="${item.src}" alt="${item.label}" />`;
      }
      btn.addEventListener("click", () => showGallerySlide(item, index));
      galleryThumbs.appendChild(btn);
    });
    showGallerySlide(mediaList[0], 0);
  }

  function answerFromMemory(rawQuery) {
    const q = rawQuery.trim();
    if (!q) return;
    chatCount++;

    // 1. 直前の話題に対する深掘り（文脈記憶）
    if (/もっと詳しく|くわしく|他には|それで|なんで|なぜ|深掘り/.test(q) && !/作ろう/.test(q)) {
      const ctxId = currentWorkId || lastTopic;
      if (ctxId && workDetails[ctxId]) {
        setEpsilonState(
          workDetails[ctxId].memory.deep,
          "cheer",
          `[思考ログ] 意図: 文脈深掘り(FollowUp) | 記憶参照: ${ctxId}.deep | 対話回数: ${chatCount}`
        );
        return;
      }
    }

    // 2. イプシロン自身・日常雑談ワード
    if (/君は何|あなたは何|お前は何|何者|誰|自己紹介|イプシロンって何/.test(q)) {
      setEpsilonState(
        "私は『INSPACE Assistant』、名前はイプシロンです！外部のAI APIを使わず、マスターがC#で組んだ思考エンジンで動くローカルの『親愛なる隣人』なんですよ。ここではマスターの作品案内を担当しています！",
        "cheer",
        `[思考ログ] 意図: 自己定義(AskAISelf) | 感情: 喜び+12 | 対話回数: ${chatCount}`
      );
      return;
    }
    if (/こんにちは|はじめまして|おはよう|こんばんは|よろしく/.test(q)) {
      const bonus = chatCount >= 3 ? "何度も話しかけてくれて嬉しいです！" : "気になる作品があれば下のボタンからすぐお見せできますよ！";
      setEpsilonState(
        `こんにちは！マスターの作品案内をしているイプシロンです。${bonus}`,
        "cheer",
        `[思考ログ] 意図: 挨拶(Greeting) | 感情: 喜び+10 | 親密度: Lv.${Math.min(5, chatCount)}`
      );
      return;
    }
    if (/ありがとう|助かった|すごい|えらい|かわいい|好き/.test(q) && !/食べ物|作品|アニメ|ゲーム/.test(q)) {
      setEpsilonState(
        "えへへ、そう言ってもらえると嬉しいです！マスターが『親愛なる隣人』になるようにと心を込めて作ってくれたおかげですね。",
        "cheer",
        `[思考ログ] 意図: 好意・称賛(Affection/Praise) | 感情: 信頼+15 / 喜び+18`
      );
      return;
    }
    if (/眠い|ねむい|疲れ|つかれ|徹夜|しんどい|大変/.test(q) && !/作品|開発|制作/.test(q)) {
      setEpsilonState(
        "お疲れさまです……！マスターもよく夜遅くまで作業して眠そうにしています。無理しすぎないで、温かい飲み物でも飲んで少し休憩してくださいね。",
        "worry",
        `[思考ログ] 意図: 疲労共感(Fatigue) | 感情: 心配+15 | 表情: worry`
      );
      return;
    }
    if (/暇|ひま|退屈|遊ぼ|ゲームしよ|おすすめ/.test(q)) {
      setEpsilonState(
        "お時間があるなら、マスターが作った『パズル型デッキ構築カードバトル』か『CHAIN SLASH』を見ていきませんか？どちらも一風変わったルールや手触りにこだわっていますよ！",
        "cheer",
        `[思考ログ] 意図: 娯楽提案(Bored) | 参照: 制作物リスト | 感情: るんるん`
      );
      return;
    }

    // 3. マスターの人間味・自己開示メモリー
    if (/食べ物|飲み物|グミ|鶏|エナドリ|ドロリッチ|ゼリー|惣菜|好き/.test(q) && !/作品|アニメ|ゲーム/.test(q)) {
      setEpsilonState(
        "マスターは『硬ければ硬いほどいいグミ』と鶏肉料理が好きなんですよ！飲み物はエナドリやゼリー飲料……あと、昔あった『ドロリッチ』が大好きだったみたいです！",
        "cheer",
        `[思考ログ] 意図: ユーザー記憶参照(Food) | 参照: 自己開示メモリー`
      );
      return;
    }
    if (/作品|アニメ|ゲーム|趣味|ノゲノラ|リバリバ|fate|コンパス/i.test(q) && !/頑張|辛|完成|面白/.test(q)) {
      setEpsilonState(
        "アニメなら『ノーゲーム・ノーライフ』『Fateシリーズ』、ゲームなら『リバースブルー×リバースエンド』『＃コンパス』が好きみたいです！",
        "cheer",
        `[思考ログ] 意図: 嗜好参照(Entertainment) | 参照: 自己開示メモリー`
      );
      return;
    }
    if (/どんな人|性格|スタンス|人柄|マスター/.test(q) && !/作品|ゲーム/.test(q)) {
      setEpsilonState(
        "マスターは最初は既製の仕組みや模倣から入って、そこから自分らしくコードを書き換えていくタイプの人ですよ！硬いグミと鶏肉料理、あとドロリッチが大好きだったみたいです。",
        "stand",
        `[思考ログ] 意図: マスター人物像(Profile) | 参照: 自己開示+制作スタンス`
      );
      return;
    }
    if (/目標|夢|将来|これから|就活|志望/.test(q)) {
      setEpsilonState(
        "ゲームプログラマーを第一志望にしつつ、C#でのアプリ開発も視野に入れています！『遊ぶ人・使う人がどう感じるか』を自分のコードで形にできるエンジニアを目指していますよ。",
        "cheer",
        `[思考ログ] 意図: 志望・目標(CareerGoal) | 参照: プロフィール`
      );
      return;
    }
    if (/開発環境|エディタ|ツール|hal|学校/i.test(q)) {
      setEpsilonState(
        "HAL東京の4年制ゲーム制作コース（プログラミング専攻）の3年生で、2028年3月卒業予定です！普段は Visual Studio や Git を使って開発しています。",
        "stand",
        `[思考ログ] 意図: 所属・環境(Environment) | 参照: プロフィール`
      );
      return;
    }
    if (/コード量|何行|規模|ボリューム/.test(q)) {
      setEpsilonState(
        "個人制作の主力3作品（イプシロン・CHAIN SLASH・カードバトル）だけでも、合計で約22,800行以上のコードを書いているんですよ！",
        "cheer",
        `[思考ログ] 意図: 実装規模(CodeScale) | 参照: 全プロジェクト集計`
      );
      return;
    }

    // 4. 就活・技術方針に関する質問
    if (/エンジン|directx|なぜ自作|理由|こだわり/i.test(q) && !currentWorkId) {
      setEpsilonState(
        "便利なゲームエンジンを使うだけでなく、『描画や物理・状態管理が裏でどう動いているか』を自分の手で書いて理解したいからだそうです。その結果、C++とDirectX 11でエンジン不使用のゲームを作れるようになりました！",
        "think",
        `[思考ログ] 意図: 技術方針(TechPhilosophy) | 参照: DirectX11自作経験`
      );
      return;
    }
    if (/チーム|協力|没|仕様変更/.test(q) && !currentWorkId) {
      setEpsilonState(
        "2年次の『あにまリズム♪』では、途中で担当箇所が没になる経験もしましたが、腐らずにチーム全体の完成度を優先してタイトル・リザルト画面やキャラ調整を引き受け、HEW銅賞に繋がったそうです！",
        "think",
        `[思考ログ] 意図: チーム開発経験(Teamwork) | 参照: 2年次HEW銅賞`
      );
      return;
    }

    // 5. 対象作品の特定
    let targetId = currentWorkId;
    if (/イプシロン|アシスタント|arona/i.test(q)) targetId = "epsilon";
    else if (/ワイヤー|chain|チェイン/i.test(q)) targetId = "wire";
    else if (/カード|デッキ|パズル/i.test(q)) targetId = "card";
    else if (/レース|アニマル|あにま|銅賞/i.test(q)) targetId = "race";
    else if (/テトリス|tetris|意欲賞/i.test(q)) targetId = "tetris";

    if (!targetId) {
      if (/頑張|がんば/.test(q)) {
        openWorkModal("epsilon");
        lastTopic = "epsilon";
        setEpsilonState("一番頑張っているのは私、イプシロンです！詳細を開きましたので見てみてください！", "cheer", "[思考ログ] 意図: 代表作誘導 | 対象: epsilon");
        return;
      }
      if (/辛|つら|苦労|大変/.test(q)) {
        openWorkModal("wire");
        lastTopic = "wire";
        setEpsilonState("一番苦労していたのは『CHAIN SLASH』のワイヤー物理周りですね。詳細を開きました！", "think", "[思考ログ] 意図: 苦労作誘導 | 対象: wire");
        return;
      }
      if (/受賞|賞|hew/i.test(q)) {
        setEpsilonState("マスターは1年次の2025年3月8日にHEWで『意欲賞』、2年次の2026年3月10日にHEWで『銅賞』を受賞しています！", "cheer", "[思考ログ] 意図: 受賞歴照会 | 参照: HEW記録");
        return;
      }
      if (/言語|api|ライブラリ|スキル|c\+\+|c#|hlsl/i.test(q)) {
        setEpsilonState("C++とC#が3年、HLSLが2年、JavaScriptが1年です。DirectX 11やWin32 API、.NET MAUIを使った実装が得意ですよ。", "think", "[思考ログ] 意図: スキル照会 | 参照: 言語経歴");
        return;
      }
      setEpsilonState(
        "すみません、この質問に対する回答は私のメモリーにありません……マスターにお聞きください！",
        "worry",
        `[思考ログ] 意図: Unknown | メモリー照合: 該当なし | 表情: worry`
      );
      return;
    }

    lastTopic = targetId;
    const mem = workDetails[targetId].memory;
    if (/面白|魅力|こだわり|見どころ|特徴|推し/.test(q)) {
      setEpsilonState(mem.fun, "cheer", `[思考ログ] 意図: 魅力解説 | 参照: ${targetId}.fun`);
    } else if (/背景|なぜ|きっかけ|理由/.test(q)) {
      setEpsilonState(mem.bg, "stand", `[思考ログ] 意図: 制作背景 | 参照: ${targetId}.bg`);
    } else if (/コア|仕組み|実装|どうやって|技術|コード|使っ/.test(q)) {
      setEpsilonState(mem.core, "think", `[思考ログ] 意図: 技術解説 | 参照: ${targetId}.core`);
    } else if (/苦戦|難し|大変|苦労|工夫/.test(q)) {
      setEpsilonState(mem.hard, "think", `[思考ログ] 意図: 難所解説 | 参照: ${targetId}.hard`);
    } else if (/期間|いつ|どれくらい/.test(q)) {
      setEpsilonState(`${workDetails[targetId].title}の制作・技術情報は「${workDetails[targetId].sub}」です！`, "stand", `[思考ログ] 意図: 期間照会 | 参照: ${targetId}.sub`);
    } else {
      setEpsilonState(
        "すみません、この質問に対する回答は私のメモリーにありません……マスターにお聞きください！",
        "worry",
        `[思考ログ] 意図: Unknown | 参照: ${targetId} | メモリー外`
      );
    }
  }

  function openWorkModal(workId) {
    const data = workDetails[workId];
    if (!data) return;

    currentWorkId = workId;
    lastTopic = workId;
    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalSub.textContent = data.sub;

    modalSpecGrid.innerHTML = data.specs.map((s) => `
      <div class="modal-spec-cell">
        <span class="modal-spec-label">${s.label}</span>
        <span class="modal-spec-val">${s.value}</span>
      </div>
    `).join("");

        if (data.download) {
      const exeBtn = data.download.url
        ? `<a class="dl-btn" href="${data.download.url}" download>${data.download.label}</a>`
        : "";
      const srcBtn = data.download.srcUrl
        ? `<a class="dl-btn src" href="${data.download.srcUrl}" download>${data.download.srcLabel}</a>`
        : "";
      modalDownloadBar.innerHTML = `
        <div class="dl-info">
          <strong>ダウンロード（実行ファイル / ソースコード）</strong>
          <span>${data.download.note}</span>
        </div>
        <div class="dl-actions">${exeBtn}${srcBtn}</div>
      `;
    }

    renderGallery(data.media);
    modalBackground.textContent = data.background;

    modalDiagramBox.innerHTML = `
      <div class="diagram-flow">
        ${data.diagram.map((d) => `
          <div class="diagram-node">
            <span class="diagram-step">${d.step}</span>
            <span class="diagram-title">${d.title}</span>
            <span class="diagram-desc">${d.desc}</span>
          </div>
        `).join("")}
      </div>
    `;

    modalOverview.textContent = data.overview;
    modalCoreList.innerHTML = data.cores.map((item) => `<li>${item}</li>`).join("");

    modalCodeDetails.open = false;
    modalCodeFile.textContent = data.codeFile;
    modalCodeBody.textContent = data.codeBody;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    updateEpsilonContext();
  }

  function closeModal() {
    currentWorkId = null;
    galleryStage.innerHTML = "";
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    updateEpsilonContext();
  }

  document.querySelectorAll(".work-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const id = tile.dataset.workId;
      openWorkModal(id);
      setEpsilonState(
        `『${workDetails[id].title}』を開きましたね！気になる点があれば下のボタンで聞いてください！`,
        "cheer",
        `[思考ログ] コンテキスト切替 → ${id}`
      );
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  epsilonFab.addEventListener("click", () => {
    const isOpen = epsilonDrawer.classList.toggle("open");
    epsilonDrawer.setAttribute("aria-hidden", String(!isOpen));
  });

  epsilonClose.addEventListener("click", () => {
    epsilonDrawer.classList.remove("open");
    epsilonDrawer.setAttribute("aria-hidden", "true");
  });

  epsilonForm.addEventListener("submit", (e) => {
    e.preventDefault();
    answerFromMemory(epsilonInput.value);
    epsilonInput.value = "";
  });

  const viewBtns = document.querySelectorAll(".js-view-toggle");
  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isMobile = document.body.classList.toggle("force-mobile-preview");
      viewBtns.forEach((b) => {
        b.textContent = isMobile ? "表示切替：PC版に戻す" : "表示切替：スマホ版を見る";
      });
    });
  });

  const themeBtns = document.querySelectorAll(".js-theme-toggle");
  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-terminal");
      themeBtns.forEach((b) => {
        b.textContent = isDark ? "テーマ切替：ライト" : "テーマ切替：ダーク";
      });
    });
  });

  renderQuickButtons();
});
