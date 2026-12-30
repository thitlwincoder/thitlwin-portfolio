import { copy } from "@/content/copy";

const pillTones = [
  "border-[#c9d9bc] bg-[#e2ecd9]",
  "border-[#c2d9e6] bg-[#dceaf3]",
  "border-[#eccfb6] bg-[#f8e5d4]",
  "border-[#e8ddb8] bg-[#f6efd6]",
];

export function Toolkit() {
  const groups = copy.toolkit.groups;

  return (
    <section id="toolkit" className="scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <div className="reveal flex items-end justify-between border-b pb-5">
          <p className="eyebrow text-accent">{copy.toolkit.kicker}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <h2 className="display-section reveal max-w-[11ch] text-balance lg:col-span-5">
            {copy.toolkit.heading}
          </h2>

          <div className="reveal grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {groups.map((group, groupIndex) => (
              <div
                key={group.name}
                className={`relative rounded-[1.6rem] border border-ink/15 bg-paper p-5 shadow-[0_24px_46px_-36px_rgba(42,42,36,0.5)] sm:p-6 ${
                  groupIndex % 2 === 0 ? "rotate-[0.35deg]" : "-rotate-[0.35deg]"
                } ${groupIndex === groups.length - 1 && groups.length % 2 === 1 ? "sm:col-span-2" : ""}`}
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-hand text-sm text-accent">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="eyebrow text-ink/80">{group.name}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className={`rounded-full border px-3.5 py-1.5 text-sm text-ink/85 ${
                        pillTones[(groupIndex + itemIndex) % pillTones.length]
                      }`}
                    >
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
