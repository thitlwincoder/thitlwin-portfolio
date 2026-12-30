import { copy } from "@/content/copy";
import { HeroArt } from "./hero-art";

/** Full-viewport painted landscape. Copy sits low so the vista leads. */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <HeroArt />

      <div className="shell relative pb-28 pt-28 text-[#f4f7f4] sm:pb-32">
        <p className="rise-line text-sm font-medium tracking-wide text-[#f4f7f4]" style={{ animationDelay: "80ms" }}>
          {copy.hero.eyebrow}
        </p>

        <h1 className="hero-title mt-4 text-[#f4f7f4]">
          {copy.hero.headline.map((line, index) => (
            <span key={line.text} className="rise-mask">
              <span className="rise-line" style={{ animationDelay: `${180 + index * 100}ms` }}>
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center bg-[#f4f7f4] px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-sun"
          >
            {copy.hero.ctaWork}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center border border-[#f4f7f4]/55 px-5 py-2.5 text-sm font-medium text-[#f4f7f4] transition-colors duration-300 hover:border-[#f4f7f4] hover:bg-[#f4f7f4]/10"
          >
            {copy.hero.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}
