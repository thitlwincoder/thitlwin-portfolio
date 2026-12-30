import { copy } from "@/content/copy";
import { HeroArt } from "./hero-art";

function LeafMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
      <path d="M4 19 C5 9 11 4 20 4 C20 13 15 19 5 19 Z" fill="currentColor" />
      <path
        d="M5 19 C8 14 12 10 17 7"
        stroke="#f6efe0"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hero copy is intentionally short: a label, three headline lines and two links,
 * tucked into the bottom-left so the 3D countryside stays the focus.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-bg">
      <HeroArt />

      <div className="shell relative pb-9 pt-28 sm:pb-12">
        <p
          className="eyebrow rise-line inline-flex items-center gap-2 text-ink/75"
          style={{ animationDelay: "80ms" }}
        >
          <LeafMark />
          {copy.hero.eyebrow}
        </p>

        <h1 className="hero-title mt-3 text-ink sm:mt-4">
          {copy.hero.headline.map((line, index) => (
            <span key={line.text} className="rise-mask">
              <span
                className={`rise-line ${line.accent ? "text-accent" : ""}`}
                style={{ animationDelay: `${180 + index * 100}ms` }}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper shadow-[0_14px_30px_-18px_rgba(42,42,36,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
          >
            {copy.hero.ctaWork}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper/70 px-5 py-2.5 text-sm text-ink backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-paper"
          >
            {copy.hero.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}
