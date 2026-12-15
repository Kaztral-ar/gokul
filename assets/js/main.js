(() => {
  const clock = document.querySelector("#local-clock");
  const dateLabel = document.querySelector("#local-date");
  const updateClock = () => {
    const now = new Date();
    if (clock) clock.textContent = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: true
    }).format(now);
    if (dateLabel) dateLabel.textContent = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata", weekday: "short", day: "2-digit", month: "short"
    }).format(now);
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  const video = document.querySelector("#footer-video");
  const footer = document.querySelector("#site-footer");
  const banner = document.querySelector(".image-banner");
  if (banner) {
    banner.addEventListener("contextmenu", event => event.preventDefault());
    banner.addEventListener("dragstart", event => event.preventDefault());
  }
  if (!video || !footer) return;

  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.controls = false;
  video.disablePictureInPicture = true;
  video.setAttribute("controlsList", "nodownload noplaybackrate noremoteplayback");
  video.setAttribute("disablepictureinpicture", "");
  video.setAttribute("preload", "auto");
  video.volume = 1;

  let footerVisible = false;
  let audioUnlocked = false;
  let retrying = false;

  const startPlayback = async (withSound = audioUnlocked) => {
    if (retrying) return;
    retrying = true;
    video.muted = !withSound;
    video.volume = 1;
    try {
      await video.play();
    } catch {
      // Audible autoplay is restricted by browsers; keep the video running muted.
      if (withSound) {
        video.muted = true;
        try { await video.play(); } catch {}
      }
    } finally {
      retrying = false;
    }
  };

  const tryFooterAudio = () => {
    if (!footerVisible) return;
    startPlayback(audioUnlocked);
  };

  const unlockAudio = () => {
    audioUnlocked = true;
    video.muted = false;
    video.volume = 1;
    if (footerVisible) startPlayback(true);
  };

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      footerVisible = entry.isIntersecting;
      if (footerVisible) tryFooterAudio();
    }
  }, { threshold: 0.15 });
  observer.observe(footer);

  window.addEventListener("scroll", tryFooterAudio, { passive: true });
  window.addEventListener("touchmove", tryFooterAudio, { passive: true });
  window.addEventListener("pointerdown", unlockAudio, { once: true, passive: true });
  window.addEventListener("touchstart", unlockAudio, { once: true, passive: true });
  window.addEventListener("keydown", unlockAudio, { once: true });

  video.addEventListener("pause", () => {
    if (!video.ended) startPlayback(audioUnlocked);
  });
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    startPlayback(audioUnlocked);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && video.paused) startPlayback(audioUnlocked);
  });

  video.addEventListener("contextmenu", event => event.preventDefault());
  video.addEventListener("dragstart", event => event.preventDefault());
  footer.addEventListener("contextmenu", event => event.preventDefault());

  // Start muted so autoplay can begin; scrolling into view retries audio.
  video.muted = true;
  startPlayback(false);
})();