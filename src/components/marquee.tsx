import { copy } from "@/content/copy";

/** Washi-tape ribbon of working principles, repeated twice for a seamless loop. */
export function Marquee() {
  return (
    <div
      aria-hidden
      className="marquee relative -my-1 -rotate-[0.35deg] scale-[1.01] overflow-hidden border-y border-ink/15 bg-paper py-3.5 select-none"
    >
      <div className="marquee-track">
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex shrink-0">
            {copy.marquee.items.map((item) => (
              <span key={item} className="flex items-center whitespace-nowrap px-6">
                <span className="font-hand text-base text-ink/75">{item}</span>
                <span aria-hidden className="ml-6 size-1.5 rotate-45 rounded-[2px] bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
