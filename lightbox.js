(() => {
  const box = document.getElementById("lightbox");
  const lightImg = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  if (!box || !lightImg || !caption) return;

  const isEnglish = document.documentElement.lang === "en";

  function getTitle(thumb) {
    if (thumb.dataset.title) return thumb.dataset.title;
    const capEl = thumb.closest(".card")?.querySelector(".caption");
    return capEl?.textContent.trim() || thumb.alt || "";
  }

  function open(thumb, showAnswer = false) {
    lightImg.src = thumb.src;
    caption.textContent = getTitle(thumb);

    // 全体版へのリンク
    if (thumb.dataset.full) {
      const link = document.createElement("a");
      link.href = "works.html?work=" + thumb.dataset.full;
      link.textContent = isEnglish ? "Full version" : "全体版";
      link.className = "full-link";
      caption.append(document.createElement("br"), link);
    }

    // 拡大版へのリンク
if (!thumb.dataset.full &&
    thumb.alt === new URLSearchParams(window.location.search).get("work")) {
  const link = document.createElement("a");
  link.href = "index.html?work=" + thumb.alt;
  link.textContent = isEnglish ? "Detail view" : "拡大版";
  link.className = "full-link";
  caption.append(document.createElement("br"), link);
}

    // 解答画像と隠された文章
    if (thumb.dataset.answer) {
      let showingAnswer = showAnswer;

      const answerText = document.createElement("span");
      answerText.className = "answer-text";
      answerText.textContent = thumb.dataset.answerText || "";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-button";

      function update() {
        lightImg.src = showingAnswer
          ? thumb.dataset.answer
          : thumb.src;

        answerText.hidden =
          !showingAnswer || !thumb.dataset.answerText;

        button.textContent = showingAnswer
          ? (isEnglish ? "Back to maze" : "元の迷路に戻る")
          : (isEnglish ? "Solution" : "解答");
      }

      button.addEventListener("click", () => {
        showingAnswer = !showingAnswer;
        update();
      });

      caption.append(answerText, document.createElement("br"), button);
      update();
    }

    box.classList.add("open");
    box.setAttribute("aria-hidden", "false");
  }

  function close() {
    box.classList.remove("open");
    box.setAttribute("aria-hidden", "true");
    lightImg.removeAttribute("src");
    caption.textContent = "";
  }

  // 作品一覧の解答ボタン
  document.querySelectorAll("img.zoomable").forEach((thumb) => {
    thumb.addEventListener("click", () => open(thumb));

    if (thumb.dataset.answer) {
      const cardCaption = thumb.closest(".card")?.querySelector(".caption");

      if (cardCaption) {
        thumb.dataset.title = getTitle(thumb);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-button";
        button.textContent = isEnglish ? "Solution" : "解答";

        button.addEventListener("click", () => open(thumb, true));

        cardCaption.append(document.createElement("br"), button);
      }
    }
  });

  box.addEventListener("click", (e) => {
    if (e.target === box) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  // 全体版を自動で開く
  const work = new URLSearchParams(window.location.search).get("work");

  if (work) {
    const thumb = Array.from(
      document.querySelectorAll("img.zoomable")
   ).find(img => img.alt === work || img.dataset.full === work);

    if (thumb) {
      thumb.scrollIntoView({ block: "center" });
      open(thumb);
    }
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toTop");
  if (!btn) return;

  function toggle() {
    if (window.scrollY > 300) btn.classList.add("show");
    else btn.classList.remove("show");
  }

  window.addEventListener("scroll", toggle, { passive: true });
  toggle(); // 読み込み直後にも判定

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
