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
    let stopCrows: (() => void) | undefined;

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

      /* ---------- Crows: steering wanderers with presence cycles ---------- */
      type Perch = [number, number];
      const perchSpots = CROW_PERCHES;
      const rand = (a: number, b: number) => a + Math.random() * (b - a);
      const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
      const RAD = Math.PI / 180;

      type Agent = {
        cfg: (typeof CROWS)[number];
        el: SVGGElement;
        flip: SVGGElement | null;
        flipScale: number;
        body: SVGGElement | null;
        wings: SVGGElement[];
        folds: SVGGElement[];
        x: number;
        y: number;
        heading: number;
        speed: number;
        turnVel: number;
        bank: number;
        mode: "active" | "leaving" | "entering" | "hidden";
        timer: number;
        targetX: number;
        targetY: number;
        wanderLeft: number;
        perched: boolean;
        perchLeft: number;
        landing: Perch | null;
        exitX: number;
        exitY: number;
        flapLeft: number;
        glideLeft: number;
        wingClock: number;
        opacity: number;
        bodyRot: number;
        wingAlpha: number;
        foldAlpha: number;
      };

      const agents: Agent[] = [];

      const pickWanderTarget = (a: Agent) => {
        for (let k = 0; k < 8; k++) {
          const tx = rand(a.cfg.range.x0, a.cfg.range.x1);
          const ty = rand(a.cfg.range.y0, a.cfg.range.y1);
          if (Math.hypot(tx - a.x, ty - a.y) > 150) {
            a.targetX = tx;
            a.targetY = ty;
            return;
          }
        }
        a.targetX = rand(a.cfg.range.x0, a.cfg.range.x1);
        a.targetY = rand(a.cfg.range.y0, a.cfg.range.y1);
      };

      const startLeaving = (a: Agent) => {
        const toRight = a.x > (a.cfg.range.x0 + a.cfg.range.x1) / 2;
        a.mode = "leaving";
        a.exitX = toRight ? 1880 : -240;
        a.exitY = clamp(a.y + rand(-120, 120), a.cfg.range.y0, a.cfg.range.y1);
      };

      const enterScene = (a: Agent) => {
        const fromLeft = Math.random() < 0.5;
        a.x = fromLeft ? -190 : 1790;
        a.y = rand(a.cfg.range.y0 + 20, a.cfg.range.y1 - 20);
        a.heading = fromLeft ? rand(-16, 16) : 180 + rand(-16, 16);
        a.speed = a.cfg.speed * 1.05;
        a.mode = "entering";
        a.opacity = 0;
        a.perched = false;
        a.perchLeft = 0;
        a.landing = null;
        a.targetX = rand(a.cfg.range.x0 + 140, a.cfg.range.x1 - 140);
        a.targetY = rand(a.cfg.range.y0 + 20, a.cfg.range.y1 - 20);
        a.wanderLeft = rand(1.4, 2.6);
        a.flapLeft = rand(0.8, 1.5);
        a.glideLeft = 0;
        a.wingClock = 0;
        a.flipScale = fromLeft ? 1 : -1;
      };

      gsap.utils.toArray<SVGGElement>(".hero-crow").forEach((el, i) => {
        const cfg = CROWS[i];
        if (!cfg) return;
        const agent: Agent = {
          cfg,
          el,
          flip: el.querySelector<SVGGElement>(".hero-crow-flip"),
          flipScale: 1,
          body: el.querySelector<SVGGElement>(".hero-crow-body"),
          wings: Array.from(el.querySelectorAll<SVGGElement>(".hero-bird-wing")),
          folds: Array.from(el.querySelectorAll<SVGGElement>(".hero-crow-fold")),
          x: cfg.x,
          y: cfg.y,
          heading: rand(0, 360),
          speed: cfg.speed,
          turnVel: 0,
          bank: 0,
          mode: cfg.present ? "active" : "hidden",
          timer: cfg.present ? rand(10, 20) : cfg.delay,
          targetX: cfg.x,
          targetY: cfg.y,
          wanderLeft: 0,
          perched: cfg.perched,
          perchLeft: cfg.perched ? rand(3, 8) : 0,
          landing: null,
          exitX: 0,
          exitY: 0,
          flapLeft: rand(0.8, 1.5),
          glideLeft: 0,
          wingClock: 0,
          opacity: cfg.present ? cfg.opacity : 0,
          bodyRot: cfg.perched ? -16 : 0,
          wingAlpha: cfg.perched ? 0 : 1,
          foldAlpha: cfg.perched ? 1 : 0,
        };
        if (cfg.perched) {
          agent.heading = 0;
          agent.flipScale = 1;
        } else {
          agent.flipScale = Math.cos(agent.heading * RAD) >= 0 ? 1 : -1;
        }
        if (!cfg.present) {
          agent.x = -400;
          agent.y = -400;
        } else if (!cfg.perched) {
          pickWanderTarget(agent);
        }
        agents.push(agent);
      });

      const steerToward = (
        a: Agent,
        gx: number,
        gy: number,
        dt: number,
        speedScale: number,
        landing: boolean,
        allowLeave = false,
      ) => {
        const cfg = a.cfg;
        let dx = gx - a.x;
        let dy = gy - a.y;
        const d = Math.hypot(dx, dy) || 1;
        dx /= d;
        dy /= d;
        // keep a little room between birds (no flocking, just avoidance)
        for (const o of agents) {
          if (o === a || o.mode === "hidden") continue;
          const ox = a.x - o.x;
          const oy = a.y - o.y;
          const od = Math.hypot(ox, oy);
          if (od > 0.01 && od < 135) {
            const w = (1 - od / 135) * 1.8;
            dx += (ox / od) * w;
            dy += (oy / od) * w;
          }
        }
        // soft bounds so wanderers curve back instead of hitting a wall
        if (!landing && !allowLeave) {
          const pad = 70;
          const r = cfg.range;
          if (a.x < r.x0 + pad) dx += ((r.x0 + pad - a.x) / pad) * 1.6;
          if (a.x > r.x1 - pad) dx -= ((a.x - (r.x1 - pad)) / pad) * 1.6;
          if (a.y < r.y0 + pad) dy += ((r.y0 + pad - a.y) / pad) * 1.6;
          if (a.y > r.y1 - pad) dy -= ((a.y - (r.y1 - pad)) / pad) * 1.6;
        }
        const desired = Math.atan2(dy, dx) / RAD;
        let diff = ((desired - a.heading + 540) % 360) - 180;
        const maxTurn = cfg.turn * 57.2958 * dt;
        diff = clamp(diff, -maxTurn, maxTurn);
        a.heading += diff;
        const turnVel = diff / dt;
        a.turnVel += (turnVel - a.turnVel) * Math.min(1, dt * 5);
        a.bank = clamp((a.turnVel / (cfg.turn * 57.2958)) * 15, -15, 15);
        const cruise = cfg.speed * speedScale;
        a.speed += (cruise - a.speed) * Math.min(1, dt * 2.2);
      };

      const moveAgent = (a: Agent, dt: number) => {
        a.x += Math.cos(a.heading * RAD) * a.speed * dt;
        a.y += Math.sin(a.heading * RAD) * a.speed * dt;
      };

      let lastTick = performance.now();
      const tickCrows = () => {
        const now = performance.now();
        const dt = Math.min(0.05, Math.max(0, (now - lastTick) / 1000));
        lastTick = now;
        if (dt <= 0) return;

        for (const a of agents) {
          const { cfg } = a;

          if (a.mode === "hidden") {
            a.timer -= dt;
            if (a.timer <= 0) enterScene(a);
            continue;
          }

          if (a.mode === "active") {
            a.timer -= dt;
            if (a.timer <= 0 && !a.landing) startLeaving(a);
          }

          if (a.perched) {
            a.perchLeft -= dt;
            if (a.perchLeft <= 0) {
              if (a.mode === "leaving") {
                const toRight = a.x > (cfg.range.x0 + cfg.range.x1) / 2;
                a.exitX = toRight ? 1880 : -240;
                a.exitY = clamp(a.y - 110 + rand(-40, 40), cfg.range.y0, cfg.range.y1);
              }
              a.perched = false;
              a.landing = null;
              a.flapLeft = rand(0.9, 1.4);
              a.glideLeft = 0;
              a.wingClock = 0;
              a.speed = cfg.speed * 0.45;
              a.wanderLeft = 0;
              a.heading = a.flipScale >= 0 ? rand(-20, 20) : 180 + rand(-20, 20);
            }
            continue;
          }

          if (a.landing) {
            const [tx, ty] = a.landing;
            if (Math.hypot(tx - a.x, ty - a.y) < 8) {
              a.x = tx;
              a.y = ty;
              a.perched = true;
              a.landing = null;
              a.perchLeft = rand(6, 14);
              a.speed = 0;
              a.bank = 0;
              a.turnVel = 0;
              continue;
            }
            steerToward(a, tx, ty, dt, 0.72, true);
            moveAgent(a, dt);
            continue;
          }

          // occasionally drop down to perch in the camphor
          if (cfg.perch && a.mode === "active" && a.timer > 7 && Math.random() < dt * 0.028) {
            const near = perchSpots.filter((p) => Math.hypot(p[0] - a.x, p[1] - a.y) < 780);
            if (near.length) {
              a.landing = near[Math.floor(Math.random() * near.length)];
              continue;
            }
          }

          if (a.mode === "leaving") {
            const distExit = Math.hypot(a.exitX - a.x, a.exitY - a.y);
            steerToward(a, a.exitX, a.exitY, dt, 1.05, true, true);
            moveAgent(a, dt);
            if (a.x < -180 || a.x > 1780 || distExit < 40) {
              a.mode = "hidden";
              a.timer = rand(12, 26);
              a.opacity = 0;
              a.x = -400;
              a.y = -400;
            }
            continue;
          }

          // active wander
          a.wanderLeft -= dt;
          if (a.wanderLeft <= 0 || Math.hypot(a.targetX - a.x, a.targetY - a.y) < 50) {
            pickWanderTarget(a);
            a.wanderLeft = rand(1.4, 3.2);
          }
          steerToward(a, a.targetX, a.targetY, dt, 1, false);
          moveAgent(a, dt);

          if (a.mode === "entering" && a.x > cfg.range.x0 - 10 && a.x < cfg.range.x1 + 10) {
            a.mode = "active";
            a.timer = rand(10, 22);
            a.wanderLeft = 0;
          }
        }

        for (const a of agents) {
          const { cfg } = a;
          let targetOpacity = 0;
          if (a.mode === "active") {
            targetOpacity = cfg.opacity;
          } else if (a.mode === "entering") {
            const fromEdge = a.x < 800 ? a.x + 190 : 1810 - a.x;
            targetOpacity = cfg.opacity * clamp(fromEdge / 160, 0, 1);
          } else if (a.mode === "leaving") {
            targetOpacity = cfg.opacity * clamp((Math.hypot(a.exitX - a.x, a.exitY - a.y) - 60) / 170, 0, 1);
          }
          a.opacity += (targetOpacity - a.opacity) * Math.min(1, dt * 6);

          const wantPerched = a.perched;
          const facing = Math.cos(a.heading * RAD) >= 0 ? 1 : -1;
          if (!wantPerched) {
            a.flipScale += (facing - a.flipScale) * Math.min(1, dt * 13);
            if (Math.abs(a.flipScale - facing) < 0.02) a.flipScale = facing;
          }
          let pitch = 0;
          if (!wantPerched) {
            const folded = Math.atan2(Math.sin(a.heading * RAD), Math.abs(Math.cos(a.heading * RAD))) / RAD;
            pitch = clamp(folded * 0.72 + a.bank * 0.6 * facing, -42, 42);
          }
          a.foldAlpha += ((wantPerched ? 1 : 0) - a.foldAlpha) * Math.min(1, dt * 9);
          a.wingAlpha += ((wantPerched ? 0 : 1) - a.wingAlpha) * Math.min(1, dt * 9);
          a.bodyRot += ((wantPerched ? -16 : 0) - a.bodyRot) * Math.min(1, dt * 7);

          let wingAngle = 8;
          let farAngle = -4;
          let bob = 0;
          if (wantPerched) {
            wingAngle = 58;
            farAngle = 50;
          } else if (a.mode !== "hidden") {
            if (a.glideLeft > 0) {
              a.glideLeft -= dt;
              wingAngle = 8;
              farAngle = -5;
              if (a.glideLeft <= 0) a.flapLeft = rand(0.65, 1.4);
            } else {
              a.flapLeft -= dt;
              a.wingClock += dt;
              const phase = (a.wingClock / cfg.flap) * Math.PI * 2;
              const p = 0.5 - 0.5 * Math.cos(phase);
              wingAngle = -18 + 62 * p;
              farAngle = wingAngle - 12;
              bob = Math.sin(phase * 2) * 0.9;
              if (a.flapLeft <= 0) {
                a.glideLeft = rand(0.8, 2.0);
                a.wingClock = 0;
              }
            }
          }

          gsap.set(a.el, {
            x: a.x - cfg.x,
            y: a.y - cfg.y,
            rotation: wantPerched ? 0 : pitch,
            autoAlpha: a.opacity,
          });
          if (a.flip) gsap.set(a.flip, { scaleX: a.flipScale });
          if (a.body) gsap.set(a.body, { rotation: a.bodyRot, y: bob });
          if (a.wings[0]) gsap.set(a.wings[0], { rotation: farAngle, autoAlpha: a.wingAlpha });
          if (a.wings[1]) gsap.set(a.wings[1], { rotation: wingAngle, autoAlpha: a.wingAlpha });
          if (a.folds.length) gsap.set(a.folds, { autoAlpha: a.foldAlpha });
        }
      };

      gsap.ticker.add(tickCrows);
      stopCrows = () => gsap.ticker.remove(tickCrows);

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
      stopCrows?.();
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
