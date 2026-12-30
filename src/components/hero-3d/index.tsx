"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lazily mounts the Three.js countryside diorama over the SVG poster.
 * - waits until after first paint (idle callback) so the headline paints first
 * - skips 3D entirely for reduced-motion, save-data, or any WebGL failure,
 *   leaving the SVG hero in place
 */
export function HeroThree() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    if (connection?.saveData || connection?.effectiveType === "slow-2g") return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      if (disposed) return;
      try {
        const { mountHeroScene } = await import("./scene");
        if (disposed) return;
        cleanup = mountHeroScene(host, {
          onReady: () => {
            if (!disposed) setReady(true);
          },
          onError: () => {
            if (!disposed) setReady(false);
          },
        });
      } catch {
        // Keep the painted SVG hero as the fallback.
        if (!disposed) setReady(false);
      }
    };

    const idle = window as Window & {
      requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let timeoutId: number | undefined;
    let idleId: number | undefined;
    if (idle.requestIdleCallback) {
      idleId = idle.requestIdleCallback(start, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(start, 350);
    }

    return () => {
      disposed = true;
      if (idleId !== undefined) idle.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
