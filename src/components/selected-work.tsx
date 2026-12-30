"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ViewTransition, type ComponentType } from "react";
import { ReadingHillScene, StudyDeskScene } from "@/components/art/scenes";
import { SceneWeather } from "@/components/scene-weather";
import { copy } from "@/content/copy";
import { projects } from "@/content/projects";

const sceneBySlug: Record<string, ComponentType<{ className?: string }>> = {
  "thitkhet-reader": ReadingHillScene,
  momiyuri: StudyDeskScene,
};

/** Compact illustrated rows: a small summer still beside each project. */
export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-24 bg-bg py-16 sm:py-24">
      <div className="shell">
        <h2 className="display-section text-balance">{copy.work.hint}</h2>

        <div className="mt-8 border-t sm:mt-10">
          {projects.map((project) => {
            const Scene = sceneBySlug[project.slug];
            return (
              <article key={project.slug} className="border-b">
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid grid-cols-[minmax(0,1fr)_5.75rem] items-center gap-x-4 gap-y-3 py-6 sm:grid-cols-12 sm:gap-x-8 sm:py-8"
                >
                  <div className="sm:col-span-8 lg:col-span-9">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">
                        {project.title}
                      </h3>
                      {project.titleAlt ? (
                        <span className="font-sans text-base font-medium tracking-normal text-smoke sm:text-lg">
                          {project.titleAlt}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-ink/75 sm:text-base">
                      {project.tagline}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-ink">
                      {copy.work.viewCase}
                      <span
                        aria-hidden
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </div>

                  <div className="relative aspect-[3/2] overflow-hidden bg-meadow sm:col-span-4 lg:col-span-3">
                    <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
                      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                        {Scene ? (
                          <Scene className="h-full w-full" />
                        ) : (
                          <Image
                            src={asset(project.cover.src)}
                            alt={project.cover.alt}
                            width={project.cover.width}
                            height={project.cover.height}
                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 96px"
                            className="h-full w-full object-cover object-top"
                          />
                        )}
                      </div>
                    </ViewTransition>
                    <SceneWeather mode="pollen" className="absolute inset-0 z-[2] h-full w-full" />
                    <div className="art-grain" />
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
