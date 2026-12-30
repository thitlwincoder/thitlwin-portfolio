"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { copy } from "@/content/copy";
import type { Project } from "@/content/projects";
import { TiltFrame } from "@/components/tilt-frame";
import { CaseStudySections } from "./case-study-sections";

const gallerySpans = ["sm:col-span-7", "sm:col-span-5", "sm:col-span-5", "sm:col-span-7"];

export function CaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  return (
    <main id="main" className="pt-28 sm:pt-32">
      <article style={{ "--project-accent": project.accent } as CSSProperties}>
        <div className="shell">
          <Link
            href="/#work"
            className="eyebrow inline-flex items-center gap-2 text-ink/70 transition-colors duration-300 hover:text-accent"
          >
            <span aria-hidden>←</span>
            {copy.caseStudy.back}
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[color:var(--project-accent)]">
                Chapter {project.index} — {project.year}
              </p>
              <h1 className="display-hero mt-5 text-balance">{project.title}</h1>
              <p className="mt-6 max-w-2xl font-display text-2xl font-semibold leading-snug text-ink/85 sm:text-3xl">
                {project.tagline}
              </p>
            </div>

            <div className="w-full lg:col-span-5 lg:justify-self-end">
              <dl className="paper-card grid max-w-md grid-cols-2 gap-x-6 gap-y-5 p-6 sm:p-7 lg:ml-auto">
                <div>
                  <dt className="eyebrow text-smoke">{copy.caseStudy.year}</dt>
                  <dd className="mt-1 text-sm text-ink/85">{project.year}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-smoke">{copy.caseStudy.role}</dt>
                  <dd className="mt-1 text-sm text-ink/85">{project.role}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="eyebrow text-smoke">{copy.caseStudy.stack}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-ink/15 bg-bg/70 px-3 py-1 font-hand text-sm text-ink/75"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="eyebrow text-smoke">{copy.caseStudy.live}</dt>
                  <dd className="mt-1.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hairline-link inline-flex items-center gap-1.5 text-sm text-ink transition-colors duration-300 hover:text-[color:var(--project-accent)]"
                    >
                      {project.liveLabel}
                      <span aria-hidden>↗</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Painted plate: the cover in a paper frame with washi tape */}
        <div className="shell mt-14 sm:mt-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/15 bg-paper sm:rounded-[2.75rem]">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `radial-gradient(75% 85% at 50% 44%, color-mix(in srgb, ${project.accent} 24%, transparent), transparent 74%)`,
              }}
            />
            <div className="relative flex justify-center px-5 py-10 sm:px-12 sm:py-16">
              <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
                <TiltFrame
                  max={2.5}
                  className="relative rounded-[1.6rem] bg-paper p-2.5 shadow-[0_36px_80px_-40px_rgba(42,42,36,0.6)] sm:p-3.5"
                >
                  <span aria-hidden className="tape tape-green -top-3 left-1/2 -translate-x-1/2 -rotate-2" />
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={project.cover.width}
                    height={project.cover.height}
                    preload
                    loading="eager"
                    sizes="(min-width: 640px) 400px, 88vw"
                    className="h-auto max-h-[34rem] w-auto max-w-full rounded-[1.1rem] object-contain"
                  />
                </TiltFrame>
              </ViewTransition>
            </div>
          </div>
        </div>

        <div className="shell mt-20 sm:mt-28">
          <p className="reveal max-w-4xl font-display text-[clamp(1.45rem,2.5vw,2.25rem)] font-medium leading-[1.32] text-ink/90">
            {project.intro}
          </p>
        </div>

        <CaseStudySections sections={project.sections} />

        <section className="shell mt-24 sm:mt-32">
          <div className="reveal border-b pb-5">
            <p className="eyebrow text-accent">{copy.caseStudy.outcomeKicker}</p>
          </div>
          <h2 className="display-section reveal mt-9 max-w-3xl text-balance">
            {copy.caseStudy.outcomeHeading}
          </h2>
          <div className="reveal mt-11 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {project.outcome.map((stat, index) => (
              <div
                key={stat.label}
                className={`rounded-[1.5rem] border border-ink/15 bg-paper px-5 py-6 shadow-[0_22px_44px_-34px_rgba(42,42,36,0.5)] sm:px-6 sm:py-7 ${
                  index % 2 === 0 ? "-rotate-[0.7deg]" : "rotate-[0.7deg]"
                }`}
              >
                <p className="font-display text-5xl font-bold leading-none tracking-tight text-[color:var(--project-accent)] sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-4 max-w-[19ch] text-sm leading-relaxed text-ink/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="shell mt-24 sm:mt-32">
          <div className="reveal border-b pb-5">
            <p className="eyebrow text-accent">{copy.caseStudy.galleryKicker}</p>
          </div>
          <div className="reveal mt-10 grid gap-6 sm:grid-cols-12 sm:gap-8">
            {project.gallery.map((image, index) => (
              <figure
                key={`${image.src}-${index}`}
                className={`relative rounded-[1.6rem] border border-ink/15 bg-paper p-2.5 shadow-[0_26px_54px_-36px_rgba(42,42,36,0.55)] ${gallerySpans[index % gallerySpans.length]}`}
              >
                <span
                  aria-hidden
                  className={`tape ${index % 2 === 0 ? "-rotate-3" : "rotate-3"} -top-3 ${
                    index % 2 === 0 ? "left-6 tape-sky" : "right-6"
                  }`}
                />
                <TiltFrame max={1.6} className="overflow-hidden rounded-[1.1rem]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                </TiltFrame>
              </figure>
            ))}
          </div>
        </section>

        <div className="shell mt-24 sm:mt-32">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group block rounded-[2rem] border border-ink/15 bg-paper px-7 py-12 shadow-[0_30px_64px_-44px_rgba(42,42,36,0.55)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#fdfaf2] sm:px-12 sm:py-16"
          >
            <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-smoke">{copy.caseStudy.next}</p>
                <p className="display-project mt-3 transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {nextProject.title}
                </p>
                <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink/70 sm:text-base">
                  {nextProject.tagline}
                </p>
              </div>
              <span
                aria-hidden
                className="font-display text-6xl font-bold text-accent transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-7xl"
              >
                →
              </span>
            </div>
          </Link>
        </div>
      </article>
    </main>
  );
}
