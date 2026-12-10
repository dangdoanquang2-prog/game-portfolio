/* Shared 8-bit Pixel Mouse Trail & Click Spark Canvas */
(function () {
  window.initPixelFX = function initPixelFX(onToneCallback) {
    const canvas = document.getElementById("pixel-mouse-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const palette = ["#F59E0B", "#FBBF24", "#F2E9DA", "#E06D2B"];
    const particles = [];
    let fxEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = null;
    let lastSpawn = 0;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function spawnPixel(x, y, burst) {
      if (!fxEnabled) return;
      const count = burst ? 7 : 2;
      for (let i = 0; i < count; i++) {
        const snapX = Math.round((x + (Math.random() - 0.5) * (burst ? 8 : 6)) / 4) * 4;
        const snapY = Math.round((y + (Math.random() - 0.5) * (burst ? 8 : 6)) / 4) * 4;
        const angle = burst ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4 : 0;
        const speed = burst ? 1.4 + Math.random() * 1.4 : 0.45;
        particles.push({
          x: snapX,
          y: snapY,
          vx: burst ? Math.cos(angle) * speed : (Math.random() - 0.5) * 0.6,
          vy: burst ? Math.sin(angle) * speed : -0.35 - Math.random() * 0.4,
          size: burst ? 6 : 4,
          life: 1,
          decay: burst ? 0.05 : 0.075,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
      if (particles.length > 90) particles.splice(0, particles.length - 90);
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        const px = Math.round(p.x / 2) * 2;
        const py = Math.round(p.y / 2) * 2;
        const sz = p.life > 0.55 ? p.size : p.life > 0.25 ? Math.max(2, p.size - 2) : 2;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.fillStyle = p.color;
        ctx.fillRect(px, py, sz, sz);
      }
      ctx.globalAlpha = 1;
      if (particles.length > 0 && fxEnabled) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafId = null;
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (!fxEnabled || e.pointerType === "touch") return;
        const now = performance.now();
        if (now - lastSpawn < 24) return;
        lastSpawn = now;
        spawnPixel(e.clientX, e.clientY, false);
      },
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      (e) => {
        if (!fxEnabled || e.pointerType === "touch") return;
        spawnPixel(e.clientX, e.clientY, true);
      },
      { passive: true }
    );

    const toggleFxBtn = document.getElementById("toggle-fx");
    if (toggleFxBtn) {
      const syncFxBtn = () => {
        toggleFxBtn.textContent = `FX: ${fxEnabled ? "ON" : "OFF"}`;
        toggleFxBtn.setAttribute("aria-pressed", String(fxEnabled));
        toggleFxBtn.classList.toggle("is-active", fxEnabled);
      };
      syncFxBtn();
      toggleFxBtn.addEventListener("click", () => {
        fxEnabled = !fxEnabled;
        syncFxBtn();
        if (!fxEnabled) {
          particles.length = 0;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        } else if (typeof onToneCallback === "function") {
          onToneCallback();
        }
      });
    }
  };
})();
