import { StudioScene } from "@/components/art/scenes";
import { SceneWeather } from "@/components/scene-weather";
import { copy } from "@/content/copy";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-paper py-16 sm:py-24">
      <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <figure className="lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-meadow">
            <StudioScene className="h-full w-full" />
            <SceneWeather mode="pollen" density={0.8} className="absolute inset-0 z-[2] h-full w-full" />
            <div className="art-grain" />
          </div>
          <figcaption className="mt-3 text-sm text-smoke">{copy.about.caption}</figcaption>
        </figure>

        <div className="lg:col-span-6">
          <h2 className="display-section max-w-[15ch] text-balance">{copy.about.heading}</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">{copy.about.body}</p>
          <p className="mt-7 text-sm leading-relaxed text-smoke">{copy.about.chips.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
