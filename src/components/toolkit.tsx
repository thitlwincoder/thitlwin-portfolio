import { copy } from "@/content/copy";

const tones = [
  "border-[#c9d9bc] bg-[#e2ecd9]",
  "border-[#c2d9e6] bg-[#dceaf3]",
  "border-[#eccfb6] bg-[#f8e5d4]",
  "border-[#e8ddb8] bg-[#f6efd6]",
];

export function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-24 py-14 sm:py-20">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-5">
          <p className="eyebrow text-accent">{copy.toolkit.kicker}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <h2 className="display-section reveal max-w-[11ch] text-balance lg:col-span-4">
            {copy.toolkit.heading}
          </h2>

          <ul className="reveal flex flex-wrap gap-2.5 sm:gap-3 lg:col-span-8">
            {copy.toolkit.tools.map((tool, index) => (
              <li
                key={tool}
                className={`rounded-full border px-4 py-2 text-sm font-medium text-ink/85 shadow-[0_12px_22px_-18px_rgba(42,42,36,0.55)] transition-transform duration-300 hover:-translate-y-0.5 sm:text-base ${
                  tones[index % tones.length]
                } ${
                  index % 3 === 0
                    ? "-rotate-[1.6deg]"
                    : index % 3 === 1
                      ? "rotate-[1.2deg]"
                      : "rotate-[-0.6deg]"
                }`}
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
