import { StudioScene } from "@/components/art/scenes";
import { copy } from "@/content/copy";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-5">
          <p className="eyebrow text-accent">{copy.about.kicker}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <figure className="relative -rotate-[1.2deg] rounded-[1.8rem] border border-ink/15 bg-paper p-2.5 shadow-[0_32px_64px_-38px_rgba(42,42,36,0.55)]">
              <span aria-hidden className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" />
              <div className="aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[#efe4cf]">
                <StudioScene className="h-full w-full" />
              </div>
            </figure>
            <p className="mt-4 text-center font-hand text-sm text-ink/60">
              {copy.about.caption}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h2 className="display-section reveal max-w-[16ch] text-balance">
              {copy.about.heading}
            </h2>
            <div className="reveal mt-7 max-w-2xl space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg">
              {copy.about.body.map((paragraph) => (
                <p key={paragraph} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="reveal mt-10 grid gap-4 sm:grid-cols-2">
              {copy.about.facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={`rounded-[1.25rem] border border-ink/15 bg-paper px-5 py-4 shadow-[0_18px_36px_-30px_rgba(42,42,36,0.5)] ${
                    index % 2 === 0 ? "rotate-[0.5deg]" : "-rotate-[0.5deg]"
                  }`}
                >
                  <dt className="eyebrow text-smoke">{fact.label}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink/85">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
