const personaScenarios = {
  partner: {
    img: "assets/epsilon_cheer.png",
    ai: "「全然大丈夫ですよ！遅くまでお疲れさまです！まずは温かいものでも飲んで一息つきましょう！」",
    trace: "LOG // 軸:Joy × 相棒 | 怒り減衰 -60"
  },
  loving: {
    img: "assets/epsilon_worry.png",
    ai: "「……もう、謝らないでください。無理しすぎてないかずっと心配だったんですよ？」",
    trace: "LOG // 軸:Affection | 悲しみ -20 / 信頼 +12"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".mode-btn");
  const imgEl = document.getElementById("sim-char-img");
  const aiEl = document.getElementById("sim-ai-text");
  const traceEl = document.getElementById("sim-trace-text");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = personaScenarios[btn.dataset.persona];
      if (!data) return;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      imgEl.src = data.img;
      aiEl.textContent = data.ai;
      traceEl.textContent = data.trace;
    });
  });

  // PC / スマホ表示の見た目プレビュー切替
  const viewBtn = document.getElementById("btn-view-toggle");
  if (viewBtn) {
    viewBtn.addEventListener("click", () => {
      const isMobile = document.body.classList.toggle("force-mobile-preview");
      viewBtn.textContent = isMobile
        ? "表示：PC表示に戻す"
        : "表示：PC / スマホ切替";
    });
  }

  // ライト / ダーク端末切替
  const themeBtn = document.getElementById("btn-theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-terminal");
      themeBtn.textContent = isDark ? "反転：ライト" : "反転：ダーク";
    });
  }

  const printBtn = document.getElementById("btn-print-pdf");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
});
