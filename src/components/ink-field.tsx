"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// A slow ink-and-paper field. The cursor is a lamp; scrolling pulls the ink down.
const FRAG = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uScroll;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + 11.7;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 p = uv * 1.5;
  float t = uTime * 0.045;
  vec2 ptr = (uPointer - 0.5) * uRes / uRes.y;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(4.2, -t)));
  vec2 r = vec2(
    fbm(p + 2.4 * q + vec2(1.7, 9.2) + t * 0.6),
    fbm(p + 2.4 * q + vec2(8.3, 2.8) - t * 0.4)
  );
  float f = fbm(p + 2.2 * r + vec2(0.0, uScroll * 1.7));

  float light = exp(-1.9 * length(uv - ptr));
  float lightWide = exp(-0.7 * length(uv - ptr));

  vec3 base = vec3(0.047, 0.043, 0.039);
  vec3 ink1 = vec3(0.115, 0.100, 0.088);
  vec3 ink2 = vec3(0.34, 0.30, 0.25);
  vec3 ember = vec3(1.0, 0.30, 0.11);

  float silk = smoothstep(0.38, 0.82, f);
  float ridge = smoothstep(0.60, 0.76, f) * (1.0 - smoothstep(0.78, 0.94, f));
  float vein = smoothstep(0.012, 0.0, abs(f - 0.62));

  vec3 col = base;
  col = mix(col, ink1, silk * 0.85);
  col += ink2 * ridge * (0.06 + 0.5 * lightWide);
  col += ink2 * pow(silk, 3.0) * light * 0.38;
  col += ember * pow(ridge, 2.0) * (0.04 + 0.6 * lightWide) * 0.55;
  col += ember * light * 0.055;
  col += ink2 * vein * 0.22 * (0.25 + lightWide);

  // Vignette toward the edges, slightly heavier at the bottom.
  col *= 1.0 - 0.52 * smoothstep(0.35, 1.2, length(uv * vec2(0.86, 1.05)));
  col *= 0.72 + 0.28 * smoothstep(-0.85, 0.2, uv.y);

  // Print grain.
  float g = hash(gl_FragCoord.xy + fract(uTime) * 91.0);
  col += (g - 0.5) * 0.035;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function InkField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vert = compile(gl, gl.VERTEX_SHADER, VERT);
    const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uScroll = gl.getUniformLocation(program, "uScroll");
    if (!uRes || !uTime || !uPointer || !uScroll) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = reduceQuery.matches;

    // Default lamp sits above and to the right of the headline.
    const pointer = { x: 0.66, y: 0.56 };
    const target = { x: 0.66, y: 0.56 };
    let time = 0;
    let scroll = 0;
    let visible = true;
    let raf = 0;
    let last = 0;

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      if (reduce) draw();
    };

    const draw = () => {
      gl.uniform1f(uTime, time);
      gl.uniform1f(uScroll, scroll);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      raf = 0;
      if (reduce || !visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      time += dt;

      const heroHeight = canvas.clientHeight || window.innerHeight;
      const scrollTarget = Math.min(1.2, window.scrollY / Math.max(1, heroHeight));
      scroll += (scrollTarget - scroll) * 0.08;
      pointer.x += (target.x - pointer.x) * 0.055;
      pointer.y += (target.y - pointer.y) * 0.055;

      draw();
      raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (raf || reduce || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      target.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      target.y = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height));
    };

    const onReducedChange = () => {
      reduce = reduceQuery.matches;
      if (reduce) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        draw();
      } else {
        kick();
      }
    };

    const onVisibility = () => {
      if (!document.hidden) kick();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) kick();
      },
      { threshold: 0 },
    );

    const resizeObserver = new ResizeObserver(resize);

    resize();
    draw();
    kick();

    resizeObserver.observe(canvas);
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reduceQuery.addEventListener("change", onReducedChange);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceQuery.removeEventListener("change", onReducedChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`block ${className}`} />;
}
