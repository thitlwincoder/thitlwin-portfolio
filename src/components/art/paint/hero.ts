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

function paintBigTree(ctx: Ctx, rng: Rng, x: number, y: number, s: number) {
  for (let i = 0; i < 16; i++) {
    dab(ctx, x + range(rng, -30, 120) * s, y + range(rng, -6, 14) * s, range(rng, 34, 70) * s, "#153d29", 0.2, 0, 0, 2.2);
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const tGrad = ctx.createLinearGradient(-16, 0, 20, 0);
  tGrad.addColorStop(0, "#8a6647");
  tGrad.addColorStop(0.45, "#6a4e37");
  tGrad.addColorStop(1, "#3f2d21");
  ctx.fillStyle = tGrad;
  ctx.beginPath();
  ctx.moveTo(-26, 6);
  ctx.bezierCurveTo(-14, -2, -15, -40, -18, -78);
  ctx.bezierCurveTo(-20, -112, -14, -140, -10, -168);
  ctx.lineTo(16, -168);
  ctx.bezierCurveTo(20, -136, 26, -108, 22, -76);
  ctx.bezierCurveTo(19, -40, 18, -4, 34, 6);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 46; i++) {
    const bx = range(rng, -18, 26);
    const by = range(rng, -160, 0);
    curve(
      ctx,
      [
        [bx, by],
        [bx + range(rng, -4, 4), by - range(rng, 10, 22)],
        [bx + range(rng, -6, 6), by - range(rng, 22, 42)],
      ],
      pick(rng, ["#8f6a4a", "#553c2a", "#3f2c20", "#7a5a3f"]),
      range(rng, 1.2, 2.6),
      range(rng, 0.3, 0.65),
    );
  }
  curve(ctx, [[-16, -4], [-20, -70], [-14, -150]], "#c79a6c", 3, 0.4);
  curve(ctx, [[-8, -120], [-46, -150], [-90, -170]], "#4d3727", 15, 0.95);
  curve(ctx, [[8, -134], [42, -160], [82, -176]], "#4d3727", 14, 0.95);
  curve(ctx, [[0, -150], [-12, -190], [-34, -216]], "#553b29", 12, 0.95);
  ctx.restore();

  const blobs: [number, number, number][] = [
    [-104, -168, 76],
    [104, -176, 80],
    [0, -214, 106],
    [-58, -258, 66],
    [64, -246, 62],
    [-150, -128, 46],
    [152, -134, 48],
    [12, -146, 82],
    [-4, -304, 42],
  ];

  for (const [bx, by, br] of blobs) {
    ctx.fillStyle = "#1d4834";
    ctx.beginPath();
    ctx.arc(x + bx * s, y + by * s, br * s * 0.88, 0, Math.PI * 2);
    ctx.fill();
  }

  const palette = ["#173d2d", "#1e4c35", "#275e3f", "#337147", "#418652", "#559b5c", "#70ae68", "#93c47b", "#bedd90"];
  const crownX = x;
  const crownY = y - 210 * s;
  const radiusRef = 210 * s;

  const total = Math.round(2500 * Math.min(1.3, s));
  for (let i = 0; i < total; i++) {
    let bi = 0;
    let best = -1;
    for (let k = 0; k < blobs.length; k++) {
      const w = blobs[k][2] * blobs[k][2] * rng();
      if (w > best) {
        best = w;
        bi = k;
      }
    }
    const [bx, by, br] = blobs[bi];
    const a = rng() * Math.PI * 2;
    const d = Math.sqrt(rng()) * br;
    const px = x + (bx + Math.cos(a) * d) * s;
    const py = y + (by + Math.sin(a) * d * 0.92) * s;

    const dx = (px - crownX) / radiusRef;
    const dy = (py - crownY) / radiusRef;
    const lightVal = 0.46 + (-dx * 0.58 - dy * 0.76) * 0.66 + range(rng, -0.16, 0.16);
    const idx = Math.max(0, Math.min(palette.length - 1, Math.floor(lightVal * palette.length)));
    const leafColor = idx >= 4 && rng() < 0.22 ? palette[Math.min(palette.length - 1, idx + 1)] : palette[idx];

    dab(
      ctx,
      px,
      py,
      range(rng, 4.6, 10.5) * s,
      leafColor,
      range(rng, 0.72, 0.98),
      2,
      rng() * Math.PI,
      range(rng, 1.15, 1.85),
    );
  }

  for (const [bx, by, br] of blobs) {
    const count = Math.round(br / 5);
    for (let k = 0; k < count; k++) {
      const a = range(rng, -Math.PI, Math.PI);
      const px = x + (bx + Math.cos(a) * br * 1.0) * s;
      const py = y + (by + Math.sin(a) * br * 0.9) * s;
      const upLeft = -Math.cos(a) * 0.55 - Math.sin(a) * 0.8;
      const c = upLeft > 0.15 ? pick(rng, ["#a9cf86", "#c4de94", "#8dbe78"]) : pick(rng, ["#3a774d", "#2d6242", "#4b8957"]);
      dab(ctx, px, py, range(rng, 7, 16) * s, c, range(rng, 0.7, 0.95), 2, rng() * Math.PI, range(rng, 1.2, 1.9));
    }
  }

  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  const holes: [number, number, number][] = [
    [-64, -196, 8],
    [40, -262, 6],
    [88, -166, 7],
    [-112, -148, 5],
  ];
  for (const [hx, hy, hr] of holes) {
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(x + hx * s, y + hy * s, hr * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (let i = 0; i < 42; i++) {
    const a = range(rng, Math.PI * 0.95, Math.PI * 1.75);
    const rr = range(rng, 0.72, 0.98);
    dab(
      ctx,
      x + (-20 + Math.cos(a) * 150 * rr) * s,
      y + (-250 + Math.sin(a) * 92 * rr) * s,
      range(rng, 5, 11) * s,
      pick(rng, ["#d9eba6", "#c7e295", "#edf5c0"]),
      range(rng, 0.55, 0.9),
      2,
      rng() * Math.PI,
      range(rng, 1.3, 2),
    );
  }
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

  paintPoles(ctx);
  paintStation(ctx, rng);

  // big camphor tree on the right hill (base sits above the railway)
  const treeX = 1400;
  const treeY = heroTrackY(treeX) - 34;
  paintBigTree(ctx, rng, treeX, treeY, 1.34);

  paintTrack(ctx, rng);
  paintForeground(ctx, rng);
}
