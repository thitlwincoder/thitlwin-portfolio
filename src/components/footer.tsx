import { copy } from "@/content/copy";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="shell flex flex-col gap-3 py-8 text-[0.8125rem] leading-relaxed text-smoke sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{copy.footer.rights}</span>
          <span aria-hidden className="text-ink/25">
            ·
          </span>
          <span>{copy.footer.built}</span>
        </p>
        <a href="#top" className="eyebrow w-fit transition-colors duration-300 hover:text-ink">
          {copy.footer.top} ↑
        </a>
      </div>
    </footer>
  );
}
