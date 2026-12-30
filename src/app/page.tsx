import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { SelectedWork } from "@/components/selected-work";
import { Toolkit } from "@/components/toolkit";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Marquee />
      <SelectedWork />
      <About />
      <Toolkit />
      <Contact />
    </main>
  );
}
