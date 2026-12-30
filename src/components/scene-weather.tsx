"use client";

import { useEffect, useRef } from "react";

type Mode = "pollen" | "seeds" | "fireflies";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  spin: number;
  sway: number;
  alpha: number;
  rot: number;
};

type Props = {
  mode: Mode;
  className?: string;
  /** Multiplier for the particle count. Defaults to 1. */
  density?: number;
};

/**
 * Gentle summer weather over a painted scene: floating pollen, dandelion seeds or
 * evening fireflies. Pauses off-screen and when the tab is hidden; does nothing
 * for `prefers-reduced-motion`.
 */
export function SceneWeather({ mode, className = "", density = 1 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let t = 0;
    let visible = true;
    let particles: Particle[] = [];

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const baseCount = mode === "fireflies" ? 16 : mode === "seeds" ? 12 : 22;

    const spawn = (initial: boolean): Particle => {
      if (mode === "fireflies") {
        return {
          x: rand(0, w),
          y: rand(h * 0.32, h * 0.98),
          vx: rand(-7, 7),
          vy: rand(-8, 2),
          r: rand(1.6, 3.2),
          phase: Math.random() * Math.PI * 2,
          spin: rand(0.5, 1.2),
          sway: rand(10, 22),
          alpha: rand(0.55, 1),
          rot: 0,
        };
      }
      if (mode === "seeds") {
        return {
          x: initial ? rand(0, w) : -14,
          y: rand(0, h),
          vx: rand(16, 32),
          vy: rand(-12, -2),
          r: rand(1.5, 2.4),
          phase: Math.random() * Math.PI * 2,
          spin: rand(0.4, 1.1),
          sway: rand(14, 28),
          alpha: rand(0.45, 0.85),
          rot: rand(-0.6, 0.6),
        };
      }
      return {
        x: initial ? rand(0, w) : -10,
        y: rand(0, h),
        vx: rand(5, 16),
        vy: rand(-12, -3),
        r: rand(1.1, 2.6),
        phase: Math.random() * Math.PI * 2,
        spin: rand(0.7, 1.8),
        sway: rand(8, 18),
        alpha: rand(0.3, 0.75),
        rot: 0,
      };
    };

    const paint = (dt: number, animate: boolean) => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (animate) {
          p.x += (p.vx + Math.sin(t * 0.7 + p.phase) * p.sway) * dt;
          p.y += (p.vy + Math.cos(t * 0.55 + p.phase) * p.sway * 0.35) * dt;
          p.rot += p.spin * dt * 0.35;
        }

        if (mode === "fireflies") {
          if (animate) {
            if (p.x < -14) p.x = w + 14;
            if (p.x > w + 14) p.x = -14;
            if (p.y < h * 0.24) p.y = h * 0.98;
            if (p.y > h + 12) p.y = h * 0.34;
          }
          const pulse = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(t * p.spin + p.phase));
          ctx.globalAlpha = pulse * p.alpha * 0.24;
          ctx.fillStyle = "#f8e78a";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = pulse * p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        if (animate) {
          if (p.x > w + 18) {
            p.x = -16;
            p.y = rand(0, h);
          }
          if (p.y < -18) {
            p.y = h + 12;
            p.x = rand(0, w);
          }
          if (p.y > h + 18) p.y = -12;
        }

        if (mode === "seeds") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot + Math.sin(t * 0.8 + p.phase) * 0.35);
          ctx.globalAlpha = p.alpha;
          ctx.strokeStyle = "#fffdf4";
          ctx.fillStyle = "#fffdf4";
          ctx.lineWidth = 1;
          for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(i * 2.6, -7 - Math.abs(i) * -1.4);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        // pollen / light motes
        ctx.globalAlpha = p.alpha * (0.55 + 0.45 * Math.sin(t * p.spin + p.phase));
        ctx.fillStyle = "#fff7d8";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scaled = baseCount * density * (w < 640 ? 0.55 : 1);
      const count = Math.max(4, Math.round(scaled));
      particles = Array.from({ length: count }, () => spawn(true));
      paint(0, false);
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      t += dt;
      paint(dt, true);
      raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (!document.hidden) kick();
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) kick();
      },
      { threshold: 0 },
    );

    resize();
    kick();

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [mode, density]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
