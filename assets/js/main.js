// Ego4Wrist Project Page Interactions

(function () {
  // 1. Title video: show a still when motion is reduced or autoplay is blocked
  const video = document.getElementById("title-video");
  if (video) {
    const showStill = () => {
      video.pause();
      video.removeAttribute("autoplay");
      video.poster = video.dataset.still;
      video.load();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showStill();
    } else {
      const started = video.play();
      if (started) {
        started.catch((err) => {
          if (err.name === "NotAllowedError") showStill();
        });
      }
    }
  }

  // Reconstruction clips cover the same frames, so play and loop them in sync
  const clips = [...document.querySelectorAll(".recon video")];
  if (clips.length && "IntersectionObserver" in window) {
    const lead = clips[0];
    const showControls = () => clips.forEach((v) => (v.controls = true));
    const playAll = () =>
      Promise.all(clips.map((v) => v.play())).catch((err) => {
        if (err.name === "NotAllowedError") showControls();
      });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showControls();
    } else {
      lead.addEventListener("ended", () => {
        clips.forEach((v) => (v.currentTime = 0));
        playAll();
      });
      lead.addEventListener("timeupdate", () => {
        clips.forEach((v) => {
          if (!v.seeking && v.readyState > 2 && Math.abs(v.currentTime - lead.currentTime) > 0.15) {
            v.currentTime = lead.currentTime;
          }
        });
      });
      new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? playAll() : clips.forEach((v) => v.pause())),
        { rootMargin: "200px 0px" }
      ).observe(lead.closest(".recon"));
    }
  }

  // 2. Gallery and rollout clips: load and play only while on screen
  const gallery = document.querySelectorAll(".autoplay-visible");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) gallery.forEach((v) => (v.controls = true));
  if (gallery.length && "IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.play().catch((err) => {
              if (err.name === "NotAllowedError") target.controls = true;
            });
          } else target.pause();
        }),
      { threshold: 0.25 }
    );
    gallery.forEach((v) => observer.observe(v));
  }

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
