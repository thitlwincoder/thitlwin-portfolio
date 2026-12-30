import type { CSSProperties } from "react";
import { copy } from "@/content/copy";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-6">
          <p className="eyebrow text-smoke">{copy.about.kicker}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-7">
            <h2 className="display-section max-w-[16ch] text-balance">{copy.about.heading}</h2>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              {copy.about.body.map((paragraph) => (
                <p key={paragraph} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="reveal lg:col-span-5 lg:pt-1" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
            <dl className="border-t">
              {copy.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[6.5rem_1fr] gap-4 border-b py-4 sm:grid-cols-[8.5rem_1fr]"
                >
                  <dt className="eyebrow pt-1 text-smoke">{fact.label}</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-ink/85">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
