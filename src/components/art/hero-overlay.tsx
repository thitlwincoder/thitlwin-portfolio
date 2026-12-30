import type { SceneProps } from "@/components/art/scenes";

const pages: [number, number, number, number][] = [
  [1052, 592, -16, 1.0],
  [982, 526, -28, 0.92],
  [892, 446, -8, 0.84],
  [782, 372, -30, 0.76],
  [664, 292, 8, 0.68],
  [566, 214, -18, 0.58],
];

function Puff({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="16" rx="17" ry="4" fill="#1a2e22" opacity="0.32" />
      <circle cx="-8" cy="5" r="10" fill="#4a6a3d" />
      <circle cx="8" cy="6" r="9.5" fill="#557848" />
      <circle cx="0" cy="-3" r="12.5" fill="#628c50" />
      <circle cx="-4" cy="-8" r="5.5" fill="#8fb56a" opacity="0.85" />
      <path d="M2 -15 C5 -23 12 -26 19 -24 C16 -17 10 -13 3 -13 Z" fill="#79aa58" />
      <path d="M0 -15 C-3 -22 -9 -26 -15 -24 C-11 -18 -5 -14 0 -13 Z" fill="#93bd6e" />
      <g className="hero-puff-eyes">
        <circle cx="-4.4" cy="-2" r="2.7" fill="#fbf7e6" />
        <circle cx="4.4" cy="-2" r="2.7" fill="#fbf7e6" />
        <circle cx="-3.8" cy="-1.8" r="1.2" fill="#1b2420" />
        <circle cx="5" cy="-1.8" r="1.2" fill="#1b2420" />
      </g>
    </g>
  );
}

function Flutter({ x, y, s = 1, tone = "#f2d27a" }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="hero-flutter">
        <path d="M0 0 C-9 -12 -20 -10 -20 0 C-20 9 -9 11 0 0 Z" fill={tone} />
        <path d="M0 0 C9 -12 20 -10 20 0 C20 9 9 11 0 0 Z" fill={tone} opacity="0.85" />
        <path d="M0 -1 C-6 2 -8 8 -3 9 M0 -1 C6 2 8 8 3 9" stroke="#5c4a36" strokeWidth="1.6" fill="none" />
        <ellipse cx="0" cy="0" rx="1.8" ry="6" fill="#3f3327" />
      </g>
    </g>
  );
}

/**
 * Moving pieces above the painted hero. GSAP takes over transforms of
 * `.hero-page`, `.hero-plane`, `.hero-birds`, `.hero-flutter` and
 * `.hero-puff-eyes`; the transforms below are the static fallback (reduced
 * motion / before JS hydrates).
 */
export function HeroOverlay({ className = "" }: SceneProps) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="hero-layer hero-layer-far">
        <g className="hero-birds">
          <g stroke="#3f5f76" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.62">
            <path d="M820 176 q10 -10 20 0 q10 -10 20 0" />
            <path d="M902 132 q8 -8 16 0 q8 -8 16 0" />
            <path d="M970 186 q7 -7 14 0 q7 -7 14 0" />
          </g>
        </g>
      </g>

      <g className="hero-layer hero-layer-near">
        {pages.map(([x, y, r, s], i) => (
          <g
            key={i}
            className="hero-page"
            style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})` }}
          >
            <rect x="-22" y="-28" width="44" height="56" rx="5" fill="#fdf8ea" stroke="#d8c9a8" strokeWidth="1.6" />
            <path d="M-13 -14 H13 M-13 -4 H13 M-13 6 H8 M-13 16 H11" stroke="#b9a888" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}

        <g className="hero-plane" transform="translate(806 316) rotate(-12)">
          <path d="M0 0 L36 10 L8 24 Z" fill="#fffdf6" />
          <path d="M8 24 L36 10 L16 36 Z" fill="#e8e2d0" />
        </g>
        <g className="hero-plane" transform="translate(904 250) rotate(-6) scale(0.8)">
          <path d="M0 0 L36 10 L8 24 Z" fill="#fffdf6" />
          <path d="M8 24 L36 10 L16 36 Z" fill="#e8e2d0" />
        </g>

        <Puff x={1256} y={764} s={1.05} />
        <Puff x={1302} y={774} s={0.72} />

        <Flutter x={936} y={708} s={1.05} tone="#f6d879" />
        <Flutter x={1010} y={642} s={0.8} tone="#fff4dc" />
      </g>
    </svg>
  );
}
