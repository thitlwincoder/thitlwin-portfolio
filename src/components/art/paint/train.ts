import { curve, dab, mulberry, pick, range, type Ctx } from "./engine";

/** Logical size of the train sprite canvas. */
export const TRAIN_W = 460;
export const TRAIN_H = 176;
/** Point on the sprite that sits on the track (between the rails). */
export const TRAIN_PIVOT = { x: 230, y: 158 };
/** Chimney top relative to the pivot; steam particles spawn here. */
export const TRAIN_CHIMNEY = { x: 189, y: -104 };

const CREAM = "#f4e7cb";
const CREAM_SHADE = "#d9c6a3";
const VERMILION = "#c2503a";
const VERMILION_DARK = "#99392a";
const VERMILION_LIGHT = "#de7459";
const GREEN = "#3c7757";
const GREEN_DARK = "#2a5a42";
const GREEN_LIGHT = "#5b9873";
const SLATE = "#365058";
const SLATE_LIGHT = "#5a757d";
const SLATE_DARK = "#223940";
const WHEEL = "#2c2926";
const STEEL = "#a9a397";
const BRASS = "#e6bf73";
const BRASS_LIGHT = "#f6dda2";

function wheel(ctx: Ctx, x: number, y: number, r: number) {
  ctx.fillStyle = WHEEL;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4a443d";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = STEEL;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1.6, r * 0.22), 0, Math.PI * 2);
  ctx.fill();
  // sunlit rim
  ctx.strokeStyle = "rgba(244,231,203,0.55)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, r - 1.4, Math.PI * 1.05, Math.PI * 1.6);
  ctx.stroke();
}

function coach(ctx: Ctx, x0: number, x1: number, rng: () => number) {
  const w = x1 - x0;
  // bogies + wheels sit behind the body
  ctx.fillStyle = "#24211f";
  ctx.fillRect(x0 + 10, 138, w - 20, 9);
  for (const cx of [x0 + 26, x0 + w - 26]) wheel(ctx, cx, 147.5, 10.5);

  // body: cream upper, green lower, vermilion waist stripe
  const body = ctx.createLinearGradient(0, 82, 0, 144);
  body.addColorStop(0, "#fbf2dd");
  body.addColorStop(0.55, CREAM);
  body.addColorStop(1, CREAM_SHADE);
  ctx.fillStyle = body;
  ctx.fillRect(x0, 82, w, 62);
  ctx.fillStyle = GREEN;
  ctx.fillRect(x0, 124, w, 20);
  ctx.fillStyle = GREEN_DARK;
  ctx.fillRect(x0, 138, w, 6);
  ctx.fillStyle = VERMILION;
  ctx.fillRect(x0, 118, w, 7);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(x0, 119, w, 1.6);

  // roof with overhang
  ctx.beginPath();
  ctx.moveTo(x0 - 6, 86);
  ctx.quadraticCurveTo(x0 - 4, 72, x0 + 8, 69);
  ctx.lineTo(x1 - 8, 69);
  ctx.quadraticCurveTo(x1 + 4, 72, x1 + 6, 86);
  ctx.closePath();
  const roof = ctx.createLinearGradient(0, 68, 0, 88);
  roof.addColorStop(0, SLATE_LIGHT);
  roof.addColorStop(0.5, SLATE);
  roof.addColorStop(1, SLATE_DARK);
  ctx.fillStyle = roof;
  ctx.fill();
  curve(ctx, [[x0 + 6, 74], [x0 + w * 0.5, 70.5], [x1 - 6, 74]], "rgba(200,220,224,0.45)", 1.6, 0.8);

  // three warm windows (no passengers)
  for (let i = 0; i < 3; i++) {
    const wx = x0 + 20 + i * (w - 40) * 0.5 - 10;
    ctx.fillStyle = SLATE_DARK;
    ctx.fillRect(wx - 2, 91, 24, 28);
    const glass = ctx.createLinearGradient(0, 93, 0, 117);
    glass.addColorStop(0, "#ffe6ad");
    glass.addColorStop(0.55, "#f7c97a");
    glass.addColorStop(1, "#d99a56");
    ctx.fillStyle = glass;
    ctx.fillRect(wx, 93, 20, 24);
    // reflection streak
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.moveTo(wx + 2, 93);
    ctx.lineTo(wx + 8, 93);
    ctx.lineTo(wx + 2, 108);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(80,50,30,0.28)";
    ctx.fillRect(wx, 111, 20, 1.4);
    ctx.fillRect(wx + 9.3, 93, 1.4, 24);
  }

  // door seams and grab rails
  ctx.strokeStyle = "rgba(90,70,50,0.5)";
  ctx.lineWidth = 1.2;
  for (const dx of [x0 + 8, x1 - 8]) {
    ctx.beginPath();
    ctx.moveTo(dx, 84);
    ctx.lineTo(dx, 142);
    ctx.stroke();
  }
  ctx.fillStyle = BRASS;
  ctx.fillRect(x0 + 4, 100, 2, 12);
  ctx.fillRect(x1 - 6, 100, 2, 12);

  // painterly wear
  for (let i = 0; i < 14; i++) {
    dab(
      ctx,
      range(rng, x0 + 3, x1 - 3),
      range(rng, 86, 140),
      range(rng, 4, 10),
      pick(rng, ["#fff5df", CREAM_SHADE, GREEN_LIGHT, VERMILION_LIGHT]),
      range(rng, 0.06, 0.16),
      0,
      0,
      1.6,
    );
  }
}

/** Paints the cream-and-vermilion steam train facing right onto a transparent sprite. */
export function paintTrain(ctx: Ctx) {
  ctx.clearRect(0, 0, TRAIN_W, TRAIN_H);
  const rng = mulberry(90210);

  // couplings
  ctx.strokeStyle = "#3f3a34";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (const [ax, bx] of [
    [136, 146],
    [274, 286],
  ]) {
    ctx.beginPath();
    ctx.moveTo(ax, 136);
    ctx.lineTo(bx, 136);
    ctx.stroke();
  }

  coach(ctx, 8, 136, rng);
  coach(ctx, 146, 274, rng);

  /* ---------------- Locomotive ---------------- */
  // frame + running board
  ctx.fillStyle = "#2b2724";
  ctx.fillRect(286, 130, 160, 11);
  ctx.fillStyle = VERMILION_DARK;
  ctx.fillRect(286, 128, 162, 4);

  // cab
  const cab = ctx.createLinearGradient(0, 76, 0, 136);
  cab.addColorStop(0, VERMILION_LIGHT);
  cab.addColorStop(0.36, VERMILION);
  cab.addColorStop(1, VERMILION_DARK);
  ctx.fillStyle = cab;
  ctx.fillRect(290, 78, 52, 56);
  ctx.fillStyle = CREAM;
  ctx.fillRect(290, 122, 52, 6);
  ctx.fillStyle = SLATE_DARK;
  ctx.fillRect(298, 88, 28, 27);
  const cabGlass = ctx.createLinearGradient(0, 90, 0, 113);
  cabGlass.addColorStop(0, "#ffe6ad");
  cabGlass.addColorStop(1, "#d99a56");
  ctx.fillStyle = cabGlass;
  ctx.fillRect(300, 90, 24, 23);
  ctx.fillStyle = "rgba(255,255,255,0.32)";
  ctx.beginPath();
  ctx.moveTo(302, 90);
  ctx.lineTo(308, 90);
  ctx.lineTo(302, 104);
  ctx.closePath();
  ctx.fill();
  // gold lining on the cab
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(292.5, 80.5, 47, 39.5);
  // cab roof
  ctx.beginPath();
  ctx.moveTo(283, 84);
  ctx.quadraticCurveTo(284, 69, 298, 67);
  ctx.lineTo(338, 67);
  ctx.quadraticCurveTo(349, 69, 350, 84);
  ctx.closePath();
  ctx.fillStyle = SLATE;
  ctx.fill();
  curve(ctx, [[288, 72], [316, 68.5], [345, 72]], "rgba(200,220,224,0.5)", 1.8, 0.8);

  // boiler barrel
  ctx.beginPath();
  ctx.moveTo(342, 97);
  ctx.lineTo(420, 97);
  ctx.arc(420, 116, 19, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(342, 135);
  ctx.closePath();
  const boiler = ctx.createLinearGradient(0, 97, 0, 135);
  boiler.addColorStop(0, GREEN_LIGHT);
  boiler.addColorStop(0.4, GREEN);
  boiler.addColorStop(1, GREEN_DARK);
  ctx.fillStyle = boiler;
  ctx.fill();
  // sunlit top edge
  curve(ctx, [[346, 100], [388, 99], [418, 102]], "rgba(190,230,200,0.45)", 2.2, 0.8);
  // brass boiler bands
  for (const bx of [360, 398]) {
    const band = ctx.createLinearGradient(0, 97, 0, 135);
    band.addColorStop(0, BRASS_LIGHT);
    band.addColorStop(0.5, BRASS);
    band.addColorStop(1, "#a17c3d");
    ctx.fillStyle = band;
    ctx.fillRect(bx, 97, 5, 38);
  }
  // smoke box face
  ctx.fillStyle = "#2f4249";
  ctx.beginPath();
  ctx.arc(420, 116, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(420, 116, 13, 0, Math.PI * 2);
  ctx.stroke();
  // headlamp
  ctx.fillStyle = BRASS;
  ctx.fillRect(430, 103, 15, 12);
  ctx.fillStyle = "#ffeab5";
  ctx.beginPath();
  ctx.arc(444, 109, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,234,181,0.35)";
  ctx.beginPath();
  ctx.arc(444, 109, 9, 0, Math.PI * 2);
  ctx.fill();

  // dome
  ctx.beginPath();
  ctx.moveTo(372, 98);
  ctx.bezierCurveTo(372, 82, 396, 82, 396, 98);
  ctx.closePath();
  const dome = ctx.createLinearGradient(366, 84, 398, 98);
  dome.addColorStop(0, BRASS_LIGHT);
  dome.addColorStop(1, "#b38a45");
  ctx.fillStyle = dome;
  ctx.fill();
  ctx.fillStyle = BRASS;
  ctx.fillRect(371, 95, 26, 4);

  // chimney with flared crown
  ctx.beginPath();
  ctx.moveTo(413, 98);
  ctx.lineTo(415, 62);
  ctx.lineTo(409, 58);
  ctx.lineTo(407, 50);
  ctx.lineTo(435, 50);
  ctx.lineTo(433, 58);
  ctx.lineTo(427, 62);
  ctx.lineTo(429, 98);
  ctx.closePath();
  const stack = ctx.createLinearGradient(407, 50, 435, 98);
  stack.addColorStop(0, "#3d545c");
  stack.addColorStop(0.55, "#263a40");
  stack.addColorStop(1, "#182a2f");
  ctx.fillStyle = stack;
  ctx.fill();
  ctx.fillStyle = BRASS;
  ctx.fillRect(407, 58, 28, 4);
  ctx.fillStyle = "rgba(255,240,205,0.35)";
  ctx.fillRect(409, 52, 4, 42);

  // wheels: two drivers and a pony wheel, with a connecting rod
  for (const cx of [348, 386]) wheel(ctx, cx, 142, 16);
  wheel(ctx, 428, 148, 10);
  ctx.strokeStyle = STEEL;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(343, 147);
  ctx.lineTo(391, 147);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(391, 147);
  ctx.lineTo(423, 152);
  ctx.stroke();
  ctx.fillStyle = "#dcd6c8";
  for (const [px, py] of [
    [343, 147],
    [391, 147],
    [423, 152],
  ]) {
    ctx.beginPath();
    ctx.arc(px, py, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // cylinder block in front of the drivers
  ctx.fillStyle = "#2f4249";
  ctx.beginPath();
  ctx.roundRect(400, 126, 30, 13, 4);
  ctx.fill();
  ctx.fillStyle = BRASS;
  ctx.fillRect(402, 128, 4, 9);

  // buffer beam + cowcatcher
  ctx.fillStyle = VERMILION;
  ctx.fillRect(438, 122, 9, 20);
  ctx.fillStyle = VERMILION_DARK;
  ctx.beginPath();
  ctx.moveTo(440, 136);
  ctx.lineTo(459, 154);
  ctx.lineTo(440, 154);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(244,231,203,0.5)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(443, 140);
  ctx.lineTo(452, 147);
  ctx.stroke();

  // painterly speckle so the sprite matches the brushed landscape
  for (let i = 0; i < 26; i++) {
    dab(
      ctx,
      range(rng, 288, 448),
      range(rng, 70, 146),
      range(rng, 4, 11),
      pick(rng, ["#fff2d6", "#f0b097", GREEN_LIGHT, SLATE_LIGHT]),
      range(rng, 0.05, 0.14),
      0,
      0,
      1.8,
    );
  }
}

/** Pre-renders the train at `scale`× for crisp compositing on the motion layer. */
export function makeTrainSprite(scale = 2): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = Math.round(TRAIN_W * scale);
  c.height = Math.round(TRAIN_H * scale);
  const g = c.getContext("2d");
  if (g) {
    g.scale(scale, scale);
    paintTrain(g);
  }
  return c;
}

/** Draws the sprite with its pivot at scene (x, y), rotated along the rail. */
export function drawTrain(
  ctx: Ctx,
  sprite: HTMLCanvasElement,
  x: number,
  y: number,
  angleDeg: number,
  alpha = 1,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate((angleDeg * Math.PI) / 180);
  ctx.drawImage(sprite, -TRAIN_PIVOT.x, -TRAIN_PIVOT.y, TRAIN_W, TRAIN_H);
  ctx.restore();
}
