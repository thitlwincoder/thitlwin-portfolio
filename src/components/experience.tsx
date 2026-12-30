import { copy } from "@/content/copy";
import { education, experience, openSource } from "@/content/resume";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-6">
          <p className="eyebrow text-smoke">{copy.experience.kicker}</p>
        </div>

        <h2 className="display-section reveal mt-12 max-w-[16ch] text-balance">
          {copy.experience.heading}
        </h2>

        <ol className="mt-14">
          {experience.map((role) => (
            <li
              key={role.company}
              className="reveal grid gap-5 border-t py-10 lg:grid-cols-12 lg:gap-8 lg:py-12"
            >
              <div className="lg:col-span-3">
                <p className="eyebrow text-accent">{role.period}</p>
                <p className="eyebrow mt-2 text-smoke">{role.location}</p>
              </div>

              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                  <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                    {role.company}
                  </h3>
                  <p className="text-sm text-ink/60 sm:text-base">{role.product}</p>
                </div>

                <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink/75"
                    >
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                      <span className="text-pretty">{highlight}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${role.company} focus`}>
                  {role.tags.map((tag) => (
                    <li key={tag} className="eyebrow border border-ink/15 px-2.5 py-1 text-ink/55">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-7">
            <p className="eyebrow text-smoke">{copy.experience.openSource}</p>
            <ul className="mt-5 border-t">
              {openSource.map((pkg) => (
                <li
                  key={pkg.name}
                  className="flex flex-col gap-1 border-b py-3.5 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="w-36 shrink-0 font-mono text-sm text-ink">{pkg.name}</span>
                  <span className="text-sm leading-relaxed text-ink/65">{pkg.description}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal lg:col-span-5">
            <p className="eyebrow text-smoke">{copy.experience.education}</p>
            <div className="mt-5 border-t pt-6">
              <p className="font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">{education.school}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{education.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
