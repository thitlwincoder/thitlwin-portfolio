"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  spin: number;
  phase: number;
  sway: number;
  kind: number;
  color: string;
};

type Props = {
  /** "wind" drifts leaves and petals; "fireflies" glows softly in the dusk card. */
  mode?: "wind" | "fireflies";
  className?: string;
};

const LEAF_COLORS = ["#6f9a7b", "#8fb58f", "#e7a26e", "#fbf4e2", "#f2c879"];

function spawn(mode: "wind" | "fireflies", w: number, h: number, initial: boolean): Particle {
  const rand = (a: number, b: number) => a + Math.random() * (b - a);

  if (mode === "fireflies") {
    return {
      x: Math.random() * w,
      y: h * rand(0.3, 0.98),
      vx: rand(-6, 6),
      vy: rand(-7, 2),
      r: rand(1.6, 3.4),
      rot: 0,
      spin: rand(0.5, 1.3),
      phase: Math.random() * Math.PI * 2,
      sway: rand(6, 16),
      kind: 0,
      color: "#f9e98c",
    };
  }

  return {
    x: initial ? Math.random() * w : -24,
    y: Math.random() * h,
    vx: rand(14, 36),
    vy: rand(-5, 10),
    r: rand(2.4, 6),
    rot: Math.random() * Math.PI * 2,
    spin: rand(-1.4, 1.4),
    phase: Math.random() * Math.PI * 2,
    sway: rand(10, 26),
    kind: Math.random() < 0.55 ? 0 : 1,
    color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
  };
}

/** Lightweight canvas 2D ambience: drifting leaves in the hero, fireflies at dusk. */
export function WindField({ mode = "wind", className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = reduceQuery.matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let t = 0;
    let visible = true;
    let particles: Particle[] = [];

    const paint = (dt: number, animate: boolean) => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (animate) {
          p.x += (p.vx + Math.sin(t * 0.7 + p.phase) * p.sway) * dt;
          p.y += (p.vy + Math.cos(t * 0.55 + p.phase) * p.sway * 0.5) * dt;
          p.rot += p.spin * dt;
        }

        if (mode === "fireflies") {
          if (animate) {
            if (p.y < h * 0.18) p.y = h * 0.98;
            if (p.y > h + 10) p.y = h * 0.3;
            if (p.x < -12) p.x = w + 12;
            if (p.x > w + 12) p.x = -12;
          }
          const pulse = 0.45 + 0.5 * (0.5 + 0.5 * Math.sin(t * p.spin + p.phase));
          ctx.globalAlpha = pulse * 0.22;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = pulse;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        if (animate) {
          if (p.x > w + 26) {
            p.x = -24;
            p.y = Math.random() * h;
          }
          if (p.y > h + 24) p.y = -20;
          if (p.y < -26) p.y = h + 18;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = mode === "wind" ? 0.82 : 0.7;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        if (p.kind === 0) {
          ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.85, 0, 0, Math.PI * 2);
        } else {
          ctx.arc(0, 0, p.r * 0.72, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count =
        mode === "fireflies"
          ? Math.max(10, Math.min(22, Math.round(w / 60)))
          : Math.max(8, Math.min(30, Math.round(w / 46)));
      particles = Array.from({ length: count }, () => spawn(mode, w, h, true));
      paint(0, false);
    };

    const frame = (now: number) => {
      raf = 0;
      if (reduce || !visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      t += dt;
      paint(dt, true);
      raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (raf || reduce || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onReducedChange = () => {
      reduce = reduceQuery.matches;
      if (reduce) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        paint(0, false);
      } else {
        kick();
      }
    };

    const onVisibility = () => {
      if (!document.hidden) kick();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) kick();
      },
      { threshold: 0 },
    );
    const resizeObserver = new ResizeObserver(resize);

    resize();
    kick();

    resizeObserver.observe(canvas);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);
    reduceQuery.addEventListener("change", onReducedChange);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduceQuery.removeEventListener("change", onReducedChange);
    };
  }, [mode]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
