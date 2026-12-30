"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type ComponentType } from "react";
import { ReadingHillScene, StudyDeskScene } from "@/components/art/scenes";
import { copy } from "@/content/copy";
import { projects } from "@/content/projects";

const sceneBySlug: Record<string, ComponentType<{ className?: string }>> = {
  "thitkhet-reader": ReadingHillScene,
  momiyuri: StudyDeskScene,
};

/** Two illustrated story panels; details live in the case studies. */
export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-24 py-14 sm:py-20">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-5">
          <p className="eyebrow text-accent">{copy.work.kicker}</p>
          <p className="eyebrow hidden text-ink/55 sm:block">{copy.work.hint}</p>
        </div>

        <div className="mt-10 space-y-14 sm:mt-12 sm:space-y-20">
          {projects.map((project, index) => {
            const Scene = sceneBySlug[project.slug];
            const flip = index % 2 === 1;
            return (
              <article key={project.slug} className="reveal">
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
                >
                  <div className={`lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
                    <div className="relative rounded-[2rem] border border-ink/15 bg-paper p-2.5 shadow-[0_34px_66px_-40px_rgba(42,42,36,0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 sm:p-3.5">
                      <span
                        aria-hidden
                        className={`tape -top-3 ${
                          flip ? "right-10 rotate-3 tape-sky" : "left-10 -rotate-3"
                        }`}
                      />
                      <div className="relative aspect-[3/2] overflow-hidden rounded-[1.4rem] bg-[#e9eee0]">
                        <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
                          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                            {Scene ? (
                              <Scene className="h-full w-full" />
                            ) : (
                              <Image
                                src={project.cover.src}
                                alt={project.cover.alt}
                                width={project.cover.width}
                                height={project.cover.height}
                                sizes="(min-width: 1024px) 60vw, 100vw"
                                className="h-full w-full object-cover object-top"
                              />
                            )}
                          </div>
                        </ViewTransition>
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
                    <p className="eyebrow text-accent">Chapter {project.index}</p>
                    <h3 className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
                      <span>{project.title}</span>
                      {project.titleAlt ? (
                        <span className="font-sans text-lg font-medium tracking-normal text-smoke sm:text-xl">
                          {project.titleAlt}
                        </span>
                      ) : null}
                    </h3>
                    <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-ink/75 sm:text-base">
                      {project.tagline}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
                      {project.stack.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/15 bg-paper/70 px-3 py-1 font-hand text-sm text-ink/70"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper shadow-[0_14px_30px_-18px_rgba(42,42,36,0.7)] transition-colors duration-300 group-hover:bg-accent">
                      {copy.work.viewCase}
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
