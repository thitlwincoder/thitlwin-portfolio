import { HeroScene } from "@/components/art/scenes";
import { HeroPaint } from "@/components/hero-paint";
import { SceneWeather } from "@/components/scene-weather";

/**
 * Full-bleed summer hero: SVG poster underneath, layered canvases painted on
 * top (sky, drifting clouds, railway landscape, train + steam, grade). GSAP
 * drives the entrance, parallax, scroll pull-back, train pass and overlay
 * motion; the wash keeps the copy readable.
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
            "linear-gradient(to top, rgba(13,26,20,0.92) 0%, rgba(13,26,20,0.74) 30%, rgba(13,26,20,0.42) 52%, rgba(13,26,20,0.12) 74%, rgba(13,26,20,0) 90%)",
        }}
      />
      <div
        className="absolute inset-0 z-[4] hidden md:block"
        style={{
          background:
            "radial-gradient(88% 100% at 0% 100%, rgba(13,26,20,0.94) 0%, rgba(13,26,20,0.86) 26%, rgba(13,26,20,0.62) 46%, rgba(13,26,20,0.22) 66%, rgba(13,26,20,0) 80%)",
        }}
      />
    </div>
  );
}
