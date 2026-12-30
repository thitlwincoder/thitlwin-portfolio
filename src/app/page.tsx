import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { SelectedWork } from "@/components/selected-work";
import { Toolkit } from "@/components/toolkit";
import { site } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Software developer",
  address: { "@type": "PostalAddress", addressCountry: "MM" },
  sameAs: [site.github],
  knowsAbout: [
    "Mobile development",
    "On-device machine learning",
    "Full-stack engineering",
    "Burmese typography",
  ],
};

export default function Home() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <Marquee />
      <SelectedWork />
      <About />
      <Toolkit />
      <Contact />
    </main>
  );
}
