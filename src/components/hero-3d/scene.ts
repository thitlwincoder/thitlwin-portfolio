import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type HeroSceneOptions = {
  onReady?: () => void;
  onError?: () => void;
};

/* ------------------------------------------------------------------ */
/*  World helpers                                                      */
/* ------------------------------------------------------------------ */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rolling meadow, a shallow cutting for the train, and a far ridge. */
function heightAt(x: number, z: number) {
  let h = 0;
  h += 0.32 * Math.sin(x * 0.1 + 0.6) + 0.22 * Math.cos(z * 0.13);
  // foreground crest near the camera
  h += 1.05 * Math.exp(-(((x - 2.5) * (x - 2.5)) / 130 + ((z - 2.6) * (z - 2.6)) / 20));
  // gentle right rise mid-ground
  h += 0.55 * Math.exp(-(((x - 16) * (x - 16)) / 120 + ((z + 14) * (z + 14)) / 60));
  // left rise
  h += 0.8 * Math.exp(-(((x + 15) * (x + 15)) / 150 + ((z + 6) * (z + 6)) / 70));
  // shallow cutting for the track
  h -= 0.28 * Math.exp(-((z + 9.6) * (z + 9.6)) / 10);
  // far ridge
  const ridge = Math.exp(-((z + 62) * (z + 62)) / 110);
  h += ridge * (4.6 + 2.6 * Math.sin(x * 0.14 + 0.8) + 1.3 * Math.sin(x * 0.31 + 2));
  return h;
}

const trackZ = (x: number) => -9.4 + 1.4 * Math.sin(x * 0.075 + 0.3);
const trackY = (x: number) => heightAt(x, trackZ(x));
const roadZ = (x: number) => -3.4 + 0.8 * Math.sin(x * 0.06 + 0.9);

type Toon = THREE.MeshToonMaterial;

function makeGradientMap() {
  const data = new Uint8Array([96, 150, 204, 255]);
  const tex = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function radialTexture(stops: [number, string][]) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function box(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Mount                                                              */
/* ------------------------------------------------------------------ */

export function mountHeroScene(container: HTMLElement, opts: HeroSceneOptions = {}) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
  } catch {
    canvas.remove();
    opts.onError?.();
    return () => {};
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xeee8d5, 0.005);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 400);
  const gradientMap = makeGradientMap();
  const toon = (color: number, extra: THREE.MeshToonMaterialParameters = {}) =>
    new THREE.MeshToonMaterial({ color, gradientMap, ...extra });

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  const outlineMat = track(
    new THREE.MeshBasicMaterial({ color: 0x2f3a32, side: THREE.BackSide, fog: true }),
  );
  const outline = (mesh: THREE.Mesh, scale = 1.06) => {
    const hull = new THREE.Mesh(mesh.geometry, outlineMat);
    hull.scale.setScalar(scale);
    mesh.add(hull);
    return hull;
  };

  /* ---------------- Sky, sun, lights ---------------- */

  const skyMat = track(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color("#6ea6d8") },
        uMid: { value: new THREE.Color("#c9e2e9") },
        uHorizon: { value: new THREE.Color("#f7e8c7") },
        uBottom: { value: new THREE.Color("#f1dcb9") },
      },
      vertexShader: `
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vPos;
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uBottom;
        void main() {
          float h = normalize(vPos).y;
          vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
          c = mix(c, uTop, smoothstep(0.22, 0.72, h));
          c = mix(uBottom, c, smoothstep(-0.2, 0.02, h));
          gl_FragColor = vec4(c, 1.0);
        }
      `,
    }),
  );
  const sky = new THREE.Mesh(track(new THREE.SphereGeometry(190, 32, 18)), skyMat);
  scene.add(sky);

  const glowTex = track(
    radialTexture([
      [0, "rgba(255,247,222,1)"],
      [0.22, "rgba(255,238,196,0.8)"],
      [0.55, "rgba(255,226,170,0.25)"],
      [1, "rgba(255,226,170,0)"],
    ]),
  );
  const sunGlow = new THREE.Sprite(
    track(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
    ),
  );
  sunGlow.position.set(1, 21, -88);
  sunGlow.scale.set(48, 48, 1);
  scene.add(sunGlow);

  const sunCore = new THREE.Sprite(
    track(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
    ),
  );
  sunCore.position.set(1, 21, -87);
  sunCore.scale.set(8, 8, 1);
  scene.add(sunCore);

  scene.add(new THREE.HemisphereLight(0xeaf5ff, 0x7d9b7a, 1.45));
  const sunLight = new THREE.DirectionalLight(0xfff0d2, 2.3);
  sunLight.position.set(-14, 22, 12);
  scene.add(sunLight);

  /* ---------------- Terrain ---------------- */

  const terrainGeo = track(new THREE.PlaneGeometry(170, 130, 118, 92));
  terrainGeo.rotateX(-Math.PI / 2);
  terrainGeo.translate(0, 0, -32);
  const tPos = terrainGeo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(tPos.count * 3);
  const palette = [
    "#78a680",
    "#88b08c",
    "#9cbe92",
    "#6e9a7b",
    "#acc99c",
    "#659176",
    "#81a887",
  ].map((c) => new THREE.Color(c));
  const farBlue = new THREE.Color("#a6c1d2");
  const valleyTint = new THREE.Color("#6b987d");
  const tmpCol = new THREE.Color();
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i);
    tPos.setY(i, heightAt(x, z));
    const u = x * 0.94 + z * 0.34;
    const v = -x * 0.34 + z * 0.94;
    const cell =
      Math.floor(u / 10 + 100) + Math.floor(v / 8.5 + 100) * 7;
    tmpCol.copy(palette[cell % palette.length]);
    tmpCol.offsetHSL(0, 0, 0.012 * Math.sin(cell * 1.7));
    tmpCol.lerp(valleyTint, (1 - smoothstep(0.5, 5.5, Math.abs(z + 10.4))) * 0.32);
    tmpCol.lerp(farBlue, smoothstep(-34, -58, z) * 0.82);
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }
  terrainGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();
  const terrainMat = track(
    new THREE.MeshToonMaterial({ vertexColors: true, gradientMap }),
  );
  scene.add(new THREE.Mesh(terrainGeo, terrainMat));

  /* ---------------- Clouds ---------------- */

  const cloudMat = track(toon(0xfdfaf0));

  const makeCloudGeometry = (seed: number) => {
    const rand = mulberry32(seed);
    const parts: THREE.BufferGeometry[] = [];
    const count = 5 + Math.floor(rand() * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.05 + rand() * 1.25;
      const g = new THREE.SphereGeometry(r, 10, 8);
      g.scale(1.3, 0.82, 1.0);
      g.translate((i - count / 2) * 1.1 + (rand() - 0.5) * 0.5, (rand() - 0.35) * 0.8, (rand() - 0.5) * 1.0);
      parts.push(g);
    }
    const merged = mergeGeometries(parts, false);
    for (const p of parts) p.dispose();
    return track(merged!);
  };

  const cloudSpecs: { x: number; y: number; z: number; s: number; speed: number; seed: number }[] = [
    { x: -24, y: 12, z: -54, s: 2.5, speed: 0.26, seed: 11 },
    { x: 2, y: 15.5, z: -62, s: 3.3, speed: 0.2, seed: 23 },
    { x: 23, y: 11.5, z: -48, s: 2.3, speed: 0.28, seed: 37 },
    { x: -7, y: 9.0, z: -38, s: 1.4, speed: 0.34, seed: 41 },
    { x: 36, y: 13, z: -62, s: 2.8, speed: 0.2, seed: 53 },
    { x: -40, y: 11, z: -60, s: 2.2, speed: 0.24, seed: 67 },
    { x: 15, y: 18, z: -74, s: 2.5, speed: 0.17, seed: 79 },
    { x: -14, y: 17.5, z: -78, s: 2.9, speed: 0.15, seed: 91 },
  ];
  const clouds = cloudSpecs.map((spec) => {
    const mesh = new THREE.Mesh(makeCloudGeometry(spec.seed), cloudMat);
    mesh.position.set(spec.x, spec.y, spec.z);
    mesh.scale.setScalar(spec.s);
    scene.add(mesh);
    return { mesh, spec };
  });

  /* ---------------- Track, sleepers, rails ---------------- */

  const ballastMat = track(toon(0xb7a58b));
  const railMat = track(toon(0x6a6258));
  const woodMat = track(toon(0x5b4a3b));

  // Ballast ribbon
  {
    const positions: number[] = [];
    const indices: number[] = [];
    let row = 0;
    for (let x = -48; x <= 48; x += 1.2) {
      const z = trackZ(x);
      const y = trackY(x) + 0.02;
      const dzdx = trackZ(x + 0.5) - trackZ(x - 0.5);
      const len = Math.hypot(1, dzdx);
      const nx = -dzdx / len;
      const nz = 1 / len;
      const w = 0.62;
      positions.push(x + nx * w, y, z + nz * w, x - nx * w, y, z - nz * w);
      if (row > 0) {
        const a = (row - 1) * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      row++;
    }
    const g = track(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, ballastMat));
  }

  // Rails
  const railCurves: THREE.CatmullRomCurve3[] = [];
  for (const side of [-0.27, 0.27]) {
    const pts: THREE.Vector3[] = [];
    for (let x = -48; x <= 48; x += 2) {
      const z = trackZ(x);
      const dzdx = trackZ(x + 0.5) - trackZ(x - 0.5);
      const len = Math.hypot(1, dzdx);
      const nx = -dzdx / len;
      const nz = 1 / len;
      pts.push(new THREE.Vector3(x + nx * side, trackY(x) + 0.12, z + nz * side));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    railCurves.push(curve);
    scene.add(new THREE.Mesh(track(new THREE.TubeGeometry(curve, 200, 0.045, 4, false)), railMat));
  }
  void railCurves;

  // Sleepers
  {
    const step = 0.62;
    const count = Math.floor(96 / step);
    const sleeperGeo = track(new THREE.BoxGeometry(0.13, 0.055, 0.74));
    const sleepers = new THREE.InstancedMesh(sleeperGeo, woodMat, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < count; i++) {
      const x = -48 + i * step;
      const dzdx = trackZ(x + 0.4) - trackZ(x - 0.4);
      e.set(0, -Math.atan2(dzdx, 0.8), 0);
      q.setFromEuler(e);
      p.set(x, trackY(x) + 0.07, trackZ(x));
      m.compose(p, q, s);
      sleepers.setMatrixAt(i, m);
    }
    sleepers.instanceMatrix.needsUpdate = true;
    scene.add(sleepers);
  }

  /* ---------------- Train ---------------- */

  const mats = {
    body: track(toon(0xf5ecd6)),
    green: track(toon(0x4f7a5b)),
    dark: track(toon(0x3b3831)),
    window: track(new THREE.MeshBasicMaterial({ color: 0xffdf9f, fog: true })),
    accent: track(toon(0xe7a26e)),
  };
  const wheelGeo = track(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 12));
  wheelGeo.rotateX(Math.PI / 2);
  const bigWheelGeo = track(new THREE.CylinderGeometry(0.2, 0.2, 0.09, 12));
  bigWheelGeo.rotateX(Math.PI / 2);

  const buildCarriage = () => {
    const g = new THREE.Group();
    const body = box(2.2, 0.62, 0.72, mats.body, 0, 0.76, 0);
    outline(body, 1.05);
    g.add(body);
    g.add(box(2.3, 0.1, 0.8, mats.green, 0, 1.1, 0));
    g.add(box(2.2, 0.09, 0.75, mats.green, 0, 0.47, 0));
    for (const sx of [-0.72, 0, 0.72]) {
      for (const sz of [-0.372, 0.372]) {
        g.add(box(0.32, 0.24, 0.03, mats.window, sx, 0.84, sz));
      }
    }
    g.add(box(2.0, 0.13, 0.58, mats.dark, 0, 0.33, 0));
    for (const wx of [-0.68, 0.68]) {
      for (const wz of [-0.35, 0.35]) {
        const w = new THREE.Mesh(wheelGeo, mats.dark);
        w.position.set(wx, 0.19, wz);
        g.add(w);
      }
    }
    return g;
  };

  const buildLoco = () => {
    const g = new THREE.Group();
    // frame
    g.add(box(1.9, 0.16, 0.66, mats.dark, -0.05, 0.42, 0));
    // boiler
    const boiler = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.31, 0.31, 1.16, 14)),
      mats.green,
    );
    boiler.rotation.z = Math.PI / 2;
    boiler.position.set(0.36, 0.97, 0);
    outline(boiler, 1.06);
    g.add(boiler);
    const face = new THREE.Mesh(track(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 14)), mats.dark);
    face.rotation.z = Math.PI / 2;
    face.position.set(0.95, 0.97, 0);
    g.add(face);
    // cab
    const cab = box(0.74, 0.9, 0.76, mats.body, -0.62, 0.95, 0);
    outline(cab, 1.05);
    g.add(cab);
    g.add(box(0.84, 0.1, 0.84, mats.green, -0.62, 1.45, 0));
    for (const sz of [-0.386, 0.386]) {
      g.add(box(0.28, 0.24, 0.03, mats.window, -0.62, 1.12, sz));
    }
    // dome and chimney
    const dome = new THREE.Mesh(track(new THREE.SphereGeometry(0.14, 10, 8)), mats.accent);
    dome.position.set(0.3, 1.27, 0);
    g.add(dome);
    const chimney = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.09, 0.12, 0.4, 10)),
      mats.dark,
    );
    chimney.position.set(0.72, 1.45, 0);
    g.add(chimney);
    g.add(box(0.26, 0.07, 0.26, mats.dark, 0.72, 1.66, 0));
    // headlamp
    g.add(box(0.06, 0.14, 0.14, mats.window, 0.975, 0.86, 0));
    // buffer
    g.add(box(0.1, 0.16, 0.7, mats.dark, 0.98, 0.5, 0));
    // wheels + coupling rod
    for (const wx of [-0.62, 0.02, 0.66]) {
      for (const wz of [-0.35, 0.35]) {
        const w = new THREE.Mesh(wx === 0.66 ? bigWheelGeo : wheelGeo, mats.dark);
        w.position.set(wx, wx === 0.66 ? 0.22 : 0.19, wz);
        g.add(w);
      }
    }
    for (const wz of [-0.4, 0.4]) {
      g.add(box(1.34, 0.05, 0.035, mats.accent, 0.02, 0.3, wz));
    }
    return g;
  };

  const train = [
    { obj: buildLoco(), offset: 0 },
    { obj: buildCarriage(), offset: 2.62 },
    { obj: buildCarriage(), offset: 5.24 },
  ];
  train.forEach(({ obj }) => scene.add(obj));

  // Charming detail: a tiny plume of steam from the chimney.
  const steamTex = track(
    radialTexture([
      [0, "rgba(255,252,244,0.95)"],
      [0.5, "rgba(250,246,235,0.55)"],
      [1, "rgba(250,246,235,0)"],
    ]),
  );
  const steamCount = 8;
  const steam = Array.from({ length: steamCount }, () => {
    const mat = track(
      new THREE.SpriteMaterial({
        map: steamTex,
        transparent: true,
        depthWrite: false,
        opacity: 0,
        fog: true,
      }),
    );
    const sprite = new THREE.Sprite(mat);
    sprite.visible = false;
    scene.add(sprite);
    return { sprite, mat, age: 0, life: 0, active: false };
  });
  let steamCursor = 0;
  let steamClock = 0;

  /* ---------------- Telephone poles & wires ---------------- */

  const poleMat = track(toon(0x5d4634));
  const poleXs: number[] = [];
  for (let x = -30; x <= 30; x += 6) poleXs.push(x);
  const wireAnchors: THREE.Vector3[][] = [];

  for (const x of poleXs) {
    const z = roadZ(x);
    const y = heightAt(x, z);
    const g = new THREE.Group();
    const pole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.055, 0.075, 2.9, 6)), poleMat);
    pole.position.y = 1.45;
    outline(pole, 1.08);
    g.add(pole);
    g.add(box(0.08, 0.07, 1.05, poleMat, 0, 2.62, 0));
    g.add(box(0.06, 0.06, 0.7, poleMat, 0, 2.32, 0));
    const anchors: THREE.Vector3[] = [];
    for (const [ay, az] of [
      [2.7, -0.44],
      [2.7, 0.44],
      [2.4, -0.3],
      [2.4, 0.3],
    ]) {
      const ins = new THREE.Mesh(track(new THREE.SphereGeometry(0.05, 6, 5)), mats.dark);
      ins.position.set(0, ay, az);
      g.add(ins);
      anchors.push(new THREE.Vector3(x, y + ay, z + az));
    }
    g.position.set(x, y, z);
    scene.add(g);
    wireAnchors.push(anchors);
  }

  // Sagging wires as line segments.
  {
    const pts: number[] = [];
    for (let i = 0; i < wireAnchors.length - 1; i++) {
      for (let channel = 0; channel < 4; channel++) {
        const a = wireAnchors[i][channel];
        const b = wireAnchors[i + 1][channel];
        const sag = 0.3 + 0.04 * a.distanceTo(b);
        const segs = 8;
        for (let s = 0; s < segs; s++) {
          for (const t of [s / segs, (s + 1) / segs]) {
            const x = a.x + (b.x - a.x) * t;
            const z = a.z + (b.z - a.z) * t;
            const y = a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * sag;
            pts.push(x, y, z);
          }
        }
      }
    }
    const g = track(new THREE.BufferGeometry());
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    const wires = new THREE.LineSegments(
      g,
      track(new THREE.LineBasicMaterial({ color: 0x4b473f, transparent: true, opacity: 0.55, fog: true })),
    );
    scene.add(wires);
  }

  /* ---------------- Trees, farmhouse, figure ---------------- */

  const trunkMat = track(toon(0x6b513c));
  const leafMats = [0x36654b, 0x44775b, 0x548765, 0x6b9c71].map((c) =>
    track(toon(c)),
  );

  const makeTree = (scale: number, detailed: boolean) => {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.11 * scale, 0.17 * scale, 1.5 * scale, 7)),
      trunkMat,
    );
    trunk.position.y = 0.75 * scale;
    if (detailed) outline(trunk, 1.06);
    g.add(trunk);
    const blobs: [number, number, number, number, number][] = [
      [0, 2.05, 0, 0.95, 0],
      [-0.68, 1.75, 0.1, 0.68, 1],
      [0.66, 1.8, -0.12, 0.72, 2],
      [0.05, 2.62, -0.05, 0.6, 3],
      [-0.2, 1.55, 0.45, 0.52, 1],
    ];
    for (const [bx, by, bz, br, mi] of blobs) {
      const leaf = new THREE.Mesh(
        track(new THREE.SphereGeometry(br * scale, detailed ? 10 : 7, detailed ? 8 : 6)),
        leafMats[mi],
      );
      leaf.position.set(bx * scale, by * scale, bz * scale);
      leaf.scale.set(1.12, 0.88, 1.02);
      if (detailed) outline(leaf, 1.055);
      g.add(leaf);
    }
    return g;
  };

  // Hero tree on the right foreground
  const heroTree = makeTree(1.42, true);
  const heroTreeX = 7.9;
  const heroTreeZ = -1.9;
  heroTree.position.set(heroTreeX, heightAt(heroTreeX, heroTreeZ) - 0.05, heroTreeZ);
  scene.add(heroTree);

  // Supporting trees & bushes around the fields and hiding the track ends
  const treeSpecs: [number, number, number, boolean][] = [
    [-9.5, -15, 1.05, false],
    [-3, -22, 1.2, false],
    [16, -19, 1.2, false],
    [23, -15, 1.0, false],
    [10.5, -26, 1.15, false],
    [-17, -24, 1.3, false],
    [-15, -7.5, 0.95, false],
    [16.5, -8, 1.0, false],
    [5.5, -16, 0.85, false],
    [-25, -20, 1.15, false],
    [30, -22, 1.3, false],
  ];
  for (const [x, z, s, detailed] of treeSpecs) {
    const t = makeTree(s, detailed);
    t.position.set(x, heightAt(x, z) - 0.06, z);
    scene.add(t);
  }
  // Bushes along the foreground
  const bushMat = leafMats[1];
  for (const [x, z, s] of [
    [-7.5, -2.2, 0.55],
    [-3.8, -5.6, 0.45],
    [1.2, -5.8, 0.5],
    [10.4, 0.6, 0.6],
  ] as [number, number, number][]) {
    const b = new THREE.Mesh(track(new THREE.SphereGeometry(s, 9, 7)), bushMat);
    b.scale.y = 0.72;
    b.position.set(x, heightAt(x, z) + s * 0.38, z);
    scene.add(b);
  }

  // Little farmhouse on the mid-ground hill
  const hx = -2.6;
  const hz = -19.5;
  {
    const hy = heightAt(hx, hz);
    const house = new THREE.Group();
    const wallMat = track(toon(0xf1e4c9));
    const roofMat = track(toon(0x8a5d46));
    const walls = box(2.0, 1.2, 1.5, wallMat, 0, 0.6, 0);
    outline(walls, 1.035);
    house.add(walls);
    const roof = new THREE.Mesh(track(new THREE.ConeGeometry(1.6, 1.05, 4)), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 1.72;
    house.add(roof);
    house.add(box(0.28, 0.62, 0.04, mats.dark, -0.32, 0.34, 0.76));
    house.add(box(0.34, 0.3, 0.04, mats.window, 0.42, 0.74, 0.76));
    house.add(box(0.24, 0.7, 0.24, roofMat, 0.55, 2.05, -0.25));
    house.position.set(hx, hy, hz);
    house.rotation.y = 0.28;
    house.scale.setScalar(1.35);
    scene.add(house);
  }

  // Chimney smoke puffs over the farmhouse (slow looping sprites)
  const smokePuffs = Array.from({ length: 5 }, (_, i) => {
    const mat = track(
      new THREE.SpriteMaterial({ map: steamTex, transparent: true, depthWrite: false, opacity: 0, fog: true }),
    );
    const sprite = new THREE.Sprite(mat);
    scene.add(sprite);
    return { sprite, mat, offset: i / 5 };
  });

  // The reader, watching the train from the grass
  {
    const fx = 4.35;
    const fz = 0.85;
    const fy = heightAt(fx, fz);
    const fig = new THREE.Group();
    const shirtMat = track(toon(0xf8f1df));
    const hairMat = track(toon(0x33302b));
    const pantsMat = track(toon(0x3c4d63));

    const torso = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.16, 0.26, 4, 10)), shirtMat);
    torso.position.y = 0.34;
    outline(torso, 1.09);
    fig.add(torso);
    const head = new THREE.Mesh(track(new THREE.SphereGeometry(0.145, 12, 10)), hairMat);
    head.position.y = 0.72;
    outline(head, 1.08);
    fig.add(head);
    // folded legs, seen from behind
    fig.add(box(0.42, 0.14, 0.34, pantsMat, 0, 0.07, -0.04));
    // an open book resting in front
    fig.add(box(0.3, 0.04, 0.2, shirtMat, 0.02, 0.32, -0.3));
    fig.position.set(fx, fy, fz);
    fig.rotation.y = -0.12;
    scene.add(fig);
  }

  /* ---------------- Grass & wildflowers ---------------- */

  const grassTime = { value: 0 };
  const windPatch = (material: Toon) => {
    material.onBeforeCompile = (shader: THREE.WebGLProgramParametersWithUniforms) => {
      shader.uniforms.uTime = grassTime;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nuniform float uTime;")
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
           #ifdef USE_INSTANCING
             float gx = instanceMatrix[3].x;
             float gz = instanceMatrix[3].z;
             float sway = sin(uTime * 1.7 + gx * 0.55 + gz * 0.35) * 0.55 + sin(uTime * 2.9 + gx * 1.3 + gz * 0.6) * 0.16;
             float bend = smoothstep(0.0, 0.34, position.y);
             transformed.x += sway * 0.24 * bend;
             transformed.z += sway * 0.1 * bend;
           #endif`,
        );
    };
    material.customProgramCacheKey = () => "hero-grass-wind";
    return material;
  };

  const grassGeo = track(new THREE.ConeGeometry(0.03, 0.34, 3));
  grassGeo.translate(0, 0.17, 0);
  const grassMats = [windPatch(track(toon(0x80af85))), windPatch(track(toon(0x538465)))];
  {
    const rand = mulberry32(777);
    const perSet = 270;
    const meshes = grassMats.map((mat) => {
      const mesh = new THREE.InstancedMesh(grassGeo, mat, perSet);
      scene.add(mesh);
      return mesh;
    });
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    let placed = 0;
    let guard = 0;
    const cursor = [0, 0];
    while (placed < perSet * 2 && guard++ < 9000) {
      const x = -12 + rand() * 24;
      const z = -3.4 + rand() * 9.6;
      // keep a small clearing around the reader so the silhouette stays readable
      if (Math.hypot(x - 4.35, z - 0.85) < 0.9) continue;
      const set = placed % 2;
      const mesh = meshes[set];
      const idx = cursor[set]++;
      if (idx >= perSet) continue;
      const sc = 0.65 + rand() * 0.55;
      e.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
      q.setFromEuler(e);
      p.set(x, heightAt(x, z) - 0.03, z);
      s.set(1, sc, 1);
      m.compose(p, q, s);
      mesh.setMatrixAt(idx, m);
      placed++;
    }
    meshes.forEach((mesh) => (mesh.instanceMatrix.needsUpdate = true));
  }

  // Wildflowers
  {
    const rand = mulberry32(4242);
    const count = 130;
    const flowerGeo = track(new THREE.SphereGeometry(0.05, 6, 4));
    const flowerMat = track(new THREE.MeshBasicMaterial({ color: 0xffffff, fog: true }));
    const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, count);
    const colorsPalette = [0xfbf4e2, 0xe7a26e, 0xf2c879, 0xf5b8a0, 0xfdfaf1].map(
      (c) => new THREE.Color(c),
    );
    const m = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      const x = -11 + rand() * 22;
      const z = -3.2 + rand() * 9.2;
      m.makeTranslation(x, heightAt(x, z) + 0.16 + rand() * 0.12, z);
      flowers.setMatrixAt(i, m);
      flowers.setColorAt(i, colorsPalette[Math.floor(rand() * colorsPalette.length)]);
    }
    flowers.instanceMatrix.needsUpdate = true;
    if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
    scene.add(flowers);
  }

  /* ---------------- Birds ---------------- */

  const birdTexC = document.createElement("canvas");
  birdTexC.width = 64;
  birdTexC.height = 32;
  {
    const ctx = birdTexC.getContext("2d")!;
    ctx.strokeStyle = "rgba(255,250,238,0.95)";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(6, 23);
    ctx.quadraticCurveTo(18, 7, 32, 21);
    ctx.quadraticCurveTo(46, 7, 58, 23);
    ctx.stroke();
  }
  const birdTex = track(new THREE.CanvasTexture(birdTexC));
  birdTex.colorSpace = THREE.SRGBColorSpace;
  const birds = Array.from({ length: 7 }, (_, i) => {
    const mat = track(
      new THREE.SpriteMaterial({ map: birdTex, transparent: true, depthWrite: false, opacity: 0.85, fog: false }),
    );
    const sprite = new THREE.Sprite(mat);
    const scale = 1.1 + (i % 3) * 0.25;
    sprite.scale.set(scale, scale * 0.5, 1);
    sprite.position.set(-20 + i * 5.5, 11 + (i % 4) * 1.3, -34 - (i % 3) * 5);
    scene.add(sprite);
    return { sprite, mat, baseScale: scale, phase: i * 1.37, speed: 0.9 + (i % 3) * 0.18 };
  });

  /* ---------------- Camera framing ---------------- */

  type View = { px: number; py: number; pz: number; tx: number; ty: number; tz: number; fov: number };
  let view: View = { px: 1.1, py: 4.7, pz: 15.8, tx: 1.7, ty: 1.9, tz: -9, fov: 34 };

  const setViewForAspect = (aspect: number) => {
    if (aspect < 0.8) {
      view = { px: 5.2, py: 6.2, pz: 21.5, tx: 4.6, ty: 1.7, tz: -7, fov: 40 };
    } else if (aspect < 1.25) {
      view = { px: 2.0, py: 5.2, pz: 18.5, tx: 1.8, ty: 1.9, tz: -8, fov: 36 };
    } else {
      view = { px: 1.1, py: 4.7, pz: 15.8, tx: 1.7, ty: 1.9, tz: -9, fov: 34 };
    }
  };

  const size = { w: 1, h: 1 };
  let isMobile = false;
  const resize = () => {
    const rect = container.getBoundingClientRect();
    size.w = Math.max(1, rect.width);
    size.h = Math.max(1, rect.height);
    isMobile = size.w < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(size.w, size.h, false);
    const aspect = size.w / size.h;
    camera.aspect = aspect;
    setViewForAspect(aspect);
    camera.updateProjectionMatrix();
  };

  /* ---------------- Interaction ---------------- */

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollP = 0;

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer.tx = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
    pointer.ty = clamp(-((event.clientY / window.innerHeight) * 2 - 1), -1, 1);
  };

  /* ---------------- Animation ---------------- */

  let elapsed = 0;
  let lastTime = performance.now();
  let raf = 0;
  let visible = true;
  let firstFrame = true;
  const TRAIN_SPEED = 1.65;
  const TRAIN_START = -26;
  const TRAIN_END = 27;
  const TRAIN_PAUSE = 3.5;
  const TRAIN_SPAN = TRAIN_END - TRAIN_START;
  const CYCLE = TRAIN_SPAN / TRAIN_SPEED + TRAIN_PAUSE;

  const placeOnTrack = (obj: THREE.Object3D, x: number) => {
    const z = trackZ(x);
    const dzdx = (trackZ(x + 0.6) - trackZ(x - 0.6)) / 1.2;
    obj.position.set(x, trackY(x) + 0.02, z);
    obj.rotation.y = -Math.atan2(dzdx, 1);
    obj.visible = true;
  };

  const updateScene = (dt: number) => {
    elapsed += dt;

    // clouds
    for (const { mesh, spec } of clouds) {
      mesh.position.x += spec.speed * dt;
      if (mesh.position.x > 52) mesh.position.x = -52;
    }

    // train
    const cycleT = elapsed % CYCLE;
    const travel = cycleT * TRAIN_SPEED;
    const trainX = TRAIN_START + Math.min(travel, TRAIN_SPAN);
    const trainVisible = travel <= TRAIN_SPAN;
    for (const car of train) {
      if (!trainVisible) {
        car.obj.visible = false;
        continue;
      }
      placeOnTrack(car.obj, trainX - car.offset);
      car.obj.position.y += Math.sin(elapsed * 7 + car.offset) * 0.008;
    }

    // steam plume
    steamClock += dt;
    if (trainVisible && steamClock > 0.24) {
      steamClock = 0;
      const s = steam[steamCursor % steamCount];
      steamCursor++;
      s.active = true;
      s.age = 0;
      s.life = 1.7 + Math.random() * 0.4;
      const loco = train[0].obj;
      s.sprite.position.set(loco.position.x + 0.6, loco.position.y + 1.72, loco.position.z);
      s.sprite.visible = true;
    }
    for (const s of steam) {
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.life;
      if (t >= 1) {
        s.active = false;
        s.sprite.visible = false;
        continue;
      }
      s.sprite.position.y += dt * 0.62;
      s.sprite.position.x += dt * 0.34;
      const sc = 0.38 + t * 1.35;
      s.sprite.scale.set(sc, sc, 1);
      s.mat.opacity = (1 - t) * 0.82 * smoothstep(0, 0.12, t);
    }

    // farmhouse smoke
    for (const p of smokePuffs) {
      const t = (elapsed * 0.14 + p.offset) % 1;
      p.sprite.position.set(hx - 0.2 + t * 0.9, heightAt(hx, hz) + 3.2 + t * 2.3, hz - 0.3 + t * 0.35);
      const sc = 0.5 + t * 1.5;
      p.sprite.scale.set(sc, sc, 1);
      p.mat.opacity = (1 - t) * 0.34 * smoothstep(0, 0.15, t);
    }

    // birds
    for (const b of birds) {
      b.sprite.position.x += b.speed * dt;
      if (b.sprite.position.x > 40) b.sprite.position.x = -44;
      b.sprite.position.y += Math.sin(elapsed * 1.2 + b.phase) * dt * 0.35;
      const flap = 0.72 + 0.28 * Math.sin(elapsed * 6.5 + b.phase);
      b.sprite.scale.set(b.baseScale, b.baseScale * 0.5 * flap, 1);
    }

    // grass wind
    grassTime.value = elapsed;

    // hero tree sways very slightly
    heroTree.rotation.z = Math.sin(elapsed * 0.9) * 0.012;

    // camera parallax + gentle scroll pull-back
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.2);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.2);
    scrollP += (clamp(window.scrollY / Math.max(1, size.h), 0, 1) - scrollP) * Math.min(1, dt * 4);
    const driftX = Math.sin(elapsed * 0.23) * 0.12;
    const driftY = Math.cos(elapsed * 0.19) * 0.08;

    camera.position.set(
      view.px + pointer.x * 0.42 + driftX,
      view.py + pointer.y * 0.24 + driftY + scrollP * 0.35,
      view.pz + scrollP * 1.1,
    );
    camera.lookAt(
      view.tx + pointer.x * 0.22,
      view.ty + pointer.y * 0.1 - scrollP * 0.25,
      view.tz,
    );

    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      opts.onReady?.();
    }
  };

  const loop = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    updateScene(dt);
    raf = requestAnimationFrame(loop);
  };

  const kick = () => {
    if (raf || !visible || document.hidden) return;
    lastTime = performance.now();
    raf = requestAnimationFrame(loop);
  };

  const onVisibility = () => {
    if (!document.hidden) kick();
  };

  const onContextLost = (event: Event) => {
    event.preventDefault();
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    opts.onError?.();
  };

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (!raf) {
      // keep a crisp static frame while paused
      updateScene(0);
    }
  });
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    },
    { threshold: 0 },
  );

  resize();
  updateScene(0);
  kick();

  resizeObserver.observe(container);
  intersectionObserver.observe(container);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", onContextLost);

  /* ---------------- Cleanup ---------------- */

  return () => {
    if (raf) cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      const material = (mesh as THREE.Mesh & { material?: THREE.Material | THREE.Material[] }).material;
      if (Array.isArray(material)) material.forEach((m) => materials.add(m));
      else if (material) materials.add(material);
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    for (const item of disposables) item.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
