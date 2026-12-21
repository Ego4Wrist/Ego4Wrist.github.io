// Ego4Wrist Project Page Interactions

(function () {
  // 1. Elevate sticky header on scroll
  const nav = document.getElementById("site-nav");
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2. Qualitative gallery category filter tabs
  const tabButtons = document.querySelectorAll(".filter-tabs .tab-btn");
  const cards = document.querySelectorAll("#results-gallery .video-card");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 3. Copy BibTeX button
  const copyBtn = document.getElementById("copy-bibtex-btn");
  const copyLabel = document.getElementById("copy-bibtex-label");
  const bibtexEl = document.getElementById("bibtex-code");

  if (copyBtn && copyLabel && bibtexEl) {
    let resetTimer = null;

    copyBtn.addEventListener("click", async () => {
      const text = bibtexEl.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      copyLabel.textContent = "Copied!";
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyLabel.textContent = "Copy BibTeX";
      }, 1800);
    });
  }
})();
