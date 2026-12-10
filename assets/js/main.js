(() => {
  const footer = document.querySelector("#site-footer");
  const video = document.querySelector("#footer-video");
  const soundButton = document.querySelector("#footer-sound");
  if (!footer || !video || !soundButton) return;

  // Audible autoplay is blocked by most browsers. Start muted, then allow sound
  // after an explicit tap/click from the visitor.
  video.muted = true;
  video.loop = true;
  video.playsInline = true;

  const playWhenVisible = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        video.play().catch(() => {
          // The visitor can start playback with the sound control if autoplay is blocked.
        });
      } else {
        video.pause();
      }
    }
  }, { threshold: 0.15 });

  playWhenVisible.observe(footer);

  soundButton.addEventListener("click", async () => {
    if (video.muted) {
      video.muted = false;
      try {
        await video.play();
        soundButton.textContent = "Mute sound";
        soundButton.setAttribute("aria-pressed", "true");
      } catch (error) {
        video.muted = true;
        soundButton.textContent = "Tap to enable sound";
        soundButton.setAttribute("aria-pressed", "false");
      }
    } else {
      video.muted = true;
      soundButton.textContent = "Enable sound";
      soundButton.setAttribute("aria-pressed", "false");
    }
  });
})();
