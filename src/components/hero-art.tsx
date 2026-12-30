"use client";

import { useEffect, useRef } from "react";
import { HeroScene } from "@/components/art/scenes";

/** Full-bleed painted vista with a light pointer drift. No 3D overlay. */
export function HeroArt() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      raf = 0;
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      const el = sceneRef.current;
      if (el) {
        el.style.transform = `translate3d(${(-cx * 14).toFixed(2)}px, ${(-cy * 8).toFixed(2)}px, 0) scale(1.04)`;
      }
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      tx = event.clientX / window.innerWidth - 0.5;
      ty = event.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#7eafd0]">
      <div
        ref={sceneRef}
        className="absolute -inset-5 will-change-transform"
        style={{ transform: "scale(1.04)" }}
      >
        <HeroScene className="h-full w-full" />
      </div>
      {/* Legibility wash: forest shade rising from the ground, where the copy sits. */}
      <div
        aria-hidden
        className="absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(13,26,20,0.95) 0%, rgba(13,26,20,0.82) 32%, rgba(13,26,20,0.55) 54%, rgba(13,26,20,0.18) 76%, rgba(13,26,20,0) 92%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "radial-gradient(115% 125% at 0% 100%, rgba(13,26,20,0.94) 0%, rgba(13,26,20,0.9) 24%, rgba(13,26,20,0.74) 44%, rgba(13,26,20,0.32) 64%, rgba(13,26,20,0) 80%)",
        }}
      />
    </div>
  );
}
