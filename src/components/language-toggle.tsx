"use client";

import { copy } from "@/content/copy";
import { useLang } from "@/lib/i18n";

export function LanguageToggle() {
  const { lang, setLang, t } = useLang();

  const item = (active: boolean) =>
    `transition-colors duration-300 ${active ? "text-ink" : "text-smoke hover:text-ink"}`;

  return (
    <div role="group" aria-label={t(copy.nav.language)} className="eyebrow flex items-center gap-1.5">
      <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={item(lang === "en")}>
        EN
      </button>
      <span aria-hidden className="text-ink/25">
        /
      </span>
      <button
        type="button"
        lang="my"
        onClick={() => setLang("my")}
        aria-pressed={lang === "my"}
        className={`font-myanmar tracking-normal ${item(lang === "my")}`}
      >
        မြန်မာ
      </button>
    </div>
  );
}
