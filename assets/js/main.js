(() => {
  const video = document.querySelector("#footer-video");
  const footer = document.querySelector("#site-footer");
  if (!video || !footer) return;

  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.controls = false;
  video.disablePictureInPicture = true;
  video.setAttribute("controlsList", "nodownload noplaybackrate noremoteplayback");
  video.setAttribute("disablepictureinpicture", "");
  video.volume = 1;

  let soundUnlocked = false;
  let footerVisible = false;

  const playVideo = (sound = soundUnlocked) => {
    video.muted = !sound;
    video.volume = 1;
    video.play().catch(() => {
      // If audible autoplay is blocked, continue the banner silently.
      if (sound) {
        video.muted = true;
        video.play().catch(() => {});
      }
    });
  };

  const unlockSound = () => {
    soundUnlocked = true;
    video.muted = false;
    video.volume = 1;
    if (footerVisible || !video.paused) playVideo(true);
  };

  const attemptScrollAudio = () => {
    if (!footerVisible) return;
    // Browsers may reject sound started by scrolling; a tap/key interaction
    // also unlocks it through unlockSound().
    if (soundUnlocked) playVideo(true);
    else playVideo(true);
  };

  footer.addEventListener("contextmenu", event => event.preventDefault());
  video.addEventListener("contextmenu", event => event.preventDefault());
  video.addEventListener("dragstart", event => event.preventDefault());

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      footerVisible = entry.isIntersecting;
      if (footerVisible) attemptScrollAudio();
    }
  }, { threshold: 0.15 });
  observer.observe(footer);

  window.addEventListener("scroll", attemptScrollAudio, { passive: true });
  window.addEventListener("touchmove", attemptScrollAudio, { passive: true });
  window.addEventListener("pointerdown", unlockSound, { once: true });
  window.addEventListener("touchstart", unlockSound, { once: true, passive: true });
  window.addEventListener("keydown", unlockSound, { once: true });

  video.addEventListener("pause", () => {
    if (!video.ended) playVideo(soundUnlocked);
  });
  video.addEventListener("ended", () => {
    video.currentTime = 0;
    playVideo(soundUnlocked);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && footerVisible && video.paused) playVideo(soundUnlocked);
  });

  video.muted = true;
  playVideo(false);
})();