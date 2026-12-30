import { copy } from "@/content/copy";

export function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-6">
          <p className="eyebrow text-smoke">{copy.toolkit.kicker}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <h2 className="display-section reveal max-w-[11ch] text-balance lg:col-span-5">
            {copy.toolkit.heading}
          </h2>

          <div className="reveal lg:col-span-7">
            {copy.toolkit.groups.map((group, index) => (
              <div
                key={group.name}
                className="grid grid-cols-[6.5rem_1fr] items-start gap-4 border-b py-6 first:border-t sm:grid-cols-[11rem_1fr] sm:gap-8"
              >
                <div className="flex items-baseline gap-3">
                  <span className="eyebrow text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="eyebrow text-ink/75">{group.name}</span>
                </div>
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-[0.9375rem] text-ink/85 sm:text-base">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
