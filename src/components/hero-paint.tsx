"use client";

import { useEffect, useRef, useState } from "react";
import { HeroOverlay } from "@/components/art/hero-overlay";
import { HERO_H, HERO_W, paintHero } from "@/components/art/paint/hero";

/** Backing resolution per logical painting pixel. */
const PIXEL_SCALE = 1.2;

/**
 * Paints the summer hero onto a canvas once (after first paint), then fades it
 * over the SVG poster. Pointer + scroll parallax still come from the CSS
 * variables on the parent `.hero-scene` wrapper.
 */
export function HeroPaint() {
  const layerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const layer = layerRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!layer || !stage || !canvas) return;
    let disposed = false;

    const fit = () => {
      const rect = layer.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const s = Math.max(rect.width / HERO_W, rect.height / HERO_H);
      const w = HERO_W * s;
      const h = HERO_H * s;
      // Desktop: anchor right (the tree and reader side). Portrait: slide the
      // window left so the clouds, reader, floating pages and meadow stay in view.
      const portrait = rect.width / rect.height < 0.8;
      const anchor = portrait ? 0.72 : 1;
      stage.style.width = `${w}px`;
      stage.style.height = `${h}px`;
      stage.style.left = `${(rect.width - w) * anchor}px`;
      stage.style.top = `${(rect.height - h) / 2}px`;
    };

    const ro = new ResizeObserver(fit);
    ro.observe(layer);
    fit();

    const paint = () => {
      if (disposed) return;
      try {
        canvas.width = Math.round(HERO_W * PIXEL_SCALE);
        canvas.height = Math.round(HERO_H * PIXEL_SCALE);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
        paintHero(ctx);
        if (!disposed) setPainted(true);
      } catch {
        // Keep the SVG poster underneath if painting fails.
      }
    };

    const idle = window as Window & {
      requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    if (idle.requestIdleCallback) {
      idleId = idle.requestIdleCallback(paint, { timeout: 700 });
    } else {
      timeoutId = window.setTimeout(paint, 60);
    }

    return () => {
      disposed = true;
      ro.disconnect();
      if (idleId !== undefined) idle.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden
      className={`hero-layer hero-layer-mid pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ease-out ${
        painted ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={stageRef}
        className="absolute"
        style={{ width: HERO_W, height: HERO_H, left: 0, top: 0 }}
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        <HeroOverlay className="absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}
