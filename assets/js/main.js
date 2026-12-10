(() => {
  const canvas = document.getElementById('particle-canvas');
  const banner = canvas && canvas.closest('.hero-banner');
  if (!canvas || !banner || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, particles = [], frame = 0;
  const pointer = { x: -1000, y: -1000 };
  function resize() {
    const rect = banner.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(35, Math.min(95, Math.round(width / 8)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .42, vy: (Math.random() - .5) * .42,
      r: Math.random() * 1.5 + .45, a: Math.random() * .48 + .2
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -5) p.x = width + 5; if (p.x > width + 5) p.x = -5;
      if (p.y < -5) p.y = height + 5; if (p.y > height + 5) p.y = -5;
      const dxp = p.x - pointer.x, dyp = p.y - pointer.y;
      if (dxp * dxp + dyp * dyp < 10000) { p.x += dxp * .0015; p.y += dyp * .0015; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(235,240,240,' + p.a + ')'; ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
        if (d2 < 105 * 105) {
          ctx.strokeStyle = 'rgba(210,220,220,' + (.12 * (1 - Math.sqrt(d2) / 105)) + ')';
          ctx.lineWidth = .65; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    frame = requestAnimationFrame(draw);
  }
  banner.addEventListener('pointermove', e => {
    const r = banner.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
  });
  banner.addEventListener('pointerleave', () => { pointer.x = pointer.y = -1000; });
  window.addEventListener('resize', resize, { passive: true });
  resize(); draw();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame); else draw();
  });
})();

(() => {
  const role = document.querySelector('.role-rotator');
  if (!role) return;

  const roles = ['BDS student'];
  const intervalMs = 1500;
  const animationMs = 700;
  let index = 0;
  let busy = false;
  let cleanupTimer = null;

  function finishFlip() {
    role.classList.remove('role-flip');
    busy = false;
    if (cleanupTimer !== null) {
      window.clearTimeout(cleanupTimer);
      cleanupTimer = null;
    }
  }

  function switchRole() {
    if (busy) return;
    busy = true;

    role.classList.remove('role-flip');
    void role.offsetWidth;
    role.classList.add('role-flip');

    window.setTimeout(() => {
      index = (index + 1) % roles.length;
      role.textContent = roles[index];
      role.setAttribute('aria-label', roles[index]);
    }, animationMs / 2);

    cleanupTimer = window.setTimeout(finishFlip, animationMs + 100);
  }

  role.addEventListener('animationend', event => {
    if (event.target === role && event.animationName === 'roleFlip') {
      finishFlip();
    }
  });

  window.setInterval(switchRole, intervalMs);
})();