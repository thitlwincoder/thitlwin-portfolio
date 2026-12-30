"use client";

import { copy } from "@/content/copy";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t">
      <div className="shell flex flex-col gap-3 py-8 text-[0.8125rem] leading-relaxed text-smoke sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{t(copy.footer.rights)}</span>
          <span aria-hidden className="text-ink/25">
            ·
          </span>
          <span>{t(copy.footer.built)}</span>
        </p>
        <a href="#top" className="eyebrow w-fit transition-colors duration-300 hover:text-ink">
          {t(copy.footer.top)} ↑
        </a>
      </div>
    </footer>
  );
}
