import { copy } from "@/content/copy";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-bg">
      <div className="shell flex items-center justify-between gap-4 py-6 text-sm leading-relaxed text-smoke">
        <p>{copy.footer.rights}</p>
        <a href="#top" className="w-fit transition-colors duration-300 hover:text-ink">
          {copy.footer.top}
        </a>
      </div>
    </footer>
  );
}
