import { MeadowStripScene } from "@/components/art/scenes";

/** Thin painted meadow band between the 3D hero and the work chapters. */
export function MeadowStrip() {
  return (
    <div aria-hidden className="relative -mt-px overflow-hidden">
      <MeadowStripScene className="block h-16 w-full sm:h-24" />
    </div>
  );
}
