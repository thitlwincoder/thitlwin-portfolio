import Link from "next/link";
import { copy } from "@/content/copy";

const links = [
  { href: "/#work", label: copy.nav.work },
  { href: "/#about", label: copy.nav.about },
  { href: "/#experience", label: copy.nav.experience },
  { href: "/#toolkit", label: copy.nav.toolkit },
  { href: "/#contact", label: copy.nav.contact },
];

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >
      {copy.nav.skip}
    </a>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-bg via-bg/85 to-transparent pb-8">
      <div className="shell flex items-center justify-between py-5">
        <Link href="/" aria-label={copy.nav.home} className="group flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-accent" aria-hidden="true">
            <path d="M4 20 C5 9 11 4 20 3 C20 13 15 19 5 20 Z" fill="currentColor" />
            <path
              d="M5 20 C8 14 12 10 17 7"
              stroke="#f6efe0"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-lg font-bold leading-none tracking-tight">
            {copy.nav.brand}
          </span>
        </Link>

        <div className="flex items-center gap-6 md:gap-10">
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-9">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="eyebrow text-ink/70 transition-colors duration-300 hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href="/#work" className="eyebrow text-ink/70 transition-colors hover:text-accent md:hidden">
            {copy.nav.work}
          </Link>
        </div>
      </div>
    </header>
  );
}
