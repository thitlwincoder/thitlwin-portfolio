"use client";

import { useState } from "react";
import { JOURNEY_STOPS, JourneyRoadScene } from "@/components/art/scenes";
import { SceneWeather } from "@/components/scene-weather";
import { copy } from "@/content/copy";
import { education, experience, openSource } from "@/content/resume";

const journey = [...experience].reverse();

/** The road so far: six stops on a painted map; tap one to read the role. */
export function Experience() {
  const [active, setActive] = useState(journey.length - 1);
  const role = journey[active];

  return (
    <section id="experience" className="scroll-mt-24 bg-bg py-16 sm:py-24">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display-section max-w-[15ch] text-balance">{copy.experience.heading}</h2>
          <p className="hidden text-sm text-smoke lg:block">{copy.experience.note}</p>
        </div>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden bg-meadow">
          <JourneyRoadScene className="absolute inset-0 h-full w-full" />
          <SceneWeather mode="seeds" className="absolute inset-0 z-[2] h-full w-full" />
          <div className="art-grain" />

          {journey.map((stop, index) => (
            <button
              key={stop.company}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${stop.company} — ${stop.period}`}
              aria-pressed={index === active}
              className="group absolute z-10 hidden size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:flex sm:size-8 lg:size-10"
              style={{
                left: `${(JOURNEY_STOPS[index].x / 1600) * 100}%`,
                top: `${(JOURNEY_STOPS[index].y / 900) * 100}%`,
              }}
            >
              <span
                className={`flex size-full items-center justify-center border text-xs font-semibold transition-all duration-300 lg:text-sm ${
                  index === active
                    ? "scale-110 border-accent bg-accent text-paper"
                    : "border-ink/25 bg-paper text-ink group-hover:scale-105 group-hover:border-accent"
                }`}
              >
                {index + 1}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
          {journey.map((stop, index) => (
            <button
              key={stop.company}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              className={`shrink-0 border px-4 py-2 text-left transition-all duration-300 ${
                index === active ? "border-accent bg-accent/10" : "border-ink/15 bg-paper/70 hover:border-ink/35"
              }`}
            >
              <span className="block font-display text-sm font-semibold leading-tight">{stop.company}</span>
              <span className="block text-sm leading-tight text-smoke">{stop.period}</span>
            </button>
          ))}
        </div>

        <article key={active} className="detail-enter mt-6 border border-ink/10 bg-paper p-6 sm:p-8" aria-live="polite">
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="text-sm text-accent">
                {role.period} · {role.location}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {role.company}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{role.product}</p>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {role.highlights.map((highlight) => (
                  <li key={highlight} className="text-[0.9375rem] leading-relaxed text-ink/80">
                    {highlight}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-smoke">{role.tags.join(" · ")}</p>
            </div>
          </div>
        </article>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold text-smoke">{copy.experience.openSource}</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink/80">
              {openSource.map((pkg) => (
                <li key={pkg.name}>{pkg.name}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm font-semibold text-smoke">{copy.experience.education}</p>
            <p className="mt-2 font-display text-base font-semibold leading-snug sm:text-lg">{education.school}</p>
            <p className="text-sm text-smoke">{education.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
