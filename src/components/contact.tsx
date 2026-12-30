"use client";

import { useEffect, useRef, useState } from "react";
import { DuskScene } from "@/components/art/scenes";
import { WindField } from "@/components/wind-field";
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
    state === "copied"
      ? copy.contact.copied
      : state === "failed"
        ? copy.contact.copyFailed
        : copy.contact.copyEmail;

  return (
    <section id="contact" className="scroll-mt-24 py-20 pb-24 sm:py-28">
      <div className="shell">
        <div className="reveal relative isolate overflow-hidden rounded-[2.25rem] bg-dusk text-paper shadow-[0_44px_84px_-46px_rgba(31,42,68,0.75)] sm:rounded-[2.75rem]">
          <div aria-hidden className="absolute inset-0 -z-10">
            <DuskScene className="h-full w-full" />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(100deg, rgba(19,28,54,0.95) 0%, rgba(25,35,64,0.86) 42%, rgba(31,42,68,0.4) 76%, rgba(31,42,68,0.15) 100%)",
            }}
          />
          <WindField mode="fireflies" className="absolute inset-0 -z-10 h-full w-full" />

          <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <p className="eyebrow text-[#f2d9a8]">{copy.contact.kicker}</p>
            <h2 className="display-section mt-6 max-w-[18ch] text-balance text-paper">
              {copy.contact.heading}
            </h2>
            <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-paper/80 sm:text-lg">
              {copy.contact.sub}
            </p>

            <div className="mt-10 border-t border-paper/15 pt-9">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex max-w-full flex-wrap items-baseline gap-x-4 gap-y-1 break-words font-display text-[clamp(1.35rem,4vw,3.5rem)] font-semibold leading-tight tracking-tight text-paper transition-colors duration-300 hover:text-[#f6cf8b]"
              >
                {site.email}
                <span
                  aria-hidden
                  className="text-[0.6em] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-paper/30 bg-paper/10 px-5 py-3 text-paper backdrop-blur-sm transition-all duration-300 hover:border-[#f6cf8b] hover:text-[#f6cf8b] active:scale-[0.98]"
                >
                  <span aria-hidden>{state === "copied" ? "✓" : "⧉"}</span>
                  <span aria-live="polite">{label}</span>
                </button>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hairline-link eyebrow inline-flex items-center gap-2 py-3 text-paper/80 transition-colors duration-300 hover:text-paper"
                >
                  GitHub
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href={`tel:${site.phone}`}
                  className="hairline-link eyebrow inline-flex items-center gap-2 py-3 text-paper/80 transition-colors duration-300 hover:text-paper"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
