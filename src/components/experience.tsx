"use client";

import { useState } from "react";
import { JOURNEY_STOPS, JourneyRoadScene } from "@/components/art/scenes";
import { copy } from "@/content/copy";
import { education, experience, openSource } from "@/content/resume";

const journey = [...experience].reverse();

/** The road so far: six stops on a painted map; tap one to open its postcard. */
export function Experience() {
  const [active, setActive] = useState(journey.length - 1);
  const role = journey[active];

  return (
    <section id="experience" className="scroll-mt-24 py-14 sm:py-20">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-5">
          <p className="eyebrow text-accent">{copy.experience.kicker}</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display-section reveal max-w-[15ch] text-balance">
            {copy.experience.heading}
          </h2>
          <p className="reveal hidden font-hand text-base text-ink/60 lg:block">
            {copy.experience.note}
          </p>
        </div>

        <div className="reveal relative mt-8 rounded-[2rem] border border-ink/15 bg-paper p-2 shadow-[0_34px_66px_-40px_rgba(42,42,36,0.55)] sm:p-3">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.5rem] bg-[#e9eee0]">
            <JourneyRoadScene className="absolute inset-0 h-full w-full" />

            {journey.map((stop, index) => (
              <button
                key={stop.company}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`${stop.company} — ${stop.period}`}
                aria-pressed={index === active}
                className="group absolute z-10 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full sm:size-10"
                style={{
                  left: `${(JOURNEY_STOPS[index].x / 1600) * 100}%`,
                  top: `${(JOURNEY_STOPS[index].y / 900) * 100}%`,
                }}
              >
                <span
                  className={`flex size-full items-center justify-center rounded-full border font-display text-sm font-bold shadow-[0_8px_16px_-8px_rgba(42,42,36,0.65)] transition-all duration-300 ${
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
        </div>

        {/* Stop selector */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
          {journey.map((stop, index) => (
            <button
              key={stop.company}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              className={`shrink-0 rounded-full border px-4 py-2 text-left transition-all duration-300 ${
                index === active
                  ? "border-accent bg-accent/10"
                  : "border-ink/15 bg-paper/60 hover:border-ink/35"
              }`}
            >
              <span className="block font-display text-sm font-semibold leading-tight">
                {stop.company}
              </span>
              <span className="block font-hand text-sm leading-tight text-ink/55">
                {stop.period}
              </span>
            </button>
          ))}
        </div>

        {/* Postcard for the selected stop */}
        <article
          key={active}
          className="postcard-enter relative mt-6 rounded-[1.8rem] border border-ink/15 bg-paper p-6 shadow-[0_28px_58px_-40px_rgba(42,42,36,0.55)] sm:p-8"
          aria-live="polite"
        >
          <span aria-hidden className="tape tape-sky -top-3 left-8 -rotate-3" />
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="eyebrow text-accent">
                {role.period} · {role.location}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                {role.company}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{role.product}</p>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink/80"
                  >
                    <span
                      aria-hidden
                      className="mt-[0.55em] size-1.5 shrink-0 rotate-45 rounded-[1px] bg-accent"
                    />
                    <span className="text-pretty">{highlight}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${role.company} focus`}>
                {role.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink/15 bg-bg/60 px-3 py-1 font-hand text-sm text-ink/65"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Open source + education, kept to a line each */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="reveal lg:col-span-8">
            <p className="eyebrow text-ink/55">{copy.experience.openSource}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {openSource.map((pkg) => (
                <li
                  key={pkg.name}
                  className="rounded-full border border-ink/15 bg-paper/70 px-3.5 py-1.5 font-mono text-sm text-ink/80"
                >
                  {pkg.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal lg:col-span-4 lg:text-right">
            <p className="eyebrow text-ink/55">{copy.experience.education}</p>
            <p className="mt-2 font-display text-base font-semibold leading-snug sm:text-lg">
              {education.school}
            </p>
            <p className="font-hand text-sm text-ink/55">{education.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
