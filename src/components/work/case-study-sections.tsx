"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectSection } from "@/content/projects";

/**
 * Case study body: text scrolls on the right, while a sticky visual on the left
 * crossfades to the image of whichever section is in the reading band.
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
            <div className="relative aspect-[4/5] w-full overflow-hidden border bg-[#141210]">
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
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-12"
              >
                <span className="eyebrow text-ink/85">
                  {pad(active + 1)} / {pad(sections.length)}
                </span>
              </div>
            </div>
            <div className="mt-3 h-px w-full bg-ink/10">
              <div
                className="h-full bg-[var(--project-accent)] transition-[width] duration-700 ease-out"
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
              className="border-b py-12 first:pt-0 last:border-b-0 lg:min-h-[78vh] lg:py-20 lg:first:pt-6"
            >
              <p className="eyebrow text-[color:var(--project-accent)]">{section.kicker}</p>
              <h2 className="display-section mt-5 text-balance">{section.title}</h2>
              <div className="mt-7 space-y-5 text-[0.9375rem] leading-relaxed text-ink/75 sm:text-lg">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="max-w-2xl text-pretty">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-9 overflow-hidden border bg-[#141210] lg:hidden">
                <Image
                  src={section.image.src}
                  alt={section.image.alt}
                  width={section.image.width}
                  height={section.image.height}
                  sizes="(min-width: 640px) 640px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
