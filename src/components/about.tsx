import { StudioScene } from "@/components/art/scenes";
import { copy } from "@/content/copy";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-20">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-5">
          <p className="eyebrow text-accent">{copy.about.kicker}</p>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="reveal lg:col-span-6">
            <figure className="relative -rotate-[0.9deg] rounded-[2rem] border border-ink/15 bg-paper p-2.5 shadow-[0_34px_66px_-40px_rgba(42,42,36,0.55)] sm:p-3.5">
              <span aria-hidden className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" />
              <div className="aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-[#efe4cf]">
                <StudioScene className="h-full w-full" />
              </div>
            </figure>
            <p className="mt-3 text-center font-hand text-sm text-ink/60">{copy.about.caption}</p>
          </div>

          <div className="lg:col-span-6">
            <h2 className="display-section reveal max-w-[15ch] text-balance">{copy.about.heading}</h2>
            <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
              {copy.about.body}
            </p>
            <ul className="reveal mt-7 flex flex-wrap gap-2">
              {copy.about.chips.map((chip, index) => (
                <li
                  key={chip}
                  className={`rounded-full border border-ink/15 bg-paper px-4 py-2 font-hand text-base text-ink/75 shadow-[0_14px_28px_-24px_rgba(42,42,36,0.5)] ${
                    index % 2 === 0 ? "-rotate-[0.8deg]" : "rotate-[0.8deg]"
                  }`}
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
