(() => {
  const video = document.querySelector("#footer-video");
  if (!video) return;

  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.muted = false;
  video.defaultMuted = false;
  video.volume = 1;

  const startVideo = async (withSound = true) => {
    video.muted = !withSound;
    video.volume = 1;
    try {
      await video.play();
    } catch {
      // Browsers commonly block audible autoplay. Keep the banner moving silently
      // until the visitor interacts, then retry playback with sound.
      if (withSound) {
        video.muted = true;
        video.play().catch(() => {});
      }
    }
  };

  const enableSound = () => {
    video.muted = false;
    video.volume = 1;
    startVideo(true);
    window.removeEventListener("pointerdown", enableSound);
    window.removeEventListener("touchstart", enableSound);
    window.removeEventListener("keydown", enableSound);
  };

  video.addEventListener("pause", () => {
    if (!video.ended) startVideo(!video.muted);
  });
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    startVideo(!video.muted);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && video.paused) startVideo(!video.muted);
  });

  window.addEventListener("pointerdown", enableSound, { once: true });
  window.addEventListener("touchstart", enableSound, { once: true, passive: true });
  window.addEventListener("keydown", enableSound, { once: true });
  startVideo(true);
})();