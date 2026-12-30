/** Fixed print grain over the whole page. Purely decorative. */
export function Grain() {
  return (
    <div
      aria-hidden
      className="grain pointer-events-none fixed inset-0 z-[80] opacity-[0.055] mix-blend-soft-light"
    />
  );
}
