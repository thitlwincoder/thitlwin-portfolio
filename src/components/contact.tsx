"use client";

import { useEffect, useRef, useState } from "react";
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
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_65%_at_50%_105%,rgba(255,77,28,0.16),transparent_70%)]"
      />
      <div className="shell relative">
        <div className="reveal border-b pb-6">
          <p className="eyebrow text-smoke">{copy.contact.kicker}</p>
        </div>

        <h2 className="display-section reveal mt-12 max-w-[18ch] text-balance">
          {copy.contact.heading}
        </h2>
        <p className="reveal mt-7 max-w-xl text-[0.9375rem] leading-relaxed text-ink/70 sm:text-lg">
          {copy.contact.sub}
        </p>

        <div className="reveal mt-12 border-t pt-10">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex max-w-full flex-wrap items-baseline gap-x-4 gap-y-1 break-words font-display text-[clamp(1.45rem,4.2vw,4rem)] font-medium leading-none tracking-[-0.035em] text-ink transition-colors duration-300 hover:text-accent"
          >
            {site.email}
            <span
              aria-hidden
              className="text-[0.5em] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
            >
              ↗
            </span>
          </a>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              type="button"
              onClick={copyEmail}
              className="eyebrow inline-flex items-center gap-2.5 border border-ink/25 px-5 py-3 text-ink transition-all duration-300 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <span aria-hidden>{state === "copied" ? "✓" : "⧉"}</span>
              <span aria-live="polite">{label}</span>
            </button>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="hairline-link eyebrow inline-flex items-center gap-2 py-3 text-ink/75 transition-colors duration-300 hover:text-ink"
            >
              GitHub
              <span aria-hidden>↗</span>
            </a>
            <a
              href={`tel:${site.phone}`}
              className="hairline-link eyebrow inline-flex items-center gap-2 py-3 text-ink/75 transition-colors duration-300 hover:text-ink"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
