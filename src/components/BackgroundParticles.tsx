"use client";

import React from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: number;
  alpha: number;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(m.matches);
    on();
    m.addEventListener?.("change", on);
    return () => m.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

function themeIsDark() {
  // Check class on html, which next-themes toggles
  return document.documentElement.classList.contains("dark");
}

export function BackgroundParticles({
  count = 64,
  speed = 0.12, // px per ms baseline (scaled a little randomly per particle)
  connect = false, // set true later if you want faint lines
}: {
  count?: number;
  speed?: number;
  connect?: boolean;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const rafRef = React.useRef<number | null>(null);
  const particlesRef = React.useRef<Particle[]>([]);
  const dprRef = React.useRef<number>(1);
  const reduced = usePrefersReducedMotion();

  // Init/resize
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const { innerWidth: w, innerHeight: h, devicePixelRatio: dpr = 1 } = window;
      dprRef.current = Math.min(2, dpr); // clamp DPR for perf
      canvas.width = Math.floor(w * dprRef.current);
      canvas.height = Math.floor(h * dprRef.current);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Particles setup
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Initialize or reinitialize particles when count changes
    const W = () => canvas.width;
    const H = () => canvas.height;

    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const sp = speed * (0.6 + Math.random() * 0.8); // vary speed 0.6x..1.4x
      particles.push({
        x: Math.random() * W(),
        y: Math.random() * H(),
        vx: Math.cos(angle) * sp,
        vy: Math.sin(angle) * sp,
        r: 1.6 + Math.random() * 2, // radius
        hue: 210 + Math.random() * 40, // blue-ish range; will be mixed to white in dark
        alpha: 0.5 + Math.random() * 0.5,
      });
    }
    particlesRef.current = particles;

    // Animation loop
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;

      const dpr = dprRef.current;
      const w = W();
      const h = H();

      // Hard clear the canvas each frame to avoid dark banding at the bottom/top
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Colors
      const isDarkNow = themeIsDark();
      const fg = isDarkNow ? "rgba(255,255,255,0.9)" : "rgba(34,113,255,0.9)";
      const blur = isDarkNow ? 0.6 : 0.25;

      // Draw particles
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];

        // Integrate
        p.x += p.vx * dt * dpr;
        p.y += p.vy * dt * dpr;

        // Wrap bounds
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        // Render
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 90%, ${isDarkNow ? 88 : 45}%, ${0.12 + p.alpha * 0.18})`;
        ctx.shadowColor = fg;
        ctx.shadowBlur = p.r * (isDarkNow ? 6 : 3) * blur;
        ctx.arc(p.x, p.y, p.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Optional connection lines
      if (connect && particlesRef.current.length <= 120) {
        ctx.lineWidth = 0.5 * dpr;
        for (let i = 0; i < particlesRef.current.length; i++) {
          for (let j = i + 1; j < particlesRef.current.length; j++) {
            const a = particlesRef.current[i];
            const b = particlesRef.current[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist2 = dx * dx + dy * dy;
            const max = 160 * dpr;
            if (dist2 < max * max) {
              const t = 1 - Math.sqrt(dist2) / (max * 1.1);
              ctx.strokeStyle = isDarkNow
                ? `rgba(255,255,255,${0.06 * t})`
                : `rgba(34,113,255,${0.06 * t})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    // Start loop unless prefers-reduced-motion
    if (!reduced) {
      rafRef.current = requestAnimationFrame(tick);
    }

    // Pause when tab hidden
    const onVisibility = () => {
      if (document.hidden) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      } else if (!reduced) {
        last = performance.now();
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [count, speed, reduced, connect]);

  // If reduced motion, render nothing (we still have the soft CSS gradients from .page-bg)
  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      // Elevate canvas above the page background gradient but below content.
      // Also ensure it's fixed to the viewport so it's visible at top without scrolling.
      className="pointer-events-none fixed inset-0 z-0"
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}