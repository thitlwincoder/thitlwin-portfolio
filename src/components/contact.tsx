"use client";

import { useEffect, useRef, useState } from "react";
import { DuskScene } from "@/components/art/scenes";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

type CopyState = "idle" | "copied" | "failed";

export function Contact() {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  };

  const label =
    state === "copied" ? copy.contact.copied : state === "failed" ? copy.contact.copyFailed : copy.contact.copyEmail;

  return (
    <section id="contact" className="relative isolate min-h-[70svh] scroll-mt-24 overflow-hidden text-paper">
      <div aria-hidden className="absolute inset-0 -z-10">
        <DuskScene className="h-full w-full" />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(100deg, rgba(19,28,54,0.92) 0%, rgba(25,35,64,0.72) 48%, rgba(31,42,68,0.28) 100%)",
        }}
      />

      <div className="shell relative flex min-h-[70svh] flex-col justify-end py-16 sm:py-24">
        <h2 className="display-section text-paper">{copy.contact.heading}</h2>

        <div className="mt-8">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex max-w-full flex-wrap items-baseline gap-x-4 gap-y-1 break-words font-display text-[clamp(1.45rem,4.4vw,3.4rem)] font-semibold leading-tight tracking-tight text-paper transition-colors duration-300 hover:text-sun"
          >
            {site.email}
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              type="button"
              onClick={copyEmail}
              className="border border-paper/35 px-5 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:border-sun hover:text-sun"
            >
              <span aria-live="polite">{label}</span>
            </button>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="hairline-link py-3 text-sm text-paper/80 transition-colors duration-300 hover:text-paper"
            >
              GitHub
            </a>
            <a href={`tel:${site.phone}`} className="hairline-link py-3 text-sm text-paper/80 transition-colors duration-300 hover:text-paper">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
