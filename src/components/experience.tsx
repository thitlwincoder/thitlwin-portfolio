import { copy } from "@/content/copy";
import { education, experience, openSource } from "@/content/resume";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-5">
          <p className="eyebrow text-accent">{copy.experience.kicker}</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display-section reveal max-w-[15ch] text-balance lg:col-span-7">
            {copy.experience.heading}
          </h2>
          <p className="reveal hidden font-hand text-base text-ink/60 lg:col-span-5 lg:block lg:text-right">
            {copy.experience.note}
          </p>
        </div>

        <ol className="mt-12 space-y-8">
          {experience.map((role, index) => (
            <li key={role.company} className="reveal">
              <article
                className={`relative rounded-[1.8rem] border border-ink/15 bg-paper p-6 shadow-[0_28px_58px_-40px_rgba(42,42,36,0.55)] sm:p-8 lg:p-10 ${
                  index % 2 === 0 ? "-rotate-[0.4deg]" : "rotate-[0.4deg]"
                }`}
              >
                <span
                  aria-hidden
                  className={`tape -top-3 ${
                    index % 2 === 0 ? "left-8 -rotate-3 tape-sky" : "right-8 rotate-3"
                  }`}
                />
                <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-3">
                    <span className="eyebrow inline-block rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-accent">
                      {role.period}
                    </span>
                    <p className="eyebrow mt-3 text-smoke">{role.location}</p>
                    <p className="mt-2 font-hand text-sm text-ink/45">
                      No. {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                      <h3 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                        {role.company}
                      </h3>
                      <p className="text-sm text-ink/65 sm:text-base">{role.product}</p>
                    </div>

                    <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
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

                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${role.company} focus`}>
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
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="reveal relative rounded-[1.8rem] border border-ink/15 bg-paper p-6 shadow-[0_28px_58px_-40px_rgba(42,42,36,0.55)] sm:p-8 lg:col-span-7">
            <span aria-hidden className="tape tape-green -top-3 left-8 -rotate-3" />
            <p className="eyebrow text-accent">{copy.experience.openSource}</p>
            <ul className="mt-4">
              {openSource.map((pkg) => (
                <li
                  key={pkg.name}
                  className="flex flex-col gap-1 border-b border-dashed border-ink/15 py-3.5 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-5"
                >
                  <span className="w-32 shrink-0 font-mono text-base font-semibold text-ink">
                    {pkg.name}
                  </span>
                  <span className="text-sm leading-relaxed text-ink/70">{pkg.description}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal relative rotate-[0.6deg] self-start rounded-[1.8rem] border border-ink/15 bg-paper p-6 shadow-[0_28px_58px_-40px_rgba(42,42,36,0.55)] sm:p-8 lg:col-span-5">
            <span aria-hidden className="tape -top-3 right-8 rotate-2" />
            <p className="eyebrow text-accent">{copy.experience.education}</p>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              {education.school}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{education.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
