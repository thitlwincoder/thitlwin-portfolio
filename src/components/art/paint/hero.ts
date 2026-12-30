import {
  blade,
  curve,
  dab,
  fillPath,
  mulberry,
  pick,
  range,
  scatter,
  smooth,
  type Ctx,
  type Rng,
} from "./engine";

export const HERO_W = 1600;
export const HERO_H = 900;

type Pt = [number, number];

const SUN = { x: 300, y: 214 };

/* ------------------------------------------------------------------ */
/*  Track geometry (shared with the train animator)                    */
/* ------------------------------------------------------------------ */

const TRACK_CTRL: Pt[] = [
  [-160, 760],
  [80, 736],
  [360, 714],
  [640, 694],
  [900, 678],
  [1160, 664],
  [1420, 650],
  [1760, 636],
];

function trackPointAtX(x: number): { y: number; slope: number } {
  const n = TRACK_CTRL.length;
  let i = 0;
  if (x <= TRACK_CTRL[0][0]) i = 0;
  else if (x >= TRACK_CTRL[n - 1][0]) i = n - 2;
  else {
    for (let k = 0; k < n - 1; k++) {
      if (x >= TRACK_CTRL[k][0] && x <= TRACK_CTRL[k + 1][0]) {
        i = k;
        break;
      }
    }
  }
  const p0 = TRACK_CTRL[Math.max(0, i - 1)];
  const p1 = TRACK_CTRL[i];
  const p2 = TRACK_CTRL[i + 1];
  const p3 = TRACK_CTRL[Math.min(n - 1, i + 2)];
  const t = Math.max(0, Math.min(1, (x - p1[0]) / (p2[0] - p1[0])));
  const t2 = t * t;
  const t3 = t2 * t;
  const y =
    0.5 *
    (2 * p1[1] +
      (-p0[1] + p2[1]) * t +
      (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
      (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
  const slope = (p2[1] - p1[1]) / (p2[0] - p1[0]);
  return { y, slope };
}

/** Height of the railway centreline at a given scene x. */
export function heroTrackY(x: number): number {
  return trackPointAtX(x).y;
}

/** Point along the track for progress p (0 = off-screen left, 1 = off-screen right). */
export function heroTrackAt(p: number): { x: number; y: number; angle: number } {
  const x = -320 + p * 2320;
  const y = heroTrackY(x);
  const dy = heroTrackY(x + 6) - heroTrackY(x - 6);
  return { x, y, angle: (Math.atan2(dy, 12) * 180) / Math.PI };
}

function crestY(pts: Pt[], x: number) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) {
      const t = (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
      return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t;
    }
  }
  return pts[pts.length - 1][1];
}

function smoothPath(ctx: Ctx, pts: Pt[]) {
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
}

/* ------------------------------------------------------------------ */
/*  Layer 1 — Sky and sun (static canvas)                              */
/* ------------------------------------------------------------------ */

export function paintHeroSky(ctx: Ctx) {
  const rng = mulberry(20260707);
  const g = ctx.createLinearGradient(0, 0, 0, HERO_H);
  g.addColorStop(0, "#2a6cb3");
  g.addColorStop(0.14, "#3b83c7");
  g.addColorStop(0.34, "#6faddc");
  g.addColorStop(0.54, "#a9d0e4");
  g.addColorStop(0.7, "#d9e9e3");
  g.addColorStop(0.84, "#f4ead0");
  g.addColorStop(1, "#f6dfb8");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, HERO_W, HERO_H);

  const blues = ["#2f72b8", "#3c84c8", "#5b9cd4", "#7fb5dc", "#a7cde2", "#cfe1e6", "#efe7cc"];
  for (let i = 0; i < 240; i++) {
    const y = range(rng, 0, 560);
    const band = Math.floor((y / 560) * (blues.length - 1));
    dab(
      ctx,
      range(rng, -40, HERO_W + 40),
      y,
      range(rng, 40, 130),
      pick(rng, [blues[band], blues[Math.min(blues.length - 1, band + 1)]]),
      range(rng, 0.04, 0.11),
      1,
      0,
      range(rng, 2.2, 3.8),
    );
  }

  const glow = ctx.createRadialGradient(SUN.x, SUN.y, 0, SUN.x, SUN.y, 470);
  glow.addColorStop(0, "rgba(255,251,231,0.98)");
  glow.addColorStop(0.1, "rgba(255,245,213,0.9)");
  glow.addColorStop(0.3, "rgba(255,235,184,0.42)");
  glow.addColorStop(0.62, "rgba(255,228,170,0.13)");
  glow.addColorStop(1, "rgba(255,228,170,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 900, 760);

  const core = ctx.createRadialGradient(SUN.x, SUN.y, 0, SUN.x, SUN.y, 56);
  core.addColorStop(0, "rgba(255,255,248,1)");
  core.addColorStop(0.62, "rgba(255,248,224,0.95)");
  core.addColorStop(1, "rgba(255,246,214,0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(SUN.x, SUN.y, 56, 0, Math.PI * 2);
  ctx.fill();
}

/* ------------------------------------------------------------------ */
/*  Layer 2 — Cumulus clouds (transparent, drifts with GSAP)           */
/* ------------------------------------------------------------------ */

function paintCloud(ctx: Ctx, cx: number, cy: number, s: number, seed: number) {
  const rng = mulberry(seed);
  type Puff = { x: number; y: number; r: number };
  const puffs: Puff[] = [];

  const add = (x: number, y: number, r: number) => puffs.push({ x: cx + x * s, y: cy + y * s, r: r * s });
  add(-142, 26, 58);
  add(-86, 2, 72);
  add(-16, -18, 86);
  add(56, 2, 78);
  add(126, 20, 62);
  add(170, 34, 44);
  add(-52, -66, 68);
  add(22, -84, 78);
  add(90, -56, 64);
  add(-14, -132, 56);
  add(34, -156, 46);
  add(-46, -152, 40);
  add(82, -114, 42);

  for (let i = 0; i < 7; i++) {
    dab(ctx, cx + range(rng, -132, 142) * s, cy + range(rng, 72, 94) * s, range(rng, 54, 86) * s, "#8cafd0", 0.13, 1, rng() * 6, 1.9);
  }

  for (const p of puffs) {
    dab(ctx, p.x + 9 * s, p.y + 18 * s, p.r * 0.98, pick(rng, ["#9db6d7", "#abc2de", "#b7c9e3"]), 0.9, 1, rng() * 6, range(rng, 1.0, 1.2));
  }

  const sorted = [...puffs].sort((a, b) => b.y - a.y);
  for (const p of sorted) {
    dab(ctx, p.x, p.y, p.r * 0.97, "#f3efe3", 0.98, 1, rng() * 6, range(rng, 1.02, 1.2));
    for (let k = 0; k < 3; k++) {
      dab(
        ctx,
        p.x + range(rng, -0.3, 0.3) * p.r,
        p.y + range(rng, -0.34, 0.2) * p.r,
        p.r * range(rng, 0.48, 0.72),
        pick(rng, ["#f8f4e8", "#fbf7ec", "#fdfbf3"]),
        range(rng, 0.62, 0.94),
        1,
        rng() * 6,
        range(rng, 1.05, 1.28),
      );
    }
    dab(ctx, p.x - 0.3 * p.r, p.y - 0.08 * p.r, p.r * 0.55, "#fbf0d9", 0.5, 0, 0, 1.15);
    if (p.y > cy - 10 * s) {
      dab(ctx, p.x + 0.26 * p.r, p.y + 0.32 * p.r, p.r * 0.56, "#c3d1e4", 0.58, 1, rng() * 6, 1.2);
    }
  }

  for (let i = 0; i < 10; i++) {
    dab(ctx, cx + range(rng, -128, 140) * s, cy + range(rng, 56, 68) * s, range(rng, 28, 46) * s, pick(rng, ["#b3c5dc", "#bfcfe4", "#ccd8e8"]), 0.72, 1, 0, 2.1);
  }

  for (const p of puffs) {
    if (p.y < cy - 20 * s || rng() < 0.3) {
      for (let k = 0; k < 4; k++) {
        dab(
          ctx,
          p.x - range(rng, 0.08, 0.38) * p.r,
          p.y - range(rng, 0.12, 0.46) * p.r,
          p.r * range(rng, 0.22, 0.4),
          pick(rng, ["#ffffff", "#fffef9", "#fdfaf0"]),
          range(rng, 0.34, 0.6),
          1,
          rng() * 6,
          range(rng, 1.0, 1.5),
        );
      }
    }
  }

  for (let i = 0; i < 26; i++) {
    const p = pick(rng, puffs);
    const a = range(rng, -Math.PI * 0.95, -Math.PI * 0.1);
    dab(
      ctx,
      p.x + Math.cos(a) * p.r * 0.88,
      p.y + Math.sin(a) * p.r * 0.82,
      range(rng, 10, 24) * s,
      pick(rng, ["#ffffff", "#fffdf6", "#f8f4e9"]),
      range(rng, 0.55, 0.9),
      1,
      rng() * 6,
      range(rng, 1.0, 1.5),
    );
  }
}

export function paintHeroClouds(ctx: Ctx) {
  ctx.clearRect(0, 0, HERO_W, HERO_H);
  // leave gaps where the tree canopy and high horizon will sit
  paintCloud(ctx, 1480, 300, 0.52, 17);
  paintCloud(ctx, 980, 118, 0.4, 12);
  paintCloud(ctx, 520, 250, 0.36, 13);
  paintCloud(ctx, 250, 200, 0.58, 15);
  paintCloud(ctx, 640, 150, 0.8, 16);
  paintCloud(ctx, 1130, 208, 1.28, 11);
}

/* ------------------------------------------------------------------ */
/*  Layer 3 — Horizon, hills, station, track, tree, foreground        */
/* ------------------------------------------------------------------ */

function paintHorizon(ctx: Ctx, rng: Rng) {
  fillPath(
    ctx,
    () =>
      smoothPath(ctx, [
        [-30, 520],
        [120, 474],
        [260, 498],
        [420, 452],
        [560, 486],
        [720, 466],
        [880, 492],
        [1060, 456],
        [1220, 480],
        [1390, 450],
        [1630, 486],
      ]),
    "#9db9d8",
  );
  fillPath(
    ctx,
    () =>
      smoothPath(ctx, [
        [-30, 556],
        [110, 512],
        [260, 530],
        [420, 498],
        [590, 526],
        [770, 506],
        [940, 532],
        [1120, 504],
        [1300, 522],
        [1480, 502],
        [1630, 520],
      ]),
    "#88abc4",
  );
  for (let i = 0; i < 90; i++) {
    dab(
      ctx,
      range(rng, -20, HERO_W + 20),
      range(rng, 462, 560),
      range(rng, 30, 90),
      pick(rng, ["#8eaaca", "#a8c0d9", "#c0d2e3", "#7f9fc1"]),
      range(rng, 0.06, 0.16),
      1,
      0,
      range(rng, 2.4, 4),
    );
  }
  const bottomFade = ctx.createLinearGradient(0, 470, 0, 600);
  bottomFade.addColorStop(0, "rgba(130,168,196,0)");
  bottomFade.addColorStop(1, "rgba(130,168,196,0.75)");
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, 470, HERO_W, 150);

  const forestCols = ["#5d8f86", "#52857c", "#4a7d70", "#61958a"];
  for (let x = -20; x < HERO_W + 30; x += 16) {
    const baseY = 566 + Math.sin(x * 0.013) * 8 + Math.sin(x * 0.041 + 1.2) * 4;
    dab(ctx, x, baseY + range(rng, -8, 8), range(rng, 16, 32), pick(rng, forestCols), 0.92, 1, rng() * 6, 1.5);
    dab(ctx, x + range(rng, -20, 20), baseY + 22, range(rng, 20, 34), pick(rng, forestCols), 0.95, 1, rng() * 6, 1.6);
  }
  for (let i = 0; i < 60; i++) {
    dab(ctx, range(rng, 0, HERO_W), range(rng, 560, 600), range(rng, 50, 110), "#f6edd6", range(rng, 0.04, 0.1), 1, 0, 3.2);
  }
}

const HILL_A: Pt[] = [
  [-40, 632],
  [140, 566],
  [350, 562],
  [560, 596],
  [770, 612],
  [960, 598],
  [1120, 580],
];

/** Right hill top follows the railway, 30px above the centreline. */
function buildHillB(): Pt[] {
  const pts: Pt[] = [
    [440, 940],
    [520, heroTrackY(520) + 6],
  ];
  for (let x = 590; x <= 1700; x += 70) {
    pts.push([x, heroTrackY(x) - 30]);
  }
  return pts;
}

const HILL_FRONT: Pt[] = [
  [-40, 802],
  [170, 772],
  [420, 766],
  [680, 788],
  [930, 822],
  [1190, 846],
  [1430, 848],
  [1640, 822],
];

function fillBelow(ctx: Ctx, pts: Pt[], gradient: CanvasGradient | string, bottom = 940) {
  ctx.save();
  ctx.fillStyle = gradient;
  ctx.beginPath();
  smoothPath(ctx, pts);
  ctx.lineTo(pts[pts.length - 1][0], bottom);
  ctx.lineTo(pts[0][0], bottom);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function paintHills(ctx: Ctx, rng: Rng) {
  // ---------------- Hill A (left / centre) ----------------
  const gA = ctx.createLinearGradient(0, 560, 0, 900);
  gA.addColorStop(0, "#b3d697");
  gA.addColorStop(0.3, "#88ba7b");
  gA.addColorStop(0.62, "#609c64");
  gA.addColorStop(1, "#3f7850");
  fillBelow(ctx, HILL_A, gA);

  for (let x = -20; x < 1120; x += 16) {
    const y = crestY(HILL_A, x);
    dab(ctx, x + range(rng, -6, 6), y + range(rng, 4, 12), range(rng, 20, 40), pick(rng, ["#d4e7a4", "#c4df98", "#e1efb4"]), range(rng, 0.3, 0.55), 1, rng() * 6, 2.2);
    dab(ctx, x + range(rng, -10, 10), y + range(rng, 30, 50), range(rng, 30, 60), pick(rng, ["#6fae6e", "#57945f", "#80b877"]), range(rng, 0.25, 0.45), 1, rng() * 6, 2.2);
  }
  for (let b = 0; b < 6; b++) {
    const yBase = 640 + b * 34;
    ctx.save();
    ctx.globalAlpha = 0.16 + (b % 2) * 0.06;
    ctx.strokeStyle = b % 2 ? "#d9e59b" : "#3f7c53";
    ctx.lineWidth = 16 + (b % 3) * 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-40, yBase - 30);
    ctx.quadraticCurveTo(360, yBase + 14, 760, yBase + 30);
    ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 520; i++) {
    const x = range(rng, -20, 1100);
    const top = crestY(HILL_A, x);
    const y = range(rng, top + 8, 900);
    dab(ctx, x, y, range(rng, 6, 20), pick(rng, ["#8ebf7f", "#6ca56c", "#4f8b5c", "#a9cd8b", "#3f7a53"]), range(rng, 0.14, 0.34), 2, rng() * 6, range(rng, 1.4, 2.6));
  }

  // ---------------- Hill B (right; railway embankment hill) ----------------
  const hillB = buildHillB();
  const gB = ctx.createLinearGradient(0, 620, 0, 920);
  gB.addColorStop(0, "#86b772");
  gB.addColorStop(0.36, "#5f9c62");
  gB.addColorStop(0.78, "#3f7c50");
  gB.addColorStop(1, "#326747");
  fillBelow(ctx, hillB, gB);

  for (let x = 540; x < 1630; x += 16) {
    const y = crestY(hillB, x);
    dab(ctx, x + range(rng, -6, 6), y + range(rng, 4, 12), range(rng, 20, 38), pick(rng, ["#d6e9a5", "#bfdb93", "#e4f0b6"]), range(rng, 0.25, 0.48), 1, rng() * 6, 2.2);
    dab(ctx, x + range(rng, -8, 8), y + range(rng, 34, 62), range(rng, 34, 64), pick(rng, ["#6aa76b", "#55925e", "#7bb375"]), range(rng, 0.22, 0.42), 1, rng() * 6, 2.4);
  }
  for (let i = 0; i < 16; i++) {
    dab(ctx, range(rng, 820, 1220), range(rng, 760, 820), range(rng, 70, 120), "#123a27", 0.1, 0, 0, 2.6);
  }
  for (let i = 0; i < 700; i++) {
    const x = range(rng, 500, 1640);
    const top = crestY(hillB, x);
    const y = range(rng, top + 10, 900);
    dab(ctx, x, y, range(rng, 6, 22), pick(rng, ["#7db377", "#5b9861", "#43804f", "#9cc684", "#34704a"]), range(rng, 0.14, 0.36), 2, rng() * 6, range(rng, 1.4, 2.6));
  }
  for (let i = 0; i < 110; i++) {
    const x = range(rng, 560, 1620);
    const top = crestY(hillB, x);
    const y = range(rng, top + 22, 880);
    dab(ctx, x, y, range(rng, 2.2, 4.6), pick(rng, ["#fff6df", "#f8e08a", "#f2a98c", "#ffffff"]), range(rng, 0.6, 0.92), 0);
  }
}

/* ------------------------------------------------------------------ */
/*  Trees                                                              */
/* ------------------------------------------------------------------ */

function paintTreeClump(ctx: Ctx, rng: Rng, x: number, y: number, r: number, dark = false) {
  dab(ctx, x, y, r * 0.13, "#4c3829", 0.9, 0, 0, 2.6);
  const base = dark ? ["#2c5b43", "#356a4b", "#3f7752"] : ["#2f6246", "#3d7652", "#4c885b"];
  const lights = dark ? ["#4d855f", "#5c9569"] : ["#69a56c", "#84b777", "#a1c987"];
  scatter(ctx, rng, x, y - r * 0.78, r * 0.92, r * 0.78, Math.round(r * 2.4), [r * 0.22, r * 0.42], base, [0.6, 0.92], 1);
  scatter(ctx, rng, x - r * 0.22, y - r * 1.02, r * 0.52, r * 0.42, Math.round(r * 1.1), [r * 0.16, r * 0.3], lights, [0.5, 0.85], 2);
}

type Clump = [number, number, number]; // local x, y, radius

type ClumpPalette = {
  base: string;
  body: string[];
  dark: string[];
  light: string[];
};

const CLUMP_PALETTES: ClumpPalette[] = [
  {
    base: "#123a30",
    body: ["#174337", "#1b4a3b", "#1f5140", "#245a44", "#1c4d3c"],
    dark: ["#0f312b", "#0c2925", "#113830"],
    light: [],
  },
  {
    base: "#1d4d3a",
    body: ["#21573f", "#266246", "#2b6c49", "#32784d", "#2a6546"],
    dark: ["#123a30", "#174234", "#153e33"],
    light: ["#4c9558", "#5ba361", "#6cae67"],
  },
  {
    base: "#2c6c47",
    body: ["#2f7349", "#398050", "#458b55", "#51975b", "#3c8652"],
    dark: ["#1b4a3a", "#215441", "#1d4c3c"],
    light: ["#7ab86c", "#93c577", "#a9d184", "#c4de94", "#6cae67"],
  },
];

/* Canopy billows of the giant camphor: deep shadow layer with a low dark
   skirt, mid layer, and a sunlit front layer. The fork of the limbs stays
   visible just above the trunk. */
const CANOPY_BACK: Clump[] = [
  [-90, -132, 42],
  [88, -134, 42],
  [-166, -124, 40],
  [164, -122, 40],
  [-248, -128, 34],
  [248, -126, 34],
  [-206, -178, 52],
  [204, -176, 54],
  [-110, -176, 48],
  [106, -174, 48],
  [0, -186, 46],
  [-150, -232, 62],
  [146, -230, 62],
  [-60, -276, 70],
  [64, -272, 70],
  [0, -304, 74],
  [-244, -196, 34],
  [242, -194, 34],
];

const CANOPY_MID: Clump[] = [
  [-140, -246, 60],
  [134, -244, 60],
  [-52, -302, 56],
  [58, -294, 54],
  [-202, -186, 50],
  [196, -184, 50],
  [-110, -206, 44],
  [104, -204, 44],
  [-46, -196, 36],
  [52, -194, 34],
  [4, -256, 40],
  [-248, -158, 34],
  [244, -156, 34],
  [-94, -166, 40],
  [98, -164, 40],
];

const CANOPY_FRONT: Clump[] = [
  [-134, -266, 42],
  [86, -288, 40],
  [-34, -326, 38],
  [154, -214, 36],
  [-184, -202, 34],
  [-74, -244, 34],
  [36, -246, 32],
  [184, -206, 28],
  [-222, -170, 28],
  [100, -188, 28],
  [-120, -204, 30],
  [-10, -292, 34],
  [-6, -200, 28],
  [24, -202, 26],
];

/** One billow of foliage: wavy shadow base, leaf dabs lit from upper-left, cap tufts, cool underside. */
function paintCanopyClump(ctx: Ctx, rng: Rng, cx: number, cy: number, r: number, depth: number) {
  const pf = CLUMP_PALETTES[depth];

  // irregular rounded silhouette
  const n = 14;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * range(rng, 0.9, 1.06);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.92]);
  }
  ctx.save();
  ctx.fillStyle = pf.base;
  ctx.beginPath();
  ctx.moveTo((pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // cool shadow mass on the underside (lower-right)
  const shade = Math.max(4, Math.round(r * 0.12));
  for (let i = 0; i < shade; i++) {
    const a = range(rng, -Math.PI * 0.05, Math.PI * 0.62);
    const d = range(rng, 0.32, 0.76) * r;
    dab(
      ctx,
      cx + Math.cos(a) * d,
      cy + Math.sin(a) * d,
      range(rng, 0.34, 0.5) * r,
      pick(rng, pf.dark),
      range(rng, 0.5, 0.76),
      1,
      rng() * Math.PI,
      1.1,
    );
  }

  // packed leaf dabs, lit from upper-left
  const count = Math.round(r * (depth === 0 ? 2.1 : 2.5));
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const d = Math.sqrt(rng()) * r * 0.95;
    const nx = Math.cos(a) * (d / r);
    const ny = Math.sin(a) * (d / r) * 0.9;
    const lit = -nx * 0.55 - ny * 0.78 + range(rng, -0.25, 0.25);
    let color: string;
    if (depth === 0) {
      color = lit > 0.35 && rng() < 0.4 ? pick(rng, pf.body) : rng() < 0.3 ? pick(rng, pf.dark) : pick(rng, pf.body);
    } else if (depth === 1) {
      color =
        lit > 0.26 && rng() < 0.62
          ? pick(rng, pf.light)
          : lit < -0.22 && rng() < 0.55
            ? pick(rng, pf.dark)
            : pick(rng, pf.body);
    } else {
      color =
        lit > 0.16 && rng() < 0.78
          ? pick(rng, pf.light)
          : lit < -0.3 && rng() < 0.5
            ? pick(rng, pf.dark)
            : pick(rng, pf.body);
    }
    dab(
      ctx,
      cx + Math.cos(a) * d,
      cy + Math.sin(a) * d * 0.9,
      range(rng, 3.4, 7.4),
      color,
      range(rng, 0.7, 0.96),
      2,
      rng() * Math.PI,
      range(rng, 1.15, 1.85),
    );
  }

  // sunlit leaf tufts along the upper-left rim
  if (depth >= 1) {
    const caps = Math.round(r * (depth === 2 ? 0.55 : 0.32));
    for (let i = 0; i < caps; i++) {
      const a = range(rng, Math.PI * 0.82, Math.PI * 1.88);
      const rr = r * range(rng, 0.76, 1.02);
      const tx = cx + Math.cos(a) * rr;
      const ty = cy + Math.sin(a) * rr * 0.92;
      const tuft = depth === 2 ? 3 : 2;
      for (let k = 0; k < tuft; k++) {
        dab(
          ctx,
          tx + range(rng, -5, 5),
          ty + range(rng, -4, 4),
          range(rng, 2.2, 4.4),
          pick(rng, pf.light),
          range(rng, 0.72, 0.95),
          2,
          rng() * Math.PI,
          range(rng, 1.2, 1.8),
        );
      }
    }
  }

  // shadowed lower-right rim separates overlapping billows
  if (depth >= 1) {
    const rim = Math.round(r * 0.18);
    for (let i = 0; i < rim; i++) {
      const a = range(rng, -0.15, Math.PI * 0.6);
      const rr = r * range(rng, 0.82, 1.0);
      dab(
        ctx,
        cx + Math.cos(a) * rr,
        cy + Math.sin(a) * rr * 0.92,
        range(rng, 3, 5.6),
        pick(rng, pf.dark),
        range(rng, 0.5, 0.72),
        2,
        rng() * Math.PI,
        range(rng, 1.2, 1.7),
      );
    }
  }
}

/** Tapered limb from `a` to `b` with a sideways `bulge`, sunlit top edge and shaded underside. */
function paintBough(
  ctx: Ctx,
  rng: Rng,
  a: [number, number],
  b: [number, number],
  bulge: number,
  w0: number,
  w1: number,
) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const cx = (a[0] + b[0]) / 2 + (-dy / len) * bulge;
  const cy = (a[1] + b[1]) / 2 + (dx / len) * bulge;
  const N = 14;
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0];
    const y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1];
    const tx = 2 * (1 - t) * (cx - a[0]) + 2 * t * (b[0] - cx);
    const ty = 2 * (1 - t) * (cy - a[1]) + 2 * t * (b[1] - cy);
    const tl = Math.hypot(tx, ty) || 1;
    const nx = -ty / tl;
    const ny = tx / tl;
    const w = (w0 + (w1 - w0) * t) / 2;
    left.push([x + nx * w, y + ny * w]);
    right.push([x - nx * w, y - ny * w]);
  }

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(left[0][0], left[0][1]);
  for (let i = 1; i <= N; i++) ctx.lineTo(left[i][0], left[i][1]);
  for (let i = N; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
  ctx.closePath();
  ctx.fillStyle = "#41352a";
  ctx.fill();

  // sunlit edge toward upper-left, dark underside opposite
  const edge = (sun: boolean) => {
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const p = left[i];
      const q = right[i];
      const pSun = p[0] + p[1] < q[0] + q[1];
      const pt = sun === pSun ? p : q;
      if (i === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    }
    ctx.stroke();
  };
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#9a7d5a";
  ctx.lineWidth = 1.6;
  ctx.globalAlpha = 0.65;
  edge(true);
  ctx.globalAlpha = 0.75;
  ctx.strokeStyle = "#1f1813";
  ctx.lineWidth = 2.2;
  edge(false);
  ctx.globalAlpha = 1;
  ctx.restore();

  // bark ticks along the limb
  for (let i = 0; i < 3; i++) {
    const t = range(rng, 0.15, 0.85);
    const x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0];
    const y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1];
    curve(
      ctx,
      [
        [x - 2, y - 2],
        [x + range(rng, -4, 4), y + range(rng, 2, 5)],
      ],
      "#33241a",
      range(rng, 0.8, 1.6),
      0.55,
    );
  }
}

/** A few leaf dabs climbing over a limb so the branch sits inside the canopy. */
function dressBough(
  ctx: Ctx,
  rng: Rng,
  a: [number, number],
  b: [number, number],
  bulge: number,
) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const cx = (a[0] + b[0]) / 2 + (-dy / len) * bulge;
  const cy = (a[1] + b[1]) / 2 + (dx / len) * bulge;
  const palette = ["#2b6c49", "#34794c", "#418652", "#4f9558", "#5ba361", "#3a7c4f"];
  for (let i = 0; i < 20; i++) {
    const t = range(rng, 0.32, 1);
    const px = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0];
    const py = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1];
    dab(
      ctx,
      px + range(rng, -10, 10),
      py + range(rng, -12, 8),
      range(rng, 4.5, 9),
      pick(rng, palette),
      range(rng, 0.78, 0.96),
      2,
      rng() * Math.PI,
      range(rng, 1.2, 1.8),
    );
  }
}

function paintBigTree(ctx: Ctx, rng: Rng, x: number, y: number, s: number) {
  for (let i = 0; i < 18; i++) {
    dab(ctx, x + range(rng, -86, 86) * s, y + range(rng, -4, 12) * s, range(rng, 30, 64) * s, "#153d29", 0.2, 0, 0, 2.2);
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  /* ---------------- canopy shadow mass, then mid layer ---------------- */
  for (const c of CANOPY_BACK) paintCanopyClump(ctx, rng, c[0], c[1], c[2], 0);
  for (const c of CANOPY_MID) paintCanopyClump(ctx, rng, c[0], c[1], c[2], 1);

  /* ---------------- gnarled limbs sweeping through the foliage ---------------- */
  const limbs: { a: [number, number]; b: [number, number]; bulge: number; w0: number; w1: number }[] = [
    { a: [-24, -112], b: [-172, -196], bulge: 34, w0: 20, w1: 2 },
    { a: [26, -110], b: [176, -188], bulge: -34, w0: 19, w1: 2 },
    { a: [-10, -140], b: [-72, -262], bulge: 16, w0: 14, w1: 2 },
    { a: [12, -140], b: [56, -268], bulge: -14, w0: 13, w1: 2 },
    { a: [-96, -160], b: [-142, -226], bulge: 10, w0: 6, w1: 1.5 },
    { a: [102, -158], b: [150, -222], bulge: -10, w0: 6, w1: 1.5 },
  ];
  for (const limb of limbs) paintBough(ctx, rng, limb.a, limb.b, limb.bulge, limb.w0, limb.w1);
  for (const limb of limbs) dressBough(ctx, rng, limb.a, limb.b, limb.bulge);

  /* ---------------- trunk: gnarled camphor with buttress roots ---------------- */
  ctx.fillStyle = "rgba(14, 38, 29, 0.45)";
  ctx.beginPath();
  ctx.ellipse(6, 14, 104, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  const trunk = new Path2D();
  trunk.moveTo(-46, 12);
  trunk.bezierCurveTo(-56, 8, -52, -2, -44, -10);
  trunk.bezierCurveTo(-40, -20, -40, -34, -40, -48);
  trunk.bezierCurveTo(-40, -66, -36, -80, -33, -96);
  trunk.bezierCurveTo(-30, -114, -26, -132, -23, -150);
  trunk.bezierCurveTo(-21, -164, -19, -178, -18, -196);
  trunk.lineTo(26, -196);
  trunk.bezierCurveTo(27, -178, 31, -160, 35, -144);
  trunk.bezierCurveTo(39, -124, 44, -106, 47, -88);
  trunk.bezierCurveTo(50, -72, 52, -54, 54, -38);
  trunk.bezierCurveTo(55, -22, 60, -8, 68, 0);
  trunk.bezierCurveTo(76, 5, 84, 9, 88, 14);
  trunk.lineTo(72, 18);
  trunk.bezierCurveTo(56, 18, 44, 16, 32, 18);
  trunk.bezierCurveTo(16, 20, -4, 18, -20, 18);
  trunk.bezierCurveTo(-30, 17, -40, 15, -46, 12);
  trunk.closePath();

  // main volume: warm sun side left, deep cool umber shade right
  const tGrad = ctx.createLinearGradient(-76, 0, 96, 0);
  tGrad.addColorStop(0, "#8d6e4d");
  tGrad.addColorStop(0.14, "#74593d");
  tGrad.addColorStop(0.38, "#584330");
  tGrad.addColorStop(0.64, "#3f3227");
  tGrad.addColorStop(0.86, "#2c2620");
  tGrad.addColorStop(1, "#201d19");
  ctx.fillStyle = tGrad;
  ctx.fill(trunk);

  // buttress root toes curling forward onto the ground
  paintBough(ctx, rng, [-34, 2], [-96, 14], 8, 26, 6);
  paintBough(ctx, rng, [26, 2], [94, 13], -8, 25, 6);
  paintBough(ctx, rng, [-25, -4], [-72, 12], 4, 18, 5);
  paintBough(ctx, rng, [45, -4], [84, 11], -4, 16, 4);
  paintBough(ctx, rng, [-8, 8], [-42, 21], 3, 15, 4);
  paintBough(ctx, rng, [10, 8], [44, 20], -3, 14, 4);

  ctx.save();
  ctx.clip(trunk);

  // cool canopy shade falling from the crown
  const crownShade = ctx.createLinearGradient(0, -184, 0, -102);
  crownShade.addColorStop(0, "rgba(11, 34, 28, 0.84)");
  crownShade.addColorStop(0.55, "rgba(13, 38, 31, 0.36)");
  crownShade.addColorStop(1, "rgba(13, 38, 31, 0)");
  ctx.fillStyle = crownShade;
  ctx.fillRect(-110, -184, 220, 84);
  // ground bounce at the foot
  const foot = ctx.createLinearGradient(0, 22, 0, -18);
  foot.addColorStop(0, "rgba(112, 144, 90, 0.22)");
  foot.addColorStop(1, "rgba(112, 144, 90, 0)");
  ctx.fillStyle = foot;
  ctx.fillRect(-110, -18, 220, 42);

  // fluted bark ridges flowing down the taper (x: base -> waist -> top)
  const ridge = (xb: number, xw: number, xt: number, color: string, width: number, alpha: number, wobble: number) => {
    const ys = [10, -18, -50, -84, -116, -146, -178];
    const pts: [number, number][] = [];
    for (let k = 0; k < ys.length; k++) {
      const t = k / (ys.length - 1);
      const w = t < 0.45 ? t / 0.45 : (t - 0.45) / 0.55;
      const x = t < 0.45 ? xb + (xw - xb) * w : xw + (xt - xw) * w;
      pts.push([x + range(rng, -wobble, wobble), ys[k]]);
    }
    curve(ctx, pts, color, width, alpha);
  };
  // deep ravines
  ridge(-46, -34, -15, "#231b15", 4.2, 0.55, 2);
  ridge(-30, -20, -9, "#1f1813", 4, 0.5, 2);
  ridge(-14, -6, -2, "#241c16", 4.2, 0.5, 1.8);
  ridge(2, 6, 6, "#1d1713", 4, 0.55, 1.8);
  ridge(16, 18, 13, "#1a1512", 4.4, 0.58, 1.9);
  ridge(30, 32, 18, "#181411", 5, 0.55, 2);
  ridge(44, 42, 22, "#191512", 5, 0.55, 2);
  ridge(54, 50, 24, "#1a1512", 4.6, 0.5, 1.8);
  // mid warm ridges
  ridge(-38, -27, -12, "#9b7651", 2.4, 0.5, 1.6);
  ridge(-20, -12, -4, "#7f6042", 2.8, 0.5, 1.6);
  ridge(10, 12, 10, "#493729", 3, 0.48, 1.8);
  ridge(24, 26, 15, "#3e3025", 3, 0.48, 1.8);
  ridge(38, 37, 20, "#3a2d23", 2.6, 0.45, 1.8);
  // sunlit ridges on the left
  ridge(-42, -30, -14, "#c49a68", 2.6, 0.5, 1.8);
  ridge(-34, -24, -10, "#a37c54", 3.6, 0.55, 1.9);
  ridge(-24, -15, -5, "#d3ab78", 2, 0.48, 1.6);

  // bark breaks and short cracks crossing the ridges
  for (let i = 0; i < 34; i++) {
    const y = range(rng, -176, 6);
    const frac = Math.min(1, Math.abs(y) / 180);
    const half = 32 - frac * 12;
    const x = range(rng, -half, half + 8);
    const len = range(rng, 5, 15);
    curve(
      ctx,
      [
        [x, y],
        [x + len * 0.5, y + range(rng, -2, 2)],
        [x + len, y + range(rng, -3, 3)],
      ],
      pick(rng, ["#211a15", "#2c221b", "#6f563d", "#8f6f4c"]),
      range(rng, 0.8, 1.8),
      range(rng, 0.25, 0.55),
    );
  }

  // dappled sunlight slipping through the leaves
  const sunSpots: [number, number, number, number][] = [
    [-16, -34, 17, 0.3],
    [-8, -74, 15, 0.25],
    [-18, -108, 13, 0.26],
    [-2, -22, 12, 0.2],
    [-10, -142, 10, 0.2],
    [6, -58, 11, 0.15],
  ];
  for (const [px, py, pr, alpha] of sunSpots) {
    dab(ctx, px, py, pr, "#e9bf85", alpha, 1, -0.35, 0.58);
    dab(ctx, px - pr * 0.18, py - pr * 0.2, pr * 0.5, "#f6d8a6", alpha * 0.85, 0, -0.35, 0.8);
  }

  // hollow knot with a raised bark lip
  ctx.fillStyle = "#221a14";
  ctx.beginPath();
  ctx.ellipse(-12, -106, 5.2, 7, 0.08, 0, Math.PI * 2);
  ctx.fill();
  dab(ctx, -12, -105, 4, "#120f0c", 0.75, 0, 0, 1.15);
  curve(ctx, [[-15, -110], [-12, -112.5], [-9, -111]], "#7d5f42", 1.3, 0.5);
  curve(ctx, [[-8, -103], [-10, -100.5], [-14, -100]], "#5c4632", 1.1, 0.45);
  curve(ctx, [[-17, -108], [-14, -112.5], [-9, -113], [-6, -109]], "#a17c55", 1.5, 0.45);
  curve(ctx, [[-6, -105], [-7, -100], [-11, -98], [-15, -99.5]], "#221a14", 2, 0.5);

  // small burls
  for (const [bx, by, br] of [
    [-28, -58, 5],
    [30, -132, 4],
  ] as [number, number, number][]) {
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = "#2a201a";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(bx, by, br, br * 1.6, 0.1, 0.4, Math.PI * 2.4);
    ctx.stroke();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = "#8a6a49";
    ctx.beginPath();
    ctx.ellipse(bx - 1, by - 2, br * 0.55, br * 0.9, 0.1, Math.PI * 0.9, Math.PI * 1.9);
    ctx.stroke();
    ctx.restore();
  }

  // moss mats on the shaded side and in the root crotches
  const moss = ["#3f6f4a", "#4f8354", "#63965c", "#7aa868"];
  for (const [mx, my, mr, n] of [
    [48, -8, 22, 16],
    [78, 8, 17, 9],
    [-38, 6, 14, 8],
    [32, -44, 12, 7],
    [2, -150, 12, 6],
  ] as [number, number, number, number][]) {
    for (let i = 0; i < n; i++) {
      const a = rng() * Math.PI * 2;
      const d = Math.sqrt(rng());
      dab(
        ctx,
        mx + Math.cos(a) * mr * d,
        my + Math.sin(a) * mr * d * 0.6,
        range(rng, 2.4, 5.2),
        pick(rng, moss),
        range(rng, 0.45, 0.8),
        2,
        rng() * Math.PI,
        range(rng, 1.2, 1.8),
      );
    }
  }
  ctx.restore();

  // sunlit left rim and cool shaded right rim (broken along the contour)
  curve(ctx, [[-44, 10], [-42, -8], [-39, -32]], "#e2b883", 2.2, 0.5);
  curve(ctx, [[-38, -48], [-36, -78], [-32, -110]], "#d8ac79", 2, 0.45);
  curve(ctx, [[-25, -136], [-20, -168], [-17, -190]], "#a67e54", 1.8, 0.4);
  curve(ctx, [[66, 2], [58, -14], [55, -34]], "#151915", 2.8, 0.55);
  curve(ctx, [[52, -48], [46, -80], [41, -112]], "#161a17", 2.4, 0.5);

  // grass tufts softening the foot of the trunk
  const tufts: [number, number, number, number][] = [
    [-88, 16, 18, -8],
    [-64, 18, 22, -4],
    [-42, 20, 18, 3],
    [-18, 22, 20, -6],
    [8, 23, 22, 4],
    [34, 21, 18, -3],
    [60, 19, 20, 5],
    [86, 17, 22, 8],
    [100, 15, 16, 6],
  ];
  for (const [gx, gy, len, lean] of tufts) {
    for (let k = 0; k < 3; k++) {
      blade(
        ctx,
        gx + range(rng, -8, 8),
        gy + range(rng, -2, 3),
        len * range(rng, 0.7, 1.2),
        lean + range(rng, -8, 8),
        pick(rng, ["#2f6647", "#3d7a52", "#4c8a5b", "#256044"]),
        range(rng, 1.6, 2.6),
        0.9,
      );
    }
  }

  /* ---------------- sunlit front clumps ---------------- */
  for (const c of CANOPY_FRONT) paintCanopyClump(ctx, rng, c[0], c[1], c[2], 2);

  // sunlit leaf flecks along the top-left silhouette
  for (let i = 0; i < 26; i++) {
    const a = range(rng, Math.PI * 0.9, Math.PI * 1.62);
    const rr = range(rng, 0.94, 1.04);
    dab(
      ctx,
      -10 + Math.cos(a) * 272 * rr,
      -226 + Math.sin(a) * 140 * rr,
      range(rng, 3, 6),
      pick(rng, ["#d9eba6", "#c7e295", "#edf5c0", "#9fcd80"]),
      range(rng, 0.55, 0.9),
      2,
      rng() * Math.PI,
      range(rng, 1.3, 2),
    );
  }
  // a few loose leaf flecks off the crown
  for (let i = 0; i < 7; i++) {
    dab(
      ctx,
      range(rng, -294, -140),
      range(rng, -318, -168),
      range(rng, 2.2, 3.6),
      pick(rng, ["#c7e295", "#a9d184", "#e2f0b4"]),
      range(rng, 0.55, 0.85),
      2,
      rng() * Math.PI,
      range(rng, 1.4, 2),
    );
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/*  Poles, wires, empty station, railway                               */
/* ------------------------------------------------------------------ */

function paintPoles(ctx: Ctx) {
  const xs = [-60, 250, 600, 1500, 1820];
  const tops: [number, number][] = [];
  for (const x of xs) {
    const baseY = heroTrackY(x) - 20;
    const topY = baseY - 124;
    ctx.save();
    ctx.strokeStyle = "#5d4634";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x, topY);
    ctx.stroke();
    ctx.lineWidth = 4;
    for (const cy of [topY + 8, topY + 22]) {
      ctx.beginPath();
      ctx.moveTo(x - 16, cy);
      ctx.lineTo(x + 16, cy);
      ctx.stroke();
    }
    ctx.restore();
    // sunlit left edge
    curve(ctx, [[x - 1.4, baseY - 6], [x - 1.4, topY + 12]], "#9a7a5c", 1.4, 0.55);
    dab(ctx, x - 12, topY + 8, 2.4, "#3d3229", 0.9, 0);
    dab(ctx, x + 12, topY + 8, 2.4, "#3d3229", 0.9, 0);
    dab(ctx, x - 12, topY + 22, 2.2, "#3d3229", 0.9, 0);
    dab(ctx, x + 12, topY + 22, 2.2, "#3d3229", 0.9, 0);
    tops.push([x, topY + 8]);
    tops.push([x, topY + 22]);
  }
  // sagging wires between consecutive poles
  ctx.save();
  ctx.strokeStyle = "rgba(52,48,42,0.55)";
  ctx.lineWidth = 1.3;
  for (let k = 0; k < xs.length - 1; k++) {
    for (const off of [8, 22]) {
      const a: [number, number] = [xs[k], heroTrackY(xs[k]) - 20 - 124 + off];
      const b: [number, number] = [xs[k + 1], heroTrackY(xs[k + 1]) - 20 - 124 + off];
      const dx = b[0] - a[0];
      const sag = 0.000075 * dx * dx;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Station drawn in local coordinates, then shifted right into the crop window. */
export const STATION_DX = 420;

function paintStation(ctx: Ctx, rng: Rng) {
  const px0 = 534;
  const px1 = 968;
  const tY = (x: number) => heroTrackY(x + STATION_DX);
  ctx.save();
  ctx.translate(STATION_DX, 0);

  // back fence behind the platform
  ctx.save();
  ctx.strokeStyle = "#9b7a57";
  ctx.lineCap = "round";
  for (let x = px0 - 12; x <= px1 + 12; x += 26) {
    const baseY = tY(x) - 40;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x, baseY - 24);
    ctx.stroke();
  }
  ctx.lineWidth = 1.8;
  for (const off of [-20, -10]) {
    ctx.beginPath();
    for (let x = px0 - 12; x <= px1 + 12; x += 12) {
      const y = tY(x) - 40 + off;
      if (x === px0 - 12) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // platform slab (stone top + shadowed face)
  ctx.save();
  ctx.beginPath();
  for (let x = px0; x <= px1; x += 8) {
    const y = tY(x) - 38;
    if (x === px0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  for (let x = px1; x >= px0; x -= 8) ctx.lineTo(x, tY(x) - 8);
  ctx.closePath();
  const pgrad = ctx.createLinearGradient(0, tY(750) - 42, 0, tY(750) - 8);
  pgrad.addColorStop(0, "#eadcc0");
  pgrad.addColorStop(0.55, "#d6c3a1");
  pgrad.addColorStop(1, "#a89273");
  ctx.fillStyle = pgrad;
  ctx.fill();
  ctx.restore();
  // sunlit edge and stone texture
  curve(ctx, Array.from({ length: 12 }, (_, i) => [px0 + ((px1 - px0) * i) / 11, tY(px0 + ((px1 - px0) * i) / 11) - 38] as [number, number]), "#fff2d4", 2.6, 0.75);
  for (let i = 0; i < 90; i++) {
    const x = range(rng, px0 + 6, px1 - 6);
    dab(ctx, x, range(rng, tY(x) - 34, tY(x) - 12), range(rng, 3, 8), pick(rng, ["#b9a481", "#f3e7cd", "#8f7b5e"]), range(rng, 0.25, 0.5), 2, rng() * 3, 1.4);
  }

  // ---------- station shelter (open waiting room) ----------
  const cx = 700;
  const baseY = tY(cx) - 38;
  const wallTop = baseY - 74;
  const caveL = 610;
  const caveR = 792;

  // posts + warm interior
  ctx.fillStyle = "#5b4330";
  ctx.fillRect(626, wallTop + 6, 148, baseY - wallTop - 6);
  const interior = ctx.createLinearGradient(0, wallTop, 0, baseY);
  interior.addColorStop(0, "#6e5338");
  interior.addColorStop(1, "#3f2f21");
  ctx.fillStyle = interior;
  ctx.fillRect(634, wallTop + 12, 132, baseY - wallTop - 16);

  // warm lantern glow inside
  for (let i = 0; i < 10; i++) {
    dab(ctx, 700 + range(rng, -20, 20), wallTop + 36 + range(rng, -10, 10), range(rng, 14, 26), "#ffd58a", 0.16, 0);
  }
  dab(ctx, 700, wallTop + 32, 5, "#ffe6a8", 0.95, 0);
  curve(ctx, [[700, wallTop + 12], [700, wallTop + 28]], "#c8a06c", 2, 0.8);

  // wooden posts and wall boards
  ctx.fillStyle = "#7a5c41";
  for (const x of [628, 690, 700, 774]) ctx.fillRect(x - 3, wallTop + 4, 6, baseY - wallTop - 4);
  ctx.fillStyle = "#8a694b";
  ctx.fillRect(622, wallTop + 4, 156, 7);

  // roof
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(caveL - 10, wallTop + 6);
  ctx.lineTo(cx, wallTop - 30);
  ctx.lineTo(caveR + 10, wallTop + 6);
  ctx.lineTo(caveR + 6, wallTop + 15);
  ctx.lineTo(cx, wallTop - 20);
  ctx.lineTo(caveL - 6, wallTop + 15);
  ctx.closePath();
  const roofGrad = ctx.createLinearGradient(0, wallTop - 30, 0, wallTop + 15);
  roofGrad.addColorStop(0, "#5f7079");
  roofGrad.addColorStop(0.55, "#46555c");
  roofGrad.addColorStop(1, "#2f3b41");
  ctx.fillStyle = roofGrad;
  ctx.fill();
  ctx.restore();
  // sunlit roof edge and tile strokes
  curve(ctx, [[caveL - 6, wallTop + 5], [cx, wallTop - 30], [caveR + 6, wallTop + 5]], "#a9bcc3", 2, 0.6);
  for (let i = 0; i < 26; i++) {
    const x = range(rng, caveL, caveR);
    const t = Math.abs(x - cx) / (caveR - cx);
    const y = wallTop - 30 + 36 * t + range(rng, 4, 12);
    curve(ctx, [[x, y], [x + range(rng, -3, 3), y + 9]], "#2a353b", 1.4, 0.4);
  }
  // leaf emblem on the gable
  const gx = cx;
  const gy = wallTop - 11;
  ctx.save();
  ctx.fillStyle = "#3f7c52";
  ctx.beginPath();
  ctx.arc(gx, gy, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f5ecd6";
  ctx.beginPath();
  ctx.moveTo(gx - 5, gy + 4);
  ctx.quadraticCurveTo(gx - 4, gy - 6, gx + 6, gy - 5);
  ctx.quadraticCurveTo(gx + 5, gy + 4, gx - 5, gy + 4);
  ctx.fill();
  curve(ctx, [[gx - 4, gy + 3], [gx + 3, gy - 2]], "#3f7c52", 1.3, 0.9);
  ctx.restore();

  // ---------- bench (empty) ----------
  const bx = 806;
  const by = baseY - 2;
  curve(ctx, [[bx, by - 15], [bx + 68, by - 15]], "#8d6746", 5, 0.95);
  curve(ctx, [[bx, by - 26], [bx + 68, by - 26]], "#9b7450", 4, 0.95);
  curve(ctx, [[bx, by - 34], [bx + 68, by - 34]], "#9b7450", 4, 0.95);
  curve(ctx, [[bx, by - 2], [bx, by - 36]], "#6d5138", 4, 0.95);
  curve(ctx, [[bx + 68, by - 2], [bx + 68, by - 36]], "#6d5138", 4, 0.95);
  curve(ctx, [[bx + 4, by - 13], [bx + 64, by - 13]], "#d3ae80", 1.4, 0.6);

  // ---------- station name board (leaf mark, no text) ----------
  const nx = 892;
  const nBase = tY(nx) - 38;
  curve(ctx, [[nx + 4, nBase], [nx + 4, nBase - 58]], "#6d5138", 4, 0.95);
  curve(ctx, [[nx + 54, nBase], [nx + 54, nBase - 58]], "#6d5138", 4, 0.95);
  ctx.fillStyle = "#f4e9cf";
  ctx.fillRect(nx - 6, nBase - 62, 70, 24);
  ctx.strokeStyle = "#6d5138";
  ctx.lineWidth = 2.4;
  ctx.strokeRect(nx - 6, nBase - 62, 70, 24);
  ctx.fillStyle = "#3f7c52";
  ctx.beginPath();
  ctx.arc(nx + 29, nBase - 50, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f5ecd6";
  ctx.beginPath();
  ctx.moveTo(nx + 25, nBase - 47);
  ctx.quadraticCurveTo(nx + 26, nBase - 54, nx + 33, nBase - 53);
  ctx.quadraticCurveTo(nx + 32, nBase - 47, nx + 25, nBase - 47);
  ctx.fill();

  // ---------- lamp post ----------
  const lx = 566;
  const lb = baseY - 2;
  curve(ctx, [[lx, lb], [lx, lb - 104]], "#4f4438", 4, 0.95);
  curve(ctx, [[lx, lb - 104], [lx + 16, lb - 112]], "#4f4438", 3.4, 0.95);
  ctx.fillStyle = "#f7d48a";
  ctx.fillRect(lx + 10, lb - 104, 14, 18);
  ctx.strokeStyle = "#4f4438";
  ctx.lineWidth = 2;
  ctx.strokeRect(lx + 10, lb - 104, 14, 18);
  for (let i = 0; i < 6; i++) dab(ctx, lx + 17, lb - 95, range(rng, 14, 24), "#ffe2a0", 0.14, 0);
  // planter boxes
  for (const fx of [552, 950]) {
    const fb = tY(fx) - 36;
    ctx.fillStyle = "#8d6746";
    ctx.fillRect(fx - 9, fb - 12, 18, 12);
    for (let k = 0; k < 9; k++) {
      dab(ctx, fx + range(rng, -8, 8), fb - 14 + range(rng, -8, 2), range(rng, 2.4, 4.6), pick(rng, ["#e8654f", "#f8e08a", "#fff6e0", "#5d9a60"]), 0.92, 2, rng() * 3, 1.4);
    }
  }
  // two crates by the shelter
  ctx.fillStyle = "#b98b5d";
  ctx.fillRect(598, baseY - 16, 22, 16);
  ctx.fillStyle = "#a47a4f";
  ctx.fillRect(602, baseY - 29, 18, 13);
  curve(ctx, [[599, baseY - 9], [619, baseY - 9]], "#7d5a39", 1.6, 0.8);
  curve(ctx, [[603, baseY - 23], [619, baseY - 23]], "#7d5a39", 1.6, 0.8);
  ctx.restore();
}

function paintTrack(ctx: Ctx, rng: Rng) {
  const xy = (x: number, off = 0): Pt => {
    const y = heroTrackY(x);
    const slope = (heroTrackY(x + 4) - heroTrackY(x - 4)) / 8;
    return [x, y + off * slope];
  };

  const trace = (offset: number) => {
    ctx.beginPath();
    for (let x = -60; x <= 1680; x += 12) {
      const [px, py] = xy(x, offset);
      if (x === -60) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
  };

  // soft ground shadow under the embankment
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(20, 56, 38, 0.35)";
  ctx.lineWidth = 26;
  trace(6);
  ctx.stroke();

  // ballast shoulder
  ctx.strokeStyle = "#c6b396";
  ctx.lineWidth = 20;
  trace(0);
  ctx.stroke();
  ctx.strokeStyle = "#d9c8a8";
  ctx.lineWidth = 15;
  trace(0);
  ctx.stroke();
  ctx.restore();

  // gravel texture + edge grass dabs
  for (let x = -40; x <= 1670; x += 9) {
    const y = heroTrackY(x);
    dab(ctx, x + range(rng, -4, 4), y + range(rng, -9, 9), range(rng, 1.6, 3.4), pick(rng, ["#a8946f", "#efe1c4", "#8e7c62", "#f6ecd4"]), range(rng, 0.3, 0.6), 0, 0, 1.5);
    if (rng() < 0.35) {
      blade(ctx, x + range(rng, -6, 6), y + range(rng, 11, 17), range(rng, 6, 13), range(rng, -5, 7), pick(rng, ["#4f8a57", "#639c60", "#3d7550"]), range(rng, 1, 1.8), 0.8);
    }
  }

  // sleepers
  ctx.save();
  ctx.strokeStyle = "#66503e";
  ctx.lineCap = "round";
  for (let x = -50; x <= 1670; x += 11) {
    const y = heroTrackY(x);
    const slope = (heroTrackY(x + 4) - heroTrackY(x - 4)) / 8;
    const nx = -slope;
    const ny = 1;
    const len = Math.hypot(nx, ny);
    const ux = (nx / len) * 10;
    const uy = (ny / len) * 10;
    ctx.lineWidth = range(rng, 2.6, 3.6);
    ctx.globalAlpha = range(rng, 0.6, 0.9);
    ctx.beginPath();
    ctx.moveTo(x - ux, y - uy);
    ctx.lineTo(x + ux, y + uy);
    ctx.stroke();
  }
  ctx.restore();

  // two rails, each with a shadow line and a sunlit top
  for (const side of [-6.2, 6.2]) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#3d3934";
    ctx.lineWidth = 3.4;
    trace(side + 1.4);
    ctx.stroke();
    ctx.strokeStyle = "#56504a";
    ctx.lineWidth = 2.6;
    trace(side);
    ctx.stroke();
    ctx.strokeStyle = "#e7e0d0";
    ctx.lineWidth = 1;
    trace(side - 1);
    ctx.stroke();
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */
/*  Foreground meadow                                                  */
/* ------------------------------------------------------------------ */

const FLOWER_COLS = ["#fffaf0", "#f8e28c", "#e8654f", "#f4a58c", "#ffffff"];

function paintFlower(ctx: Ctx, rng: Rng, x: number, y: number, size: number, color: string) {
  blade(ctx, x, y + size * 2.6, size * 2.6, range(rng, -5, 7), pick(rng, ["#2f6647", "#3d7a52", "#4c8a5b"]), range(rng, 1.4, 2.2), 0.9);
  const petals = color === "#e8654f" ? 5 : 7;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2 + rng() * 0.3;
    dab(
      ctx,
      x + Math.cos(a) * size * 0.85,
      y + Math.sin(a) * size * 0.7,
      size * 0.78,
      color,
      range(rng, 0.82, 0.98),
      0,
      a,
      range(rng, 1.1, 1.5),
    );
  }
  if (color !== "#e8654f") {
    dab(ctx, x, y, size * 0.55, "#f2c24e", 0.95, 0);
    dab(ctx, x - size * 0.1, y - size * 0.1, size * 0.26, "#fbe28e", 0.8, 0);
  } else {
    dab(ctx, x, y, size * 0.42, "#3d2a22", 0.92, 0);
  }
}

function paintForeground(ctx: Ctx, rng: Rng) {
  const gF = ctx.createLinearGradient(0, 760, 0, 920);
  gF.addColorStop(0, "#5f9f5c");
  gF.addColorStop(0.34, "#478a55");
  gF.addColorStop(0.72, "#2f6a48");
  gF.addColorStop(1, "#1f4f3a");
  fillBelow(ctx, HILL_FRONT, gF);

  for (let x = -20; x < 1640; x += 14) {
    const y = crestY(HILL_FRONT, x);
    dab(ctx, x + range(rng, -5, 5), y + range(rng, 2, 10), range(rng, 20, 40), pick(rng, ["#d3e69e", "#c0db92", "#e2f0b4"]), range(rng, 0.28, 0.5), 1, rng() * 6, 2.3);
  }
  for (let i = 0; i < 26; i++) {
    dab(ctx, range(rng, 200, 1420), range(rng, 790, 880), range(rng, 50, 100), pick(rng, ["#a7cd78", "#8fbe6f", "#c2da88"]), 0.2, 0, 0, 2.2);
  }
  for (let i = 0; i < 22; i++) {
    dab(ctx, range(rng, 0, 1600), range(rng, 800, 910), range(rng, 60, 130), "#17412e", 0.18, 0, 0, 2.4);
  }

  const greens = ["#2c6645", "#3b7b4f", "#4f9259", "#66a866", "#84ba74", "#a2cb82", "#c0dc93"];
  for (let c = 0; c < 74; c++) {
    const cx = range(rng, -30, 1630);
    const top = crestY(HILL_FRONT, cx);
    const cy = range(rng, top + 10, 916);
    const depth = smooth(740, 900, cy);
    const blades = Math.round(range(rng, 12, 24));
    for (let i = 0; i < blades; i++) {
      const x = cx + range(rng, -46, 46);
      const y = cy + range(rng, -12, 16);
      const len = range(rng, 20, 44) * (0.65 + depth * 0.9);
      const color = pick(rng, greens);
      blade(ctx, x, y, len, range(rng, -8, 26) * (0.6 + depth * 0.8), color, range(rng, 1.7, 3.6), range(rng, 0.5, 0.95));
    }
  }
  for (let i = 0; i < 30; i++) {
    const x = range(rng, -20, 260);
    const len = range(rng, 60, 130);
    blade(ctx, x, 930, len, range(rng, -16, 24), pick(rng, ["#1e4d37", "#27593f", "#2f6847", "#3d7b4f"]), range(rng, 2.4, 4.2), range(rng, 0.6, 0.95));
  }
  for (let i = 0; i < 40; i++) {
    const x = range(rng, 1360, 1640);
    const len = range(rng, 50, 120);
    blade(ctx, x, 930, len, range(rng, -22, 14), pick(rng, ["#1e4d37", "#27593f", "#2f6847", "#3d7b4f", "#55905c"]), range(rng, 2.2, 4), range(rng, 0.55, 0.92));
  }

  const flowerPatches: [number, number, number, string][] = [
    [150, 838, 2.2, "#fffaf0"],
    [300, 856, 2.0, "#f8e28c"],
    [470, 842, 2.4, "#e8654f"],
    [640, 870, 2.1, "#fffaf0"],
    [790, 850, 2.3, "#f4a58c"],
    [960, 872, 2.4, "#fffaf0"],
    [1110, 852, 2.1, "#e8654f"],
    [1250, 878, 2.5, "#f8e28c"],
    [1390, 858, 2.2, "#fffaf0"],
    [1510, 838, 2.0, "#fffaf0"],
    [560, 890, 2.4, "#f8e28c"],
    [1050, 898, 2.4, "#fffaf0"],
  ];
  for (const [px, py, base, color] of flowerPatches) {
    const n = Math.round(range(rng, 3, 7));
    for (let k = 0; k < n; k++) {
      const fx = px + range(rng, -56, 56);
      const fy = py + range(rng, -26, 20);
      const size = base * range(rng, 0.85, 1.35) * 1.65 * (0.8 + smooth(760, 900, fy) * 0.6);
      const c = rng() < 0.68 ? color : pick(rng, FLOWER_COLS);
      paintFlower(ctx, rng, fx, fy, size, c);
    }
  }
  for (let i = 0; i < 160; i++) {
    const x = range(rng, -10, 1610);
    const top = crestY(HILL_FRONT, x);
    const y = range(rng, top + 24, 906);
    dab(ctx, x, y, range(rng, 2.5, 5.5), pick(rng, ["#cfe393", "#9ec77f", "#f8e9b8", "#2c6645", "#5c9a62"]), range(rng, 0.5, 0.9), 0, 0, range(rng, 1.1, 1.7));
  }
}

/* ------------------------------------------------------------------ */
/*  Light, colour grade and canvas tooth (applied on the land canvas)  */
/* ------------------------------------------------------------------ */

export function paintHeroGrade(ctx: Ctx) {
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const bloom = ctx.createRadialGradient(SUN.x, SUN.y, 0, SUN.x, SUN.y, 520);
  bloom.addColorStop(0, "rgba(255,247,220,0.36)");
  bloom.addColorStop(0.25, "rgba(255,238,190,0.18)");
  bloom.addColorStop(1, "rgba(255,238,190,0)");
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 1000, 900);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const shafts: [number, number, number][] = [
    [520, 640, 0.1],
    [760, 560, 0.08],
    [1030, 460, 0.055],
  ];
  for (const [dx, dy, a] of shafts) {
    const sg = ctx.createLinearGradient(SUN.x, SUN.y, SUN.x + dx, SUN.y + dy);
    sg.addColorStop(0, `rgba(255,246,212,${a})`);
    sg.addColorStop(1, "rgba(255,246,212,0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(SUN.x - 6, SUN.y - 6);
    ctx.lineTo(SUN.x + dx * 0.42, SUN.y + dy * 0.56);
    ctx.lineTo(SUN.x + dx * 0.36 + 70, SUN.y + dy * 0.56 + 36);
    ctx.lineTo(SUN.x + 8, SUN.y + 6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  const cool = ctx.createLinearGradient(0, 0, HERO_W, HERO_H);
  cool.addColorStop(0, "rgba(20,60,90,0)");
  cool.addColorStop(0.72, "rgba(18,52,74,0)");
  cool.addColorStop(1, "rgba(14,44,62,0.2)");
  ctx.fillStyle = cool;
  ctx.fillRect(0, 0, HERO_W, HERO_H);

  const vg = ctx.createRadialGradient(HERO_W * 0.45, HERO_H * 0.42, HERO_H * 0.35, HERO_W * 0.5, HERO_H * 0.5, HERO_W * 0.78);
  vg.addColorStop(0, "rgba(10,26,20,0)");
  vg.addColorStop(0.7, "rgba(10,26,20,0.1)");
  vg.addColorStop(1, "rgba(10,26,20,0.34)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, HERO_W, HERO_H);
}

/* ------------------------------------------------------------------ */
/*  Entry point for the landscape layer                                */
/* ------------------------------------------------------------------ */

export function paintHeroLand(ctx: Ctx) {
  const rng = mulberry(7151);
  ctx.clearRect(0, 0, HERO_W, HERO_H);

  paintHorizon(ctx, rng);
  paintHills(ctx, rng);

  // small tree clusters (behind the railway)
  paintTreeClump(ctx, rng, 150, 610, 54, true);
  paintTreeClump(ctx, rng, 240, 600, 38, true);
  paintTreeClump(ctx, rng, 430, heroTrackY(430) - 46, 36, true);
  paintTreeClump(ctx, rng, 1560, heroTrackY(1560) - 44, 44, false);
  paintTreeClump(ctx, rng, 1626, heroTrackY(1626) - 36, 34, true);

  // giant camphor behind the station, dome fully inside the frame
  const treeX = 1268;
  const treeY = heroTrackY(treeX) - 34;
  paintBigTree(ctx, rng, treeX, treeY, 1.2);

  paintStation(ctx, rng);
  paintPoles(ctx);
  paintTrack(ctx, rng);
  paintForeground(ctx, rng);
}
