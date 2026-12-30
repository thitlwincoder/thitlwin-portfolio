import { copy } from "@/content/copy";

export function Footer() {
  return (
    <footer className="border-t border-ink/15">
      <div className="shell flex items-center justify-between gap-4 py-6 text-[0.8125rem] leading-relaxed text-smoke">
        <p>{copy.footer.rights}</p>
        <a href="#top" className="eyebrow w-fit transition-colors duration-300 hover:text-accent">
          {copy.footer.top} ↑
        </a>
      </div>
    </footer>
  );
}
