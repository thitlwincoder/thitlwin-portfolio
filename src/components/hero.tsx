"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy } from "@/content/copy";
import { CROWS, CROW_PERCHES } from "@/components/art/hero-overlay";
import { HeroArt } from "./hero-art";

gsap.registerPlugin(ScrollTrigger);

/** Compact hero copy: an eyebrow, a three-line headline and two links. */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pointerHandler: ((event: PointerEvent) => void) | undefined;
    let alive = true;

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

      /* ---------- Crows: independent wanderers that perch in the camphor ---------- */
      const perchSpots = CROW_PERCHES;
      const rand = (a: number, b: number) => a + Math.random() * (b - a);
      const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

      gsap.utils.toArray<SVGGElement>(".hero-crow").forEach((crow, i) => {
        const cfg = CROWS[i];
        if (!cfg) return;
        const body = crow.querySelector<SVGGElement>(".hero-crow-body");
        const wings = Array.from(crow.querySelectorAll<SVGGElement>(".hero-bird-wing"));
        const folds = Array.from(crow.querySelectorAll<SVGGElement>(".hero-crow-fold"));
        const state = { x: cfg.x, y: cfg.y };
        const flapTweens: ReturnType<typeof gsap.fromTo>[] = [];

        const startFlap = () => {
          if (flapTweens.length) return;
          wings.forEach((wing, k) => {
            flapTweens.push(
              gsap.fromTo(
                wing,
                { rotation: -14 + k * 8 },
                {
                  rotation: 44 - k * 6,
                  duration: cfg.flap + k * 0.04,
                  repeat: -1,
                  yoyo: true,
                  ease: "sine.inOut",
                  transformOrigin: "100% 100%",
                },
              ),
            );
          });
          if (body) gsap.to(body, { rotation: 0, duration: 0.22, overwrite: "auto" });
        };
        const stopFlap = () => {
          while (flapTweens.length) flapTweens.pop()?.kill();
        };
        const setPose = (perched: boolean) => {
          gsap.to(wings, { autoAlpha: perched ? 0 : 1, duration: 0.18, overwrite: "auto" });
          gsap.to(folds, { autoAlpha: perched ? 1 : 0, duration: 0.18, overwrite: "auto" });
          if (body) gsap.to(body, { rotation: perched ? -16 : 0, duration: 0.22, overwrite: "auto" });
        };
        const place = (px: number, py: number, rotation: number) => {
          state.x = px;
          state.y = py;
          gsap.set(crow, { x: px - cfg.x, y: py - cfg.y, rotation });
        };

        const pickWaypoint = () => {
          let tx = state.x;
          let ty = state.y;
          for (let tries = 0; tries < 8; tries++) {
            tx = rand(cfg.range.x0, cfg.range.x1);
            ty = rand(cfg.range.y0, cfg.range.y1);
            if (Math.hypot(tx - state.x, ty - state.y) > 130) break;
          }
          return { x: tx, y: ty };
        };

        const takeOff = () => {
          if (!alive) return;
          stopFlap();
          startFlap();
          setPose(false);
          doLeg(true);
        };

        const land = (spot: [number, number]) => {
          if (!alive) return;
          place(spot[0], spot[1], 0);
          stopFlap();
          setPose(true);
          gsap.delayedCall(rand(4, 11), takeOff);
        };

        function doLeg(fresh: boolean) {
          if (!alive) return;
          const fromX = state.x;
          const fromY = state.y;
          const landNext = !fresh && Math.random() < 0.26;
          let tx: number;
          let ty: number;
          if (landNext) {
            const near = perchSpots.filter((p) => Math.hypot(p[0] - fromX, p[1] - fromY) < 950);
            const pool = near.length ? near : perchSpots;
            const spot = pool[Math.floor(Math.random() * pool.length)];
            tx = spot[0];
            ty = spot[1];
          } else {
            const w = pickWaypoint();
            tx = w.x;
            ty = w.y;
          }
          const dist = Math.hypot(tx - fromX, ty - fromY);
          const dur = clamp(dist / cfg.speed, 0.9, 4.6);
          const arc = landNext ? 0.25 : 1;
          const midX = (fromX + tx) / 2 + rand(-85, 85) * arc;
          const midY = (fromY + ty) / 2 + rand(-65, 65) * arc;
          const proxy = { t: 0 };
          gsap.to(proxy, {
            t: 1,
            duration: dur,
            ease: "sine.inOut",
            onUpdate: () => {
              const t = proxy.t;
              const u = 1 - t;
              const px = u * u * fromX + 2 * u * t * midX + t * t * tx;
              const py = u * u * fromY + 2 * u * t * midY + t * t * ty;
              const dx = 2 * u * (midX - fromX) + 2 * t * (tx - midX);
              const dy = 2 * u * (midY - fromY) + 2 * t * (ty - midY);
              const rot = (Math.atan2(dy, dx) * 180) / Math.PI;
              place(px, py, clamp(rot, -55, 55) * 0.75);
            },
            onComplete: () => {
              if (landNext) land([tx, ty]);
              else doLeg(false);
            },
          });
        }

        if (cfg.perched) {
          place(cfg.x, cfg.y, 0);
          setPose(true);
          gsap.delayedCall(rand(2.5, 9), takeOff);
        } else {
          setPose(false);
          startFlap();
          doLeg(true);
        }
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
      alive = false;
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
