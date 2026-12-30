export type SceneProps = { className?: string };

/* ------------------------------------------------------------------ */
/*  Shared summer helpers                                              */
/* ------------------------------------------------------------------ */

/** A towering Totoro-summer cumulus: bright cream puffs, lavender shade, crisp highlights. */
export function Cloud({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx="4" cy="60" rx="150" ry="16" fill="#9db9d1" opacity="0.28" />
      {/* unified cream body so the silhouette reads as one cloud */}
      <g fill="#fbf9f1">
        <circle cx="-112" cy="22" r="52" />
        <circle cx="-58" cy="-14" r="74" />
        <circle cx="16" cy="-42" r="88" />
        <circle cx="92" cy="-12" r="72" />
        <circle cx="142" cy="24" r="46" />
        <ellipse cx="4" cy="40" rx="170" ry="34" />
      </g>
      {/* cool underside bands */}
      <ellipse cx="-10" cy="57" rx="140" ry="17" fill="#c6d6e3" opacity="0.85" />
      <ellipse cx="90" cy="32" rx="56" ry="20" fill="#d2dee9" opacity="0.8" />
      <ellipse cx="-86" cy="36" rx="44" ry="17" fill="#d8e2ea" opacity="0.7" />
      {/* bright sunlit crown */}
      <g fill="#ffffff">
        <circle cx="-34" cy="-52" r="42" opacity="0.95" />
        <circle cx="48" cy="-64" r="46" opacity="0.95" />
        <circle cx="108" cy="-30" r="28" opacity="0.85" />
        <circle cx="-96" cy="-6" r="22" opacity="0.8" />
      </g>
    </g>
  );
}

/** A fluffy camphor-like tree (trunk base at 0,0). Names must stay in sync with scenes. */
function SummerTree({
  x,
  y,
  s = 1,
  sway = true,
  id = "st",
}: {
  x: number;
  y: number;
  s?: number;
  sway?: boolean;
  id?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-trunk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7a5a40" />
          <stop offset="100%" stopColor="#4f3828" />
        </linearGradient>
        <linearGradient id={`${id}-canopy`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6da86b" />
          <stop offset="100%" stopColor="#356b4a" />
        </linearGradient>
      </defs>
      <ellipse cx="4" cy="8" rx="112" ry="17" fill="#1c3d2a" opacity="0.4" />
      <path
        d="M-14 4 C-7 -46 -17 -96 -8 -146 L14 -146 C9 -96 19 -46 15 4 Z"
        fill={`url(#${id}-trunk)`}
      />
      <path
        d="M-6 -112 C-42 -136 -74 -148 -102 -152 M8 -124 C38 -146 68 -156 96 -160"
        stroke="#5d4532"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <g className={sway ? "art-sway" : undefined}>
        <ellipse cx="-104" cy="-164" rx="96" ry="76" fill="#2f6244" />
        <ellipse cx="102" cy="-170" rx="102" ry="80" fill="#397251" />
        <ellipse cx="0" cy="-214" rx="132" ry="98" fill={`url(#${id}-canopy)`} />
        <ellipse cx="-52" cy="-248" rx="78" ry="52" fill="#8cbd7b" opacity="0.92" />
        <ellipse cx="62" cy="-238" rx="68" ry="48" fill="#7cb172" opacity="0.9" />
        <ellipse cx="-138" cy="-132" rx="54" ry="44" fill="#3a7150" />
        <ellipse cx="142" cy="-138" rx="58" ry="46" fill="#2d6043" />
        <ellipse cx="-88" cy="-196" rx="38" ry="28" fill="#5b9463" opacity="0.75" />
        <circle cx="-168" cy="-190" r="28" fill="#3f7854" />
        <circle cx="172" cy="-204" r="26" fill="#346a4a" />
        <circle cx="-176" cy="-218" r="14" fill="#9ac784" opacity="0.8" />
        <circle cx="120" cy="-272" r="16" fill="#a4ce8b" opacity="0.75" />
      </g>
    </g>
  );
}

/** An original little moss-puff spirit (not a film character); hides in the grass. */
function MossPuff({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="16" rx="17" ry="4" fill="#1a2e22" opacity="0.3" />
      <circle cx="-8" cy="5" r="10" fill="#4a6a3d" />
      <circle cx="8" cy="6" r="9.5" fill="#557848" />
      <circle cx="0" cy="-3" r="12.5" fill="#628c50" />
      <circle cx="-4" cy="-8" r="5.5" fill="#8fb56a" opacity="0.85" />
      <path d="M2 -15 C5 -23 12 -26 19 -24 C16 -17 10 -13 3 -13 Z" fill="#79aa58" />
      <path d="M0 -15 C-3 -22 -9 -26 -15 -24 C-11 -18 -5 -14 0 -13 Z" fill="#93bd6e" />
      <g className="puff-eyes" style={{ animationDelay: `${delay}s` }}>
        <circle cx="-4.4" cy="-2" r="2.7" fill="#fbf7e6" />
        <circle cx="4.4" cy="-2" r="2.7" fill="#fbf7e6" />
        <circle cx="-3.8" cy="-1.8" r="1.2" fill="#1b2420" />
        <circle cx="5" cy="-1.8" r="1.2" fill="#1b2420" />
      </g>
    </g>
  );
}

function Butterfly({ x, y, s = 1, tone = "#f2d27a", delay = 0 }: { x: number; y: number; s?: number; tone?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="art-flutter" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 0 C-9 -12 -20 -10 -20 0 C-20 9 -9 11 0 0 Z" fill={tone} />
        <path d="M0 0 C9 -12 20 -10 20 0 C20 9 9 11 0 0 Z" fill={tone} opacity="0.85" />
        <path d="M0 -1 C-6 2 -8 8 -3 9 M0 -1 C6 2 8 8 3 9" stroke="#5c4a36" strokeWidth="1.6" fill="none" />
        <ellipse cx="0" cy="0" rx="1.8" ry="6" fill="#3f3327" />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero — Summer Hill (layered for pointer + scroll parallax)         */
/* ------------------------------------------------------------------ */

const heroFlowers: [number, number, string, number][] = [
  [48, 828, "#fffaf0", 4.5], [120, 850, "#f6d879", 4], [196, 830, "#fffaf0", 4],
  [282, 862, "#e8654f", 4], [366, 840, "#fffaf0", 4], [452, 868, "#f6d879", 4],
  [548, 846, "#fffaf0", 4.5], [636, 876, "#e8654f", 4], [730, 856, "#fffaf0", 4],
  [826, 880, "#f6d879", 4.5], [918, 864, "#e8654f", 4], [1010, 884, "#fffaf0", 4.5],
  [1108, 872, "#fffaf0", 4], [1204, 890, "#f6d879", 4], [1300, 870, "#e8654f", 4.5],
  [1398, 856, "#fffaf0", 4], [1492, 838, "#f6d879", 4], [1556, 822, "#fffaf0", 4],
  [680, 896, "#fffaf0", 4], [1180, 842, "#fffaf0", 4], [430, 888, "#f6d879", 4],
];

/** Hero painting: a towering summer cumulus, lush meadow, a reader in the shade. */
export function HeroScene({ className }: SceneProps) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMaxYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c84c8" />
          <stop offset="34%" stopColor="#79b4de" />
          <stop offset="62%" stopColor="#c4e0ec" />
          <stop offset="82%" stopColor="#f1ecd2" />
          <stop offset="100%" stopColor="#f6deb0" />
        </linearGradient>
        <radialGradient id="hs-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff8e0" stopOpacity="1" />
          <stop offset="38%" stopColor="#ffe9b5" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#ffe9b5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a9c6dd" />
          <stop offset="100%" stopColor="#8bb4cb" />
        </linearGradient>
        <linearGradient id="hs-hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a7cf8d" />
          <stop offset="55%" stopColor="#7fb273" />
          <stop offset="100%" stopColor="#5d9964" />
        </linearGradient>
        <linearGradient id="hs-hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6daa6b" />
          <stop offset="100%" stopColor="#3f7c52" />
        </linearGradient>
        <linearGradient id="hs-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f8d57" />
          <stop offset="100%" stopColor="#2c5f41" />
        </linearGradient>
        <linearGradient id="hs-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff2c4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff2c4" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Static sky */}
      <rect x="-30" y="-30" width="1660" height="960" fill="url(#hs-sky)" />
      <circle cx="300" cy="250" r="330" fill="url(#hs-sun)" />
      <circle cx="300" cy="230" r="44" fill="#fff8e4" opacity="0.95" />
      <path d="M240 20 L600 0 L1240 900 L820 900 Z" fill="url(#hs-beam)" opacity="0.32" />

      {/* ---------- Far layer: clouds, birds, mountains ---------- */}
      <g className="hero-layer hero-layer-far">
        <g className="art-drift">
          <Cloud x={1230} y={190} s={1.55} o={0.98} />
          <Cloud x={660} y={138} s={0.82} o={0.94} />
          <Cloud x={980} y={92} s={0.48} o={0.86} />
        </g>
        <g className="art-drift" style={{ animationDuration: "34s", animationDirection: "alternate-reverse" }}>
          <Cloud x={330} y={215} s={0.68} o={0.92} />
          <Cloud x={1540} y={290} s={0.62} o={0.9} />
          <Cloud x={560} y={300} s={0.34} o={0.72} />
        </g>

        <g stroke="#48657a" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.55">
          <path d="M820 176 q10 -10 20 0 q10 -10 20 0" />
          <path d="M902 132 q8 -8 16 0 q8 -8 16 0" />
          <path d="M970 186 q7 -7 14 0 q7 -7 14 0" />
        </g>

        <path
          d="M-40 520 C100 452 230 470 360 492 C500 516 620 446 780 456 C930 466 1040 424 1190 448 C1330 470 1460 466 1640 448 L1640 620 L-40 620 Z"
          fill="url(#hs-far)"
          opacity="0.82"
        />
        {/* distant forest line */}
        <path
          d="M-40 560 C120 520 260 536 400 546 C540 556 660 520 800 528 C940 536 1080 510 1230 522 C1370 534 1500 528 1640 512 L1640 650 L-40 650 Z"
          fill="#7ca993"
          opacity="0.85"
        />
      </g>

      {/* ---------- Mid layer: hills, tree, reader, floating pages ---------- */}
      <g className="hero-layer hero-layer-mid">
        <path
          d="M-40 590 C140 548 320 560 500 586 C680 612 840 600 1020 578 C1200 556 1400 562 1640 540 L1640 760 L-40 760 Z"
          fill="url(#hs-hill1)"
        />
        {/* sunlit ridge line */}
        <path
          d="M-40 592 C140 550 320 562 500 588 C680 614 840 602 1020 580"
          stroke="#c3de9c"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />

        {/* smaller trees on the far hill */}
        <g transform="translate(560 600) scale(0.5)">
          <ellipse cx="0" cy="4" rx="90" ry="14" fill="#1c3d2a" opacity="0.3" />
          <rect x="-9" y="-108" width="18" height="112" rx="6" fill="#5d4532" />
          <ellipse cx="-58" cy="-122" rx="64" ry="52" fill="#3a7350" />
          <ellipse cx="54" cy="-126" rx="66" ry="54" fill="#468358" />
          <ellipse cx="0" cy="-160" rx="86" ry="66" fill="#55945f" />
          <ellipse cx="-32" cy="-182" rx="48" ry="32" fill="#8dbc7b" opacity="0.9" />
        </g>
        <g transform="translate(706 618) scale(0.36)">
          <rect x="-9" y="-108" width="18" height="112" rx="6" fill="#5d4532" />
          <ellipse cx="-58" cy="-122" rx="64" ry="52" fill="#3a7350" />
          <ellipse cx="54" cy="-126" rx="66" ry="54" fill="#468358" />
          <ellipse cx="0" cy="-160" rx="86" ry="66" fill="#5a9963" />
          <ellipse cx="-28" cy="-182" rx="44" ry="30" fill="#8dbc7b" opacity="0.9" />
        </g>

        {/* right hill with the big tree */}
        <path
          d="M520 900 C600 762 800 668 1060 652 C1260 640 1470 654 1640 686 L1640 900 Z"
          fill="url(#hs-hill2)"
        />
        <path
          d="M580 790 C740 700 920 668 1090 660 C1270 652 1450 664 1620 690"
          stroke="#bcdc96"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        {/* cloud shadow drifting across the hillside */}
        <ellipse className="art-cloud-shadow" cx="960" cy="740" rx="230" ry="40" fill="#173d29" opacity="0.14" />

        <SummerTree x={1335} y={672} s={1.42} id="hs-tree" />

        {/* the reader in the shade */}
        <g transform="translate(1128 690) scale(1.24)">
          <ellipse cx="6" cy="8" rx="50" ry="10" fill="#1d3d2a" opacity="0.42" />
          <path d="M-32 2 C-22 -13 22 -13 36 2 C26 11 -22 11 -32 2 Z" fill="#384b62" />
          <path d="M-27 2 C-31 -32 -19 -54 0 -54 C19 -54 31 -32 27 2 Z" fill="#fbf6e8" />
          <path d="M-25 -35 C-37 -27 -39 -12 -31 -4" stroke="#fbf6e8" strokeWidth="11" strokeLinecap="round" fill="none" />
          <path d="M25 -35 C37 -27 39 -12 31 -4" stroke="#fbf6e8" strokeWidth="11" strokeLinecap="round" fill="none" />
          <g transform="translate(0 -25)">
            <path d="M-27 -8 C-14 -14 -4 -12 0 -6 L0 14 C-6 8 -16 6 -27 10 Z" fill="#fffaf0" />
            <path d="M27 -8 C14 -14 4 -12 0 -6 L0 14 C6 8 16 6 27 10 Z" fill="#f3e9d2" />
            <path d="M0 -6 L0 14" stroke="#c9b999" strokeWidth="2" />
          </g>
          <rect x="-6" y="-56" width="12" height="12" rx="4" fill="#e7b58d" />
          <circle cx="0" cy="-68" r="17" fill="#33302b" />
          <path d="M-12 -81 C-6 -88 7 -88 13 -81" stroke="#4d483f" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>

        {/* floating pages turning into birds */}
        {(
          [
            [1052, 592, -16, 1.0],
            [982, 526, -28, 0.92],
            [892, 446, -8, 0.84],
            [782, 372, -30, 0.76],
            [664, 292, 8, 0.68],
            [566, 214, -18, 0.58],
          ] as [number, number, number, number][]
        ).map(([x, y, r, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <g className="art-page" style={{ animationDelay: `${i * 0.8}s`, animationDuration: `${7.5 + i * 0.6}s` }}>
              <rect x="-22" y="-28" width="44" height="56" rx="5" fill="#fdf8ea" stroke="#d8c9a8" strokeWidth="1.6" />
              <path d="M-13 -14 H13 M-13 -4 H13 M-13 6 H8 M-13 16 H11" stroke="#b9a888" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        ))}
        <g transform="translate(806 316) rotate(-12)">
          <path d="M0 0 L36 10 L8 24 Z" fill="#fffdf6" />
          <path d="M8 24 L36 10 L16 36 Z" fill="#e8e2d0" />
        </g>
        <g transform="translate(904 250) rotate(-6) scale(0.8)">
          <path d="M0 0 L36 10 L8 24 Z" fill="#fffdf6" />
          <path d="M8 24 L36 10 L16 36 Z" fill="#e8e2d0" />
        </g>
      </g>

      {/* ---------- Near layer: foreground meadow, flowers, sprites ---------- */}
      <g className="hero-layer hero-layer-near">
        <path
          d="M-40 776 C220 736 480 754 760 792 C1000 824 1280 838 1640 782 L1640 940 L-40 940 Z"
          fill="url(#hs-near)"
        />
        <path
          d="M-40 778 C220 738 480 756 760 794 C1000 826 1280 840 1640 784"
          stroke="#a9cf84"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <path d="M-40 862 C320 834 680 862 980 884 C1240 902 1460 894 1640 870 L1640 940 L-40 940 Z" fill="#275540" />

        {/* grass tufts */}
        <g stroke="#2b5d41" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
          {(
            [
              [90, 842], [260, 852], [400, 838], [590, 870], [760, 852], [930, 882],
              [1100, 864], [1240, 884], [1400, 858], [1520, 842], [330, 880], [680, 900],
            ] as [number, number][]
          ).map(([x, y], i) => (
            <path key={i} d={`M${x} ${y} q4 -22 10 -30 M${x + 18} ${y + 4} q-2 -18 -10 -28 M${x + 34} ${y + 2} q7 -18 16 -24`} />
          ))}
        </g>
        {/* sunlit grass highlights */}
        <g stroke="#9fca7d" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.75">
          {(
            [
              [150, 830], [470, 844], [840, 858], [1170, 848], [1340, 842], [620, 878],
            ] as [number, number][]
          ).map(([x, y], i) => (
            <path key={i} d={`M${x} ${y} q3 -18 8 -26 M${x + 14} ${y + 2} q-2 -14 -7 -22`} />
          ))}
        </g>

        {/* wildflower meadow */}
        {heroFlowers.map(([x, y, color, r], i) => (
          <g key={i}>
            <path d={`M${x} ${y + r + 2} q2 -11 0 -18`} stroke="#23553c" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.75" />
            <circle cx={x} cy={y - 5} r={r} fill={color} />
            <circle cx={x} cy={y - 5} r={r * 0.36} fill={color === "#fffaf0" ? "#f6d879" : color === "#f6d879" ? "#c9862e" : "#8c2f24"} />
          </g>
        ))}

        {/* grass blades right under the tree where the reader sits */}
        <g stroke="#2f6a48" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8">
          <path d="M1040 760 q4 -24 10 -34 M1058 764 q-2 -20 -9 -32 M1076 762 q7 -20 16 -26" />
          <path d="M1420 742 q4 -22 10 -32 M1438 746 q-2 -18 -9 -30 M1456 744 q7 -18 16 -24" />
        </g>

        {/* the hidden moss puffs by the tree roots */}
        <MossPuff x={1256} y={764} s={1.05} delay={0.6} />
        <MossPuff x={1302} y={774} s={0.72} delay={2.2} />

        <Butterfly x={936} y={708} s={1.05} tone="#f6d879" />
        <Butterfly x={1010} y={642} s={0.8} tone="#fff4dc" delay={1.1} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  About — studio by the summer garden                                */
/* ------------------------------------------------------------------ */

export function StudioScene({ className }: SceneProps) {
  return (
    <svg
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf1dc" />
          <stop offset="100%" stopColor="#efdcbf" />
        </linearGradient>
        <linearGradient id="st-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8b488" />
          <stop offset="100%" stopColor="#bd9465" />
        </linearGradient>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a90cf" />
          <stop offset="55%" stopColor="#9fcbe8" />
          <stop offset="100%" stopColor="#eef0d8" />
        </linearGradient>
        <linearGradient id="st-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d0a476" />
          <stop offset="100%" stopColor="#a97a4e" />
        </linearGradient>
        <linearGradient id="st-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3c9" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff3c9" stopOpacity="0" />
        </linearGradient>
        <clipPath id="st-window">
          <rect x="404" y="140" width="330" height="484" rx="22" />
        </clipPath>
      </defs>

      <rect width="800" height="1000" fill="url(#st-wall)" />
      <rect y="772" width="800" height="228" fill="url(#st-floor)" />
      <path d="M0 772 H800" stroke="#b0855a" strokeWidth="6" opacity="0.45" />

      {/* Window onto the summer garden */}
      <rect x="404" y="140" width="330" height="484" rx="22" fill="url(#st-sky)" />
      <g clipPath="url(#st-window)">
        <circle cx="472" cy="270" r="150" fill="#fff4cf" opacity="0.55" />
        <circle cx="472" cy="256" r="34" fill="#fff7de" opacity="0.95" />
        <g className="art-drift" style={{ animationDuration: "30s" }}>
          <Cloud x={590} y={282} s={0.66} o={0.96} />
          <Cloud x={772} y={196} s={0.42} o={0.8} />
        </g>
        <path d="M360 520 C450 470 520 480 590 492 C660 504 710 486 780 462 L780 660 L360 660 Z" fill="#93c084" />
        <path d="M360 566 C450 532 540 540 620 556 C680 568 730 562 780 548 L780 660 L360 660 Z" fill="#64a06b" />
        {/* tree outside */}
        <g transform="translate(636 560) scale(0.56)">
          <rect x="-9" y="-120" width="20" height="126" rx="7" fill="#5d4532" />
          <ellipse cx="-72" cy="-138" rx="72" ry="58" fill="#356b4a" />
          <ellipse cx="66" cy="-146" rx="76" ry="60" fill="#3f7c54" />
          <ellipse cx="0" cy="-186" rx="98" ry="76" fill="#55945f" />
          <ellipse cx="-36" cy="-210" rx="54" ry="36" fill="#8dbc7b" opacity="0.9" />
          <ellipse cx="42" cy="-198" rx="44" ry="32" fill="#7cb172" opacity="0.85" />
        </g>
        <Butterfly x={498} y={420} s={0.72} tone="#f6d879" />
      </g>
      <rect x="404" y="140" width="330" height="484" rx="22" fill="none" stroke="#b38458" strokeWidth="14" />
      <path d="M569 148 V616 M412 382 H726" stroke="#b38458" strokeWidth="10" />
      <rect x="378" y="624" width="384" height="22" rx="8" fill="#d4ab7f" />

      {/* billowing curtain */}
      <g className="art-sway" style={{ animationDuration: "9s" }}>
        <path d="M382 116 C354 252 392 396 344 552 C390 524 424 458 414 348 C406 264 404 188 412 128 Z" fill="#fdfbf3" opacity="0.92" />
        <path d="M420 116 C446 244 410 398 438 560 C404 514 398 448 408 346 C414 262 412 190 406 128 Z" fill="#fffefa" opacity="0.82" />
      </g>

      {/* Sunbeam and dust motes */}
      <path d="M420 420 L716 420 L500 896 L126 824 Z" fill="url(#st-beam)" opacity="0.85" />
      <g fill="#fff8e2" opacity="0.9">
        <circle cx="512" cy="512" r="3.6" className="art-glow" />
        <circle cx="566" cy="586" r="2.6" />
        <circle cx="462" cy="648" r="3.2" className="art-glow" style={{ animationDelay: "1.2s" }} />
        <circle cx="628" cy="672" r="2.6" />
        <circle cx="540" cy="734" r="3.2" className="art-glow" style={{ animationDelay: "0.4s" }} />
        <circle cx="420" cy="760" r="2.4" />
      </g>

      {/* Wall shelf */}
      <rect x="56" y="236" width="266" height="16" rx="6" fill="url(#st-wood)" />
      <g>
        <rect x="74" y="162" width="20" height="74" rx="3" fill="#4f8a5c" />
        <rect x="98" y="176" width="16" height="60" rx="3" fill="#e7a26e" />
        <rect x="118" y="154" width="24" height="82" rx="3" fill="#f5e7cd" />
        <rect x="146" y="170" width="18" height="66" rx="3" fill="#3f6d52" />
        <rect x="168" y="160" width="14" height="76" rx="3" fill="#8db9d4" />
        {/* trailing plant */}
        <path d="M246 236 C244 258 236 276 240 298 M262 236 C268 254 276 268 272 286" stroke="#4f8a5c" strokeWidth="6" strokeLinecap="round" fill="none" />
        <ellipse cx="240" cy="300" rx="10" ry="7" fill="#6fa05e" />
        <ellipse cx="272" cy="288" rx="9" ry="7" fill="#84b26c" />
        <rect x="232" y="200" width="42" height="36" rx="8" fill="#e7a26e" />
        <path d="M253 200 C238 180 232 168 236 152 M253 200 C254 174 258 160 268 148 M253 200 C270 184 282 176 292 172" stroke="#4f8a5c" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="236" cy="150" r="9" fill="#6fa05e" />
        <circle cx="269" cy="146" r="10" fill="#84b26c" />
        <circle cx="294" cy="170" r="8" fill="#5c9455" />
      </g>

      {/* Desk */}
      <rect x="62" y="662" width="580" height="28" rx="10" fill="url(#st-wood)" />
      <rect x="104" y="690" width="24" height="176" rx="6" fill="#a97a4e" />
      <rect x="540" y="690" width="24" height="176" rx="6" fill="#a97a4e" />
      <rect x="128" y="704" width="412" height="10" rx="5" fill="#b4865a" opacity="0.6" />

      {/* Stacked books */}
      <g>
        <rect x="142" y="632" width="138" height="20" rx="5" fill="#4f8a5c" />
        <rect x="156" y="614" width="116" height="20" rx="5" fill="#f5e7cd" />
        <rect x="136" y="596" width="104" height="20" rx="5" fill="#e7a26e" />
        <rect x="214" y="596" width="10" height="22" fill="#c0503a" />
      </g>

      {/* Laptop */}
      <g>
        <path d="M326 662 L344 562 L446 562 L462 662 Z" fill="#ebe5d8" stroke="#9b9585" strokeWidth="4" />
        <rect x="306" y="656" width="176" height="13" rx="5" fill="#cfc9bb" />
        <path d="M382 612 C366 600 366 582 384 572 C388 590 398 600 412 610 C398 620 386 620 382 612 Z" fill="#4f8a5c" />
      </g>

      {/* Mug with steam */}
      <g transform="translate(486 604)">
        <ellipse cx="24" cy="66" rx="30" ry="6" fill="#8a6a48" opacity="0.3" />
        <rect x="0" y="16" width="48" height="38" rx="9" fill="#fbf6ea" stroke="#4f8a5c" strokeWidth="4.5" />
        <path d="M48 26 C62 26 62 46 48 46" stroke="#4f8a5c" strokeWidth="6" fill="none" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${12 + i * 12} 8)`}>
            <g className="art-steam" style={{ animationDelay: `${i * 1.1}s` }}>
              <path d="M0 2 C-6 -6 6 -12 0 -22 C-4 -28 2 -32 0 -38" stroke="#c9bfa9" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.75" />
            </g>
          </g>
        ))}
      </g>

      {/* Desk plant + raised flowers */}
      <g transform="translate(590 560)">
        <rect x="0" y="34" width="58" height="58" rx="9" fill="#e7a26e" />
        <rect x="-2" y="32" width="62" height="12" rx="5" fill="#d68d58" />
        <path d="M29 32 C14 10 4 0 -2 -16 M29 32 C28 6 32 -14 42 -30 M29 32 C46 14 60 6 74 2 M29 32 C18 16 8 10 -2 8" stroke="#3f7c54" strokeWidth="7" strokeLinecap="round" fill="none" />
        <ellipse cx="-2" cy="-18" rx="11" ry="8" fill="#6fa05e" />
        <ellipse cx="42" cy="-32" rx="12" ry="9" fill="#84b26c" />
        <ellipse cx="26" cy="2" rx="13" ry="8" transform="rotate(-40 26 2)" fill="#5c9455" />
        <ellipse cx="74" cy="0" rx="11" ry="8" fill="#8ab868" />
        {/* daisies */}
        <g transform="translate(72 14)">
          <path d="M0 44 C2 26 -2 12 0 0" stroke="#3f7c54" strokeWidth="3.4" fill="none" />
          <circle cx="0" cy="-2" r="7" fill="#f6d879" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="0" cy="-11" rx="4" ry="7" fill="#fffaf0" transform={`rotate(${a} 0 -2)`} />
          ))}
        </g>
      </g>

      {/* The hidden moss puff on the windowsill */}
      <MossPuff x={656} y={618} s={0.78} delay={1.4} />

      {/* Developer at the desk */}
      <g transform="translate(250 674)">
        <rect x="-72" y="-104" width="120" height="130" rx="26" fill="#c9a175" />
        <path d="M-54 -4 C-60 -76 -36 -112 0 -112 C34 -112 56 -76 50 -4 Z" fill="#6f9fbe" />
        <path d="M-42 -70 C-56 -50 -58 -28 -50 -12" stroke="#6f9fbe" strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M42 -72 C62 -58 70 -40 68 -22" stroke="#6f9fbe" strokeWidth="20" strokeLinecap="round" fill="none" />
        <rect x="-7" y="-128" width="14" height="14" rx="5" fill="#e7b58d" />
        <circle cx="0" cy="-136" r="34" fill="#33302b" />
        <path d="M-22 -152 C-12 -166 16 -166 24 -150" stroke="#4d483f" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="-72" y="-2" width="144" height="22" rx="10" fill="#b98e64" />
        <rect x="-54" y="18" width="14" height="84" rx="4" fill="#a97a4e" />
        <rect x="38" y="18" width="14" height="84" rx="4" fill="#a97a4e" />
      </g>

      {/* Small rug */}
      <ellipse cx="400" cy="936" rx="250" ry="30" fill="#d9b98f" opacity="0.55" />
      <ellipse cx="400" cy="936" rx="196" ry="21" fill="#c58f62" opacity="0.5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact — summer evening at the pond                                */
/* ------------------------------------------------------------------ */

const duskStars: [number, number, number][] = [
  [120, 96, 1.8], [210, 180, 1.3], [340, 70, 1.6], [480, 140, 1.2], [560, 60, 1.9],
  [690, 170, 1.4], [780, 88, 1.6], [900, 50, 1.2], [980, 140, 1.8], [1080, 80, 1.3],
  [1180, 172, 1.5], [1280, 60, 1.7], [1380, 120, 1.3], [1480, 70, 1.9], [1540, 170, 1.2],
  [260, 262, 1.2], [720, 240, 1.1], [1030, 236, 1.3], [1420, 246, 1.2], [60, 210, 1.1],
];

const duskFireflies: [number, number, number, number][] = [
  [560, 742, 4.5, 0.9], [660, 800, 3.5, 0.7], [820, 726, 4.2, 0.85], [480, 812, 3.5, 0.65],
  [960, 778, 4.2, 0.8], [1280, 758, 4, 0.75], [1410, 800, 3.5, 0.6], [860, 852, 3, 0.6],
  [420, 730, 3, 0.55], [1080, 840, 3.5, 0.65], [700, 690, 3, 0.55],
];

/** Contact painting: a summer evening pond, a lit cottage and fireflies. */
export function DuskScene({ className }: SceneProps) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMaxYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="dk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d2036" />
          <stop offset="30%" stopColor="#1a3a58" />
          <stop offset="56%" stopColor="#2f6079" />
          <stop offset="78%" stopColor="#b78a86" />
          <stop offset="92%" stopColor="#eeb47e" />
          <stop offset="100%" stopColor="#f6cb93" />
        </linearGradient>
        <radialGradient id="dk-window-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffd98a" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#f6b765" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#f6b765" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dk-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#274766" />
          <stop offset="100%" stopColor="#18324b" />
        </linearGradient>
        <linearGradient id="dk-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c3c56" />
          <stop offset="100%" stopColor="#122b41" />
        </linearGradient>
        <linearGradient id="dk-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#102638" />
          <stop offset="100%" stopColor="#0a1a29" />
        </linearGradient>
        <linearGradient id="dk-pond" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5f8fa6" />
          <stop offset="46%" stopColor="#396a84" />
          <stop offset="100%" stopColor="#1f435c" />
        </linearGradient>
        <linearGradient id="dk-pond-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd487" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ffb35e" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#dk-sky)" />

      <g fill="#fdf6df">
        {duskStars.map(([x, y, r], index) => (
          <circle key={index} cx={x} cy={y} r={r} opacity={0.5 + (index % 3) * 0.16} />
        ))}
      </g>
      <path d="M300 150 A46 46 0 1 0 346 214 A38 38 0 1 1 300 150 Z" fill="#fff3cf" opacity="0.95" />

      {/* summer evening clouds */}
      <g fill="#7d7fa0" opacity="0.32">
        <ellipse cx="430" cy="608" rx="300" ry="24" />
        <ellipse cx="1150" cy="590" rx="330" ry="22" />
        <ellipse cx="800" cy="642" rx="240" ry="16" />
      </g>
      <g fill="#e8a98f" opacity="0.4">
        <ellipse cx="430" cy="622" rx="250" ry="12" />
        <ellipse cx="1160" cy="604" rx="280" ry="12" />
      </g>

      {/* Hills */}
      <path
        d="M0 650 C180 588 360 600 540 634 C760 676 920 600 1120 586 C1300 574 1460 600 1600 584 L1600 900 L0 900 Z"
        fill="url(#dk-hill-far)"
      />
      <path
        d="M0 760 C240 700 460 716 700 742 C920 766 1100 690 1300 668 C1440 654 1530 668 1600 682 L1600 900 L0 900 Z"
        fill="url(#dk-hill-mid)"
      />

      {/* Lit cottage on the hill */}
      <g transform="translate(1188 664)">
        <circle cx="-42" cy="-52" r="170" fill="url(#dk-window-glow)" />
        <rect x="-46" y="-152" width="26" height="66" rx="4" fill="#263244" />
        <path
          d="M-34 -158 C-48 -186 -22 -198 -32 -226 C-42 -250 -16 -262 -22 -288"
          stroke="#c9c3d3"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />
        <rect x="-76" y="-96" width="152" height="96" rx="4" fill="#243247" />
        <path d="M-100 -96 L0 -164 L100 -96 Z" fill="#352b40" />
        <path d="M-100 -96 L0 -164 L100 -96" stroke="#473a55" strokeWidth="8" fill="none" />
        <rect x="-54" y="-74" width="48" height="54" rx="4" fill="#ffd27a" />
        <path d="M-30 -74 V-20 M-54 -48 H-6" stroke="#352b40" strokeWidth="5" />
        <rect x="14" y="-64" width="34" height="64" rx="4" fill="#16263a" />
        <rect x="62" y="-70" width="26" height="30" rx="4" fill="#f3bd68" opacity="0.9" />
        <circle cx="-30" cy="-46" r="76" fill="#f8cb73" opacity="0.16" />
      </g>

      {/* Garden path down to the pond */}
      <path
        d="M700 900 C770 838 860 800 940 762 C1010 730 1080 706 1150 688 L1168 706 C1094 728 1026 752 966 786 C906 822 838 858 792 900 Z"
        fill="#e6c79c"
        opacity="0.3"
      />

      {/* Summer pond */}
      <g>
        <path
          d="M380 900 C420 820 610 782 860 786 C1110 790 1300 830 1360 900 Z"
          fill="url(#dk-pond)"
        />
        <path d="M520 848 C640 818 900 812 1120 838 C1030 858 700 860 520 848 Z" fill="#487a92" opacity="0.55" />
        {/* warm reflection of the cottage windows */}
        <path d="M1080 830 C1100 816 1170 812 1240 820 C1280 838 1290 872 1270 900 L1040 900 C1026 872 1046 844 1080 830 Z" fill="url(#dk-pond-glow)" opacity="0.85" />
        <g stroke="#f7c98a" strokeWidth="4" strokeLinecap="round" opacity="0.55">
          <path d="M1110 846 H1180 M1090 866 H1210 M1130 884 H1190 M1152 904 H1176" />
        </g>
        <g stroke="#bcd7e2" strokeWidth="3" strokeLinecap="round" opacity="0.35">
          <path d="M620 846 h70 M760 866 h90 M560 872 h40 M900 878 h60" />
        </g>
        {/* lily pads */}
        <g fill="#2f6a55">
          <ellipse cx="620" cy="862" rx="34" ry="11" />
          <ellipse cx="660" cy="884" rx="26" ry="8" />
          <ellipse cx="1330" cy="880" rx="36" ry="11" />
        </g>
        <circle cx="626" cy="856" r="6" fill="#f7c8cc" />
        <circle cx="1336" cy="874" r="5" fill="#f7c8cc" />
        {/* reeds */}
        <g stroke="#122a3a" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M470 900 C474 846 486 806 500 776 M492 900 C492 852 484 820 470 796 M516 900 C520 858 536 828 556 808" />
          <path d="M1250 900 C1254 850 1268 816 1284 790 M1272 900 C1272 862 1264 834 1252 812" />
        </g>
        <ellipse cx="500" cy="776" rx="7" ry="16" fill="#1d3c50" />
        <ellipse cx="1284" cy="790" rx="6" ry="15" fill="#1d3c50" />
      </g>

      {/* Front bank */}
      <path
        d="M0 846 C220 806 420 822 560 900 L0 900 Z"
        fill="url(#dk-hill-front)"
      />
      <path d="M1360 900 C1440 852 1520 830 1600 826 L1600 900 Z" fill="#0a1a29" />

      {/* Lush silhouetted trees and reeds */}
      <g fill="#0b1d2d">
        <path d="M84 862 C82 800 86 752 80 706 C112 730 138 744 168 752 C136 764 112 780 94 800 L96 862 Z" />
        <ellipse cx="120" cy="700" rx="96" ry="62" />
        <ellipse cx="58" cy="740" rx="64" ry="44" />
        <circle cx="168" cy="680" r="34" />
        <path d="M1522 860 C1522 806 1520 764 1526 726 C1500 746 1478 758 1452 764 C1478 774 1498 790 1512 806 L1510 860 Z" />
        <ellipse cx="1500" cy="720" rx="90" ry="58" />
        <ellipse cx="1558" cy="754" rx="58" ry="40" />
      </g>
      <g stroke="#0a1a29" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M180 866 q4 -34 10 -48 M198 870 q-2 -28 -10 -44 M216 866 q6 -26 18 -36" />
        <path d="M1020 888 q4 -30 10 -44 M1038 892 q-2 -26 -10 -40 M1056 888 q6 -24 16 -32" />
      </g>

      {/* Fireflies */}
      <g>
        {duskFireflies.map(([x, y, r, o], index) => (
          <g key={index} className="art-glow" style={{ animationDelay: `${(index % 4) * 0.7}s`, animationDuration: `${3.4 + (index % 3)}s` }}>
            <circle cx={x} cy={y} r={r * 3.2} fill="#f6e27a" opacity={o * 0.18} />
            <circle cx={x} cy={y} r={r} fill="#fbe98e" opacity={o} />
          </g>
        ))}
      </g>

      {/* A hidden puff watching the pond */}
      <MossPuff x={1236} y={858} s={0.9} delay={0.9} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  404 — ancient camphor forest                                       */
/* ------------------------------------------------------------------ */

export function ForestScene({ className }: SceneProps) {
  return (
    <svg
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="fr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eaf3d8" />
          <stop offset="45%" stopColor="#bcdba8" />
          <stop offset="100%" stopColor="#7fb286" />
        </linearGradient>
        <linearGradient id="fr-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f8d5f" />
          <stop offset="100%" stopColor="#2c5c42" />
        </linearGradient>
        <linearGradient id="fr-trail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6ebc9" />
          <stop offset="100%" stopColor="#d9c08f" />
        </linearGradient>
        <linearGradient id="fr-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff6cf" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#fff6cf" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fr-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6b5440" />
          <stop offset="100%" stopColor="#3d2f24" />
        </linearGradient>
      </defs>

      <rect width="1200" height="900" fill="url(#fr-sky)" />

      {/* light shafts through the canopy */}
      <path d="M90 0 L330 0 L720 900 L400 900 Z" fill="url(#fr-beam)" opacity="0.6" />
      <path d="M600 0 L800 0 L1060 840 L870 870 Z" fill="url(#fr-beam)" opacity="0.45" />
      <path d="M330 0 L440 0 L820 900 L730 900 Z" fill="url(#fr-beam)" opacity="0.28" />

      {/* distant forest */}
      <g fill="#84b58c" opacity="0.55">
        <rect x="150" y="230" width="26" height="380" rx="10" />
        <rect x="330" y="190" width="20" height="420" rx="8" />
        <rect x="520" y="250" width="18" height="360" rx="8" />
        <rect x="690" y="210" width="24" height="400" rx="10" />
        <rect x="880" y="240" width="20" height="380" rx="8" />
        <rect x="1040" y="200" width="26" height="420" rx="10" />
      </g>
      <g fill="#5f9a74" opacity="0.75">
        <ellipse cx="110" cy="150" rx="200" ry="112" />
        <ellipse cx="420" cy="106" rx="230" ry="122" />
        <ellipse cx="770" cy="128" rx="250" ry="124" />
        <ellipse cx="1100" cy="150" rx="210" ry="116" />
      </g>
      <ellipse cx="600" cy="560" rx="530" ry="52" fill="#f4f6dd" opacity="0.32" />

      {/* ancient trunks */}
      <g>
        <path d="M74 900 C88 660 68 420 52 120 L154 120 C144 420 154 660 168 900 Z" fill="url(#fr-trunk)" />
        <path d="M100 310 C136 266 180 238 230 216" stroke="#574233" strokeWidth="22" strokeLinecap="round" fill="none" />
        <path d="M92 480 C52 440 12 420 -14 414" stroke="#574233" strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M1064 900 C1054 660 1072 430 1088 126 L1178 126 C1158 430 1150 660 1160 900 Z" fill="url(#fr-trunk)" />
        <path d="M1124 330 C1086 284 1048 258 1002 238" stroke="#574233" strokeWidth="22" strokeLinecap="round" fill="none" />
        <path d="M1128 528 C1168 492 1194 476 1210 468" stroke="#574233" strokeWidth="18" strokeLinecap="round" fill="none" />
        <path d="M462 900 C468 760 458 662 452 566 L502 566 C498 662 504 760 514 900 Z" fill="#463a2f" />
        <path d="M704 900 C708 780 698 700 694 620 L736 620 C732 700 740 780 750 900 Z" fill="#514034" />
      </g>

      {/* The great camphor tree */}
      <SummerTree x={600} y={742} s={1.55} id="fr-tree" />

      {/* canopy */}
      <g>
        <ellipse cx="50" cy="110" rx="170" ry="124" fill="#2f6a4a" />
        <ellipse cx="170" cy="58" rx="160" ry="104" fill="#3f7d56" />
        <ellipse cx="372" cy="40" rx="200" ry="112" fill="#347050" />
        <ellipse cx="620" cy="26" rx="180" ry="98" fill="#4c8a5f" />
        <ellipse cx="850" cy="46" rx="210" ry="112" fill="#2f6a4a" />
        <ellipse cx="1090" cy="80" rx="190" ry="122" fill="#3b7854" />
        <ellipse cx="1170" cy="170" rx="116" ry="88" fill="#2c6245" />
        <ellipse cx="24" cy="206" rx="116" ry="88" fill="#2c6245" />
        <ellipse cx="470" cy="64" rx="92" ry="56" fill="#7cb172" opacity="0.8" />
        <ellipse cx="724" cy="86" rx="112" ry="60" fill="#8dbf7e" opacity="0.7" />
        <ellipse cx="980" cy="62" rx="72" ry="40" fill="#629c66" opacity="0.7" />
      </g>

      {/* Forest floor */}
      <path
        d="M0 680 C180 640 340 664 500 684 C680 706 860 674 1030 656 C1120 646 1166 650 1200 656 L1200 900 L0 900 Z"
        fill="url(#fr-floor)"
      />
      <path
        d="M0 680 C180 640 340 664 500 684 C680 706 860 674 1030 656 C1120 646 1166 650 1200 656"
        stroke="#9fc985"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />

      {/* Two trails forking */}
      <path
        d="M552 900 C536 830 490 790 438 750 C390 714 348 688 316 654 L374 640 C410 678 454 702 504 736 C560 774 608 824 638 900 Z"
        fill="url(#fr-trail)"
      />
      <path
        d="M710 900 C734 828 790 788 846 752 C898 718 938 690 966 652 L1022 664 C988 708 944 738 892 770 C838 804 794 842 774 900 Z"
        fill="url(#fr-trail)"
      />
      <path
        d="M602 900 C606 856 614 820 632 782 C642 762 658 744 678 730"
        stroke="#8aa67f"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="2 18"
        fill="none"
        opacity="0.7"
      />
      <g fill="#c9b48b" opacity="0.8">
        <ellipse cx="418" cy="744" rx="16" ry="7" />
        <ellipse cx="878" cy="746" rx="15" ry="6" />
        <ellipse cx="560" cy="812" rx="13" ry="6" />
        <ellipse cx="812" cy="826" rx="14" ry="6" />
      </g>

      {/* Figure at the fork */}
      <g transform="translate(628 774) scale(1.3)">
        <ellipse cx="0" cy="8" rx="30" ry="7" fill="#1d3d2a" opacity="0.45" />
        <path d="M-14 6 C-16 -22 -12 -44 0 -44 C12 -44 16 -22 14 6 Z" fill="#fbf6e8" />
        <path d="M-14 6 L-18 46 L-4 46 L-2 10 Z" fill="#384b62" />
        <path d="M14 6 L18 46 L4 46 L2 10 Z" fill="#30425a" />
        <rect x="-5" y="-48" width="10" height="10" rx="4" fill="#e7b58d" />
        <circle cx="0" cy="-58" r="15" fill="#33302b" />
        <path d="M-10 -68 C-5 -75 6 -75 11 -68" stroke="#4d483f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M14 -30 C26 -44 34 -56 44 -66" stroke="#fbf6e8" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="45" cy="-67" r="5" fill="#e7b58d" />
        <g transform="translate(50 -78) rotate(-14)">
          <path d="M0 0 L34 5 L7 11 Z" fill="#fffdf6" />
          <path d="M7 11 L34 5 L11 18 Z" fill="#e8e2d0" />
        </g>
      </g>

      {/* ferns, mushrooms, flowers */}
      <g stroke="#245a45" strokeWidth="3.4" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M160 800 q16 -32 36 -46 M166 806 q-4 -30 -20 -44 M176 804 q20 -24 44 -30" />
        <path d="M860 822 q16 -32 36 -46 M866 828 q-4 -30 -20 -44 M876 826 q20 -24 44 -30" />
        <path d="M1040 780 q14 -28 30 -40 M1046 786 q-4 -26 -18 -38" />
        <path d="M300 850 q14 -28 30 -40 M306 856 q-4 -26 -18 -38" />
        <path d="M720 690 q12 -24 26 -34 M726 696 q-4 -22 -16 -32" />
      </g>
      <g>
        <circle cx="368" cy="770" r="5.5" fill="#fffaf0" />
        <circle cx="368" cy="770" r="2" fill="#f6d879" />
        <circle cx="650" cy="822" r="5" fill="#f6d879" />
        <circle cx="836" cy="784" r="5.5" fill="#fffaf0" />
        <circle cx="836" cy="784" r="2" fill="#f6d879" />
        <circle cx="472" cy="826" r="4.5" fill="#f4a58c" />
        <circle cx="988" cy="806" r="5" fill="#fffaf0" />
        <circle cx="240" cy="828" r="4.5" fill="#f6d879" />
        <circle cx="1108" cy="724" r="5" fill="#f4a58c" />
      </g>
      {/* mushrooms */}
      <g>
        <rect x="908" y="790" width="8" height="18" rx="3" fill="#f3e7cf" />
        <path d="M898 792 C900 776 924 776 926 792 Z" fill="#d9693f" />
        <circle cx="908" cy="786" r="2.2" fill="#fff6e4" />
        <circle cx="918" cy="783" r="1.8" fill="#fff6e4" />
        <rect x="246" y="776" width="7" height="16" rx="3" fill="#f3e7cf" />
        <path d="M238 778 C240 764 260 764 262 778 Z" fill="#e7a26e" />
      </g>
      {/* glowing dust in the shafts */}
      <g fill="#fff6cf">
        <circle cx="360" cy="330" r="3.4" className="art-glow" />
        <circle cx="430" cy="470" r="2.6" className="art-glow" style={{ animationDelay: "1s" }} />
        <circle cx="320" cy="560" r="3" />
        <circle cx="760" cy="420" r="3" className="art-glow" style={{ animationDelay: "0.5s" }} />
        <circle cx="840" cy="560" r="2.6" />
      </g>

      {/* moss puffs at the fork */}
      <MossPuff x={1086} y={844} s={1.05} delay={0.4} />
      <MossPuff x={1128} y={856} s={0.72} delay={2} />
      <MossPuff x={292} y={694} s={0.8} delay={1.4} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Work 01 — ThitKhet Reader: summer meadow by the pond               */
/* ------------------------------------------------------------------ */

/** ThitKhet Reader: reading under a camphor tree beside a summer pond. */
export function ReadingHillScene({ className }: SceneProps) {
  const pages: [number, number, number, number][] = [
    [806, 452, -16, 1.0],
    [698, 388, -28, 0.92],
    [598, 312, -10, 0.84],
    [490, 242, -32, 0.76],
    [392, 164, 8, 0.68],
  ];
  return (
    <svg
      viewBox="0 0 1200 675"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="rk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f86c8" />
          <stop offset="40%" stopColor="#86bce0" />
          <stop offset="68%" stopColor="#cfe5e9" />
          <stop offset="86%" stopColor="#f4ecd0" />
          <stop offset="100%" stopColor="#f6ddb0" />
        </linearGradient>
        <radialGradient id="rk-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff8e0" stopOpacity="1" />
          <stop offset="42%" stopColor="#ffe9b5" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffe9b5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rk-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcf1f4" />
          <stop offset="45%" stopColor="#9fd0e0" />
          <stop offset="100%" stopColor="#6eaec8" />
        </linearGradient>
        <linearGradient id="rk-hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a6ce8b" />
          <stop offset="100%" stopColor="#6fa76f" />
        </linearGradient>
        <linearGradient id="rk-hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6aa867" />
          <stop offset="100%" stopColor="#3c7a50" />
        </linearGradient>
        <linearGradient id="rk-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4c8a54" />
          <stop offset="100%" stopColor="#2b5e41" />
        </linearGradient>
      </defs>

      <rect width="1200" height="675" fill="url(#rk-sky)" />
      <circle cx="250" cy="200" r="250" fill="url(#rk-sun)" />
      <circle cx="250" cy="184" r="38" fill="#fff8e4" opacity="0.95" />

      <g stroke="#48657a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.55">
        <path d="M470 110 q9 -9 18 0 q9 -9 18 0" />
        <path d="M538 80 q8 -8 16 0 q8 -8 16 0" />
      </g>

      <g className="art-drift">
        <Cloud x={880} y={128} s={1.2} o={0.97} />
        <Cloud x={520} y={140} s={0.62} o={0.88} />
        <Cloud x={1110} y={190} s={0.56} o={0.85} />
      </g>
      <g className="art-drift" style={{ animationDuration: "34s", animationDirection: "alternate-reverse" }}>
        <Cloud x={690} y={84} s={0.4} o={0.72} />
      </g>

      {/* distant mountains and forest */}
      <path
        d="M0 348 C110 304 230 322 340 342 C460 364 560 314 700 324 C840 334 960 302 1080 318 C1140 326 1176 336 1200 340 L1200 470 L0 470 Z"
        fill="#aac8db"
        opacity="0.82"
      />
      <path
        d="M0 380 C140 350 280 364 420 378 C560 392 690 362 840 368 C980 374 1100 356 1200 366 L1200 470 L0 470 Z"
        fill="#7fad98"
        opacity="0.75"
      />

      {/* Hills */}
      <path
        d="M0 418 C180 372 360 388 540 420 C680 444 800 448 960 440 L960 675 L0 675 Z"
        fill="url(#rk-hill1)"
      />
      <path
        d="M0 420 C180 374 360 390 540 422 C680 446 800 450 960 442"
        stroke="#cfe5a4"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      <path
        d="M430 675 C520 552 720 448 940 434 C1040 428 1140 440 1200 452 L1200 675 Z"
        fill="url(#rk-hill2)"
      />
      <ellipse className="art-cloud-shadow" cx="640" cy="600" rx="200" ry="32" fill="#153b27" opacity="0.13" />

      {/* Summer pond nestled on the hill below the tree */}
      <g>
        <path d="M872 564 C952 534 1090 528 1200 540 L1200 648 C1100 662 964 656 888 628 C862 616 858 584 872 564 Z" fill="url(#rk-lake)" />
        <ellipse cx="1014" cy="560" rx="138" ry="10" fill="#e8f7f8" opacity="0.5" />
        <g className="art-shimmer" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.78">
          <path d="M902 578 h44 M974 590 h56 M1058 578 h40 M1098 604 h48 M926 610 h36" />
        </g>
        <g fill="#3f7d56">
          <ellipse cx="1010" cy="594" rx="30" ry="9" />
          <ellipse cx="1062" cy="604" rx="22" ry="7" />
          <ellipse cx="952" cy="606" rx="18" ry="6" />
        </g>
        <circle cx="1016" cy="588" r="5.4" fill="#f6c6cd" />
        <circle cx="1016" cy="588" r="2.2" fill="#f6d879" />
        <circle cx="1067" cy="600" r="4" fill="#fffaf0" />
        <g stroke="#3e7751" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M1148 552 C1150 532 1158 516 1168 502 M1162 554 C1162 536 1156 520 1146 508" />
        </g>
      </g>

      <SummerTree x={902} y={452} s={1.2} id="rk-tree" />

      {/* reader under the tree */}
      <g transform="translate(738 502) scale(1.3)">
        <ellipse cx="6" cy="8" rx="48" ry="10" fill="#1d3d2a" opacity="0.42" />
        <path d="M-32 2 C-22 -13 22 -13 36 2 C26 11 -22 11 -32 2 Z" fill="#384b62" />
        <path d="M-27 2 C-31 -32 -19 -54 0 -54 C19 -54 31 -32 27 2 Z" fill="#fbf6e8" />
        <path d="M-25 -35 C-37 -27 -39 -12 -31 -4" stroke="#fbf6e8" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M25 -35 C37 -27 39 -12 31 -4" stroke="#fbf6e8" strokeWidth="11" strokeLinecap="round" fill="none" />
        <g transform="translate(0 -25)">
          <path d="M-27 -8 C-14 -14 -4 -12 0 -6 L0 14 C-6 8 -16 6 -27 10 Z" fill="#fffaf0" />
          <path d="M27 -8 C14 -14 4 -12 0 -6 L0 14 C6 8 16 6 27 10 Z" fill="#f3e9d2" />
          <path d="M0 -6 L0 14" stroke="#c9b999" strokeWidth="2" />
        </g>
        <rect x="-6" y="-56" width="12" height="12" rx="4" fill="#e7b58d" />
        <circle cx="0" cy="-68" r="17" fill="#33302b" />
        <path d="M-12 -81 C-6 -88 7 -88 13 -81" stroke="#4d483f" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* book stack and its hidden moss puff */}
      <g transform="translate(632 552)">
        <rect x="0" y="16" width="88" height="16" rx="4" fill="#3f7d56" />
        <rect x="8" y="2" width="74" height="16" rx="4" fill="#f5e7cd" />
        <rect x="-2" y="-12" width="64" height="16" rx="4" fill="#e7a26e" />
      </g>
      <MossPuff x={612} y={522} s={0.88} delay={0.5} />

      {/* pages and paper birds */}
      {pages.map(([x, y, r, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <g className="art-page" style={{ animationDelay: `${i * 0.9}s`, animationDuration: `${7 + i * 0.6}s` }}>
            <rect x="-22" y="-28" width="44" height="56" rx="5" fill="#fdf8ea" stroke="#d8c9a8" strokeWidth="1.6" />
            <path d="M-13 -14 H13 M-13 -4 H13 M-13 6 H8 M-13 16 H11" stroke="#b9a888" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      ))}
      <g transform="translate(520 258) rotate(-12)">
        <path d="M0 0 L30 8 L6 20 Z" fill="#fffdf6" />
        <path d="M6 20 L30 8 L13 30 Z" fill="#e8e2d0" />
      </g>
      <g transform="translate(640 186) rotate(-4) scale(0.8)">
        <path d="M0 0 L30 8 L6 20 Z" fill="#fffdf6" />
        <path d="M6 20 L30 8 L13 30 Z" fill="#e8e2d0" />
      </g>

      {/* foreground hill */}
      <path
        d="M0 582 C220 540 480 560 720 600 C900 630 1060 620 1200 590 L1200 675 L0 675 Z"
        fill="url(#rk-front)"
      />
      <path
        d="M0 584 C220 542 480 562 720 602 C900 632 1060 622 1200 592"
        stroke="#a9cf84"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path d="M0 642 C300 626 700 642 1200 630 L1200 675 L0 675 Z" fill="#255239" />

      {/* wildflowers */}
      {(
        [
          [96, 622, "#fffaf0", 4], [212, 596, "#f6d879", 3.5], [338, 628, "#e8654f", 3.5],
          [452, 612, "#fffaf0", 4], [566, 636, "#f6d879", 3.5], [1084, 620, "#fffaf0", 4],
          [1164, 600, "#e8654f", 3.5], [978, 646, "#f6d879", 3.5], [834, 650, "#fffaf0", 3],
        ] as [number, number, string, number][]
      ).map(([x, y, color, r], i) => (
        <g key={i}>
          <path d={`M${x} ${y + r + 2} q2 -11 0 -18`} stroke="#1f4d36" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.75" />
          <circle cx={x} cy={y - 5} r={r} fill={color} />
          <circle cx={x} cy={y - 5} r={r * 0.36} fill={color === "#fffaf0" ? "#f6d879" : color === "#f6d879" ? "#c9862e" : "#8c2f24"} />
        </g>
      ))}
      <g stroke="#2b5d41" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
        <path d="M140 630 q4 -20 9 -28 M158 634 q-2 -18 -8 -26 M176 632 q6 -16 14 -22" />
        <path d="M1020 640 q4 -20 9 -28 M1038 644 q-2 -18 -8 -26 M1056 642 q6 -16 14 -22" />
        <path d="M430 628 q4 -18 9 -26 M448 632 q-2 -16 -8 -24" />
      </g>
      <Butterfly x={518} y={462} s={0.85} tone="#f6d879" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Work 02 — Momiyuri: bright summer study desk                       */
/* ------------------------------------------------------------------ */

/** Momiyuri: an open notebook on a summer desk, a cat asleep by the window. */
export function StudyDeskScene({ className }: SceneProps) {
  const maple = (x: number, y: number, r: number, color: string, delay: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
      <g className="art-page" style={{ animationDelay: `${delay}s`, animationDuration: "9s" }}>
        <path d="M0 -9 L3 -2 L10 -4 L6 2 L11 6 L4 6 L1 11 L0 7 L-1 11 L-4 6 L-11 6 L-6 2 L-10 -4 L-3 -2 Z" fill={color} />
      </g>
    </g>
  );
  return (
    <svg
      viewBox="0 0 1200 675"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf2de" />
          <stop offset="100%" stopColor="#eed9b8" />
        </linearGradient>
        <linearGradient id="sk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f86c8" />
          <stop offset="46%" stopColor="#8ac0e2" />
          <stop offset="78%" stopColor="#d4e9ea" />
          <stop offset="100%" stopColor="#f3edcf" />
        </linearGradient>
        <linearGradient id="sk-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4a678" />
          <stop offset="100%" stopColor="#ad7e51" />
        </linearGradient>
        <linearGradient id="sk-wood-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bf9164" />
          <stop offset="100%" stopColor="#9d7049" />
        </linearGradient>
        <linearGradient id="sk-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff2c2" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff2c2" stopOpacity="0" />
        </linearGradient>
        <clipPath id="sk-win">
          <rect x="74" y="52" width="500" height="404" rx="22" />
        </clipPath>
      </defs>

      <rect width="1200" height="675" fill="url(#sk-wall)" />
      {/* dappled leaf shadows on wall */}
      <g fill="#3f6d4d" opacity="0.09">
        <ellipse cx="646" cy="70" rx="46" ry="20" transform="rotate(-20 646 70)" />
        <ellipse cx="700" cy="130" rx="40" ry="18" transform="rotate(14 700 130)" />
        <ellipse cx="1070" cy="70" rx="52" ry="22" transform="rotate(-16 1070 70)" />
      </g>

      {/* Window onto summer */}
      <rect x="74" y="52" width="500" height="404" rx="22" fill="url(#sk-sky)" />
      <g clipPath="url(#sk-win)">
        <circle cx="474" cy="212" r="140" fill="#fff5d2" opacity="0.6" />
        <circle cx="474" cy="196" r="34" fill="#fff8e4" opacity="0.95" />
        <g className="art-drift" style={{ animationDuration: "30s" }}>
          <Cloud x={262} y={206} s={0.62} o={0.96} />
          <Cloud x={560} y={150} s={0.44} o={0.86} />
        </g>
        <path d="M40 300 C140 262 240 270 330 286 C420 302 480 284 580 268 L580 470 L40 470 Z" fill="#8fbd83" />
        <path d="M40 342 C170 312 300 324 420 342 C492 352 540 344 580 334 L580 470 L40 470 Z" fill="#62a06b" />
        {/* lush tree in the window */}
        <g transform="translate(398 388) scale(0.6)">
          <rect x="-10" y="-146" width="22" height="152" rx="7" fill="#5d4532" />
          <ellipse cx="-84" cy="-162" rx="84" ry="66" fill="#326a49" />
          <ellipse cx="78" cy="-170" rx="88" ry="68" fill="#3d7a53" />
          <ellipse cx="0" cy="-222" rx="114" ry="88" fill="#52915c" />
          <ellipse cx="-42" cy="-250" rx="62" ry="42" fill="#8cbd7b" opacity="0.92" />
          <ellipse cx="48" cy="-236" rx="52" ry="38" fill="#79b070" opacity="0.88" />
          <circle cx="-130" cy="-200" r="26" fill="#3f7d55" />
          <circle cx="136" cy="-214" r="24" fill="#356d4c" />
        </g>
        <Butterfly x={160} y={250} s={0.8} tone="#f6d879" />
        {maple(250, 170, -20, "#7fb468", 0.4)}
        {maple(330, 320, 25, "#9cc77d", 1.2)}
        {maple(480, 320, -30, "#6aa262", 2.2)}
      </g>
      <rect x="74" y="52" width="500" height="404" rx="22" fill="none" stroke="#b38458" strokeWidth="14" />
      <path d="M324 60 V448 M82 256 H566" stroke="#b38458" strokeWidth="10" />
      <rect x="54" y="456" width="540" height="18" rx="8" fill="#d4ab7f" />

      {/* Billowing sheer curtain */}
      <g className="art-sway" style={{ animationDuration: "9s" }}>
        <path d="M48 40 C24 178 62 312 20 466 C60 438 92 378 82 274 C74 194 76 116 84 56 Z" fill="#fdfbf3" opacity="0.93" />
        <path d="M96 40 C122 172 86 322 116 480 C82 436 76 372 86 276 C92 196 92 120 86 56 Z" fill="#fffefa" opacity="0.82" />
      </g>

      {/* Sunbeam + dust motes */}
      <path d="M88 300 L580 300 L640 640 L40 600 Z" fill="url(#sk-beam)" opacity="0.75" />

      {/* Wall shelf + plant */}
      <rect x="650" y="120" width="250" height="14" rx="5" fill="url(#sk-wood)" />
      <g>
        <rect x="668" y="62" width="18" height="58" rx="3" fill="#4f8a5c" />
        <rect x="690" y="72" width="14" height="48" rx="3" fill="#e7a26e" />
        <rect x="708" y="56" width="20" height="64" rx="3" fill="#f5e7cd" />
        <rect x="732" y="68" width="14" height="52" rx="3" fill="#3f6d52" />
        <rect x="812" y="82" width="38" height="32" rx="7" fill="#e7a26e" />
        <path d="M831 82 C818 64 814 52 818 38 M831 82 C832 58 838 46 846 36 M831 82 C846 66 858 60 868 56" stroke="#4f8a5c" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <circle cx="818" cy="36" r="8" fill="#6fa05e" />
        <circle cx="847" cy="34" r="9" fill="#84b26c" />
        <circle cx="870" cy="54" r="7" fill="#5c9455" />
      </g>

      {/* Framed summer print */}
      <g transform="translate(950 84)">
        <rect width="170" height="120" rx="6" fill="#fbf6ea" stroke="#b38458" strokeWidth="8" />
        <rect x="10" y="10" width="150" height="100" fill="#8ac0e2" />
        <circle cx="118" cy="42" r="16" fill="#f6d879" />
        <path d="M10 92 C46 66 76 74 104 78 C126 82 142 74 160 66 V110 H10 Z" fill="#5d9b68" />
        <path d="M10 100 C50 82 90 90 124 96 C140 98 152 94 160 90 V110 H10 Z" fill="#3f7d55" />
      </g>

      {/* Desk */}
      <rect x="20" y="530" width="1160" height="30" rx="10" fill="url(#sk-wood)" />
      <rect x="20" y="560" width="1160" height="115" fill="url(#sk-wood-front)" />
      <path d="M60 600 H540 M620 600 H1140" stroke="#8a623f" strokeWidth="5" opacity="0.5" />
      <path d="M60 646 H540 M620 646 H1140" stroke="#8a623f" strokeWidth="4" opacity="0.35" />

      {/* Stack of books */}
      <g transform="translate(120 486)">
        <rect x="0" y="34" width="184" height="22" rx="6" fill="#3f7d56" />
        <rect x="14" y="14" width="154" height="22" rx="6" fill="#f5e7cd" />
        <rect x="6" y="-6" width="138" height="22" rx="6" fill="#e7a26e" />
        <rect x="122" y="-6" width="10" height="26" fill="#c0503a" />
      </g>

      {/* Open notebook with kana practice */}
      <g transform="translate(330 520)">
        <ellipse cx="220" cy="48" rx="230" ry="8" fill="#8a6a48" opacity="0.22" />
        <path d="M0 16 C70 4 150 4 212 14 L208 58 C146 48 70 50 4 60 Z" fill="#fffaf0" stroke="#d8c7a4" strokeWidth="2.5" />
        <path d="M212 14 C272 4 352 6 424 18 L418 62 C350 52 272 50 208 58 Z" fill="#f9f0dc" stroke="#d8c7a4" strokeWidth="2.5" />
        <path d="M212 14 L208 58" stroke="#c9b58f" strokeWidth="3" />
        <g stroke="#4a463c" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.8">
          <path d="M42 26 C58 20 74 22 84 24 M50 34 C62 30 76 30 88 32 C94 38 86 45 70 45 C54 45 46 41 50 35" />
          <path d="M118 26 C130 22 142 24 150 26 M134 30 C126 39 124 46 134 50 C144 52 152 44 150 37" />
          <path d="M250 28 C264 22 280 24 290 28 M262 37 C256 45 266 50 278 48 C288 46 290 39 284 35" />
          <path d="M322 26 C334 30 348 34 360 32 M334 24 C328 35 332 45 344 45 C354 45 360 39 358 33" />
          <path d="M382 28 C392 24 400 28 396 35 C392 42 382 42 376 40" />
        </g>
        {/* pencil */}
        <g transform="translate(244 54) rotate(-16)">
          <rect x="0" y="0" width="128" height="10" rx="3" fill="#e7a26e" />
          <path d="M128 0 L146 5 L128 10 Z" fill="#f3e2c8" />
          <path d="M140 3 L146 5 L140 7 Z" fill="#33302b" />
        </g>
      </g>

      {/* Iced mug of tea with steam */}
      <g transform="translate(842 456)">
        <ellipse cx="32" cy="70" rx="34" ry="7" fill="#8a6a48" opacity="0.28" />
        <rect x="0" y="16" width="64" height="52" rx="12" fill="#dff0f2" opacity="0.88" stroke="#7fb2c6" strokeWidth="4" />
        <rect x="4" y="30" width="56" height="24" rx="6" fill="#e9b96e" opacity="0.7" />
        <rect x="12" y="22" width="14" height="14" rx="3" fill="#ffffff" opacity="0.55" transform="rotate(-12 12 22)" />
        <path d="M64 28 C82 30 82 52 64 52" stroke="#7fb2c6" strokeWidth="6" fill="none" />
        <path d="M36 14 L48 -8" stroke="#8a6a48" strokeWidth="5" strokeLinecap="round" />
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${18 + i * 16} 8)`}>
            <g className="art-steam" style={{ animationDelay: `${i * 1.3}s` }}>
              <path d="M0 2 C-6 -6 6 -12 0 -22 C-4 -28 2 -32 0 -38" stroke="#c9bfa9" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.7" />
            </g>
          </g>
        ))}
      </g>

      {/* Vase of daisies with a hidden moss puff */}
      <g transform="translate(714 420)">
        <rect x="0" y="34" width="44" height="46" rx="9" fill="#cfe3e8" stroke="#8fb8c6" strokeWidth="3" />
        <path d="M22 34 C10 12 2 0 -4 -14 M22 34 C20 8 24 -10 34 -26 M22 34 C36 16 48 8 60 4" stroke="#3f7c54" strokeWidth="4" strokeLinecap="round" fill="none" />
        {[-4, 34, 60].map((x, i) => (
          <g key={i} transform={`translate(${x} ${i === 0 ? -16 : i === 1 ? -28 : 2})`}>
            <circle cx="0" cy="0" r="5.5" fill="#f6d879" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse key={a} cx="0" cy="-8" rx="3.4" ry="6" fill="#fffaf0" transform={`rotate(${a} 0 0)`} />
            ))}
          </g>
        ))}
      </g>
      <MossPuff x={690} y={500} s={0.82} delay={1.1} />

      {/* Sleeping cat on a sunny windowsill of the desk */}
      <g transform="translate(1000 494)">
        <ellipse cx="56" cy="38" rx="74" ry="8" fill="#8a6a48" opacity="0.28" />
        <path d="M118 26 C150 24 154 4 132 4" stroke="#e2a969" strokeWidth="12" strokeLinecap="round" fill="none" />
        <ellipse cx="58" cy="24" rx="72" ry="26" fill="#f6ead4" />
        <ellipse cx="30" cy="15" rx="30" ry="20" fill="#f2c879" opacity="0.55" />
        <circle cx="-4" cy="18" r="26" fill="#f6ead4" />
        <path d="M-26 2 L-22 -20 L-6 -4 Z" fill="#f6ead4" />
        <path d="M8 -2 L22 -18 L20 8 Z" fill="#f6ead4" />
        <path d="M-22 2 L-20 -12 L-10 -2 Z" fill="#f2b7a0" />
        <path d="M12 -2 L20 -12 L18 2 Z" fill="#f2b7a0" />
        <path d="M-18 18 q6 5 12 0 M6 18 q6 5 12 0" stroke="#4a463c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M-2 26 q4 4 8 0" stroke="#c98a7a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Experience — summer countryside road                               */
/* ------------------------------------------------------------------ */

type Stop = { x: number; y: number };

/** Stop coordinates shared with the Experience component (1600×900 viewBox). */
export const JOURNEY_STOPS: Stop[] = [
  { x: 300, y: 748 },
  { x: 520, y: 676 },
  { x: 720, y: 606 },
  { x: 920, y: 620 },
  { x: 1130, y: 528 },
  { x: 1360, y: 460 },
];

/** Experience: a summer lane through rice fields and hills, past six stops. */
export function JourneyRoadScene({ className }: SceneProps) {
  const road =
    "M 170 900 C 250 800 400 782 520 722 C 660 652 720 642 840 640 C 960 638 1000 582 1080 542 C 1180 492 1300 478 1420 462";
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="jr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f86c8" />
          <stop offset="38%" stopColor="#86bce0" />
          <stop offset="66%" stopColor="#cbe4ea" />
          <stop offset="84%" stopColor="#f4ecd0" />
          <stop offset="100%" stopColor="#f6ddb0" />
        </linearGradient>
        <radialGradient id="jr-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff8e0" stopOpacity="1" />
          <stop offset="46%" stopColor="#ffe9b5" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#ffe9b5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jr-paddy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d6eff2" />
          <stop offset="55%" stopColor="#9fd0df" />
          <stop offset="100%" stopColor="#77b2c3" />
        </linearGradient>
        <linearGradient id="jr-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c3e3ec" />
          <stop offset="100%" stopColor="#7bb4ce" />
        </linearGradient>
        <linearGradient id="jr-hill-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a9d092" />
          <stop offset="100%" stopColor="#77ad74" />
        </linearGradient>
        <linearGradient id="jr-hill-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#74b06d" />
          <stop offset="100%" stopColor="#478457" />
        </linearGradient>
        <linearGradient id="jr-hill-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52915a" />
          <stop offset="100%" stopColor="#2f6242" />
        </linearGradient>
        <linearGradient id="jr-hill-d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f7d4f" />
          <stop offset="100%" stopColor="#28553e" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#jr-sky)" />
      <circle cx="1270" cy="330" r="290" fill="url(#jr-sun)" />
      <circle cx="1270" cy="306" r="44" fill="#fff8e4" opacity="0.95" />

      <g stroke="#48657a" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.55">
        <path d="M640 172 q10 -10 20 0 q10 -10 20 0" />
        <path d="M712 132 q8 -8 16 0 q8 -8 16 0" />
        <path d="M802 192 q8 -8 16 0 q8 -8 16 0" />
      </g>

      <g className="art-drift">
        <Cloud x={900} y={150} s={1.4} o={0.98} />
        <Cloud x={350} y={190} s={0.86} o={0.94} />
        <Cloud x={1420} y={210} s={0.7} o={0.9} />
      </g>
      <g className="art-drift" style={{ animationDuration: "36s", animationDirection: "alternate-reverse" }}>
        <Cloud x={1540} y={118} s={0.5} o={0.78} />
        <Cloud x={640} y={96} s={0.44} o={0.7} />
      </g>

      {/* distant blue mountains and forest line */}
      <path
        d="M0 470 C140 400 280 430 420 466 C560 502 660 430 820 450 C960 468 1060 452 1160 470 L1160 600 L0 600 Z"
        fill="#aac8db"
        opacity="0.85"
      />
      <path d="M1160 468 C1310 456 1470 458 1600 466 L1600 590 L1160 590 Z" fill="url(#jr-sea)" />
      <g stroke="#fffdf5" strokeWidth="3" strokeLinecap="round" opacity="0.6">
        <path d="M1290 498 h60 M1394 520 h78 M1500 492 h44 M1336 542 h52" />
      </g>

      {/* Distant town by the water */}
      <g transform="translate(1378 428)">
        <rect x="0" y="6" width="22" height="18" fill="#f5e8cd" />
        <path d="M-4 6 L11 -6 L26 6 Z" fill="#c9775a" />
        <rect x="30" y="0" width="26" height="24" fill="#fdf2da" />
        <path d="M26 0 L43 -12 L60 0 Z" fill="#b86245" />
        <rect x="64" y="8" width="18" height="16" fill="#e9d8b8" />
        <path d="M60 8 L73 -4 L86 8 Z" fill="#c9775a" />
      </g>

      {/* Hills with summer fields */}
      <path
        d="M0 552 C240 456 480 472 720 520 C900 556 1080 540 1240 500 C1400 462 1500 470 1600 482 L1600 900 L0 900 Z"
        fill="url(#jr-hill-a)"
      />
      <path
        d="M0 560 C240 464 480 480 720 528 C900 564 1080 548 1240 508 C1400 470 1500 478 1600 490"
        stroke="#d4e8a8"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />

      {/* Rice paddies mirroring the sky */}
      <g>
        <path d="M90 620 C200 600 330 600 470 614 C440 646 300 656 170 650 C120 648 90 636 90 620 Z" fill="url(#jr-paddy)" />
        <path d="M540 560 C630 548 720 552 800 564 C786 590 690 600 600 594 C560 590 540 576 540 560 Z" fill="url(#jr-paddy)" opacity="0.92" />
        <path d="M1240 560 C1320 546 1400 546 1480 556 C1460 580 1370 588 1280 582 C1250 580 1236 570 1240 560 Z" fill="url(#jr-paddy)" opacity="0.9" />
        <g stroke="#eef9fa" strokeWidth="2.6" strokeLinecap="round" opacity="0.7">
          <path d="M150 626 h48 M260 634 h60 M360 622 h40 M600 568 h44 M680 578 h52 M1300 566 h40 M1380 572 h44" />
        </g>
        {/* green bunds / seedlings */}
        <g stroke="#3f7d55" strokeWidth="4" strokeLinecap="round" opacity="0.75">
          <path d="M120 612 q3 -10 6 -14 M134 612 q1 -9 -2 -14 M148 612 q4 -9 8 -12" />
          <path d="M210 616 q3 -10 6 -14 M224 616 q1 -9 -2 -14 M238 616 q4 -9 8 -12" />
          <path d="M330 610 q3 -9 6 -13 M344 610 q1 -8 -2 -13" />
          <path d="M580 556 q3 -9 6 -13 M594 556 q1 -8 -2 -13 M700 562 q3 -9 6 -13 M714 562 q1 -8 -2 -13" />
          <path d="M1310 552 q3 -9 6 -13 M1324 552 q1 -8 -2 -13 M1430 552 q3 -9 6 -13 M1444 552 q1 -8 -2 -13" />
        </g>
      </g>

      <path
        d="M0 660 C260 580 560 606 820 656 C1040 698 1280 664 1600 606 L1600 900 L0 900 Z"
        fill="url(#jr-hill-b)"
      />
      <path
        d="M0 660 C260 580 560 606 820 656 C1040 698 1280 664 1600 606"
        stroke="#bfe098"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M0 772 C320 712 700 732 1040 792 C1280 832 1460 812 1600 782 L1600 900 L0 900 Z"
        fill="url(#jr-hill-c)"
      />
      <path d="M0 862 C400 834 900 852 1600 842 L1600 900 L0 900 Z" fill="url(#jr-hill-d)" />

      {/* rolling cloud shadows across fields */}
      <ellipse className="art-cloud-shadow" cx="520" cy="700" rx="240" ry="36" fill="#103523" opacity="0.14" />
      <ellipse className="art-cloud-shadow" cx="1230" cy="720" rx="200" ry="30" fill="#103523" opacity="0.12" style={{ animationDelay: "-9s" }} />

      {/* The big camphor tree left of the road */}
      <SummerTree x={372} y={604} s={0.92} id="jr-tree" />

      {/* Trees and bushes */}
      <g>
        {(
          [
            [130, 690, 0.7, "a"], [640, 606, 0.56, "b"], [1016, 634, 0.62, "c"], [1234, 560, 0.5, "d"],
            [1496, 520, 0.46, "e"], [150, 640, 0.42, "f"], [780, 650, 0.4, "g", true],
          ] as [number, number, number, string, boolean?][]
        ).map(([x, y, s, id, simple]) => (
          <g key={id} transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x="-9" y="-112" width="18" height="116" rx="6" fill="#5d4532" />
            {!simple && <ellipse cx="-68" cy="-128" rx="72" ry="58" fill="#326a49" />}
            <ellipse cx="62" cy="-136" rx="76" ry="60" fill="#3d7a53" />
            <ellipse cx="0" cy="-172" rx="96" ry="74" fill="#4f8e5d" />
            <ellipse cx="-36" cy="-198" rx="54" ry="36" fill="#8cbd7b" opacity="0.9" />
            <ellipse cx="42" cy="-186" rx="44" ry="32" fill="#79b070" opacity="0.85" />
          </g>
        ))}
      </g>

      {/* Winding summer road */}
      <g fill="none" strokeLinecap="round">
        <path d={road} stroke="#b98f60" strokeWidth="58" opacity="0.9" />
        <path d={road} stroke="#f3e4c0" strokeWidth="46" />
        <path d={road} stroke="#d9bd8f" strokeWidth="22" opacity="0.55" />
        <path d={road} stroke="#b99b6e" strokeWidth="4" strokeDasharray="2 22" />
      </g>

      {/* Landmark icons (one per stop) */}
      {/* 0 — Aohn Phwa: noodle bowl */}
      <g transform="translate(244 690)">
        <g className="art-sway-soft">
          <path d="M-30 8 C-28 28 -14 36 0 36 C14 36 28 28 30 8 Z" fill="#fbf6ea" stroke="#2f3a32" strokeWidth="3.5" />
          <path d="M-26 8 C-14 14 14 14 26 8" stroke="#e7a26e" strokeWidth="4" fill="none" />
          <path d="M-8 -2 C-12 -12 2 -14 -2 -24 M8 -2 C4 -12 18 -14 14 -24" stroke="#cfc6b3" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.85" />
          <path d="M-4 12 L26 -22 M4 16 L34 -18" stroke="#6b513c" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
      {/* 1 — Star Grade: stack of books */}
      <g transform="translate(464 618)">
        <g className="art-sway-soft" style={{ animationDelay: "0.6s" }}>
          <rect x="-26" y="18" width="52" height="14" rx="4" fill="#4f8a5c" stroke="#2f3a32" strokeWidth="3" />
          <rect x="-20" y="4" width="46" height="14" rx="4" fill="#f5e7cd" stroke="#2f3a32" strokeWidth="3" />
          <rect x="-24" y="-10" width="44" height="14" rx="4" fill="#e7a26e" stroke="#2f3a32" strokeWidth="3" />
          <path d="M10 -24 L20 -20 L10 -16 Z" fill="#c0503a" />
        </g>
      </g>
      {/* 2 — Foodburma: map pin */}
      <g transform="translate(672 542)">
        <g className="art-sway-soft" style={{ animationDelay: "1.2s" }}>
          <path d="M0 30 C-18 10 -26 -2 -26 -14 A26 26 0 1 1 26 -14 C26 -2 18 10 0 30 Z" fill="#d9693f" stroke="#2f3a32" strokeWidth="3.5" />
          <circle cx="0" cy="-14" r="9" fill="#fbf6ea" />
        </g>
      </g>
      {/* 3 — Ophir Golden Star: restaurant cloche */}
      <g transform="translate(876 556)">
        <g className="art-sway-soft" style={{ animationDelay: "1.8s" }}>
          <path d="M-30 12 A30 28 0 0 1 30 12 Z" fill="#f5ead6" stroke="#2f3a32" strokeWidth="3.5" />
          <circle cx="0" cy="-18" r="5.5" fill="#e7a26e" stroke="#2f3a32" strokeWidth="3" />
          <path d="M-38 14 H38" stroke="#2f3a32" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
      {/* 4 — Gigger: music notes */}
      <g transform="translate(1082 462)">
        <g className="art-sway-soft" style={{ animationDelay: "2.4s" }}>
          <ellipse cx="-14" cy="16" rx="10" ry="7" fill="#3f7d56" transform="rotate(-18 -14 16)" />
          <ellipse cx="16" cy="8" rx="10" ry="7" fill="#3f7d56" transform="rotate(-18 16 8)" />
          <path d="M-5 14 V-18 L25 -26 V6" stroke="#3f7d56" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M-5 -10 L25 -18" stroke="#3f7d56" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
      {/* 5 — myandemy.ai: chat bubble with a sparkle */}
      <g transform="translate(1304 398)">
        <g className="art-sway-soft" style={{ animationDelay: "3s" }}>
          <rect x="-30" y="-24" width="60" height="42" rx="14" fill="#fff6e0" stroke="#2f3a32" strokeWidth="3.5" />
          <path d="M-12 18 L-20 32 L0 19 Z" fill="#fff6e0" stroke="#2f3a32" strokeWidth="3.5" />
          <path d="M-10 -6 q8 5 16 0 M-6 -14 h12" stroke="#e7a26e" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M22 -30 L26 -22 L34 -18 L26 -14 L22 -6 L18 -14 L10 -18 L18 -22 Z" fill="#e7a26e" />
        </g>
      </g>

      {/* Foreground flowers, grass, sprites */}
      <g>
        {(
          [
            [90, 840, "#fffaf0", 4], [380, 842, "#e8654f", 4], [560, 862, "#f6d879", 4],
            [660, 820, "#fffaf0", 4], [980, 852, "#f4a58c", 4], [1180, 830, "#fffaf0", 3.5],
            [1380, 852, "#f6d879", 4], [1520, 826, "#e8654f", 3.5], [1480, 760, "#fffaf0", 3.5],
            [240, 876, "#f6d879", 4], [840, 862, "#fffaf0", 3.5], [1260, 872, "#e8654f", 3.5],
          ] as [number, number, string, number][]
        ).map(([x, y, color, r], i) => (
          <g key={i}>
            <path d={`M${x} ${y + r + 2} q2 -12 0 -20`} stroke="#1f4a36" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.75" />
            <circle cx={x} cy={y - 5} r={r} fill={color} />
            <circle cx={x} cy={y - 5} r={r * 0.36} fill={color === "#fffaf0" ? "#f6d879" : color === "#f6d879" ? "#c9862e" : "#8c2f24"} />
          </g>
        ))}
      </g>
      <g stroke="#2b6041" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
        <path d="M470 840 q4 -20 9 -28 M488 844 q-2 -18 -8 -26 M506 842 q6 -16 14 -22" />
        <path d="M1420 880 q4 -20 9 -28 M1438 884 q-2 -18 -8 -26 M1456 882 q6 -16 14 -22" />
      </g>
      <MossPuff x={452} y={596} s={0.9} delay={0.7} />
      <MossPuff x={702} y={650} s={0.72} delay={2.1} />
      <Butterfly x={812} y={540} s={0.9} tone="#f6d879" />
      <Butterfly x={1268} y={470} s={0.8} tone="#fff4dc" delay={1.2} />
    </svg>
  );
}

