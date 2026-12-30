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

/** One rolling wheel: spokes + counterweight rotate, rim light stays put. */
function drawWheel(ctx: Ctx, x: number, y: number, r: number, roll: number) {
  const angle = roll / r;
  ctx.fillStyle = WHEEL;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  // tyre ring
  ctx.strokeStyle = "#6b6358";
  ctx.lineWidth = Math.max(1.2, r * 0.11);
  ctx.beginPath();
  ctx.arc(x, y, r - ctx.lineWidth * 0.5 - 0.4, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  // counterweight crescent (rotates with the wheel)
  ctx.fillStyle = "rgba(18, 16, 14, 0.6)";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.66, 0.35, 1.85);
  ctx.arc(0, 0, r * 0.34, 1.85, 0.35, true);
  ctx.closePath();
  ctx.fill();
  // spokes
  const spokes = r >= 12 ? 5 : 4;
  ctx.strokeStyle = "rgba(178, 166, 146, 0.62)";
  ctx.lineWidth = Math.max(1, r * 0.07);
  for (let k = 0; k < spokes; k++) {
    const a = (k / spokes) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.24, Math.sin(a) * r * 0.24);
    ctx.lineTo(Math.cos(a) * (r - 2.2), Math.sin(a) * (r - 2.2));
    ctx.stroke();
  }
  // brass crank boss on the larger wheels
  if (r >= 12) {
    ctx.fillStyle = "#a8905a";
    ctx.beginPath();
    ctx.arc(r * 0.34, 0, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // hub
  ctx.fillStyle = "#4a443d";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = STEEL;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1.5, r * 0.19), 0, Math.PI * 2);
  ctx.fill();
  // sunlit rim (does not rotate)
  ctx.strokeStyle = "rgba(244,231,203,0.55)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, r - 1.4, Math.PI * 1.05, Math.PI * 1.6);
  ctx.stroke();
}

/** Draws every wheel of the train in sprite-local coordinates, rolling by `roll` scene px. */
function drawWheels(ctx: Ctx, roll: number) {
  // coach wheels sit behind the body skirt, so clip their top edge
  ctx.save();
  ctx.beginPath();
  ctx.rect(-30, 143.2, 330, 45);
  ctx.clip();
  for (const cx of [34, 110, 172, 248]) drawWheel(ctx, cx, 147.5, 10.5, roll);
  ctx.restore();

  // locomotive drivers and pony wheel (in front of the frame)
  drawWheel(ctx, 348, 142, 16, roll);
  drawWheel(ctx, 386, 142, 16, roll);
  drawWheel(ctx, 428, 148, 10, roll);

  // coupling rod + crank pins ride around the wheel centres
  const a = roll / 16;
  const crank = 5.4;
  const p1x = 348 + Math.cos(a) * crank;
  const p1y = 142 + Math.sin(a) * crank;
  const p2x = 386 + Math.cos(a) * crank;
  const p2y = 142 + Math.sin(a) * crank;
  // main rod to the crosshead / cylinder
  const hx = 419;
  const hy = 135 + Math.sin(a) * 4;
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = STEEL;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(p2x, p2y);
  ctx.lineTo(hx, hy);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(p2x, p2y - 0.8);
  ctx.lineTo(hx, hy - 0.8);
  ctx.stroke();
  // coupling rod between the two drivers
  ctx.strokeStyle = STEEL;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(p1x, p1y);
  ctx.lineTo(p2x, p2y);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(p1x, p1y - 1.2);
  ctx.lineTo(p2x, p2y - 1.2);
  ctx.stroke();
  // crosshead block
  ctx.fillStyle = "#2f4249";
  ctx.beginPath();
  ctx.roundRect(hx - 3, hy - 3.4, 9, 6.8, 2);
  ctx.fill();
  ctx.fillStyle = "rgba(190, 214, 220, 0.4)";
  ctx.fillRect(hx - 1, hy - 2.4, 5, 1.2);
  // crank pins
  for (const [px, py] of [
    [p1x, p1y],
    [p2x, p2y],
  ]) {
    ctx.fillStyle = "#c2503a";
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e0d9c9";
    ctx.beginPath();
    ctx.arc(px, py, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function coach(ctx: Ctx, x0: number, x1: number, rng: () => number, tail = false) {
  const w = x1 - x0;
  // bogies + wheels sit behind the body
  ctx.fillStyle = "#24211f";
  ctx.fillRect(x0 + 10, 138, w - 20, 9);
  for (const cx of [x0 + 26, x0 + w - 26]) {
    // axle box + leaf spring (the wheels themselves are drawn per frame)
    ctx.fillStyle = "#3a342e";
    ctx.fillRect(cx - 5, 140, 10, 5);
    ctx.fillStyle = "#80776a";
    ctx.fillRect(cx - 8, 137, 16, 2);
  }
  // underframe equipment box
  ctx.fillStyle = "#2d2823";
  ctx.fillRect(x0 + w * 0.42, 136, w * 0.16, 9);
  ctx.fillStyle = "rgba(190, 176, 150, 0.35)";
  ctx.fillRect(x0 + w * 0.42 + 2, 138, w * 0.16 - 4, 1);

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
  // fine pin striping
  ctx.fillStyle = "rgba(230, 191, 115, 0.65)";
  ctx.fillRect(x0, 115.4, w, 1);
  ctx.fillRect(x0, 84.6, w, 1);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(x0, 127.5, w, 1);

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
  // roof ribs + vents
  ctx.save();
  ctx.strokeStyle = "rgba(20, 34, 40, 0.35)";
  ctx.lineWidth = 1;
  for (let rx = x0 + 16; rx < x1 - 8; rx += 18) {
    const t = (rx - x0) / w;
    const ry = 69 + Math.pow(Math.abs(t - 0.5) * 2, 2) * 14;
    ctx.beginPath();
    ctx.moveTo(rx, 71 + (ry - 69) * 0.3);
    ctx.lineTo(rx, 84);
    ctx.stroke();
  }
  ctx.fillStyle = "#2a3f46";
  for (const vx of [x0 + w * 0.28, x0 + w * 0.72]) {
    ctx.beginPath();
    ctx.roundRect(vx - 6, 66, 12, 4.5, 2);
    ctx.fill();
    ctx.fillStyle = "rgba(190, 214, 220, 0.5)";
    ctx.fillRect(vx - 4, 67, 8, 1);
    ctx.fillStyle = "#2a3f46";
  }
  ctx.restore();

  // three warm windows (no passengers) with curtains + reflections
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
    // curtain fold on the left edge
    ctx.fillStyle = "rgba(252, 240, 214, 0.7)";
    ctx.beginPath();
    ctx.moveTo(wx, 93);
    ctx.lineTo(wx + 6, 93);
    ctx.quadraticCurveTo(wx + 2.5, 104, wx + 4.5, 117);
    ctx.lineTo(wx, 117);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(160, 120, 80, 0.4)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(wx + 3, 93);
    ctx.quadraticCurveTo(wx + 1.5, 104, wx + 3, 117);
    ctx.stroke();
    // reflection streak
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.beginPath();
    ctx.moveTo(wx + 8, 93);
    ctx.lineTo(wx + 13, 93);
    ctx.lineTo(wx + 5, 112);
    ctx.lineTo(wx + 4, 104);
    ctx.closePath();
    ctx.fill();
    // top valance + mid bar
    ctx.fillStyle = "rgba(50, 34, 22, 0.5)";
    ctx.fillRect(wx, 93, 20, 1.6);
    ctx.fillRect(wx + 9.3, 93, 1.4, 24);
    ctx.fillStyle = "rgba(80,50,30,0.28)";
    ctx.fillRect(wx, 112, 20, 1.2);
    // sill
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillRect(wx - 2.5, 118.6, 25, 1.4);
  }

  // doors: seam, window slit, handle and step
  ctx.strokeStyle = "rgba(90,70,50,0.55)";
  ctx.lineWidth = 1.2;
  for (const dx of [x0 + 8, x1 - 8]) {
    ctx.beginPath();
    ctx.moveTo(dx, 84);
    ctx.lineTo(dx, 142);
    ctx.stroke();
  }
  for (const [doorX, dir] of [
    [x0 + 2, 1],
    [x1 - 12, -1],
  ] as [number, number][]) {
    ctx.fillStyle = SLATE_DARK;
    ctx.fillRect(doorX + 1.5, 93, 7, 18);
    ctx.fillStyle = "#f3c67b";
    ctx.fillRect(doorX + 2.5, 94, 5, 16);
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(doorX + 3, 94, 2, 9);
    ctx.fillStyle = BRASS;
    ctx.fillRect(doorX + (dir > 0 ? 8.4 : 0.2), 108, 1.8, 6);
    // step below the door
    ctx.fillStyle = "#2e2924";
    ctx.fillRect(doorX - 1, 144, 12, 3);
  }

  // tail lamp on the last coach
  if (tail) {
    ctx.fillStyle = "#2b2520";
    ctx.beginPath();
    ctx.arc(x0 - 1, 100, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e2513a";
    ctx.beginPath();
    ctx.arc(x0 - 1, 100, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 150, 110, 0.75)";
    ctx.beginPath();
    ctx.arc(x0 - 1.5, 99.5, 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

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

function rivets(ctx: Ctx, x: number, y0: number, y1: number, step: number, color: string) {
  for (let y = y0; y <= y1; y += step) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 0.75, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Paints the cream-and-vermilion steam train facing right onto a transparent sprite. */
export function paintTrain(ctx: Ctx) {
  ctx.clearRect(0, 0, TRAIN_W, TRAIN_H);
  const rng = mulberry(90210);

  // couplings between vehicles
  for (const [ax, bx] of [
    [136, 146],
    [274, 286],
  ]) {
    ctx.strokeStyle = "#3f3a34";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ax, 136);
    ctx.lineTo(bx, 136);
    ctx.stroke();
  }

  coach(ctx, 8, 136, rng, true);
  coach(ctx, 146, 274, rng);

  /* ---------------- Locomotive ---------------- */
  // frame + running board
  ctx.fillStyle = "#2b2724";
  ctx.fillRect(286, 130, 160, 11);
  ctx.fillStyle = VERMILION_DARK;
  ctx.fillRect(286, 128, 162, 4);
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.fillRect(288, 128.6, 156, 1);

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
  // curtain fold in the cab window
  ctx.fillStyle = "rgba(252, 240, 214, 0.72)";
  ctx.beginPath();
  ctx.moveTo(300, 90);
  ctx.lineTo(306, 90);
  ctx.quadraticCurveTo(303, 101, 305, 113);
  ctx.lineTo(300, 113);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.moveTo(310, 90);
  ctx.lineTo(316, 90);
  ctx.lineTo(308, 109);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(50, 34, 22, 0.5)";
  ctx.fillRect(300, 90, 24, 1.6);
  ctx.fillRect(312, 90, 1.4, 23);
  // gold lining on the cab (double)
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(292.5, 80.5, 47, 39.5);
  ctx.strokeStyle = "rgba(246, 221, 162, 0.55)";
  ctx.lineWidth = 0.9;
  ctx.strokeRect(294.6, 82.6, 42.8, 35.3);
  // cab side plate
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  ctx.ellipse(334.5, 103, 3.4, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#8f6c33";
  ctx.beginPath();
  ctx.ellipse(334.5, 103, 1.6, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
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
  // roof ribs
  ctx.strokeStyle = "rgba(20, 34, 40, 0.35)";
  ctx.lineWidth = 1;
  for (const rx of [298, 314, 330, 342]) {
    ctx.beginPath();
    ctx.moveTo(rx, 70.5);
    ctx.lineTo(rx, 82);
    ctx.stroke();
  }
  // small roof vent
  ctx.fillStyle = "#2a3f46";
  ctx.beginPath();
  ctx.roundRect(310, 64, 12, 4, 2);
  ctx.fill();
  ctx.fillStyle = "rgba(190, 214, 220, 0.5)";
  ctx.fillRect(312, 64.8, 8, 1);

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
  // brass boiler bands with rivets
  for (const bx of [360, 398]) {
    const band = ctx.createLinearGradient(0, 97, 0, 135);
    band.addColorStop(0, BRASS_LIGHT);
    band.addColorStop(0.5, BRASS);
    band.addColorStop(1, "#a17c3d");
    ctx.fillStyle = band;
    ctx.fillRect(bx, 97, 5, 38);
    rivets(ctx, bx + 1.4, 102, 132, 5.4, "rgba(70, 52, 24, 0.55)");
    rivets(ctx, bx + 3.6, 102, 132, 5.4, "rgba(70, 52, 24, 0.55)");
  }
  // handrail along the boiler
  ctx.strokeStyle = "rgba(246, 221, 162, 0.8)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(346, 105);
  ctx.lineTo(410, 105);
  ctx.stroke();
  for (const sx of [350, 378, 406]) {
    ctx.fillStyle = "#7d6231";
    ctx.fillRect(sx - 1, 104, 2, 4);
  }
  // whistle
  ctx.fillStyle = BRASS;
  ctx.fillRect(348, 88, 4, 10);
  ctx.fillRect(346, 87, 8, 3);
  ctx.fillStyle = BRASS_LIGHT;
  ctx.fillRect(347, 86, 6, 1.2);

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
  ctx.strokeStyle = "rgba(160, 186, 194, 0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(420, 116, 10.2, 0, Math.PI * 2);
  ctx.stroke();
  // smoke box door handle + hinge straps
  ctx.strokeStyle = "#c3ccd0";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(415, 116);
  ctx.lineTo(425, 116);
  ctx.stroke();
  ctx.fillStyle = "#a9b3b8";
  ctx.beginPath();
  ctx.arc(420, 116, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(20, 30, 34, 0.55)";
  ctx.lineWidth = 1.6;
  for (const ang of [-2.1, 0.95]) {
    ctx.beginPath();
    ctx.moveTo(420 + Math.cos(ang) * 3.5, 116 + Math.sin(ang) * 3.5);
    ctx.lineTo(420 + Math.cos(ang) * 12.5, 116 + Math.sin(ang) * 12.5);
    ctx.stroke();
  }
  // rivet ring around the smoke box
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    ctx.fillStyle = "rgba(190, 200, 196, 0.45)";
    ctx.beginPath();
    ctx.arc(420 + Math.cos(a) * 15.4, 116 + Math.sin(a) * 15.4, 0.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // headlamp with glow
  const glow = ctx.createRadialGradient(444, 109, 0, 444, 109, 13);
  glow.addColorStop(0, "rgba(255, 240, 196, 0.75)");
  glow.addColorStop(0.45, "rgba(255, 234, 181, 0.32)");
  glow.addColorStop(1, "rgba(255, 234, 181, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(444, 109, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = BRASS;
  ctx.fillRect(430, 103, 15, 12);
  ctx.fillStyle = BRASS_LIGHT;
  ctx.fillRect(430, 103, 15, 2.2);
  ctx.fillStyle = "#fff3cf";
  ctx.beginPath();
  ctx.arc(444, 109, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fffdf4";
  ctx.beginPath();
  ctx.arc(444, 109, 1.7, 0, Math.PI * 2);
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
  curve(ctx, [[376, 93], [381, 86.5], [388, 88]], "rgba(255, 250, 226, 0.8)", 1.6, 0.8);
  ctx.fillStyle = BRASS;
  ctx.fillRect(371, 95, 26, 4);
  ctx.fillStyle = "rgba(90, 66, 30, 0.4)";
  ctx.fillRect(371, 98.4, 26, 0.8);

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
  ctx.fillStyle = "#0f1d21";
  ctx.beginPath();
  ctx.ellipse(421, 50.4, 13.4, 2.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = BRASS;
  ctx.fillRect(407, 58, 28, 4);
  ctx.fillStyle = "rgba(255,240,205,0.35)";
  ctx.fillRect(409, 52, 4, 42);
  curve(ctx, [[409.5, 56], [421, 53.5], [432.5, 56]], "rgba(220, 194, 140, 0.75)", 1.3, 0.7);

  // brake blocks behind the drivers (wheels + rods are drawn per frame)
  ctx.fillStyle = "#1e1a17";
  for (const bx of [329, 367, 405]) {
    ctx.beginPath();
    ctx.roundRect(bx, 133, 4, 16, 2);
    ctx.fill();
  }

  // cylinder block in front of the drivers
  ctx.fillStyle = "#2f4249";
  ctx.beginPath();
  ctx.roundRect(400, 126, 30, 13, 4);
  ctx.fill();
  ctx.fillStyle = "rgba(190, 214, 220, 0.3)";
  ctx.fillRect(403, 127.4, 25, 1.4);
  ctx.fillStyle = BRASS;
  ctx.fillRect(402, 128, 4, 9);
  ctx.fillStyle = "#c3ccd0";
  for (const bx of [408, 414, 420, 426]) {
    ctx.beginPath();
    ctx.arc(bx, 132.5, 0.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // buffer beam + buffers + cowcatcher
  ctx.fillStyle = VERMILION;
  ctx.fillRect(438, 122, 9, 20);
  ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
  ctx.fillRect(438, 122, 9, 1.6);
  for (const by of [127, 138]) {
    ctx.fillStyle = "#3c3833";
    ctx.fillRect(446, by - 1.4, 4, 2.8);
    ctx.fillStyle = "#6c655c";
    ctx.beginPath();
    ctx.arc(450.5, by, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(230, 220, 200, 0.55)";
    ctx.beginPath();
    ctx.arc(450.5, by - 0.9, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = VERMILION_DARK;
  ctx.beginPath();
  ctx.moveTo(440, 136);
  ctx.lineTo(459, 154);
  ctx.lineTo(440, 154);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(244,231,203,0.5)";
  ctx.lineWidth = 1.3;
  for (const off of [0, 4.5, 9]) {
    ctx.beginPath();
    ctx.moveTo(443 + off * 0.6, 139 + off * 0.8);
    ctx.lineTo(452 + off * 0.4, 148 + off * 0.6);
    ctx.stroke();
  }

  // painterly speckle + underside shading so the sprite matches the brushed scene
  const under = ctx.createLinearGradient(0, 126, 0, 146);
  under.addColorStop(0, "rgba(18, 32, 28, 0)");
  under.addColorStop(1, "rgba(18, 32, 28, 0.26)");
  ctx.fillStyle = under;
  ctx.fillRect(8, 126, 430, 20);
  for (let i = 0; i < 36; i++) {
    dab(
      ctx,
      range(rng, 288, 448),
      range(rng, 70, 146),
      range(rng, 4, 11),
      pick(rng, ["#fff2d6", "#f0b097", GREEN_LIGHT, SLATE_LIGHT]),
      range(rng, 0.05, 0.13),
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
  roll = 0,
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate((angleDeg * Math.PI) / 180);
  ctx.drawImage(sprite, -TRAIN_PIVOT.x, -TRAIN_PIVOT.y, TRAIN_W, TRAIN_H);
  // rolling wheels, coupling rod and crank pins follow the distance travelled
  ctx.translate(-TRAIN_PIVOT.x, -TRAIN_PIVOT.y);
  drawWheels(ctx, roll);
  ctx.restore();
}
