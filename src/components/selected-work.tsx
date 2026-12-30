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

/** Two cinematic stills. Details live in the case studies. */
export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-24 bg-bg py-16 sm:py-24">
      <div className="shell">
        <h2 className="display-section text-balance">{copy.work.hint}</h2>

        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24">
          {projects.map((project) => {
            const Scene = sceneBySlug[project.slug];
            return (
              <article key={project.slug}>
                <Link href={`/work/${project.slug}`} className="group block">
                  <div className="relative aspect-[16/9] overflow-hidden bg-meadow">
                    <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
                      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                        {Scene ? (
                          <Scene className="h-full w-full" />
                        ) : (
                          <Image
                            src={project.cover.src}
                            alt={project.cover.alt}
                            width={project.cover.width}
                            height={project.cover.height}
                            sizes="100vw"
                            className="h-full w-full object-cover object-top"
                          />
                        )}
                      </div>
                    </ViewTransition>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] sm:text-4xl">
                        <span>{project.title}</span>
                        {project.titleAlt ? (
                          <span className="font-sans text-lg font-medium tracking-normal text-smoke sm:text-xl">
                            {project.titleAlt}
                          </span>
                        ) : null}
                      </h3>
                      <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/75">{project.tagline}</p>
                    </div>
                    <span className="text-sm font-semibold text-accent transition-colors group-hover:text-ink">
                      {copy.work.viewCase}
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
