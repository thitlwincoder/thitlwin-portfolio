"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { copy } from "@/content/copy";

const links = [
  { href: "/#work", label: copy.nav.work },
  { href: "/#about", label: copy.nav.about },
  { href: "/#experience", label: copy.nav.experience },
  { href: "/#toolkit", label: copy.nav.toolkit },
  { href: "/#contact", label: copy.nav.contact },
];

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolled() {
  return window.scrollY > 24;
}

function getServerScrolled() {
  return false;
}

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >
      {copy.nav.skip}
    </a>
  );
}

export function Nav() {
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-ink/10 bg-bg/90 backdrop-blur-md"
          : "border-b-0 bg-gradient-to-b from-bg/80 via-bg/35 to-transparent"
      }`}
    >
      <div className="shell flex items-center justify-between py-5">
        <Link
          href="/"
          aria-label={copy.nav.home}
          className="font-display text-lg font-semibold tracking-tight text-ink"
        >
          {copy.nav.brand}
        </Link>

        <div className="flex items-center gap-6 md:gap-10">
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-9">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink/75 transition-colors duration-300 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/#work"
            className="text-sm font-medium text-ink/75 transition-colors hover:text-ink md:hidden"
          >
            {copy.nav.work}
          </Link>
        </div>
      </div>
    </header>
  );
}
