(() => {
  const footer = document.querySelector("#site-footer");
  const video = document.querySelector("#footer-video");
  if (!footer || !video) return;

  video.muted = false;
  video.defaultMuted = false;
  video.volume = 1;
  video.loop = true;
  video.playsInline = true;

  let footerVisible = false;
  const playAudibly = () => {
    if (!footerVisible) return;
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {
      // Audible autoplay may be blocked by the browser's media policy.
    });
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      footerVisible = entry.isIntersecting;
      if (footerVisible) playAudibly();
      else video.pause();
    }
  }, { threshold: 0.15 });
  observer.observe(footer);

  // Re-attempt when the visitor scrolls the footer into view.
  window.addEventListener("scroll", playAudibly, { passive: true });
  window.addEventListener("touchmove", playAudibly, { passive: true });
})();