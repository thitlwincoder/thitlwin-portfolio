import Link from "next/link";
import { copy } from "@/content/copy";

export default function NotFound() {
  return (
    <main id="main" className="shell flex min-h-[80svh] flex-col justify-center py-24 pt-36">
      <p className="eyebrow text-accent">{copy.notFound.kicker}</p>
      <h1 className="display-hero mt-6 max-w-[14ch] text-balance">{copy.notFound.heading}</h1>
      <p className="mt-7 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
        {copy.notFound.body}
      </p>
      <Link
        href="/#work"
        className="mt-10 inline-flex w-fit items-center gap-2.5 border border-ink/25 px-6 py-3.5 text-sm text-ink transition-colors duration-300 hover:border-ink hover:bg-ink/5"
      >
        {copy.notFound.cta}
        <span aria-hidden>→</span>
      </Link>
    </main>
  );
}
