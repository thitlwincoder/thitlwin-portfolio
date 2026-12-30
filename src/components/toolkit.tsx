import { copy } from "@/content/copy";

export function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-24 bg-paper py-16 sm:py-24">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <h2 className="display-section max-w-[11ch] text-balance lg:col-span-4">{copy.toolkit.heading}</h2>
        <p className="max-w-3xl text-lg leading-relaxed text-ink/80 lg:col-span-8">{copy.toolkit.tools.join("  ·  ")}</p>
      </div>
    </section>
  );
}
