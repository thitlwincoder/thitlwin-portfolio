"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectSection } from "@/content/projects";

/**
 * Case study body: text scrolls on the right, while a sticky painted plate on the
 * left crossfades to the image of whichever section is in the reading band.
 */
export function CaseStudySections({ sections }: { sections: ProjectSection[] }) {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number(entry.target.getAttribute("data-index"));
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    for (const el of itemRefs.current) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="shell mt-24 sm:mt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-28">
            <div className="relative -rotate-[1.1deg] rounded-[1.8rem] border border-ink/15 bg-paper p-2.5 shadow-[0_32px_64px_-38px_rgba(42,42,36,0.55)]">
              <span aria-hidden className="tape tape-sky -top-3 left-8 -rotate-3" />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-[#efe4cf]">
                {sections.map((section, index) => (
                  <Image
                    key={section.id}
                    src={section.image.src}
                    alt={section.image.alt}
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className={`object-cover object-top transition-all duration-700 ease-out ${
                      index === active ? "scale-100 opacity-100" : "scale-[1.025] opacity-0"
                    }`}
                  />
                ))}
                <span className="eyebrow absolute bottom-4 left-4 rounded-full border border-ink/10 bg-paper/90 px-3.5 py-1.5 text-ink/80 backdrop-blur-sm">
                  Page {pad(active + 1)} / {pad(sections.length)}
                </span>
              </div>
            </div>
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-[var(--project-accent)] transition-[width] duration-700 ease-out"
                style={{ width: `${((active + 1) / sections.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sections.map((section, index) => (
            <div
              key={section.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              data-index={index}
              className="border-b py-12 first:pt-0 last:border-b-0 lg:min-h-[68vh] lg:py-20 lg:first:pt-6"
            >
              <p className="eyebrow text-[color:var(--project-accent)]">{section.kicker}</p>
              <h2 className="display-section mt-4 text-balance">{section.title}</h2>
              <div className="mt-7 space-y-5 text-[0.9375rem] leading-relaxed text-ink/80 sm:text-lg">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="max-w-2xl text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="relative mt-9 rotate-[0.8deg] rounded-[1.5rem] border border-ink/15 bg-paper p-2.5 shadow-[0_24px_48px_-34px_rgba(42,42,36,0.5)] lg:hidden">
                <span aria-hidden className="tape -top-3 right-6 rotate-3" />
                <Image
                  src={section.image.src}
                  alt={section.image.alt}
                  width={section.image.width}
                  height={section.image.height}
                  sizes="(min-width: 640px) 640px, 100vw"
                  className="h-auto w-full rounded-[1rem]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
