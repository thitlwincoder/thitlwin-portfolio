"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, ViewTransition, type PointerEvent } from "react";
import { copy } from "@/content/copy";
import { projects } from "@/content/projects";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const CARD_W = 240;
const CARD_H = 340;

type Motion = { x: number; y: number; rx: number; ry: number };

export function SelectedWork() {
  const listRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<number | null>(null);
  const last = useRef({ x: 0, y: 0 });
  const motion = useRef<Motion>({ x: 0, y: 0, rx: 0, ry: 0 });
  const [active, setActive] = useState<number | null>(null);

  const paint = () => {
    const card = cardRef.current;
    if (!card) return;
    const m = motion.current;
    card.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0) perspective(900px) rotateX(${m.rx.toFixed(2)}deg) rotateY(${m.ry.toFixed(2)}deg)`;
  };

  const snapPaint = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "none";
    paint();
    // Force a style flush so the next move animates from this position.
    void card.offsetWidth;
    card.style.transition = "";
  };

  const moveCard = (clientX: number, clientY: number) => {
    const list = listRef.current;
    if (!list) return;
    const rect = list.getBoundingClientRect();
    motion.current.x = clamp(clientX - rect.left + 28, 8, Math.max(8, rect.width - CARD_W - 8));
    motion.current.y = clientY - rect.top - CARD_H / 2;
    paint();
  };

  const enterRow = (event: PointerEvent<HTMLAnchorElement>, index: number) => {
    if (event.pointerType === "touch") return;
    const first = activeRef.current === null;
    activeRef.current = index;
    setActive(index);
    last.current = { x: event.clientX, y: event.clientY };
    motion.current.rx = 0;
    motion.current.ry = 0;
    if (first) {
      moveCard(event.clientX, event.clientY);
      snapPaint();
    } else {
      moveCard(event.clientX, event.clientY);
    }
  };

  const moveList = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || activeRef.current === null) return;
    const dx = event.clientX - last.current.x;
    const dy = event.clientY - last.current.y;
    last.current = { x: event.clientX, y: event.clientY };
    motion.current.rx = clamp(-dy * 0.55, -9, 9);
    motion.current.ry = clamp(dx * 0.55, -9, 9);
    moveCard(event.clientX, event.clientY);
  };

  const leaveList = () => {
    activeRef.current = null;
    setActive(null);
  };

  return (
    <section id="work" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="flex items-end justify-between gap-6 border-b pb-6">
          <p className="eyebrow text-smoke">{copy.work.kicker}</p>
          <p className="eyebrow hidden text-smoke sm:block">{copy.work.hint}</p>
        </div>
      </div>

      <div ref={listRef} className="shell relative" onPointerMove={moveList} onPointerLeave={leaveList}>
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            onPointerEnter={(event) => enterRow(event, index)}
            className="group grid grid-cols-[2.5rem_1fr] gap-x-3 gap-y-6 border-b py-10 sm:grid-cols-12 sm:gap-x-4 sm:py-14"
          >
            <span className="eyebrow pt-2.5 text-smoke transition-colors duration-300 group-hover:text-accent sm:col-span-1">
              {project.index}
            </span>

            <div className="sm:col-span-7 lg:col-span-8">
              <h3 className="display-project flex flex-wrap items-baseline gap-x-4 gap-y-1 transition-transform duration-500 ease-out group-hover:translate-x-2">
                <span>{project.title}</span>
                {project.titleAlt ? (
                  <span className="font-sans text-xl font-medium tracking-normal text-smoke sm:text-2xl">
                    {project.titleAlt}
                  </span>
                ) : null}
              </h3>
              <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-ink/70 sm:text-lg">
                {project.tagline}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
                {project.stack.map((item) => (
                  <li key={item} className="eyebrow border border-ink/15 px-2.5 py-1 text-ink/55">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-start-2 flex items-end justify-between gap-4 sm:col-span-4 sm:col-start-auto sm:flex-col sm:items-end lg:col-span-3">
              <span className="eyebrow text-smoke">{project.year}</span>
              <span className="eyebrow inline-flex items-center gap-2 text-ink/80 transition-colors duration-300 group-hover:text-accent">
                {copy.work.viewCase}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}

        <div
          ref={cardRef}
          aria-hidden
          style={{ transform: "translate3d(-999px, -999px, 0)", transition: "transform 240ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease" }}
          className={`pointer-events-none absolute left-0 top-0 z-30 hidden w-60 will-change-transform lg:block ${
            active === null ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="overflow-hidden border border-ink/20 bg-bg shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
            <ViewTransition
              name={active !== null ? `cover-${projects[active].slug}` : undefined}
              share="morph"
              default="none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/5">
                {projects.map((project, index) => (
                  <Image
                    key={project.slug}
                    src={project.cover.src}
                    alt=""
                    width={project.cover.width}
                    height={project.cover.height}
                    sizes="240px"
                    className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ${
                      active === index ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
            </ViewTransition>
            <div className="flex items-center justify-between border-t px-3 py-2.5">
              <span className="eyebrow text-ink/75">
                {active !== null ? projects[active].title : ""}
              </span>
              <span className="eyebrow text-accent">
                {active !== null ? projects[active].index : ""}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
