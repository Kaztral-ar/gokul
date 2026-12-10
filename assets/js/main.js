(() => {
  const video = document.querySelector("#footer-video");
  if (!video) return;

  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.muted = true;

  const keepPlaying = () => {
    if (video.paused || video.ended) {
      video.play().catch(() => {
        // The browser may still block playback until the page is interacted with.
      });
    }
  };

  video.addEventListener("pause", keepPlaying);
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    keepPlaying();
  });
  video.addEventListener("canplay", keepPlaying);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) keepPlaying();
  });

  keepPlaying();
})();