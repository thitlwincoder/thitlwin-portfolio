import type { CSSProperties } from "react";

type SceneProps = { className?: string };

function Cloud({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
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
