"use client";

import { copy } from "@/content/copy";
import { useLang } from "@/lib/i18n";

/** Decorative ticker of working principles, repeated twice for a seamless loop. */
export function Marquee() {
  const { t } = useLang();

  return (
    <div aria-hidden className="marquee overflow-hidden border-y py-4 select-none">
      <div className="marquee-track">
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex shrink-0">
            {copy.marquee.items.map((item) => (
              <span key={item.en} className="flex items-center whitespace-nowrap px-6">
                <span className="eyebrow text-ink/65">{t(item)}</span>
                <span aria-hidden className="ml-6 size-1.5 rotate-45 bg-accent/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
