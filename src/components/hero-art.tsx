"use client";

import { useEffect, useRef } from "react";
import { HeroScene } from "@/components/art/scenes";
import { HeroThree } from "@/components/hero-3d";
import { WindField } from "@/components/wind-field";

/** Hero painting with a soft pointer parallax, paper wash for legibility, and drifting leaves. */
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
        el.style.transform = `translate3d(${(-cx * 16).toFixed(2)}px, ${(-cy * 10).toFixed(2)}px, 0) scale(1.045)`;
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
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#cfe3e8]">
      <div
        ref={sceneRef}
        className="absolute -inset-5 will-change-transform"
        style={{ transform: "scale(1.045)" }}
      >
        <HeroScene className="h-full w-full" />
      </div>

      {/* Live 3D diorama fades in over the painted poster when it is ready. */}
      <HeroThree />

      {/* Paper wash: keeps the headline readable while leaving the painting open on the right. */}
      {/* Paper wash tucked into the bottom-left corner so the diorama stays open. */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "radial-gradient(78% 88% at 0% 100%, #f6efe0 0%, rgba(246,239,224,0.95) 28%, rgba(246,239,224,0.68) 48%, rgba(246,239,224,0.16) 68%, rgba(246,239,224,0) 82%)",
        }}
      />
      <div
        className="absolute inset-0 md:hidden"
        style={{
          background:
            "radial-gradient(165% 64% at 18% 100%, #f6efe0 0%, rgba(246,239,224,0.95) 40%, rgba(246,239,224,0.72) 60%, rgba(246,239,224,0.14) 82%, rgba(246,239,224,0) 94%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-bg to-transparent" />

      <WindField mode="wind" className="absolute inset-0 h-full w-full" />
    </div>
  );
}
