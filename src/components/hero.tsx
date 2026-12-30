"use client";

import { copy } from "@/content/copy";
import { useLang } from "@/lib/i18n";
import { InkField } from "./ink-field";

export function Hero() {
  const { lang, t } = useLang();
  const lines = copy.hero.headline[lang];

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      <InkField className="absolute inset-0 -z-10 h-full w-full bg-bg" />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(120%_90%_at_70%_20%,#1c1714_0%,#0c0b0a_60%)]"
      />

      <div className="shell relative flex flex-1 flex-col pt-28 sm:pt-32">
        <p
          className="eyebrow rise-line text-ink/70"
          style={{ animationDelay: "80ms" }}
        >
          {t(copy.hero.eyebrow)}
        </p>

        <div className="flex flex-1 flex-col justify-center py-14 sm:py-16">
          <h1 className="display-hero max-w-[13ch] text-ink">
            {lines.map((line, index) => (
              <span key={index} className="rise-mask">
                <span
                  className="rise-line"
                  style={{ animationDelay: `${180 + index * 110}ms` }}
                >
                  {line.italic ? <em>{line.text}</em> : line.text}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="max-w-xl text-pretty text-base leading-relaxed text-ink/75 sm:text-lg md:col-span-7">
              {t(copy.hero.sub)}
            </p>

            <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-bg"
              >
                {t(copy.hero.ctaWork)}
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 border border-ink/25 px-6 py-3.5 text-sm text-ink transition-colors duration-300 hover:border-ink hover:bg-ink/5"
              >
                {t(copy.hero.ctaContact)}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t py-5">
          <p className="eyebrow flex items-center gap-2.5 text-ink/60">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-accent opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {t(copy.hero.status)}
          </p>
          <p className="eyebrow flex items-center gap-2 text-ink/50">
            <span>{t(copy.hero.location)}</span>
            <span aria-hidden>·</span>
            <span>{t(copy.hero.scroll)} ↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
