import type { CSSProperties } from "react";

type SceneProps = { className?: string };

export function Cloud({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx="0" cy="44" rx="180" ry="46" fill="#cfdce2" opacity="0.5" />
      <circle cx="-108" cy="16" r="62" fill="#f6f1e2" />
      <circle cx="-44" cy="-24" r="82" fill="#fbf7ec" />
      <circle cx="42" cy="-40" r="70" fill="#fdfaf1" />
      <circle cx="104" cy="0" r="66" fill="#f8f3e5" />
      <circle cx="152" cy="26" r="44" fill="#f4efe0" />
      <ellipse cx="10" cy="40" rx="175" ry="40" fill="#f7f2e3" />
      <ellipse cx="30" cy="62" rx="150" ry="24" fill="#c9d7de" opacity="0.6" />
      <circle cx="-56" cy="-48" r="38" fill="#fffef8" opacity="0.7" />
    </g>
  );
}

const heroFlowers: [number, number, string, number][] = [
  [58, 812, "#fbf4e2", 4], [134, 830, "#e7a26e", 3.5], [212, 808, "#f2c879", 3.5],
  [292, 836, "#fbf4e2", 3], [368, 812, "#f5b8a0", 4], [462, 842, "#f2c879", 3.5],
  [548, 820, "#fbf4e2", 4], [634, 846, "#e7a26e", 3.5], [716, 826, "#fbf4e2", 3],
  [812, 852, "#f2c879", 4], [902, 840, "#f5b8a0", 3.5], [986, 860, "#fbf4e2", 4],
  [1082, 848, "#e7a26e", 3.5], [1180, 864, "#f2c879", 3], [1272, 850, "#fbf4e2", 4],
  [1362, 836, "#f5b8a0", 3.5], [1448, 824, "#fbf4e2", 3], [1528, 814, "#f2c879", 4],
  [678, 858, "#e7a26e", 3], [1152, 822, "#fbf4e2", 3], [420, 862, "#fbf4e2", 3],
];

/** Hero painting: afternoon meadow, cumulus clouds, a reader under a tree. */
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
          <stop offset="0%" stopColor="#9cc6e1" />
          <stop offset="44%" stopColor="#cfe3e8" />
          <stop offset="72%" stopColor="#f6e8c9" />
          <stop offset="100%" stopColor="#f3d6ad" />
        </linearGradient>
        <radialGradient id="hs-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff6dc" stopOpacity="0.98" />
          <stop offset="42%" stopColor="#ffe9bd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffe9bd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#aac7b3" />
          <stop offset="100%" stopColor="#8fb29c" />
        </linearGradient>
        <linearGradient id="hs-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8bb28d" />
          <stop offset="100%" stopColor="#6f9a7b" />
        </linearGradient>
        <linearGradient id="hs-hill-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#69987a" />
          <stop offset="100%" stopColor="#4a7c60" />
        </linearGradient>
        <linearGradient id="hs-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4d7d5e" />
          <stop offset="100%" stopColor="#39634d" />
        </linearGradient>
        <linearGradient id="hs-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6b513c" />
          <stop offset="100%" stopColor="#4f3a2b" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#hs-sky)" />

      {/* Sun and its haze */}
      <circle cx="430" cy="548" r="340" fill="url(#hs-sun)" />
      <circle cx="430" cy="524" r="46" fill="#fff4d8" opacity="0.92" />

      {/* Birds */}
      <g stroke="#5d7b86" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M860 168 q10 -10 20 0 q10 -10 20 0" />
        <path d="M932 132 q8 -8 16 0 q8 -8 16 0" />
        <path d="M1000 178 q7 -7 14 0 q7 -7 14 0" />
      </g>

      {/* Clouds (each in its own drifting group) */}
      <g className="art-drift">
        <Cloud x={260} y={210} s={1.25} o={0.94} />
        <Cloud x={760} y={300} s={0.72} o={0.85} />
        <Cloud x={1330} y={196} s={1.12} o={0.96} />
        <Cloud x={1130} y={386} s={0.58} o={0.72} />
      </g>
      <g className="art-drift" style={{ animationDuration: "34s", animationDirection: "alternate-reverse" }}>
        <Cloud x={540} y={392} s={0.5} o={0.65} />
        <Cloud x={1520} y={330} s={0.62} o={0.8} />
      </g>

      {/* Distant mountains */}
      <path
        d="M0 574 C120 536 220 476 340 502 C440 524 500 478 610 486 C720 494 790 532 890 522 C1010 510 1110 462 1240 488 C1360 512 1480 532 1600 512 L1600 660 L0 660 Z"
        fill="#b6ced6"
        opacity="0.65"
      />
      <path
        d="M0 600 C180 570 340 582 520 602 C700 622 860 590 1030 574 C1210 558 1420 586 1600 566 L1600 720 L0 720 Z"
        fill="url(#hs-hill-far)"
      />

      {/* Mid hills */}
      <path
        d="M0 690 C170 632 360 638 540 678 C700 714 860 738 1060 722 L1060 900 L0 900 Z"
        fill="url(#hs-hill-mid)"
      />
      <path
        d="M560 900 C640 764 860 690 1080 674 C1270 658 1450 686 1600 708 L1600 900 Z"
        fill="url(#hs-hill-near)"
      />
      <path
        d="M0 792 C220 756 480 770 740 806 C980 838 1260 850 1600 796 L1600 900 L0 900 Z"
        fill="url(#hs-hill-front)"
      />
      <path
        d="M0 858 C300 830 620 856 920 876 C1200 894 1420 882 1600 856 L1600 900 L0 900 Z"
        fill="#33594a"
      />

      {/* Soft ridge light on the near hill */}
      <path
        d="M700 770 C860 716 1010 690 1120 678"
        stroke="#d7e6c8"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />

      {/* Paper plane and its trail */}
      <path
        d="M600 372 C720 330 860 300 1052 286"
        stroke="#fffdf5"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="1 14"
        fill="none"
        opacity="0.78"
      />
      <g transform="translate(1058 286) rotate(-10)">
        <path d="M0 0 L76 10 L16 24 Z" fill="#fffdf6" />
        <path d="M16 24 L76 10 L24 40 Z" fill="#e8e2d0" />
        <path d="M0 0 L24 40 L10 26 Z" fill="#f7f1df" />
      </g>

      {/* Lone tree on the right hill */}
      <g transform="translate(1440 676)">
        <ellipse cx="0" cy="8" rx="108" ry="16" fill="#2f5440" opacity="0.45" />
        <path d="M-10 4 C-5 -52 -12 -104 -5 -156 L13 -156 C8 -104 15 -52 12 4 Z" fill="url(#hs-trunk)" />
        <path
          d="M-4 -116 C-36 -138 -62 -148 -86 -152"
          stroke="#5d4634"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M6 -126 C34 -146 60 -154 84 -158"
          stroke="#5d4634"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <g className="art-sway">
          <ellipse cx="-86" cy="-166" rx="104" ry="78" fill="#3f6e52" />
          <ellipse cx="80" cy="-176" rx="110" ry="82" fill="#4a7c5b" />
          <ellipse cx="0" cy="-218" rx="128" ry="96" fill="#558a63" />
          <ellipse cx="-42" cy="-250" rx="80" ry="54" fill="#78a67a" opacity="0.9" />
          <ellipse cx="66" cy="-236" rx="62" ry="46" fill="#6d9d72" opacity="0.85" />
          <ellipse cx="-132" cy="-142" rx="56" ry="44" fill="#4f8160" />
          <ellipse cx="140" cy="-148" rx="60" ry="46" fill="#42704f" />
        </g>
      </g>

      {/* Reader under the tree, seen from behind */}
      <g transform="translate(1236 692) scale(1.25)">
        <ellipse cx="4" cy="6" rx="46" ry="9" fill="#2f5440" opacity="0.42" />
        <path d="M-30 2 C-20 -12 20 -12 34 2 C24 10 -20 10 -30 2 Z" fill="#3c4d63" />
        <path d="M-26 2 C-30 -30 -18 -52 0 -52 C18 -52 30 -30 26 2 Z" fill="#f8f1df" />
        <path
          d="M-24 -34 C-36 -26 -38 -12 -30 -4"
          stroke="#f8f1df"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M24 -34 C36 -26 38 -12 30 -4"
          stroke="#f8f1df"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <g transform="translate(0 -24)">
          <path d="M-26 -8 C-14 -14 -4 -12 0 -6 L0 14 C-6 8 -16 6 -26 10 Z" fill="#fffaf0" />
          <path d="M26 -8 C14 -14 4 -12 0 -6 L0 14 C6 8 16 6 26 10 Z" fill="#f3e9d2" />
          <path d="M0 -6 L0 14" stroke="#c9b999" strokeWidth="2" />
        </g>
        <rect x="-6" y="-54" width="12" height="12" rx="4" fill="#e7b58d" />
        <circle cx="0" cy="-66" r="17" fill="#33302b" />
        <path d="M-12 -79 C-6 -86 7 -86 13 -79" stroke="#4d483f" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* Wildflowers and grass */}
      <g>
        {heroFlowers.map(([x, y, color, r], index) => (
          <g key={index}>
            <path
              d={`M${x} ${y + r + 2} q2 -10 0 -18`}
              stroke="#2f5440"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            <circle cx={x} cy={y - 6} r={r} fill={color} />
          </g>
        ))}
      </g>
      <g stroke="#39634d" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M1360 780 q4 -18 8 -26 M1376 784 q-2 -16 -8 -24 M1392 782 q6 -16 14 -22" />
        <path d="M1210 804 q4 -16 8 -24 M1226 808 q-2 -14 -8 -22 M1242 806 q6 -14 14 -20" />
        <path d="M980 836 q4 -16 8 -24 M996 840 q-2 -14 -8 -22 M1012 838 q6 -14 14 -20" />
      </g>
    </svg>
  );
}

/** About painting: a sunlit desk by an open window over the hills. */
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
          <stop offset="0%" stopColor="#f7eedb" />
          <stop offset="100%" stopColor="#ecd9bd" />
        </linearGradient>
        <linearGradient id="st-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d6b489" />
          <stop offset="100%" stopColor="#bd9769" />
        </linearGradient>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ec8e2" />
          <stop offset="60%" stopColor="#d5e6e6" />
          <stop offset="100%" stopColor="#f7e6c8" />
        </linearGradient>
        <linearGradient id="st-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cba176" />
          <stop offset="100%" stopColor="#a87b52" />
        </linearGradient>
        <linearGradient id="st-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4d8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff4d8" stopOpacity="0" />
        </linearGradient>
        <clipPath id="st-window">
          <rect x="408" y="150" width="318" height="470" rx="26" />
        </clipPath>
      </defs>

      <rect width="800" height="1000" fill="url(#st-wall)" />
      <rect y="760" width="800" height="240" fill="url(#st-floor)" />
      <path d="M0 760 H800" stroke="#b58a60" strokeWidth="6" opacity="0.5" />

      {/* Window with the hills beyond */}
      <rect x="408" y="150" width="318" height="470" rx="26" fill="url(#st-sky)" />
      <g clipPath="url(#st-window)">
        <circle cx="474" cy="368" r="130" fill="#fff3d2" opacity="0.6" />
        <circle cx="474" cy="358" r="34" fill="#fff6de" opacity="0.95" />
        <g className="art-drift" style={{ animationDuration: "30s" }}>
          <Cloud x={602} y={296} s={0.62} o={0.95} />
          <Cloud x={740} y={430} s={0.4} o={0.7} />
        </g>
        <path
          d="M372 566 C450 506 520 512 584 526 C646 540 700 522 760 502 L760 660 L372 660 Z"
          fill="#93b797"
        />
        <path
          d="M372 606 C470 566 560 572 640 590 C690 600 724 592 760 580 L760 660 L372 660 Z"
          fill="#6e9a79"
        />
        <circle cx="640" cy="486" r="18" fill="#4a7c5b" />
        <circle cx="666" cy="494" r="14" fill="#558a63" />
        <rect x="651" y="494" width="4" height="20" fill="#5d4634" />
      </g>
      <rect
        x="408"
        y="150"
        width="318"
        height="470"
        rx="26"
        fill="none"
        stroke="#b98e64"
        strokeWidth="14"
      />
      <path d="M567 158 V612 M416 386 H718" stroke="#b98e64" strokeWidth="10" />
      <rect x="382" y="624" width="370" height="20" rx="9" fill="#d2ab80" />

      {/* Curtains drifting in */}
      <path
        d="M372 122 C350 250 384 380 344 536 C382 512 410 452 402 346 C396 264 396 188 402 130 Z"
        fill="#fbf7ec"
        opacity="0.88"
      />
      <path
        d="M416 122 C436 240 406 384 430 540 C400 500 396 440 404 344 C408 264 408 190 402 130 Z"
        fill="#fffdf6"
        opacity="0.78"
      />

      {/* Sunbeam and dust motes */}
      <path d="M420 410 L704 410 L488 880 L132 812 Z" fill="url(#st-beam)" opacity="0.75" />
      <g fill="#fff6dd" opacity="0.8">
        <circle cx="512" cy="512" r="3.5" />
        <circle cx="560" cy="584" r="2.5" />
        <circle cx="470" cy="640" r="3" />
        <circle cx="612" cy="664" r="2.5" />
        <circle cx="534" cy="726" r="3" />
      </g>

      {/* Wall shelf */}
      <rect x="62" y="228" width="250" height="14" rx="5" fill="url(#st-wood)" />
      <g>
        <rect x="78" y="156" width="20" height="72" rx="3" fill="#6f9a7b" />
        <rect x="102" y="168" width="16" height="60" rx="3" fill="#e7a26e" />
        <rect x="122" y="148" width="24" height="80" rx="3" fill="#f3e2c8" />
        <rect x="150" y="164" width="18" height="64" rx="3" fill="#5c8a6b" />
        <rect x="172" y="154" width="14" height="74" rx="3" fill="#8db9d4" />
        {/* tiny plant */}
        <rect x="236" y="196" width="34" height="32" rx="7" fill="#e7a26e" />
        <path
          d="M253 196 C240 176 236 166 240 154 M253 196 C252 172 254 160 262 148 M253 196 C266 178 274 170 282 166"
          stroke="#4f7a5b"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Desk and legs */}
      <rect x="66" y="650" width="570" height="28" rx="10" fill="url(#st-wood)" />
      <rect x="106" y="678" width="24" height="170" rx="6" fill="#a87b52" />
      <rect x="536" y="678" width="24" height="170" rx="6" fill="#a87b52" />

      {/* Books on the left */}
      <g>
        <rect x="148" y="620" width="134" height="20" rx="5" fill="#5c8a6b" />
        <rect x="160" y="602" width="114" height="20" rx="5" fill="#f3e2c8" />
        <rect x="142" y="584" width="102" height="20" rx="5" fill="#e7a26e" />
      </g>

      {/* Laptop, seen from behind with a leaf sticker */}
      <g>
        <path
          d="M334 650 L350 556 L440 556 L456 650 Z"
          fill="#eae4d6"
          stroke="#9b9585"
          strokeWidth="4"
        />
        <rect x="314" y="644" width="162" height="13" rx="5" fill="#cfc9bb" />
        <path
          d="M386 606 C372 594 372 578 388 568 C392 586 402 594 414 604 C402 612 390 612 386 606 Z"
          fill="#4f7a5b"
          opacity="0.9"
        />
      </g>

      {/* Mug with steam */}
      <g transform="translate(506 596)">
        <rect x="0" y="18" width="44" height="34" rx="8" fill="#e7a26e" />
        <path d="M44 26 C58 26 58 44 44 44" stroke="#e7a26e" strokeWidth="7" fill="none" />
        <path d="M14 8 C8 0 20 -4 14 -14" stroke="#b3ad9d" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M28 8 C22 0 34 -4 28 -14" stroke="#b3ad9d" strokeWidth="3" fill="none" opacity="0.7" />
      </g>

      {/* Plant on the desk */}
      <g transform="translate(588 560)">
        <rect x="0" y="30" width="52" height="54" rx="10" fill="#e7a26e" />
        <path
          d="M26 30 C14 6 6 -8 2 -24 M26 30 C26 4 30 -14 38 -30 M26 30 C40 10 52 0 64 -4 M26 30 C18 12 8 6 -2 4"
          stroke="#4f7a5b"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="2" cy="-26" r="8" fill="#6d9d72" />
        <circle cx="38" cy="-32" r="9" fill="#558a63" />
        <circle cx="64" cy="-6" r="8" fill="#78a67a" />
      </g>

      {/* Desk chair and the developer at work */}
      <g transform="translate(252 660)">
        <rect x="-70" y="-100" width="116" height="124" rx="26" fill="#cba176" />
        <path
          d="M-52 -4 C-58 -74 -34 -108 0 -108 C34 -108 54 -74 48 -4 Z"
          fill="#88a7bd"
        />
        <path
          d="M40 -70 C60 -58 68 -40 66 -24"
          stroke="#88a7bd"
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="0" cy="-132" r="33" fill="#33302b" />
        <rect x="-70" y="-2" width="140" height="22" rx="10" fill="#b98e64" />
        <rect x="-52" y="18" width="14" height="80" rx="4" fill="#a87b52" />
        <rect x="36" y="18" width="14" height="80" rx="4" fill="#a87b52" />
      </g>
    </svg>
  );
}

const duskStars: [number, number, number][] = [
  [120, 96, 1.8], [210, 180, 1.3], [340, 70, 1.6], [480, 140, 1.2], [560, 60, 1.9],
  [690, 170, 1.4], [780, 88, 1.6], [900, 50, 1.2], [980, 140, 1.8], [1080, 80, 1.3],
  [1180, 172, 1.5], [1280, 60, 1.7], [1380, 120, 1.3], [1480, 70, 1.9], [1540, 170, 1.2],
  [260, 262, 1.2], [720, 240, 1.1], [1030, 236, 1.3], [1420, 246, 1.2], [60, 210, 1.1],
];

const duskFireflies: [number, number, number, number][] = [
  [620, 720, 5, 0.9], [700, 780, 3.5, 0.7], [820, 700, 4.5, 0.85], [540, 800, 3.5, 0.65],
  [1000, 760, 4.5, 0.8], [1300, 740, 4, 0.75], [1420, 790, 3.5, 0.6], [880, 840, 3, 0.6],
  [460, 710, 3, 0.55], [1120, 830, 3.5, 0.65],
];

/** Contact painting: a lit cottage on a hill at blue-hour dusk with fireflies. */
export function DuskScene({ className }: SceneProps) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="dk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#131c36" />
          <stop offset="34%" stopColor="#26345a" />
          <stop offset="64%" stopColor="#5d547c" />
          <stop offset="86%" stopColor="#d58f7e" />
          <stop offset="100%" stopColor="#efb681" />
        </linearGradient>
        <radialGradient id="dk-window-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffd98a" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#f6b765" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#f6b765" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dk-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c3a5d" />
          <stop offset="100%" stopColor="#1c2742" />
        </linearGradient>
        <linearGradient id="dk-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2b48" />
          <stop offset="100%" stopColor="#141d33" />
        </linearGradient>
        <linearGradient id="dk-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121b30" />
          <stop offset="100%" stopColor="#0c1324" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#dk-sky)" />

      {/* Stars and crescent moon */}
      <g fill="#fdf6df">
        {duskStars.map(([x, y, r], index) => (
          <circle key={index} cx={x} cy={y} r={r} opacity={0.55 + (index % 3) * 0.15} />
        ))}
      </g>
      <path
        d="M300 150 A46 46 0 1 0 346 214 A38 38 0 1 1 300 150 Z"
        fill="#fff3cf"
        opacity="0.95"
      />

      {/* Low dusk clouds */}
      <g fill="#e9a184" opacity="0.35">
        <ellipse cx="420" cy="610" rx="280" ry="26" />
        <ellipse cx="1180" cy="588" rx="330" ry="24" />
        <ellipse cx="800" cy="640" rx="240" ry="18" />
      </g>
      <g fill="#b9a2c0" opacity="0.28">
        <ellipse cx="260" cy="500" rx="220" ry="22" />
        <ellipse cx="1380" cy="470" rx="200" ry="20" />
      </g>

      {/* Far hills */}
      <path
        d="M0 650 C180 588 360 600 540 634 C760 676 920 600 1120 586 C1300 574 1460 600 1600 584 L1600 900 L0 900 Z"
        fill="url(#dk-hill-far)"
      />
      <path
        d="M0 760 C240 700 460 716 700 742 C920 766 1100 690 1300 668 C1440 654 1530 668 1600 682 L1600 900 L0 900 Z"
        fill="url(#dk-hill-mid)"
      />

      {/* Lit house on the hill */}
      <g transform="translate(1188 664)">
        <circle cx="-42" cy="-52" r="150" fill="url(#dk-window-glow)" />
        <rect x="-46" y="-152" width="26" height="66" rx="4" fill="#2b2434" />
        <path
          d="M-34 -158 C-48 -186 -22 -198 -32 -226 C-42 -250 -16 -262 -22 -288"
          stroke="#cfc6d8"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          opacity="0.32"
        />
        <rect x="-76" y="-96" width="152" height="96" rx="6" fill="#2a2f45" />
        <path d="M-100 -96 L0 -164 L100 -96 Z" fill="#3a2f42" />
        <path d="M-100 -96 L0 -164 L100 -96" stroke="#4c3e55" strokeWidth="8" fill="none" />
        {/* Warm window */}
        <rect x="-54" y="-74" width="48" height="52" rx="6" fill="#f8cb73" />
        <path d="M-30 -74 V-22 M-54 -48 H-6" stroke="#3a2f42" strokeWidth="5" />
        {/* Door and side window */}
        <rect x="14" y="-64" width="34" height="64" rx="5" fill="#1d2136" />
        <rect x="62" y="-70" width="26" height="30" rx="5" fill="#f3bd68" opacity="0.85" />
        <circle cx="-30" cy="-48" r="70" fill="#f8cb73" opacity="0.14" />
      </g>

      {/* Winding path up to the house */}
      <path
        d="M690 900 C760 838 860 806 930 766 C1000 726 1080 706 1146 688 L1166 704 C1094 724 1026 748 962 786 C896 826 824 862 780 900 Z"
        fill="#e6c79c"
        opacity="0.36"
      />

      {/* Front hill and grass silhouettes */}
      <path
        d="M0 840 C300 792 600 822 900 846 C1160 866 1400 850 1600 820 L1600 900 L0 900 Z"
        fill="url(#dk-hill-front)"
      />
      <g stroke="#0c1324" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M140 846 q4 -34 10 -48 M158 850 q-2 -28 -10 -44 M176 846 q6 -26 18 -36" />
        <path d="M420 862 q4 -30 10 -44 M438 866 q-2 -26 -10 -40 M456 862 q6 -24 16 -32" />
        <path d="M980 866 q4 -30 10 -44 M998 870 q-2 -26 -10 -40 M1016 866 q6 -24 16 -32" />
        <path d="M1480 840 q4 -30 10 -44 M1498 844 q-2 -26 -10 -40 M1516 840 q6 -24 16 -32" />
      </g>

      {/* Dark tree silhouettes */}
      <g fill="#0d1527">
        <path d="M84 862 C82 800 86 752 80 706 C112 730 138 744 168 752 C136 764 112 780 94 800 L96 862 Z" />
        <ellipse cx="122" cy="704" rx="90" ry="58" />
        <ellipse cx="60" cy="742" rx="62" ry="42" />
        <path d="M1522 860 C1522 806 1520 764 1526 726 C1500 746 1478 758 1452 764 C1478 774 1498 790 1512 806 L1510 860 Z" />
        <ellipse cx="1500" cy="724" rx="84" ry="54" />
        <ellipse cx="1556" cy="756" rx="56" ry="38" />
      </g>

      {/* Fireflies */}
      <g>
        {duskFireflies.map(([x, y, r, o], index) => (
          <g key={index}>
            <circle cx={x} cy={y} r={r * 3} fill="#f6e27a" opacity={o * 0.18} />
            <circle cx={x} cy={y} r={r} fill="#f9e98c" opacity={o} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** 404 painting: the reader at a fork in a quiet forest. */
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
          <stop offset="0%" stopColor="#edf0da" />
          <stop offset="45%" stopColor="#cfe0c8" />
          <stop offset="100%" stopColor="#a9c4a1" />
        </linearGradient>
        <linearGradient id="fr-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6c9b76" />
          <stop offset="100%" stopColor="#3c6650" />
        </linearGradient>
        <linearGradient id="fr-trail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3e6c8" />
          <stop offset="100%" stopColor="#d8bf94" />
        </linearGradient>
        <linearGradient id="fr-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff6d8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fr-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5c4a3a" />
          <stop offset="100%" stopColor="#3d3128" />
        </linearGradient>
      </defs>

      <rect width="1200" height="900" fill="url(#fr-sky)" />

      {/* Light rays through the canopy */}
      <path d="M120 0 L360 0 L700 900 L420 900 Z" fill="url(#fr-beam)" opacity="0.55" />
      <path d="M620 0 L800 0 L1040 820 L860 860 Z" fill="url(#fr-beam)" opacity="0.4" />

      {/* Far trees and mist */}
      <g fill="#8fb196" opacity="0.6">
        <rect x="150" y="220" width="26" height="360" rx="10" />
        <rect x="330" y="180" width="20" height="420" rx="8" />
        <rect x="520" y="240" width="18" height="360" rx="8" />
        <rect x="690" y="200" width="24" height="400" rx="10" />
        <rect x="880" y="230" width="20" height="380" rx="8" />
        <rect x="1040" y="190" width="26" height="420" rx="10" />
      </g>
      <g fill="#7aa287" opacity="0.75">
        <ellipse cx="120" cy="160" rx="190" ry="110" />
        <ellipse cx="420" cy="110" rx="220" ry="120" />
        <ellipse cx="760" cy="130" rx="240" ry="120" />
        <ellipse cx="1090" cy="150" rx="200" ry="115" />
      </g>
      <ellipse cx="600" cy="560" rx="520" ry="50" fill="#f4f1da" opacity="0.3" />

      {/* Near trunks */}
      <g>
        <path d="M90 900 C100 660 84 420 70 120 L150 120 C142 420 150 660 160 900 Z" fill="url(#fr-trunk)" />
        <path d="M118 300 C150 260 190 234 236 214" stroke="#4a392d" strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M108 470 C70 432 30 414 6 408" stroke="#4a392d" strokeWidth="18" strokeLinecap="round" fill="none" />
        <path d="M1066 900 C1058 660 1074 430 1086 130 L1164 130 C1150 430 1146 660 1154 900 Z" fill="url(#fr-trunk)" />
        <path d="M1124 330 C1090 286 1054 262 1010 244" stroke="#4a392d" strokeWidth="20" strokeLinecap="round" fill="none" />
        <path d="M1128 520 C1164 486 1188 470 1200 462" stroke="#4a392d" strokeWidth="16" strokeLinecap="round" fill="none" />
        <path d="M478 900 C482 760 474 662 470 560 L512 560 C510 662 514 760 522 900 Z" fill="#4c3d31" />
        <path d="M700 900 C704 780 696 700 694 612 L730 612 C728 700 734 780 740 900 Z" fill="#55453a" />
      </g>

      {/* Canopy leaves */}
      <g>
        <ellipse cx="60" cy="120" rx="160" ry="120" fill="#4a7a5b" />
        <ellipse cx="170" cy="64" rx="150" ry="100" fill="#5e8f69" />
        <ellipse cx="370" cy="46" rx="190" ry="110" fill="#4f8162" />
        <ellipse cx="600" cy="30" rx="170" ry="95" fill="#67986e" />
        <ellipse cx="830" cy="50" rx="200" ry="110" fill="#4a7a5b" />
        <ellipse cx="1080" cy="86" rx="180" ry="120" fill="#578a68" />
        <ellipse cx="1160" cy="170" rx="110" ry="86" fill="#42704f" />
        <ellipse cx="30" cy="210" rx="110" ry="86" fill="#42704f" />
        <ellipse cx="470" cy="70" rx="90" ry="56" fill="#7aa67e" opacity="0.7" />
        <ellipse cx="720" cy="90" rx="110" ry="60" fill="#7aa67e" opacity="0.6" />
      </g>

      {/* Forest floor */}
      <path
        d="M0 690 C180 650 340 672 500 692 C680 714 860 682 1030 664 C1120 654 1166 658 1200 664 L1200 900 L0 900 Z"
        fill="url(#fr-floor)"
      />

      {/* Two trails forking */}
      <path
        d="M556 900 C540 830 492 790 440 750 C392 714 350 688 318 654 L376 642 C412 680 456 704 506 738 C562 776 610 826 640 900 Z"
        fill="url(#fr-trail)"
        opacity="0.92"
      />
      <path
        d="M706 900 C730 828 786 788 842 752 C894 718 934 690 962 652 L1018 664 C984 708 940 738 888 770 C834 804 790 842 770 900 Z"
        fill="url(#fr-trail)"
        opacity="0.92"
      />
      <path
        d="M600 900 C604 856 612 820 630 782 C640 762 656 744 676 730"
        stroke="#8aa67f"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="2 18"
        fill="none"
        opacity="0.7"
      />

      {/* Figure at the fork, holding a paper plane */}
      <g transform="translate(628 774) scale(1.3)">
        <ellipse cx="0" cy="8" rx="30" ry="7" fill="#2f5440" opacity="0.45" />
        <path d="M-14 6 C-16 -22 -12 -44 0 -44 C12 -44 16 -22 14 6 Z" fill="#f8f1df" />
        <path d="M-14 6 L-18 46 L-4 46 L-2 10 Z" fill="#3c4d63" />
        <path d="M14 6 L18 46 L4 46 L2 10 Z" fill="#34445a" />
        <rect x="-5" y="-46" width="10" height="10" rx="4" fill="#e7b58d" />
        <circle cx="0" cy="-58" r="15" fill="#33302b" />
        <path d="M-11 -69 C-5 -76 7 -76 12 -69" stroke="#4d483f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M14 -30 C26 -44 34 -56 44 -66" stroke="#f8f1df" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="45" cy="-67" r="5" fill="#f0c9a4" />
        <g transform="translate(50 -78) rotate(-14)">
          <path d="M0 0 L34 5 L7 11 Z" fill="#fffdf6" />
          <path d="M7 11 L34 5 L11 18 Z" fill="#e8e2d0" />
        </g>
      </g>

      {/* Ferns and flowers */}
      <g stroke="#355e48" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M180 800 q14 -30 32 -44 M186 806 q-4 -28 -18 -42 M194 804 q18 -22 40 -28" />
        <path d="M860 822 q14 -30 32 -44 M866 828 q-4 -28 -18 -42 M874 826 q18 -22 40 -28" />
        <path d="M1040 780 q12 -26 28 -38 M1046 786 q-4 -24 -16 -36" />
        <path d="M300 850 q12 -26 28 -38 M306 856 q-4 -24 -16 -36" />
      </g>
      <g>
        <circle cx="368" cy="770" r="5" fill="#fbf4e2" />
        <circle cx="650" cy="822" r="4.5" fill="#f2c879" />
        <circle cx="836" cy="784" r="5" fill="#e7a26e" />
        <circle cx="472" cy="826" r="4" fill="#f5b8a0" />
        <circle cx="988" cy="806" r="4.5" fill="#fbf4e2" />
        <circle cx="240" cy="828" r="4" fill="#f2c879" />
      </g>
    </svg>
  );
}

export const sceneStyle: CSSProperties = { display: "block", width: "100%", height: "100%" };

/* ------------------------------------------------------------------ */
/*  Below-the-hero illustrations                                       */
/* ------------------------------------------------------------------ */

const mapleLeaf = "M0 -12 L4 -3 L13 -6 L8 2 L15 7 L5 7 L2 14 L0 9 L-2 14 L-5 7 L-15 7 L-8 2 L-13 -6 L-4 -3 Z";

/** ThitKhet Reader: a reader on a meadow hill, pages lifting off into birds. */
export function ReadingHillScene({ className }: SceneProps) {
  const pages: [number, number, number, number][] = [
    [808, 560, -16, 1.02],
    [700, 492, -28, 0.94],
    [604, 404, -10, 0.86],
    [498, 322, -32, 0.78],
    [404, 226, 8, 0.7],
  ];
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="rk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fc0e2" />
          <stop offset="45%" stopColor="#d3e7ea" />
          <stop offset="74%" stopColor="#f8e9c9" />
          <stop offset="100%" stopColor="#f5d8ae" />
        </linearGradient>
        <radialGradient id="rk-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff6dc" stopOpacity="0.98" />
          <stop offset="48%" stopColor="#ffe9bd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffe9bd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rk-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4dde6" />
          <stop offset="100%" stopColor="#8fb8ca" />
        </linearGradient>
        <linearGradient id="rk-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6b513c" />
          <stop offset="100%" stopColor="#4f3a2b" />
        </linearGradient>
      </defs>

      <rect width="1200" height="800" fill="url(#rk-sky)" />
      <circle cx="290" cy="380" r="260" fill="url(#rk-sun)" />
      <circle cx="290" cy="360" r="42" fill="#fff4d8" opacity="0.92" />

      <g stroke="#5d7b86" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M500 150 q9 -9 18 0 q9 -9 18 0" />
        <path d="M566 118 q8 -8 16 0 q8 -8 16 0" />
      </g>

      <g className="art-drift">
        <Cloud x={850} y={162} s={1.08} o={0.95} />
        <Cloud x={430} y={232} s={0.62} o={0.82} />
        <Cloud x={1110} y={262} s={0.52} o={0.7} />
      </g>
      <g className="art-drift" style={{ animationDuration: "34s", animationDirection: "alternate-reverse" }}>
        <Cloud x={1040} y={120} s={0.42} o={0.6} />
      </g>

      {/* Distant mountains and the lake */}
      <path
        d="M0 436 C120 384 240 402 340 422 C460 444 560 392 700 404 C840 416 960 382 1080 398 C1140 406 1180 418 1200 422 L1200 580 L0 580 Z"
        fill="#b1ccd4"
        opacity="0.72"
      />
      <path d="M620 548 C760 520 960 518 1200 540 L1200 650 L620 650 Z" fill="url(#rk-lake)" opacity="0.92" />
      <g stroke="#fffdf5" strokeWidth="2.5" strokeLinecap="round" opacity="0.6">
        <path d="M760 560 h44 M850 576 h60 M960 556 h38 M1020 588 h52 M1100 566 h34" />
      </g>

      {/* Hills */}
      <path
        d="M0 536 C180 482 360 500 540 540 C660 566 760 570 900 566 L900 800 L0 800 Z"
        fill="#90b592"
      />
      <path
        d="M450 800 C540 668 740 566 960 552 C1060 546 1140 556 1200 566 L1200 800 Z"
        fill="#6f9d7e"
      />
      <path
        d="M0 698 C220 648 480 668 720 708 C900 738 1060 728 1200 698 L1200 800 L0 800 Z"
        fill="#508063"
      />
      <path d="M0 768 C300 748 700 768 1200 752 L1200 800 L0 800 Z" fill="#3c6751" />

      {/* The reading tree */}
      <g transform="translate(948 566)">
        <ellipse cx="0" cy="8" rx="112" ry="16" fill="#2f5440" opacity="0.42" />
        <path d="M-11 4 C-6 -54 -14 -108 -6 -164 L13 -164 C8 -108 16 -54 13 4 Z" fill="url(#rk-trunk)" />
        <path d="M-4 -122 C-38 -144 -66 -154 -92 -158" stroke="#5d4634" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M6 -132 C36 -152 64 -160 90 -164" stroke="#5d4634" strokeWidth="11" strokeLinecap="round" fill="none" />
        <g className="art-sway">
          <ellipse cx="-92" cy="-174" rx="110" ry="82" fill="#3d6b50" />
          <ellipse cx="86" cy="-184" rx="116" ry="86" fill="#487a59" />
          <ellipse cx="0" cy="-228" rx="136" ry="102" fill="#538761" />
          <ellipse cx="-46" cy="-262" rx="84" ry="56" fill="#78a67a" opacity="0.9" />
          <ellipse cx="70" cy="-246" rx="66" ry="48" fill="#6d9d72" opacity="0.85" />
          <ellipse cx="-142" cy="-150" rx="60" ry="46" fill="#4d7f5e" />
          <ellipse cx="150" cy="-156" rx="64" ry="48" fill="#40704d" />
        </g>
      </g>

      {/* Reader under the tree */}
      <g transform="translate(796 632) scale(1.22)">
        <ellipse cx="6" cy="8" rx="48" ry="10" fill="#2f5440" opacity="0.42" />
        <path d="M-32 2 C-22 -13 22 -13 36 2 C26 11 -22 11 -32 2 Z" fill="#3c4d63" />
        <path d="M-27 2 C-31 -32 -19 -54 0 -54 C19 -54 31 -32 27 2 Z" fill="#f8f1df" />
        <path d="M-25 -35 C-37 -27 -39 -12 -31 -4" stroke="#f8f1df" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M25 -35 C37 -27 39 -12 31 -4" stroke="#f8f1df" strokeWidth="11" strokeLinecap="round" fill="none" />
        <g transform="translate(0 -25)">
          <path d="M-27 -8 C-14 -14 -4 -12 0 -6 L0 14 C-6 8 -16 6 -27 10 Z" fill="#fffaf0" />
          <path d="M27 -8 C14 -14 4 -12 0 -6 L0 14 C6 8 16 6 27 10 Z" fill="#f3e9d2" />
          <path d="M0 -6 L0 14" stroke="#c9b999" strokeWidth="2" />
        </g>
        <rect x="-6" y="-56" width="12" height="12" rx="4" fill="#e7b58d" />
        <circle cx="0" cy="-68" r="17" fill="#33302b" />
        <path d="M-12 -81 C-6 -88 7 -88 13 -81" stroke="#4d483f" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* A small stack of books beside the reader */}
      <g transform="translate(672 668)">
        <rect x="0" y="16" width="86" height="16" rx="4" fill="#4f7a5b" />
        <rect x="8" y="2" width="74" height="16" rx="4" fill="#f3e2c8" />
        <rect x="-2" y="-12" width="64" height="16" rx="4" fill="#e7a26e" />
      </g>

      {/* Pages lifting off the book and turning into birds */}
      {pages.map(([x, y, r, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <g className="art-page" style={{ animationDelay: `${i * 0.9}s`, animationDuration: `${7.5 + i * 0.7}s` }}>
            <rect x="-22" y="-28" width="44" height="56" rx="5" fill="#fdf8ea" stroke="#d8c9a8" strokeWidth="1.6" />
            <path d="M-13 -14 H13 M-13 -4 H13 M-13 6 H8 M-13 16 H11" stroke="#b9a888" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      ))}
      <g transform="translate(520 330) rotate(-12)">
        <path d="M0 0 L30 8 L6 20 Z" fill="#fffdf6" />
        <path d="M6 20 L30 8 L13 30 Z" fill="#e8e2d0" />
      </g>
      <g transform="translate(650 236) rotate(-4) scale(0.8)">
        <path d="M0 0 L30 8 L6 20 Z" fill="#fffdf6" />
        <path d="M6 20 L30 8 L13 30 Z" fill="#e8e2d0" />
      </g>

      {/* Wildflowers and grass */}
      <g>
        {(
          [
            [120, 742, "#fbf4e2", 4], [236, 712, "#e7a26e", 3.5], [360, 748, "#f2c879", 4],
            [470, 734, "#f5b8a0", 3.5], [590, 762, "#fbf4e2", 4], [700, 748, "#f2c879", 3],
            [1040, 744, "#fbf4e2", 4], [1120, 720, "#e7a26e", 3.5], [864, 766, "#f2c879", 3.5],
          ] as [number, number, string, number][]
        ).map(([x, y, color, r], i) => (
          <g key={i}>
            <path d={`M${x} ${y + r + 2} q2 -12 0 -20`} stroke="#2f5440" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
            <circle cx={x} cy={y - 4} r={r} fill={color} />
          </g>
        ))}
      </g>
      <g stroke="#39634d" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5">
        <path d="M980 760 q4 -18 8 -26 M996 764 q-2 -16 -8 -24 M1012 762 q6 -16 14 -22" />
        <path d="M268 780 q4 -18 8 -26 M284 784 q-2 -16 -8 -24 M300 782 q6 -16 14 -22" />
        <path d="M636 780 q4 -16 8 -24 M652 784 q-2 -14 -8 -22" />
      </g>
    </svg>
  );
}

/** Momiyuri: an autumn study desk by a window, a sleeping cat and drifting maple leaves. */
export function StudyDeskScene({ className }: SceneProps) {
  const fallingLeaves: [number, number, number, string][] = [
    [360, 200, -20, "#d9693f"],
    [470, 150, 15, "#e58b4a"],
    [540, 280, -35, "#c8503a"],
    [420, 330, 30, "#f0a85b"],
    [220, 250, 10, "#e58b4a"],
  ];
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8eedb" />
          <stop offset="100%" stopColor="#ecd6b6" />
        </linearGradient>
        <linearGradient id="sk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9d8e6" />
          <stop offset="42%" stopColor="#f4d6b3" />
          <stop offset="78%" stopColor="#f2b78f" />
          <stop offset="100%" stopColor="#d99a8f" />
        </linearGradient>
        <radialGradient id="sk-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff2cc" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#ffd9a1" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffd9a1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sk-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cf9f71" />
          <stop offset="100%" stopColor="#a87a50" />
        </linearGradient>
        <linearGradient id="sk-wood-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bd8f62" />
          <stop offset="100%" stopColor="#9c7049" />
        </linearGradient>
        <radialGradient id="sk-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff3cf" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffdca0" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffdca0" stopOpacity="0" />
        </radialGradient>
        <clipPath id="sk-win">
          <rect x="92" y="92" width="500" height="424" rx="24" />
        </clipPath>
      </defs>

      <rect width="1200" height="800" fill="url(#sk-wall)" />

      {/* Window with autumn hills beyond */}
      <rect x="92" y="92" width="500" height="424" rx="24" fill="url(#sk-sky)" />
      <g clipPath="url(#sk-win)">
        <circle cx="470" cy="374" r="150" fill="url(#sk-sun)" />
        <circle cx="470" cy="356" r="36" fill="#fff3d2" opacity="0.95" />
        <g className="art-drift" style={{ animationDuration: "34s" }}>
          <Cloud x={240} y={190} s={0.62} o={0.9} />
          <Cloud x={470} y={140} s={0.42} o={0.7} />
        </g>
        <path d="M60 420 C150 372 250 380 330 400 C410 420 480 384 600 400 L600 540 L60 540 Z" fill="#9bb395" />
        <path d="M60 462 C190 430 320 446 430 464 C500 474 560 462 600 452 L600 540 L60 540 Z" fill="#7c9f7f" />
        {/* Autumn maple tree */}
        <g transform="translate(408 420)">
          <path d="M-8 44 C-4 10 -10 -16 -4 -42 L10 -42 C6 -16 10 10 8 44 Z" fill="#6b4a35" />
          <ellipse cx="-58" cy="-52" rx="70" ry="52" fill="#c8503a" />
          <ellipse cx="56" cy="-60" rx="74" ry="54" fill="#d9693f" />
          <ellipse cx="0" cy="-86" rx="86" ry="60" fill="#e58b4a" />
          <ellipse cx="-30" cy="-104" rx="50" ry="32" fill="#f0a85b" opacity="0.9" />
          <ellipse cx="48" cy="-96" rx="40" ry="28" fill="#ea9a50" opacity="0.85" />
        </g>
        {/* Leaves drifting outside */}
        {fallingLeaves.map(([x, y, r, color], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <g className="art-page" style={{ animationDelay: `${i * 0.8}s`, animationDuration: `${8 + i}s` }}>
              <path d={mapleLeaf} fill={color} transform="scale(0.95)" />
            </g>
          </g>
        ))}
      </g>
      <rect x="92" y="92" width="500" height="424" rx="24" fill="none" stroke="#b98e64" strokeWidth="14" />
      <path d="M342 100 V508 M100 306 H584" stroke="#b98e64" strokeWidth="10" />
      <rect x="70" y="514" width="544" height="18" rx="8" fill="#d3ac80" />

      {/* Curtains */}
      <path d="M58 80 C42 210 72 380 42 540 C82 510 104 430 96 320 C90 230 92 150 98 92 Z" fill="#fbf7ec" opacity="0.9" />
      <path d="M640 80 C660 220 626 380 656 546 C618 510 600 440 612 332 C620 236 610 150 606 88 Z" fill="#fffdf6" opacity="0.85" />

      {/* Small frame on the wall */}
      <g transform="translate(676 128)">
        <rect width="150" height="112" rx="10" fill="#fbf6ea" stroke="#b98e64" strokeWidth="8" />
        <path d="M14 86 C42 62 70 70 96 74 C116 76 128 70 136 66 V96 H14 Z" fill="#93b797" />
        <circle cx="104" cy="42" r="16" fill="#e7a26e" />
        <path d={mapleLeaf} fill="#d9693f" transform="translate(38 44) scale(1.2)" />
      </g>

      {/* Desk */}
      <rect x="30" y="556" width="1140" height="34" rx="12" fill="url(#sk-wood)" />
      <rect x="30" y="590" width="1140" height="210" fill="url(#sk-wood-front)" />
      <path d="M70 628 H560 M640 628 H1130 M70 700 H560 M640 700 H1130" stroke="#8a623f" strokeWidth="5" opacity="0.55" />
      <circle cx="300" cy="664" r="9" fill="#7b5738" />
      <circle cx="900" cy="664" r="9" fill="#7b5738" />

      {/* Sunbeam across the desk */}
      <path d="M600 120 L700 120 L560 600 L140 560 Z" fill="#fff2cf" opacity="0.18" />

      {/* Books on the left */}
      <g transform="translate(140 512)">
        <rect x="0" y="34" width="180" height="22" rx="6" fill="#4f7a5b" />
        <rect x="14" y="14" width="152" height="22" rx="6" fill="#f3e2c8" />
        <rect x="6" y="-6" width="136" height="22" rx="6" fill="#e7a26e" />
        <rect x="120" y="-6" width="10" height="26" fill="#b4452f" />
      </g>

      {/* Open notebook with handwritten practice */}
      <g transform="translate(360 540)">
        <path d="M0 16 C70 4 150 4 210 14 L206 62 C146 52 70 54 4 64 Z" fill="#fffaf0" stroke="#d8c7a4" strokeWidth="2.5" />
        <path d="M210 14 C270 4 350 6 420 18 L414 66 C348 56 270 54 206 62 Z" fill="#f9f0dc" stroke="#d8c7a4" strokeWidth="2.5" />
        <path d="M210 14 L206 62" stroke="#c9b58f" strokeWidth="3" />
        {/* kana-like brush strokes */}
        <g stroke="#4a463c" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.8">
          <path d="M40 26 C56 20 72 22 82 24 M48 34 C60 30 74 30 86 32 C92 38 84 46 68 46 C52 46 44 42 48 36" />
          <path d="M116 26 C128 22 140 24 148 26 M132 30 C124 40 122 48 132 52 C142 54 150 46 148 38" />
          <path d="M246 28 C260 22 276 24 286 28 M258 38 C252 46 262 52 274 50 C284 48 286 40 280 36" />
          <path d="M318 26 C330 30 344 34 356 32 M330 24 C324 36 328 46 340 46 C350 46 356 40 354 34" />
          <path d="M378 28 C388 24 396 28 392 36 C388 44 378 44 372 42" />
        </g>
        {/* Pencil */}
        <g transform="translate(236 56) rotate(-16)">
          <rect x="0" y="0" width="128" height="10" rx="3" fill="#e7a26e" />
          <path d="M128 0 L146 5 L128 10 Z" fill="#f3e2c8" />
          <path d="M140 3 L146 5 L140 7 Z" fill="#33302b" />
        </g>
      </g>

      {/* Mug with steam */}
      <g transform="translate(820 486)">
        <ellipse cx="34" cy="78" rx="36" ry="7" fill="#7b5738" opacity="0.35" />
        <rect x="0" y="26" width="68" height="52" rx="14" fill="#fbf6ea" stroke="#4f7a5b" strokeWidth="5" />
        <path d="M68 36 C88 36 88 62 68 62" stroke="#4f7a5b" strokeWidth="7" fill="none" />
        <rect x="2" y="46" width="64" height="9" fill="#4f7a5b" opacity="0.85" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${16 + i * 16} 18)`}>
            <g className="art-steam" style={{ animationDelay: `${i * 1.1}s` }}>
              <path d="M0 4 C-7 -6 7 -14 0 -24 C-5 -30 2 -36 0 -42" stroke="#cfc6b3" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
            </g>
          </g>
        ))}
      </g>

      {/* Desk lamp with warm glow */}
      <g transform="translate(920 330)">
        <circle cx="60" cy="46" r="110" fill="url(#sk-lamp)" className="art-glow" />
        <ellipse cx="34" cy="230" rx="46" ry="12" fill="#3f5c4a" />
        <path d="M34 224 C26 170 40 120 74 94" stroke="#3f5c4a" strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M56 112 L118 78 L158 132 L98 156 Z" fill="#e7a26e" />
        <path d="M64 116 L116 88 L146 128 L102 146 Z" fill="#f2c879" opacity="0.75" />
      </g>

      {/* Sleeping cat */}
      <g transform="translate(1000 520)">
        <ellipse cx="52" cy="42" rx="76" ry="9" fill="#7b5738" opacity="0.32" />
        <path d="M118 30 C150 28 154 6 132 6" stroke="#e2a969" strokeWidth="12" strokeLinecap="round" fill="none" />
        <ellipse cx="56" cy="28" rx="72" ry="27" fill="#f6ead4" />
        <ellipse cx="28" cy="18" rx="30" ry="22" fill="#f2c879" opacity="0.55" />
        <circle cx="-6" cy="22" r="27" fill="#f6ead4" />
        <path d="M-28 6 L-24 -16 L-8 0 Z" fill="#f6ead4" />
        <path d="M8 2 L22 -14 L20 12 Z" fill="#f6ead4" />
        <path d="M-24 6 L-22 -8 L-12 2 Z" fill="#f2b7a0" />
        <path d="M12 2 L20 -8 L18 6 Z" fill="#f2b7a0" />
        <path d="M-20 22 q6 5 12 0 M4 22 q6 5 12 0" stroke="#4a463c" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M-4 30 q4 4 8 0" stroke="#c98a7a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>

      {/* One maple leaf that made it inside */}
      <g transform="translate(300 540) rotate(18)">
        <path d={mapleLeaf} fill="#d9693f" transform="scale(1.1)" />
      </g>
    </svg>
  );
}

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

/** Experience: the road so far — a winding lane past six landmark stops. */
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
          <stop offset="0%" stopColor="#8fc0e2" />
          <stop offset="46%" stopColor="#d3e7ea" />
          <stop offset="74%" stopColor="#f8e9c9" />
          <stop offset="100%" stopColor="#f5d8ae" />
        </linearGradient>
        <radialGradient id="jr-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff6dc" stopOpacity="0.98" />
          <stop offset="48%" stopColor="#ffe9bd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffe9bd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jr-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b6d5e2" />
          <stop offset="100%" stopColor="#7fabbf" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#jr-sky)" />
      <circle cx="1280" cy="330" r="280" fill="url(#jr-sun)" />
      <circle cx="1280" cy="308" r="44" fill="#fff4d6" opacity="0.95" />

      <g stroke="#5d7b86" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M660 170 q10 -10 20 0 q10 -10 20 0" />
        <path d="M730 132 q8 -8 16 0 q8 -8 16 0" />
        <path d="M820 190 q8 -8 16 0 q8 -8 16 0" />
      </g>

      <g className="art-drift">
        <Cloud x={900} y={150} s={1.2} o={0.95} />
        <Cloud x={340} y={210} s={0.7} o={0.82} />
        <Cloud x={1330} y={228} s={0.55} o={0.72} />
      </g>
      <g className="art-drift" style={{ animationDuration: "36s", animationDirection: "alternate-reverse" }}>
        <Cloud x={1510} y={120} s={0.45} o={0.62} />
      </g>

      {/* Far mountains and the sea on the right */}
      <path
        d="M0 470 C140 400 280 430 420 466 C560 502 660 430 820 450 C960 468 1060 452 1160 470 L1160 600 L0 600 Z"
        fill="#b3ccd5"
        opacity="0.7"
      />
      <path d="M1160 470 C1300 460 1460 460 1600 468 L1600 580 L1160 580 Z" fill="url(#jr-sea)" />
      <g stroke="#fffdf5" strokeWidth="3" strokeLinecap="round" opacity="0.6">
        <path d="M1300 500 h60 M1400 520 h74 M1500 494 h44 M1340 542 h50" />
      </g>
      {/* Tiny distant town */}
      <g transform="translate(1390 440)" opacity="0.9">
        <rect x="0" y="6" width="22" height="18" fill="#e9d8b8" />
        <path d="M-4 6 L11 -6 L26 6 Z" fill="#c0694a" />
        <rect x="30" y="0" width="26" height="24" fill="#f3e7cf" />
        <path d="M26 0 L43 -12 L60 0 Z" fill="#b8603f" />
        <rect x="64" y="8" width="18" height="16" fill="#e2d0ae" />
        <path d="M60 8 L73 -4 L86 8 Z" fill="#c0694a" />
      </g>

      {/* Hills */}
      <path
        d="M0 548 C240 456 480 472 720 520 C900 556 1080 540 1240 500 C1400 462 1500 470 1600 482 L1600 900 L0 900 Z"
        fill="#9dbf9e"
      />
      <path
        d="M0 660 C260 580 560 606 820 656 C1040 698 1280 664 1600 606 L1600 900 L0 900 Z"
        fill="#7da588"
      />
      <path
        d="M0 772 C320 712 700 732 1040 792 C1280 832 1460 812 1600 782 L1600 900 L0 900 Z"
        fill="#5d8b6d"
      />
      <path d="M0 862 C400 834 900 852 1600 842 L1600 900 L0 900 Z" fill="#47735a" />

      {/* Trees and bushes */}
      <g>
        {(
          [
            [140, 664, 0.9], [610, 596, 0.78], [1010, 640, 0.82], [1230, 566, 0.72],
            [1500, 522, 0.68], [430, 800, 1.0], [760, 806, 0.86],
          ] as [number, number, number][]
        ).map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x="-5" y="-36" width="10" height="38" rx="4" fill="#6b513c" />
            <ellipse cx="-16" cy="-56" rx="26" ry="22" fill="#42704f" />
            <ellipse cx="16" cy="-62" rx="28" ry="24" fill="#4f8160" />
            <ellipse cx="0" cy="-80" rx="30" ry="24" fill="#5e9169" />
            <ellipse cx="-8" cy="-90" rx="16" ry="12" fill="#7aa67e" opacity="0.85" />
          </g>
        ))}
      </g>

      {/* Winding road */}
      <g fill="none" strokeLinecap="round">
        <path d={road} stroke="#c19f72" strokeWidth="56" opacity="0.85" />
        <path d={road} stroke="#f0e0bd" strokeWidth="44" />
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
          <rect x="-26" y="18" width="52" height="14" rx="4" fill="#4f7a5b" stroke="#2f3a32" strokeWidth="3" />
          <rect x="-20" y="4" width="46" height="14" rx="4" fill="#f3e2c8" stroke="#2f3a32" strokeWidth="3" />
          <rect x="-24" y="-10" width="44" height="14" rx="4" fill="#e7a26e" stroke="#2f3a32" strokeWidth="3" />
          <path d="M10 -24 L20 -20 L10 -16 Z" fill="#b4452f" />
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
          <path d="M-30 12 A30 28 0 0 1 30 12 Z" fill="#f3ead6" stroke="#2f3a32" strokeWidth="3.5" />
          <circle cx="0" cy="-18" r="5.5" fill="#e7a26e" stroke="#2f3a32" strokeWidth="3" />
          <path d="M-38 14 H38" stroke="#2f3a32" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
      {/* 4 — Gigger: music notes */}
      <g transform="translate(1082 462)">
        <g className="art-sway-soft" style={{ animationDelay: "2.4s" }}>
          <ellipse cx="-14" cy="16" rx="10" ry="7" fill="#3f6e52" transform="rotate(-18 -14 16)" />
          <ellipse cx="16" cy="8" rx="10" ry="7" fill="#3f6e52" transform="rotate(-18 16 8)" />
          <path d="M-5 14 V-18 L25 -26 V6" stroke="#3f6e52" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M-5 -10 L25 -18" stroke="#3f6e52" strokeWidth="5" strokeLinecap="round" />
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

      {/* Foreground flowers */}
      <g>
        {(
          [
            [90, 840, "#fbf4e2", 4], [380, 842, "#e7a26e", 4], [560, 862, "#f2c879", 4],
            [660, 820, "#fbf4e2", 4], [980, 852, "#f5b8a0", 4], [1180, 830, "#fbf4e2", 3.5],
            [1380, 852, "#f2c879", 4], [1520, 826, "#e7a26e", 3.5], [1480, 760, "#fbf4e2", 3.5],
          ] as [number, number, string, number][]
        ).map(([x, y, color, r], i) => (
          <g key={i}>
            <path d={`M${x} ${y + r + 2} q2 -12 0 -20`} stroke="#2f5440" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
            <circle cx={x} cy={y - 4} r={r} fill={color} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Thin painted meadow strip that stitches the hero to the page. */
export function MeadowStripScene({ className }: SceneProps) {
  return (
    <svg
      viewBox="0 0 1600 160"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="1600" height="160" fill="#f6efe0" />
      <g className="art-drift" style={{ animationDuration: "36s" }}>
        <Cloud x={260} y={44} s={0.34} o={0.8} />
        <Cloud x={1180} y={34} s={0.4} o={0.85} />
      </g>
      <path d="M0 96 C200 64 420 74 640 96 C860 118 1100 92 1320 78 C1440 70 1540 72 1600 80 L1600 160 L0 160 Z" fill="#acc9ab" />
      <path d="M0 116 C260 92 520 104 800 122 C1080 140 1360 116 1600 100 L1600 160 L0 160 Z" fill="#89b08f" />
      <path d="M0 138 C300 122 640 132 960 144 C1220 154 1440 144 1600 136 L1600 160 L0 160 Z" fill="#6d997c" />
      <g stroke="#4f7f62" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M220 136 q4 -14 8 -20 M236 140 q-2 -12 -8 -18 M252 138 q6 -12 12 -16" />
        <path d="M720 146 q4 -14 8 -20 M736 150 q-2 -12 -8 -18 M752 148 q6 -12 12 -16" />
        <path d="M1280 142 q4 -14 8 -20 M1296 146 q-2 -12 -8 -18 M1312 144 q6 -12 12 -16" />
      </g>
      <g>
        {(
          [
            [110, 132, "#fbf4e2", 3.5], [430, 128, "#e7a26e", 3.5], [600, 144, "#f2c879", 3.5],
            [900, 150, "#fbf4e2", 3.5], [1080, 142, "#f5b8a0", 3.5], [1440, 138, "#f2c879", 3.5],
          ] as [number, number, string, number][]
        ).map(([x, y, color, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={color} />
        ))}
      </g>
    </svg>
  );
}
