(() => {
  const footer = document.querySelector("#site-footer");
  const video = document.querySelector("#footer-video");
  const soundButton = document.querySelector("#footer-sound");
  if (!footer || !video || !soundButton) return;

  video.muted = false;
  video.defaultMuted = false;
  video.volume = 1;
  video.loop = true;
  video.playsInline = true;

  const startWithSound = async () => {
    video.muted = false;
    video.volume = 1;
    try {
      await video.play();
      soundButton.hidden = true;
    } catch {
      // Browsers may block audible autoplay until a user gesture.
      soundButton.hidden = false;
      soundButton.textContent = "Tap to play with sound";
    }
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) startWithSound();
      else video.pause();
    }
  }, { threshold: 0.15 });
  observer.observe(footer);

  soundButton.addEventListener("click", async () => {
    await startWithSound();
  });
})();