import {
  blade,
  curve,
  dab,
  fillPath,
  makeGrainTile,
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

const SUN = { x: 330, y: 236 };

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
/*  Sky, sun and cumulus clouds                                        */
/* ------------------------------------------------------------------ */

function paintSky(ctx: Ctx, rng: Rng) {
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

  // visible horizontal brushwork across the sky
  const blues = ["#2f72b8", "#3c84c8", "#5b9cd4", "#7fb5dc", "#a7cde2", "#cfe1e6", "#efe7cc"];
  for (let i = 0; i < 260; i++) {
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

  // warm sun glow and core
  const glow = ctx.createRadialGradient(SUN.x, SUN.y, 0, SUN.x, SUN.y, 470);
  glow.addColorStop(0, "rgba(255,251,231,0.98)");
  glow.addColorStop(0.1, "rgba(255,245,213,0.9)");
  glow.addColorStop(0.3, "rgba(255,235,184,0.42)");
  glow.addColorStop(0.62, "rgba(255,228,170,0.13)");
  glow.addColorStop(1, "rgba(255,228,170,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 900, 760);

  const core = ctx.createRadialGradient(SUN.x, SUN.y, 0, SUN.x, SUN.y, 58);
  core.addColorStop(0, "rgba(255,255,248,1)");
  core.addColorStop(0.62, "rgba(255,248,224,0.95)");
  core.addColorStop(1, "rgba(255,246,214,0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(SUN.x, SUN.y, 58, 0, Math.PI * 2);
  ctx.fill();
}

function paintCloud(ctx: Ctx, cx: number, cy: number, s: number, seed: number) {
  const rng = mulberry(seed);
  type Puff = { x: number; y: number; r: number };
  const puffs: Puff[] = [];

  const add = (x: number, y: number, r: number) => puffs.push({ x: cx + x * s, y: cy + y * s, r: r * s });
  // wide base
  add(-142, 26, 58);
  add(-86, 2, 72);
  add(-16, -18, 86);
  add(56, 2, 78);
  add(126, 20, 62);
  add(170, 34, 44);
  // rising tower
  add(-52, -66, 68);
  add(22, -84, 78);
  add(90, -56, 64);
  // crown tufts
  add(-14, -132, 56);
  add(34, -156, 46);
  add(-46, -152, 40);
  add(82, -114, 42);

  // soft cast shadow under the cloud
  for (let i = 0; i < 7; i++) {
    dab(ctx, cx + range(rng, -160, 170) * s, cy + range(rng, 74, 98) * s, range(rng, 70, 110) * s, "#8cafd0", 0.16, 0, 0, 2.4);
  }

  // cool underside pass first (shifted down-right)
  for (const p of puffs) {
    dab(ctx, p.x + 9 * s, p.y + 18 * s, p.r * 0.98, pick(rng, ["#9db6d7", "#abc2de", "#b7c9e3"]), 0.9, 1, rng() * 6, range(rng, 1.0, 1.2));
  }

  // cream body, bottom puffs first so upper puffs overlap them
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
    // warm bounce near the sunlit side
    dab(ctx, p.x - 0.3 * p.r, p.y - 0.08 * p.r, p.r * 0.55, "#fbf0d9", 0.5, 0, 0, 1.15);
    // cool pocket in the belly
    if (p.y > cy - 10 * s) {
      dab(ctx, p.x + 0.26 * p.r, p.y + 0.32 * p.r, p.r * 0.56, "#c3d1e4", 0.58, 1, rng() * 6, 1.2);
    }
  }

  // flat shaded base band
  for (let i = 0; i < 10; i++) {
    dab(ctx, cx + range(rng, -148, 160) * s, cy + range(rng, 56, 68) * s, range(rng, 30, 52) * s, pick(rng, ["#b3c5dc", "#bfcfe4", "#ccd8e8"]), 0.78, 1, 0, 2.3);
  }

  // bright sunlit crowns — many small overlapping dabs, never a hard disc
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

  // broken fringe along the top edge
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

/* ------------------------------------------------------------------ */
/*  Atmosphere: mountains, forest line, hazy horizon                   */
/* ------------------------------------------------------------------ */

function paintHorizon(ctx: Ctx, rng: Rng) {
  // far blue range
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
  // a closer, slightly greener ridge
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
  // painterly banding over the far ranges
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
  ctx.save();
  const bottomFade = ctx.createLinearGradient(0, 470, 0, 600);
  bottomFade.addColorStop(0, "rgba(130,168,196,0)");
  bottomFade.addColorStop(1, "rgba(130,168,196,0.75)");
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, 470, HERO_W, 150);
  ctx.restore();

  // bumpy distant forest line
  const forestCols = ["#5d8f86", "#52857c", "#4a7d70", "#61958a"];
  for (let x = -20; x < HERO_W + 30; x += 16) {
    const baseY = 566 + Math.sin(x * 0.013) * 8 + Math.sin(x * 0.041 + 1.2) * 4;
    dab(ctx, x, baseY + range(rng, -8, 8), range(rng, 16, 32), pick(rng, forestCols), 0.92, 1, rng() * 6, 1.5);
    dab(ctx, x + range(rng, -20, 20), baseY + 22, range(rng, 20, 34), pick(rng, forestCols), 0.95, 1, rng() * 6, 1.6);
  }
  // low mist band over the tree line
  for (let i = 0; i < 60; i++) {
    dab(ctx, range(rng, 0, HERO_W), range(rng, 560, 600), range(rng, 50, 110), "#f6edd6", range(rng, 0.04, 0.1), 1, 0, 3.2);
  }
}

/* ------------------------------------------------------------------ */
/*  Hills, fields, grass                                               */
/* ------------------------------------------------------------------ */

const HILL_A: Pt[] = [
  [-40, 632],
  [140, 566],
  [350, 562],
  [560, 596],
  [770, 610],
  [960, 594],
  [1100, 574],
];
const HILL_B: Pt[] = [
  [480, 920],
  [560, 804],
  [700, 716],
  [870, 668],
  [1040, 648],
  [1220, 646],
  [1410, 654],
  [1640, 676],
];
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

  // sunlit ridge and darker hollows
  for (let x = -20; x < 1100; x += 16) {
    const y = crestY(HILL_A, x);
    dab(ctx, x + range(rng, -6, 6), y + range(rng, 4, 12), range(rng, 20, 40), pick(rng, ["#d4e7a4", "#c4df98", "#e1efb4"]), range(rng, 0.3, 0.55), 1, rng() * 6, 2.2);
    dab(ctx, x + range(rng, -10, 10), y + range(rng, 30, 50), range(rng, 30, 60), pick(rng, ["#6fae6e", "#57945f", "#80b877"]), range(rng, 0.25, 0.45), 1, rng() * 6, 2.2);
  }
  // cultivated field bands sweeping down the slope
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
  // meadow texture
  for (let i = 0; i < 520; i++) {
    const x = range(rng, -20, 1100);
    const top = crestY(HILL_A, x);
    const y = range(rng, top + 8, 900);
    if (y < top + 6) continue;
    dab(ctx, x, y, range(rng, 6, 20), pick(rng, ["#8ebf7f", "#6ca56c", "#4f8b5c", "#a9cd8b", "#3f7a53"]), range(rng, 0.14, 0.34), 2, rng() * 6, range(rng, 1.4, 2.6));
  }

  // ---------------- Hill B (right, tree hill) ----------------
  const gB = ctx.createLinearGradient(0, 640, 0, 920);
  gB.addColorStop(0, "#83b470");
  gB.addColorStop(0.36, "#5d9a61");
  gB.addColorStop(0.78, "#3f7c50");
  gB.addColorStop(1, "#326747");
  fillBelow(ctx, HILL_B, gB);

  // highlighted crest
  for (let x = 540; x < 1620; x += 16) {
    const y = crestY(HILL_B, x);
    dab(ctx, x + range(rng, -6, 6), y + range(rng, 6, 14), range(rng, 22, 42), pick(rng, ["#d6e9a5", "#bfdb93", "#e4f0b6"]), range(rng, 0.28, 0.52), 1, rng() * 6, 2.2);
    dab(ctx, x + range(rng, -8, 8), y + range(rng, 34, 58), range(rng, 34, 64), pick(rng, ["#6aa76b", "#55925e", "#7bb375"]), range(rng, 0.22, 0.42), 1, rng() * 6, 2.4);
  }
  // drifting cloud shadow across the hill
  for (let i = 0; i < 16; i++) {
    dab(ctx, range(rng, 760, 1160), range(rng, 740, 800), range(rng, 70, 120), "#123a27", 0.1, 0, 0, 2.6);
  }
  // meadow texture
  for (let i = 0; i < 700; i++) {
    const x = range(rng, 520, 1640);
    const top = crestY(HILL_B, x);
    const y = range(rng, top + 8, 900);
    if (y < top + 4) continue;
    dab(ctx, x, y, range(rng, 6, 22), pick(rng, ["#7db377", "#5b9861", "#43804f", "#9cc684", "#34704a"]), range(rng, 0.14, 0.36), 2, rng() * 6, range(rng, 1.4, 2.6));
  }
  // scattered tiny wildflowers on the slope
  for (let i = 0; i < 70; i++) {
    const x = range(rng, 560, 1620);
    const top = crestY(HILL_B, x);
    const y = range(rng, top + 30, 890);
    dab(ctx, x, y, range(rng, 2.2, 4.2), pick(rng, ["#fff6df", "#f8e08a", "#f2a98c", "#ffffff"]), range(rng, 0.55, 0.9), 0);
  }
}

/* ------------------------------------------------------------------ */
/*  Trees                                                              */
/* ------------------------------------------------------------------ */

function paintTreeClump(ctx: Ctx, rng: Rng, x: number, y: number, r: number, dark = false) {
  // small distant tree: soft trunk + dab canopy
  dab(ctx, x, y, r * 0.13, "#4c3829", 0.9, 0, 0, 2.6);
  const base = dark ? ["#2c5b43", "#356a4b", "#3f7752"] : ["#2f6246", "#3d7652", "#4c885b"];
  const lights = dark ? ["#4d855f", "#5c9569"] : ["#69a56c", "#84b777", "#a1c987"];
  scatter(ctx, rng, x, y - r * 0.78, r * 0.92, r * 0.78, Math.round(r * 2.4), [r * 0.22, r * 0.42], base, [0.6, 0.92], 1);
  scatter(ctx, rng, x - r * 0.22, y - r * 1.02, r * 0.52, r * 0.42, Math.round(r * 1.1), [r * 0.16, r * 0.3], lights, [0.5, 0.85], 2);
}

function paintBigTree(ctx: Ctx, rng: Rng, x: number, y: number, s: number) {
  // cast shadow
  for (let i = 0; i < 16; i++) {
    dab(ctx, x + range(rng, -30, 120) * s, y + range(rng, -6, 14) * s, range(rng, 34, 70) * s, "#153d29", 0.2, 0, 0, 2.2);
  }

  // trunk with flared roots and split lighting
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

  // bark strokes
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
  // sunlit left edge
  curve(
    ctx,
    [
      [-16, -4],
      [-20, -70],
      [-14, -150],
    ],
    "#c79a6c",
    3,
    0.4,
  );

  // main branches reaching into the crown
  curve(ctx, [[-8, -120], [-46, -150], [-90, -170]], "#4d3727", 15, 0.95);
  curve(ctx, [[8, -134], [42, -160], [82, -176]], "#4d3727", 14, 0.95);
  curve(ctx, [[0, -150], [-12, -190], [-34, -216]], "#553b29", 12, 0.95);
  ctx.restore();

  // crown geometry (logical units, scaled by s)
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

  // dark silhouette base
  for (const [bx, by, br] of blobs) {
    ctx.fillStyle = "#1d4834";
    ctx.beginPath();
    ctx.arc(x + bx * s, y + by * s, br * s * 0.88, 0, Math.PI * 2);
    ctx.fill();
  }

  // leaf dabs: thousands, lighter toward the sun (upper-left)
  const palette = ["#173d2d", "#1e4c35", "#275e3f", "#337147", "#418652", "#559b5c", "#70ae68", "#93c47b", "#bedd90"];
  const crownX = x;
  const crownY = y - 210 * s;
  const radiusRef = 210 * s;

  const total = Math.round(2500 * Math.min(1.3, s));
  for (let i = 0; i < total; i++) {
    // pick a blob weighted by area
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

    // light from upper-left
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

  // outline lobes with loose leaf clusters to break the circular edge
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

  // sky holes peeking through the crown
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

  // warm rim highlights on the sunlit crest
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
/*  The reader under the tree                                          */
/* ------------------------------------------------------------------ */

function paintReader(ctx: Ctx, rng: Rng, x: number, y: number, s: number) {
  // soft ground shadow
  for (let i = 0; i < 8; i++) {
    dab(ctx, x + range(rng, -26, 34) * s, y + range(rng, 4, 11) * s, range(rng, 16, 28) * s, "#133826", 0.24, 0, 0, 2.4);
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // folded legs
  ctx.fillStyle = "#364960";
  ctx.beginPath();
  ctx.moveTo(-33, 2);
  ctx.bezierCurveTo(-24, -14, 24, -14, 37, 2);
  ctx.bezierCurveTo(29, 12, -22, 12, -33, 2);
  ctx.closePath();
  ctx.fill();

  // shirt back
  const shirt = ctx.createLinearGradient(-30, -52, 28, 4);
  shirt.addColorStop(0, "#fffaf0");
  shirt.addColorStop(0.55, "#f4edda");
  shirt.addColorStop(1, "#cfc5ad");
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(-28, 3);
  ctx.bezierCurveTo(-32, -30, -19, -54, 0, -54);
  ctx.bezierCurveTo(19, -54, 32, -30, 28, 3);
  ctx.closePath();
  ctx.fill();

  // sleeve folds
  ctx.strokeStyle = "#e2d7be";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-10, -42);
  ctx.quadraticCurveTo(-2, -22, -6, 0);
  ctx.moveTo(10, -38);
  ctx.quadraticCurveTo(16, -20, 12, -2);
  ctx.stroke();

  // arms resting on the book
  ctx.strokeStyle = "#f7f0e0";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(-25, -35);
  ctx.quadraticCurveTo(-38, -22, -31, -5);
  ctx.moveTo(25, -35);
  ctx.quadraticCurveTo(38, -22, 31, -5);
  ctx.stroke();
  // hands
  dab(ctx, -30, -3, 8, "#e7b58d", 0.95, 0);
  dab(ctx, 30, -3, 8, "#e7b58d", 0.95, 0);

  // open book
  ctx.fillStyle = "#fffbf0";
  ctx.beginPath();
  ctx.moveTo(-28, -9);
  ctx.quadraticCurveTo(-14, -15, 0, -7);
  ctx.lineTo(0, 14);
  ctx.quadraticCurveTo(-15, 7, -28, 11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#efe5cd";
  ctx.beginPath();
  ctx.moveTo(28, -9);
  ctx.quadraticCurveTo(14, -15, 0, -7);
  ctx.lineTo(0, 14);
  ctx.quadraticCurveTo(15, 7, 28, 11);
  ctx.closePath();
  ctx.fill();
  curve(ctx, [[0, -7], [0, 6], [0, 14]], "#c7b493", 1.8, 0.9);
  curve(ctx, [[-20, -5], [-10, -6]], "#c9b999", 1.4, 0.55);
  curve(ctx, [[-20, 0], [-9, -1]], "#c9b999", 1.4, 0.45);
  curve(ctx, [[12, -6], [22, -4]], "#b7a789", 1.4, 0.5);

  // neck and head
  ctx.fillStyle = "#e6b189";
  ctx.beginPath();
  ctx.roundRect(-6, -58, 12, 12, 4);
  ctx.fill();
  const hair = ctx.createRadialGradient(-6, -74, 2, 0, -66, 22);
  hair.addColorStop(0, "#4a4339");
  hair.addColorStop(0.55, "#322d27");
  hair.addColorStop(1, "#241f1b");
  ctx.fillStyle = hair;
  ctx.beginPath();
  ctx.arc(0, -68, 17.5, 0, Math.PI * 2);
  ctx.fill();
  curve(ctx, [[-10, -80], [-3, -85], [6, -84]], "#6b6254", 2.2, 0.6);
  curve(ctx, [[2, -84], [8, -79], [11, -72]], "#544c40", 1.8, 0.5);

  ctx.restore();

  // cloth and hair painterly touches
  dab(ctx, x + 6 * s, y - 30 * s, 15 * s, "#fffdf4", 0.35, 0, 0, 1.6);
  dab(ctx, x - 16 * s, y - 18 * s, 11 * s, "#cabf9f", 0.28, 0, 0, 1.5);
}

/* ------------------------------------------------------------------ */
/*  Foreground meadow, grass and wildflowers                           */
/* ------------------------------------------------------------------ */

const FLOWER_COLS = ["#fffaf0", "#f8e28c", "#e8654f", "#f4a58c", "#ffffff"];

function paintFlower(ctx: Ctx, rng: Rng, x: number, y: number, size: number, color: string) {
  // stem
  blade(ctx, x, y + size * 2.6, size * 2.6, range(rng, -5, 7), pick(rng, ["#2f6647", "#3d7a52", "#4c8a5b"]), range(rng, 1.4, 2.2), 0.9);
  const cy = y;
  const petals = color === "#e8654f" ? 5 : 7;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2 + rng() * 0.3;
    dab(
      ctx,
      x + Math.cos(a) * size * 0.85,
      cy + Math.sin(a) * size * 0.7,
      size * 0.78,
      color,
      range(rng, 0.82, 0.98),
      0,
      a,
      range(rng, 1.1, 1.5),
    );
  }
  if (color !== "#e8654f") {
    dab(ctx, x, cy, size * 0.55, "#f2c24e", 0.95, 0);
    dab(ctx, x - size * 0.1, cy - size * 0.1, size * 0.26, "#fbe28e", 0.8, 0);
  } else {
    dab(ctx, x, cy, size * 0.42, "#3d2a22", 0.92, 0);
  }
}

function paintForeground(ctx: Ctx, rng: Rng) {
  const gF = ctx.createLinearGradient(0, 760, 0, 920);
  gF.addColorStop(0, "#5f9f5c");
  gF.addColorStop(0.34, "#478a55");
  gF.addColorStop(0.72, "#2f6a48");
  gF.addColorStop(1, "#1f4f3a");
  fillBelow(ctx, HILL_FRONT, gF);

  // sunlit top edge
  for (let x = -20; x < 1640; x += 14) {
    const y = crestY(HILL_FRONT, x);
    dab(ctx, x + range(rng, -5, 5), y + range(rng, 2, 10), range(rng, 20, 40), pick(rng, ["#d3e69e", "#c0db92", "#e2f0b4"]), range(rng, 0.28, 0.5), 1, rng() * 6, 2.3);
  }
  // warm light pools and cool shade drifts
  for (let i = 0; i < 26; i++) {
    dab(ctx, range(rng, 200, 1420), range(rng, 790, 880), range(rng, 50, 100), pick(rng, ["#a7cd78", "#8fbe6f", "#c2da88"]), 0.2, 0, 0, 2.2);
  }
  for (let i = 0; i < 22; i++) {
    dab(ctx, range(rng, 0, 1600), range(rng, 800, 910), range(rng, 60, 130), "#17412e", 0.18, 0, 0, 2.4);
  }

  // grass blade clusters
  const greens = ["#2c6645", "#3b7b4f", "#4f9259", "#66a866", "#84ba74", "#a2cb82", "#c0dc93"];
  const clusters = 74;
  for (let c = 0; c < clusters; c++) {
    const cx = range(rng, -30, 1630);
    const top = crestY(HILL_FRONT, cx);
    const cy = range(rng, top + 10, 916);
    const depth = smooth(740, 900, cy); // nearer = larger
    const blades = Math.round(range(rng, 12, 24));
    for (let i = 0; i < blades; i++) {
      const x = cx + range(rng, -46, 46);
      const y = cy + range(rng, -12, 16);
      const len = range(rng, 20, 44) * (0.65 + depth * 0.9);
      const color = pick(rng, greens);
      blade(ctx, x, y, len, range(rng, -8, 26) * (0.6 + depth * 0.8), color, range(rng, 1.7, 3.6), range(rng, 0.5, 0.95));
    }
  }
  // tall foreground framing blades in the bottom corners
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

  // wildflower drifts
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

  // small clover / seed heads
  for (let i = 0; i < 160; i++) {
    const x = range(rng, -10, 1610);
    const top = crestY(HILL_FRONT, x);
    const y = range(rng, top + 24, 906);
    dab(ctx, x, y, range(rng, 2.5, 5.5), pick(rng, ["#cfe393", "#9ec77f", "#f8e9b8", "#2c6645", "#5c9a62"]), range(rng, 0.5, 0.9), 0, 0, range(rng, 1.1, 1.7));
  }
}

/* ------------------------------------------------------------------ */
/*  Light, colour grade and canvas tooth                               */
/* ------------------------------------------------------------------ */

function paintFinish(ctx: Ctx, rng: Rng) {
  // warm sun bloom
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const bloom = ctx.createRadialGradient(SUN.x, SUN.y, 0, SUN.x, SUN.y, 520);
  bloom.addColorStop(0, "rgba(255,247,220,0.36)");
  bloom.addColorStop(0.25, "rgba(255,238,190,0.18)");
  bloom.addColorStop(1, "rgba(255,238,190,0)");
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 1000, 900);
  ctx.restore();

  // soft sun shafts fanning down-right
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const shafts: [number, number, number][] = [
    [520, 640, 0.11],
    [760, 560, 0.09],
    [1030, 460, 0.06],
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

  // cool depth in the far bottom corners
  const cool = ctx.createLinearGradient(0, 0, HERO_W, HERO_H);
  cool.addColorStop(0, "rgba(20,60,90,0)");
  cool.addColorStop(0.72, "rgba(18,52,74,0)");
  cool.addColorStop(1, "rgba(14,44,62,0.2)");
  ctx.fillStyle = cool;
  ctx.fillRect(0, 0, HERO_W, HERO_H);

  // gentle vignette
  const vg = ctx.createRadialGradient(HERO_W * 0.45, HERO_H * 0.42, HERO_H * 0.35, HERO_W * 0.5, HERO_H * 0.5, HERO_W * 0.78);
  vg.addColorStop(0, "rgba(10,26,20,0)");
  vg.addColorStop(0.7, "rgba(10,26,20,0.1)");
  vg.addColorStop(1, "rgba(10,26,20,0.34)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, HERO_W, HERO_H);

  // canvas tooth / gouache grain
  const tile = makeGrainTile(180);
  const pattern = ctx.createPattern(tile, "repeat");
  if (pattern) {
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = 0.13;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, HERO_W, HERO_H);
    ctx.restore();
  }
  // loose bristle specks
  for (let i = 0; i < 90; i++) {
    dab(ctx, range(rng, 0, HERO_W), range(rng, 0, HERO_H), range(rng, 2, 6), i % 2 ? "#ffffff" : "#143a2a", 0.08, 0);
  }
}

/* ------------------------------------------------------------------ */
/*  Hero painting entry point                                          */
/* ------------------------------------------------------------------ */

export function paintHero(ctx: Ctx) {
  const rng = mulberry(20260707);
  ctx.clearRect(0, 0, HERO_W, HERO_H);

  paintSky(ctx, rng);

  // far clouds first, main tower last so it overlaps naturally
  paintCloud(ctx, 1520, 286, 0.58, 17);
  paintCloud(ctx, 1012, 116, 0.4, 12);
  paintCloud(ctx, 566, 268, 0.34, 13);
  paintCloud(ctx, 330, 218, 0.56, 15);
  paintCloud(ctx, 690, 156, 0.86, 16);
  paintCloud(ctx, 1218, 198, 1.46, 11);

  paintHorizon(ctx, rng);
  paintHills(ctx, rng);

  // small trees dotted on the far hill
  paintTreeClump(ctx, rng, 150, 612, 52, true);
  paintTreeClump(ctx, rng, 234, 604, 38, true);
  paintTreeClump(ctx, rng, 610, 626, 44, true);
  paintTreeClump(ctx, rng, 700, 634, 34, true);
  paintTreeClump(ctx, rng, 1020, 614, 40, true);

  // hero tree and the reader in its shade
  paintBigTree(ctx, rng, 1360, 674, 1.34);
  paintReader(ctx, rng, 1120, 690, 1.24);

  paintForeground(ctx, rng);
  paintFinish(ctx, rng);
}
