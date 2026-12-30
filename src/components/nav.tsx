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
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
    >
      {copy.nav.skip}
    </a>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-bg via-bg/85 to-transparent pb-10">
      <div className="shell flex items-center justify-between py-5">
        <Link href="/" aria-label={copy.nav.home} className="flex items-center gap-2.5">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          <span className="font-display text-lg font-semibold leading-none tracking-tight">{copy.nav.brand}</span>
        </Link>

        <div className="flex items-center gap-6 md:gap-10">
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-9">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="eyebrow text-smoke transition-colors duration-300 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href="/#work" className="eyebrow text-smoke transition-colors hover:text-ink md:hidden">
            {copy.nav.work}
          </Link>
        </div>
      </div>
    </header>
  );
}
