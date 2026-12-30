import { copy } from "@/content/copy";
import { HeroArt } from "./hero-art";

function LeafMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
      <path
        d="M4 19 C5 9 11 4 20 4 C20 13 15 19 5 19 Z"
        fill="currentColor"
      />
      <path d="M5 19 C8 14 12 10 17 7" stroke="#f6efe0" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-bg">
      <HeroArt />

      <div className="shell relative flex flex-1 flex-col pt-28 sm:pt-32">
        <p
          className="eyebrow rise-line inline-flex items-center gap-2 text-ink/75"
          style={{ animationDelay: "80ms" }}
        >
          <LeafMark />
          {copy.hero.eyebrow}
        </p>

        <div className="flex flex-1 flex-col justify-center py-10 sm:py-12">
          <div className="max-w-5xl">
            <h1 className="display-hero text-ink">
              {copy.hero.headline.map((line, index) => (
                <span key={line.text} className="rise-mask">
                  <span
                    className={`rise-line ${line.accent ? "text-accent" : ""}`}
                    style={{ animationDelay: `${180 + index * 110}ms` }}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h1>

            <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-ink/80 sm:text-lg">
              {copy.hero.sub}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper shadow-[0_16px_34px_-18px_rgba(42,42,36,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
              >
                {copy.hero.ctaWork}
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 bg-paper/70 px-7 py-3.5 text-sm text-ink backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-paper"
              >
                {copy.hero.ctaContact}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 py-5">
          <p className="eyebrow flex items-center gap-2.5 text-ink/70">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-accent opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {copy.hero.status}
          </p>
          <p className="eyebrow flex items-center gap-2 text-ink/60">
            <span>{copy.hero.location}</span>
            <span aria-hidden>·</span>
            <span>{copy.hero.scroll} ↓</span>
          </p>
        </div>
      </div>
    </section>
  );
}
