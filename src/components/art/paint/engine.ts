export type Ctx = CanvasRenderingContext2D;
export type Rng = () => number;

/** Small deterministic PRNG so a painting looks identical on every visit. */
export function mulberry(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 0x2545f491);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const range = (rng: Rng, a: number, b: number) => a + (b - a) * rng();
export const pick = <T,>(rng: Rng, list: readonly T[]): T => list[Math.floor(rng() * list.length) % list.length];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ------------------------------------------------------------------ */
/*  Brush tips: four soft masks, tinted on demand and cached           */
/* ------------------------------------------------------------------ */

const MASK_SIZE = 64;
let masks: HTMLCanvasElement[] | null = null;

type AnyCtx = Ctx;

function createMaskCanvas() {
  const c = document.createElement("canvas");
  c.width = MASK_SIZE;
  c.height = MASK_SIZE;
  return c;
}

function buildMasks(): HTMLCanvasElement[] {
  const s = MASK_SIZE;
  const h = s / 2;

  // 0 — soft round dab
  const soft = createMaskCanvas();
  {
    const g = soft.getContext("2d")!;
    const grad = g.createRadialGradient(h, h, 0, h, h, h);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.62, "rgba(255,255,255,1)");
    grad.addColorStop(0.86, "rgba(255,255,255,0.78)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, s, s);
  }

  // 1 — lumpy cloud / foliage dab with a broken, painterly edge
  const lumpy = createMaskCanvas();
  {
    const g = lumpy.getContext("2d")!;
    g.drawImage(soft, 0, 0);
    g.globalCompositeOperation = "lighter";
    const rnd = mulberry(7);
    for (let i = 0; i < 10; i++) {
      const a = range(rnd, 0, Math.PI * 2);
      const d = range(rnd, 8, 21);
      const r = range(rnd, 6, 13);
      const x = h + Math.cos(a) * d;
      const y = h + Math.sin(a) * d;
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, "rgba(255,255,255,0.7)");
      rg.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = rg;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
  }

  // 2 — leaf dab (tapered oval)
  const leaf = createMaskCanvas();
  {
    const g = leaf.getContext("2d")!;
    g.translate(h, h);
    g.scale(1, 0.56);
    g.translate(-h, -h);
    const grad = g.createRadialGradient(h, h, 0, h, h, h);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.72, "rgba(255,255,255,1)");
    grad.addColorStop(0.9, "rgba(255,255,255,0.92)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, s, s);
  }

  // 3 — dry bristle streak
  const bristle = createMaskCanvas();
  {
    const g = bristle.getContext("2d")!;
    const grad = g.createRadialGradient(h, h, 0, h, h, h);
    grad.addColorStop(0, "rgba(255,255,255,0.55)");
    grad.addColorStop(0.6, "rgba(255,255,255,0.4)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, s, s);
    g.globalCompositeOperation = "lighter";
    const rnd = mulberry(19);
    for (let i = 0; i < 9; i++) {
      const y = h + range(rnd, -16, 16);
      g.strokeStyle = `rgba(255,255,255,${range(rnd, 0.15, 0.45).toFixed(2)})`;
      g.lineWidth = range(rnd, 0.8, 2.4);
      g.beginPath();
      g.moveTo(range(rnd, 6, 16), y);
      g.lineTo(range(rnd, 46, 58), y + range(rnd, -3, 3));
      g.stroke();
    }
  }

  return [soft, lumpy, leaf, bristle];
}

const tinted = new Map<string, HTMLCanvasElement>();

function sprite(shape: number, color: string) {
  if (!masks) masks = buildMasks();
  const key = `${shape}|${color}`;
  const hit = tinted.get(key);
  if (hit) return hit;
  const mask = masks[shape] ?? masks[0];
  const c = createMaskCanvas();
  const g = c.getContext("2d")!;
  g.drawImage(mask, 0, 0);
  g.globalCompositeOperation = "source-in";
  g.fillStyle = color;
  g.fillRect(0, 0, MASK_SIZE, MASK_SIZE);
  tinted.set(key, c);
  return c;
}

/** Stamp one brush dab. `shape`: 0 soft, 1 lumpy (cloud/foliage), 2 leaf, 3 bristle. */
export function dab(
  ctx: AnyCtx,
  x: number,
  y: number,
  radius: number,
  color: string,
  alpha = 1,
  shape = 0,
  rot = 0,
  stretch = 1,
) {
  const img = sprite(shape, color);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.drawImage(img, -radius * stretch, -radius, radius * 2 * stretch, radius * 2);
  ctx.restore();
}

/** Many dabs scattered in an ellipse, with size/hue jitter handled by the caller. */
export function scatter(
  ctx: AnyCtx,
  rng: Rng,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  count: number,
  radius: [number, number],
  colors: readonly string[],
  alpha: [number, number] = [0.5, 0.9],
  shape = 1,
) {
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const d = Math.sqrt(rng());
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    const r = range(rng, radius[0], radius[1]);
    dab(
      ctx,
      x,
      y,
      r,
      pick(rng, colors),
      range(rng, alpha[0], alpha[1]),
      shape,
      rng() * Math.PI,
      range(rng, 0.9, 1.5),
    );
  }
}

/** A tapered grass blade or reed stroke. */
export function blade(
  ctx: AnyCtx,
  x: number,
  y: number,
  length: number,
  lean: number,
  color: string,
  width: number,
  alpha = 1,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 0.35, y - length * 0.62, x + lean, y - length);
  ctx.stroke();
  ctx.restore();
}

/** Short curved stroke, useful for bark, ripples and hill contour touches. */
export function curve(
  ctx: AnyCtx,
  pts: [number, number][],
  color: string,
  width: number,
  alpha = 1,
) {
  if (pts.length < 2) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
  ctx.stroke();
  ctx.restore();
}

/** Smooth closed shape through points (used for hills and cloud silhouettes). */
export function fillPath(ctx: AnyCtx, build: () => void, fill: string | CanvasGradient) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.beginPath();
  build();
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Paper-and-canvas tooth tile: returns a repeating noise canvas for overlaying. */
export function makeGrainTile(size = 180): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d")!;
  const img = g.createImageData(size, size);
  const rnd = mulberry(1234567);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (rnd() - 0.5) * 180;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  const tmp = document.createElement("canvas");
  tmp.width = size;
  tmp.height = size;
  tmp.getContext("2d")!.putImageData(img, 0, 0);
  // blur a little so it reads as canvas tooth, not TV static
  g.filter = "blur(0.6px)";
  g.drawImage(tmp, 0, 0);
  g.filter = "none";
  return c;
}
