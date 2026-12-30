import Link from "next/link";
import { ForestScene } from "@/components/art/scenes";
import { copy } from "@/content/copy";

export default function NotFound() {
  return (
    <main id="main" className="relative isolate min-h-[85svh] overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <ForestScene className="h-full w-full" />
        <div className="art-grain" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg/90 via-bg/70 to-transparent" />

      <div className="shell grid min-h-[85svh] items-center py-24 pt-32">
        <div className="max-w-xl">
          <h1 className="display-hero max-w-[13ch] text-balance">{copy.notFound.heading}</h1>
          <p className="mt-7 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">{copy.notFound.body}</p>
          <Link
            href="/#work"
            className="mt-9 inline-flex w-fit items-center bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-accent"
          >
            {copy.notFound.cta}
          </Link>
        </div>
      </div>
    </main>
  );
}
