"use client";

import { useEffect, useRef } from "react";
import { HeroScene } from "@/components/art/scenes";
import { HeroPaint } from "@/components/hero-paint";
import { SceneWeather } from "@/components/scene-weather";

/**
 * Full-bleed summer meadow with layered parallax: the pointer and page scroll
 * nudge the far, mid and near layers of the SVG painting at different speeds.
 */
export function HeroArt() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let ts = 0;
    let cx = 0;
    let cy = 0;
    let cs = 0;

    const apply = () => {
      wrap.style.setProperty("--hx", cx.toFixed(3));
      wrap.style.setProperty("--hy", cy.toFixed(3));
      wrap.style.setProperty("--hs", cs.toFixed(3));
    };

    const tick = () => {
      raf = 0;
      cx += (tx - cx) * 0.075;
      cy += (ty - cy) * 0.075;
      cs += (ts - cs) * 0.1;
      apply();
      if (
        Math.abs(tx - cx) > 0.0005 ||
        Math.abs(ty - cy) > 0.0005 ||
        Math.abs(ts - cs) > 0.0005
      ) {
        raf = requestAnimationFrame(tick);
      }
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      tx = event.clientX / window.innerWidth - 0.5;
      ty = event.clientY / window.innerHeight - 0.5;
      request();
    };

    const onScroll = () => {
      ts = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      request();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#5ea3d6]">
      <div ref={wrapRef} className="absolute -inset-5" style={{ transform: "scale(1.045)" }}>
        <HeroScene className="h-full w-full" />
        <HeroPaint />
      </div>

      <SceneWeather mode="pollen" className="absolute inset-0 z-[2] h-full w-full" />
      <div className="art-grain z-[3]" />

      {/* Legibility wash: forest shade rising from the ground, where the copy sits. */}
      <div
        className="absolute inset-0 z-[4] md:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(13,26,20,0.95) 0%, rgba(13,26,20,0.82) 32%, rgba(13,26,20,0.55) 54%, rgba(13,26,20,0.18) 76%, rgba(13,26,20,0) 92%)",
        }}
      />
      <div
        className="absolute inset-0 z-[4] hidden md:block"
        style={{
          background:
            "radial-gradient(115% 125% at 0% 100%, rgba(13,26,20,0.94) 0%, rgba(13,26,20,0.9) 24%, rgba(13,26,20,0.74) 44%, rgba(13,26,20,0.32) 64%, rgba(13,26,20,0) 80%)",
        }}
      />
    </div>
  );
}
