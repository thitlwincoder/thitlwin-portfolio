"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, ViewTransition, type PointerEvent } from "react";
import { copy } from "@/content/copy";
import { projects } from "@/content/projects";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const CARD_W = 240;
const CARD_H = 356;

type Motion = { x: number; y: number; rotate: number };

export function SelectedWork() {
  const listRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<number | null>(null);
  const last = useRef({ x: 0, y: 0 });
  const motion = useRef<Motion>({ x: 0, y: 0, rotate: 0 });
  const [active, setActive] = useState<number | null>(null);

  const paint = () => {
    const card = cardRef.current;
    if (!card) return;
    const m = motion.current;
    card.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0) rotate(${m.rotate.toFixed(2)}deg)`;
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
    motion.current.x = clamp(clientX - rect.left + 30, 8, Math.max(8, rect.width - CARD_W - 8));
    motion.current.y = clientY - rect.top - CARD_H / 2;
    paint();
  };

  const enterRow = (event: PointerEvent<HTMLAnchorElement>, index: number) => {
    if (event.pointerType === "touch") return;
    const first = activeRef.current === null;
    activeRef.current = index;
    setActive(index);
    last.current = { x: event.clientX, y: event.clientY };
    motion.current.rotate = -2.2;
    moveCard(event.clientX, event.clientY);
    if (first) snapPaint();
  };

  const moveList = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || activeRef.current === null) return;
    const dx = event.clientX - last.current.x;
    last.current = { x: event.clientX, y: event.clientY };
    motion.current.rotate = clamp(-2.2 + dx * 0.16, -6, 3);
    moveCard(event.clientX, event.clientY);
  };

  const leaveList = () => {
    activeRef.current = null;
    setActive(null);
  };

  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <div className="flex items-end justify-between gap-6 border-b pb-5">
          <p className="eyebrow text-accent">{copy.work.kicker}</p>
          <p className="eyebrow hidden text-ink/60 sm:block">{copy.work.hint}</p>
        </div>
      </div>

      <div ref={listRef} className="shell relative" onPointerMove={moveList} onPointerLeave={leaveList}>
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            onPointerEnter={(event) => enterRow(event, index)}
            className="group grid grid-cols-[5.25rem_1fr] gap-x-3 gap-y-6 border-b py-10 sm:grid-cols-12 sm:gap-x-4 sm:py-14"
          >
            <span className="eyebrow whitespace-nowrap pt-3 text-accent sm:col-span-2">
              Chapter {project.index}
            </span>

            <div className="sm:col-span-6 lg:col-span-6">
              <h3 className="display-project flex flex-wrap items-baseline gap-x-4 gap-y-1 transition-transform duration-500 ease-out group-hover:translate-x-2">
                <span>{project.title}</span>
                {project.titleAlt ? (
                  <span className="font-sans text-xl font-medium tracking-normal text-smoke sm:text-2xl">
                    {project.titleAlt}
                  </span>
                ) : null}
              </h3>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
                {project.tagline}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ink/15 bg-paper/60 px-3 py-1 font-hand text-sm text-ink/70"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-start-2 flex items-end justify-between gap-4 sm:col-span-4 sm:col-start-auto sm:flex-col sm:items-end lg:col-span-4">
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

        {/* Postcard preview that trails the cursor over the chapter rows. */}
        <div
          ref={cardRef}
          aria-hidden
          style={{
            transform: "translate3d(-999px, -999px, 0)",
            transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease",
          }}
          className={`pointer-events-none absolute left-0 top-0 z-30 hidden w-60 will-change-transform lg:block ${
            active === null ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="relative rounded-[1.4rem] border border-ink/15 bg-paper p-2.5 pb-3 shadow-[0_30px_60px_-28px_rgba(42,42,36,0.55)]">
            <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
            <ViewTransition
              name={active !== null ? `cover-${projects[active].slug}` : undefined}
              share="morph"
              default="none"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1rem] bg-[#efe4cf]">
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
            <div className="flex items-center justify-between px-1 pt-2.5">
              <span className="font-display text-sm font-semibold leading-none text-ink">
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
