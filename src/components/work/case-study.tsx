"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { copy } from "@/content/copy";
import type { Project } from "@/content/projects";
import { CaseStudySections } from "./case-study-sections";

const gallerySpans = ["sm:col-span-7", "sm:col-span-5", "sm:col-span-5", "sm:col-span-7"];

export function CaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  return (
    <main id="main" className="bg-bg pt-28 sm:pt-32">
      <article style={{ "--project-accent": project.accent } as CSSProperties}>
        <div className="shell">
          <Link
            href="/#work"
            className="text-sm font-medium text-ink/70 transition-colors duration-300 hover:text-ink"
          >
            {copy.caseStudy.back}
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm text-[color:var(--project-accent)]">
                {project.year}
              </p>
              <h1 className="display-hero mt-4 text-balance">{project.title}</h1>
              <p className="mt-6 max-w-2xl font-display text-2xl font-medium leading-snug text-ink/85 sm:text-3xl">
                {project.tagline}
              </p>
            </div>

            <div className="w-full lg:col-span-5 lg:justify-self-end">
              <dl className="grid max-w-md grid-cols-2 gap-x-6 gap-y-5 border border-ink/10 bg-paper p-6 sm:p-7 lg:ml-auto">
                <div>
                  <dt className="text-sm text-smoke">{copy.caseStudy.year}</dt>
                  <dd className="mt-1 text-sm text-ink/85">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-sm text-smoke">{copy.caseStudy.role}</dt>
                  <dd className="mt-1 text-sm text-ink/85">{project.role}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-sm text-smoke">{copy.caseStudy.stack}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink/80">{project.stack.join(" · ")}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-sm text-smoke">{copy.caseStudy.live}</dt>
                  <dd className="mt-1.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hairline-link text-sm text-ink transition-colors duration-300 hover:text-[color:var(--project-accent)]"
                    >
                      {project.liveLabel}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="shell mt-14 sm:mt-20">
          <div className="relative overflow-hidden bg-paper">
            <div className="relative flex justify-center px-5 py-10 sm:px-12 sm:py-16">
              <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
                <Image
                  src={asset(project.cover.src)}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  preload
                  loading="eager"
                  sizes="(min-width: 640px) 400px, 88vw"
                  className="h-auto max-h-[34rem] w-auto max-w-full object-contain"
                />
              </ViewTransition>
            </div>
          </div>
        </div>

        <div className="shell mt-20 sm:mt-28">
          <p className="max-w-4xl font-display text-[clamp(1.45rem,2.5vw,2.25rem)] font-medium leading-[1.32] text-ink/90">
            {project.intro}
          </p>
        </div>

        <CaseStudySections sections={project.sections} />

        <section className="shell mt-24 sm:mt-32">
          <h2 className="display-section max-w-3xl text-balance">{copy.caseStudy.outcomeHeading}</h2>
          <div className="mt-11 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {project.outcome.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-5xl font-semibold leading-none tracking-tight text-[color:var(--project-accent)] sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-4 max-w-[19ch] text-sm leading-relaxed text-ink/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="shell mt-24 sm:mt-32">
          <h2 className="display-section">{copy.caseStudy.galleryKicker}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-12 sm:gap-8">
            {project.gallery.map((image, index) => (
              <figure key={`${image.src}-${index}`} className={gallerySpans[index % gallerySpans.length]}>
                <Image
                  src={asset(image.src)}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </figure>
            ))}
          </div>
        </section>

        <div className="shell mt-24 pb-20 sm:mt-32">
          <Link href={`/work/${nextProject.slug}`} className="group block border-t border-ink/10 py-12">
            <p className="text-sm text-smoke">{copy.caseStudy.next}</p>
            <p className="display-project mt-3 transition-transform duration-500 ease-out group-hover:translate-x-2">
              {nextProject.title}
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">{nextProject.tagline}</p>
          </Link>
        </div>
      </article>
    </main>
  );
}
