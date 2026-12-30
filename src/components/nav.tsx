"use client";

import Link from "next/link";
import { copy } from "@/content/copy";
import { useLang } from "@/lib/i18n";
import { LanguageToggle } from "./language-toggle";

const links = [
  { href: "/#work", key: "work" },
  { href: "/#about", key: "about" },
  { href: "/#toolkit", key: "toolkit" },
  { href: "/#contact", key: "contact" },
] as const;

export function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
    >
      {t(copy.nav.skip)}
    </a>
  );
}

export function Nav() {
  const { t } = useLang();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-bg via-bg/85 to-transparent pb-10">
      <div className="shell flex items-center justify-between py-5">
        <Link href="/" aria-label={t(copy.nav.home)} className="flex items-center gap-2.5">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          <span className="font-display text-xl leading-none">{t(copy.nav.brand)}</span>
        </Link>

        <div className="flex items-center gap-6 md:gap-10">
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-9">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="eyebrow text-smoke transition-colors duration-300 hover:text-ink"
              >
                {t(copy.nav[link.key])}
              </Link>
            ))}
          </nav>

          <Link href="/#work" className="eyebrow text-smoke transition-colors hover:text-ink md:hidden">
            {t(copy.nav.work)}
          </Link>

          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
