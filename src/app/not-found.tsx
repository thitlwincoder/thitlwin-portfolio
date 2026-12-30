import Link from "next/link";
import { ForestScene } from "@/components/art/scenes";
import { copy } from "@/content/copy";

export default function NotFound() {
  return (
    <main
      id="main"
      className="shell grid min-h-[85svh] items-center gap-10 py-24 pt-32 lg:grid-cols-12 lg:gap-14"
    >
      <div className="lg:col-span-7">
        <p className="eyebrow text-accent">{copy.notFound.kicker}</p>
        <h1 className="display-hero mt-5 max-w-[13ch] text-balance">{copy.notFound.heading}</h1>
        <p className="mt-7 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
          {copy.notFound.body}
        </p>
        <Link
          href="/#work"
          className="mt-9 inline-flex w-fit items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper shadow-[0_16px_34px_-18px_rgba(42,42,36,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
        >
          {copy.notFound.cta}
          <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="relative -rotate-[1.4deg] rounded-[1.8rem] border border-ink/15 bg-paper p-2.5 shadow-[0_32px_64px_-38px_rgba(42,42,36,0.55)] lg:col-span-5">
        <span aria-hidden className="tape tape-green -top-3 left-8 -rotate-3" />
        <div className="aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[#efe4cf]">
          <ForestScene className="h-full w-full" />
        </div>
      </div>
    </main>
  );
}
