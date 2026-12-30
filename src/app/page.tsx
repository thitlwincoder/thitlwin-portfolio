import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { SelectedWork } from "@/components/selected-work";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Marquee />
      <SelectedWork />
    </main>
  );
}
