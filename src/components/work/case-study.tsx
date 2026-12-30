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
            className="eyebrow inline-flex items-center gap-2 text-smoke transition-colors duration-300 hover:text-ink"
          >
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            {copy.caseStudy.back}
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[color:var(--project-accent)]">
                {project.index} — {project.year}
              </p>
              <h1 className="display-hero mt-6 text-balance">{project.title}</h1>
              <p className="mt-6 max-w-2xl font-display text-xl font-medium leading-snug tracking-tight text-ink/80 sm:text-2xl">
                {project.tagline}
              </p>
            </div>

            <div className="w-full lg:col-span-5 lg:justify-self-end">
              <dl className="grid max-w-md grid-cols-2 gap-x-6 gap-y-6 border-t pt-6 lg:ml-auto">
                <div>
                  <dt className="eyebrow text-smoke">{copy.caseStudy.year}</dt>
                  <dd className="mt-1.5 text-sm text-ink/85">{project.year}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-smoke">{copy.caseStudy.role}</dt>
                  <dd className="mt-1.5 text-sm text-ink/85">{project.role}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="eyebrow text-smoke">{copy.caseStudy.stack}</dt>
                  <dd className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span key={item} className="eyebrow border border-ink/15 px-2.5 py-1 text-ink/60">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="eyebrow text-smoke">{copy.caseStudy.live}</dt>
                  <dd className="mt-2">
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

        <div className="shell mt-14 sm:mt-20">
          <div className="relative overflow-hidden border bg-[#12100f]">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `radial-gradient(70% 85% at 50% 42%, color-mix(in srgb, ${project.accent} 34%, transparent), transparent 72%)`,
              }}
            />
            <div className="relative flex justify-center px-6 py-10 sm:px-12 sm:py-16">
              <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
                <TiltFrame className="max-w-full overflow-hidden border border-ink/15 bg-[#141210] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)]">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={project.cover.width}
                    height={project.cover.height}
                    preload
                    loading="eager"
                    sizes="(min-width: 640px) 400px, 88vw"
                    className="h-auto max-h-[34rem] w-auto max-w-full object-contain"
                  />
                </TiltFrame>
              </ViewTransition>
            </div>
          </div>
        </div>

        <div className="shell mt-20 sm:mt-28">
          <p className="reveal max-w-4xl font-display text-[clamp(1.45rem,2.5vw,2.3rem)] font-medium leading-[1.25] tracking-[-0.02em] text-ink/90">
            {project.intro}
          </p>
        </div>

        <CaseStudySections sections={project.sections} />

        <section className="shell mt-24 sm:mt-32">
          <div className="border-b pb-6">
            <p className="eyebrow text-smoke">{copy.caseStudy.outcomeKicker}</p>
          </div>
          <h2 className="display-section mt-10 max-w-3xl text-balance">
            {copy.caseStudy.outcomeHeading}
          </h2>
          <div className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-4">
            {project.outcome.map((stat) => (
              <div key={stat.label} className="border-t pt-5">
                <p className="font-display text-6xl font-semibold leading-none tracking-tight text-[color:var(--project-accent)] sm:text-7xl">
                  {stat.value}
                </p>
                <p className="mt-4 max-w-[19ch] text-sm leading-relaxed text-ink/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="shell mt-24 sm:mt-32">
          <div className="border-b pb-6">
            <p className="eyebrow text-smoke">{copy.caseStudy.galleryKicker}</p>
          </div>
          <div className="reveal mt-10 grid gap-6 sm:grid-cols-12 sm:gap-8">
            {project.gallery.map((image, index) => (
              <figure
                key={`${image.src}-${index}`}
                className={`${gallerySpans[index % gallerySpans.length]} overflow-hidden border bg-[#141210]`}
              >
                <TiltFrame max={4}>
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

        <div className="mt-28 border-t sm:mt-36">
          <Link href={`/work/${nextProject.slug}`} className="group block py-16 transition-colors sm:py-24">
            <div className="shell flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-smoke">{copy.caseStudy.next}</p>
                <p className="display-project mt-4 transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {nextProject.title}
                </p>
                <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink/65 sm:text-base">
                  {nextProject.tagline}
                </p>
              </div>
              <span
                aria-hidden
                className="display-section text-ink/35 transition-all duration-500 ease-out group-hover:translate-x-3 group-hover:text-accent"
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
