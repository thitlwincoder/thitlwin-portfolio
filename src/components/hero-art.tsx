import { HeroScene } from "@/components/art/scenes";
import { HeroPaint } from "@/components/hero-paint";
import { SceneWeather } from "@/components/scene-weather";

/**
 * Full-bleed summer hero: SVG poster underneath, lazily painted canvas on top.
 * GSAP (in `Hero`) drives the entrance, pointer parallax, scroll pull-back and
 * the overlay motion; the wash keeps the copy readable.
 */
export function HeroArt() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#5ea3d6]">
      <div className="hero-scene absolute -inset-5" style={{ transform: "scale(1.045)", willChange: "transform" }}>
        <HeroScene className="h-full w-full" />
        <HeroPaint />
      </div>

      <SceneWeather mode="pollen" className="absolute inset-0 z-[2] h-full w-full" />
      <div className="art-grain z-[3]" />

      {/* Legibility wash: forest shade rising from the ground, where the copy sits. */}
      <div
        className="absolute inset-0 z-[4] md:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(13,26,20,0.95) 0%, rgba(13,26,20,0.82) 32%, rgba(13,26,20,0.55) 54%, rgba(13,26,20,0.18) 76%, rgba(13,26,20,0) 92%)",
        }}
      />
      <div
        className="absolute inset-0 z-[4] hidden md:block"
        style={{
          background:
            "radial-gradient(115% 125% at 0% 100%, rgba(13,26,20,0.94) 0%, rgba(13,26,20,0.9) 24%, rgba(13,26,20,0.74) 44%, rgba(13,26,20,0.32) 64%, rgba(13,26,20,0) 80%)",
        }}
      />
    </div>
  );
}
