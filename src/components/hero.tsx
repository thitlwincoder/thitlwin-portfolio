"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy } from "@/content/copy";
import { HeroArt } from "./hero-art";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/** Curved flight paths for the pages lifting off the book (1600×900 space). */
const PAGE_PATHS: { x: number; y: number }[][] = [
  [
    { x: 1052, y: 598 },
    { x: 1020, y: 512 },
    { x: 936, y: 420 },
    { x: 800, y: 336 },
    { x: 664, y: 256 },
    { x: 540, y: 178 },
  ],
  [
    { x: 1010, y: 570 },
    { x: 950, y: 480 },
    { x: 860, y: 392 },
    { x: 724, y: 306 },
    { x: 586, y: 228 },
    { x: 462, y: 152 },
  ],
  [
    { x: 968, y: 546 },
    { x: 902, y: 458 },
    { x: 806, y: 372 },
    { x: 674, y: 288 },
    { x: 540, y: 206 },
    { x: 420, y: 130 },
  ],
  [
    { x: 922, y: 520 },
    { x: 852, y: 434 },
    { x: 750, y: 350 },
    { x: 622, y: 266 },
    { x: 494, y: 186 },
    { x: 382, y: 112 },
  ],
  [
    { x: 876, y: 492 },
    { x: 802, y: 406 },
    { x: 700, y: 322 },
    { x: 576, y: 242 },
    { x: 452, y: 164 },
    { x: 348, y: 92 },
  ],
  [
    { x: 830, y: 464 },
    { x: 754, y: 380 },
    { x: 652, y: 298 },
    { x: 532, y: 220 },
    { x: 414, y: 146 },
    { x: 316, y: 76 },
  ],
];

/** Compact hero copy: an eyebrow, a three-line headline and two links. */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pointerHandler: ((event: PointerEvent) => void) | undefined;

    const ctx = gsap.context(() => {
      /* ---------- Entrance ---------- */
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .to("[data-hero-eyebrow]", { autoAlpha: 1, y: 0, duration: 0.7, delay: 0.1 })
        .to("[data-hero-line]", { y: 0, duration: 1.1, stagger: 0.1, ease: "expo.out" }, "-=0.35")
        .to("[data-hero-cta]", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 }, "-=0.62");

      /* ---------- Pointer parallax (three depth layers) ---------- */
      type Quick = ReturnType<typeof gsap.quickTo>;
      const layers: { els: Element[]; fx: number; fy: number; xs: Quick[]; ys: Quick[] }[] = [];
      const collect = (selector: string, fx: number, fy: number) => {
        const els = gsap.utils.toArray<Element>(selector);
        if (!els.length) return;
        layers.push({
          els,
          fx,
          fy,
          xs: els.map((el) => gsap.quickTo(el, "x", { duration: 1.05, ease: "power3" })),
          ys: els.map((el) => gsap.quickTo(el, "y", { duration: 1.05, ease: "power3" })),
        });
      };
      collect(".hero-layer-far", -22, -12);
      collect(".hero-layer-mid", -10, -6);
      collect(".hero-layer-near", 16, 9);

      pointerHandler = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const nx = (event.clientX / window.innerWidth - 0.5) * 2;
        const ny = (event.clientY / window.innerHeight - 0.5) * 2;
        for (const layer of layers) {
          layer.xs.forEach((to) => to(nx * layer.fx));
          layer.ys.forEach((to) => to(ny * layer.fy));
        }
      };
      window.addEventListener("pointermove", pointerHandler, { passive: true });

      /* ---------- Scroll pull-back on the whole scene ---------- */
      const scene = root.querySelector<HTMLElement>(".hero-scene");
      if (scene) {
        gsap.to(scene, {
          yPercent: -6,
          scale: 1.075,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      /* ---------- Floating pages along curved paths ---------- */
      gsap.utils.toArray<SVGGElement>(".hero-page").forEach((page, i) => {
        const path = PAGE_PATHS[i % PAGE_PATHS.length];
        const startScale = 1 - i * 0.07;
        const duration = 8.6 + i * 0.55;
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.7 + i * 0.35, delay: 0.4 + i * 0.95 });
        tl.set(page, {
          x: path[0].x,
          y: path[0].y,
          rotation: -18 + i * 5,
          scale: startScale,
          autoAlpha: 0,
          transformOrigin: "50% 50%",
        })
          .to(page, { autoAlpha: 1, duration: 0.45 }, 0)
          .to(
            page,
            {
              motionPath: { path, curviness: 1.35 },
              duration,
              ease: "sine.inOut",
            },
            0,
          )
          .fromTo(
            page,
            { rotation: -20 + i * 5, scale: startScale },
            { rotation: 12 + i * 4, scale: startScale * 0.62, duration, ease: "none" },
            0,
          )
          .to(page, { autoAlpha: 0, duration: 0.9 }, duration - 0.9);
      });

      /* ---------- Paper planes, birds, butterflies, moss puffs ---------- */
      gsap.to(".hero-plane", {
        x: "+=18",
        y: "-=14",
        rotation: "+=5",
        duration: 5.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: 0.8,
      });

      gsap.to(".hero-birds", {
        x: 52,
        y: -16,
        duration: 13,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<SVGGElement>(".hero-flutter").forEach((el, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.to(el, {
          x: 24 * dir,
          y: -16 - i * 4,
          rotation: 9 * dir,
          duration: 2.7 + i * 0.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
        });
        gsap.to(el, {
          scaleX: 0.64,
          duration: 0.17,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          transformOrigin: "50% 50%",
        });
      });

      gsap.utils.toArray<SVGGElement>(".hero-puff-eyes").forEach((el, i) => {
        gsap.set(el, { transformOrigin: "50% 50%" });
        gsap
          .timeline({ repeat: -1, repeatDelay: 4.2 + i * 1.6, delay: 1 + i * 1.3 })
          .to(el, { scaleY: 0.08, duration: 0.08, ease: "power2.in" })
          .to(el, { scaleY: 1, duration: 0.14, ease: "power2.out" });
      });

      ScrollTrigger.refresh();
    }, root);

    return () => {
      if (pointerHandler) window.removeEventListener("pointermove", pointerHandler);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      {/* Without JavaScript the GSAP entrance never runs — show the copy as-is. */}
      <noscript>
        <style>{`.hero-line{transform:none!important}.hero-fade{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <HeroArt />

      <div className="shell relative pb-28 pt-28 text-[#f4f7f4] sm:pb-32">
        <p
          data-hero-eyebrow
          className="hero-fade text-sm font-medium tracking-wide text-[#f4f7f4]"
        >
          {copy.hero.eyebrow}
        </p>

        <h1 className="hero-title mt-4 text-[#f4f7f4]">
          {copy.hero.headline.map((line) => (
            <span key={line.text} className="rise-mask">
              <span data-hero-line className="hero-line">
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            data-hero-cta
            href="#work"
            className="hero-fade inline-flex items-center bg-[#f4f7f4] px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-sun"
          >
            {copy.hero.ctaWork}
          </a>
          <a
            data-hero-cta
            href="#contact"
            className="hero-fade inline-flex items-center border border-[#f4f7f4]/55 px-5 py-2.5 text-sm font-medium text-[#f4f7f4] transition-colors duration-300 hover:border-[#f4f7f4] hover:bg-[#f4f7f4]/10"
          >
            {copy.hero.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}
