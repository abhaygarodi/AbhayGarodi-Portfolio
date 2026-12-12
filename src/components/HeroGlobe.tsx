"use client";

import { useEffect, useRef } from "react";

/*
 * Interactive 3D globe drawn on a 2D canvas (no 3D library needed).
 * Dots form the sphere; the core stack sits on it as labelled nodes, and
 * pulses travel along arcs between them like requests between services.
 * Drag to spin. Pauses off-screen; stays still with reduced motion.
 */

type V3 = [number, number, number];

const NODES: { label: string; lat: number; lon: number }[] = [
  { label: "Spring Boot", lat: 17, lon: -70 }, // 0
  { label: "Java", lat: 51, lon: -19 }, // 1
  { label: "Go", lat: 50, lon: -109 }, // 2
  { label: "FastAPI", lat: -13, lon: 50 }, // 3
  { label: "Python", lat: -54, lon: 58 }, // 4
  { label: "PostgreSQL", lat: 20, lon: 15 }, // 5
  { label: "MySQL", lat: -20, lon: -16 }, // 6
  { label: "Redis", lat: -20, lon: -111 }, // 7
  { label: "React Native", lat: 10, lon: -156 }, // 8
  { label: "Next.js", lat: 31, lon: 82 }, // 9
  { label: "AWS", lat: 6, lon: 145 }, // 10
  { label: "Docker", lat: 41, lon: 155 }, // 11
  { label: "Kubernetes", lat: -33, lon: 155 }, // 12
];

// Links between services: clients -> APIs -> data stores -> containers -> cloud.
// Positions were chosen so the front-facing labels don't collide while it spins.
const EDGES: [number, number][] = [
  [1, 0], // Java - Spring Boot
  [8, 0], // React Native - Spring Boot
  [9, 0], // Next.js - Spring Boot
  [0, 5], // Spring Boot - PostgreSQL
  [0, 6], // Spring Boot - MySQL
  [0, 7], // Spring Boot - Redis
  [2, 7], // Go - Redis
  [2, 5], // Go - PostgreSQL
  [4, 3], // Python - FastAPI
  [3, 5], // FastAPI - PostgreSQL
  [9, 3], // Next.js - FastAPI
  [11, 2], // Docker - Go
  [11, 3], // Docker - FastAPI
  [11, 12], // Docker - Kubernetes
  [12, 10], // Kubernetes - AWS
  [10, 2], // AWS - Go
];

const TAU = Math.PI * 2;
const SEG = 40; // points per arc
const PERSP = 4; // perspective strength (higher = flatter)
const BASE_TILT = 0.38; // look slightly down on the globe
const AUTO_SPIN = 0.16; // radians per second

const toVec = (lat: number, lon: number): V3 => {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

function slerp(a: V3, b: V3, t: number): V3 {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const om = Math.acos(dot);
  if (om < 1e-4) return a;
  const s = Math.sin(om);
  const k1 = Math.sin((1 - t) * om) / s;
  const k2 = Math.sin(t * om) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

function buildArc(a: V3, b: V3): V3[] {
  const om = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  const height = 0.03 + 0.15 * (om / Math.PI);
  const pts: V3[] = [];
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG;
    const p = slerp(a, b, t);
    const lift = 1 + height * Math.sin(Math.PI * t);
    pts.push([p[0] * lift, p[1] * lift, p[2] * lift]);
  }
  return pts;
}

function fibonacciSphere(n: number): Float32Array {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    out[i * 3] = Math.cos(th) * r;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = Math.sin(th) * r;
  }
  return out;
}

type RGB = [number, number, number];
const readRGB = (name: string): RGB => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  return parts.length === 3 && parts.every((n) => !Number.isNaN(n)) ? (parts as RGB) : [128, 128, 128];
};
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

export default function HeroGlobe({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const nodeVecs = NODES.map((n) => toVec(n.lat, n.lon));
    const arcs = EDGES.map(([a, b]) => buildArc(nodeVecs[a], nodeVecs[b]));
    const arcSpeed = EDGES.map((_, i) => 0.22 + ((i * 37) % 10) / 40);
    const arcOffset = EDGES.map((_, i) => (i * 0.37) % 1);

    let points = fibonacciSphere(1000);
    let width = 0;
    let height = 0;
    let radius = 0;
    let colors = { ink: readRGB("--ink"), accent: readRGB("--accent"), panel: readRGB("--panel"), line: readRGB("--line-strong") };
    let font = "500 11px monospace";

    // Rotation state
    let yaw = -0.35;
    let tilt = BASE_TILT;
    let hoverYaw = 0;
    let targetHoverYaw = 0;
    let targetTilt = BASE_TILT;
    let dragVel = 0;
    let dragging = false;
    let lastX = 0;
    let last = performance.now();
    let elapsed = 0;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(width, height) * 0.36;
      const n = width < 420 ? 650 : 1000;
      if (points.length !== n * 3) points = fibonacciSphere(n);
      font = `600 ${width < 420 ? 10 : 11}px ${getComputedStyle(canvas).fontFamily}`;
    };

    const draw = () => {
      const cx = width / 2;
      const cy = height / 2;
      const yawT = yaw + hoverYaw;
      const cY = Math.cos(yawT);
      const sY = Math.sin(yawT);
      const cX = Math.cos(tilt);
      const sX = Math.sin(tilt);

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cY + z * sY;
        const z1 = -x * sY + z * cY;
        const y2 = y * cX - z1 * sX;
        const z2 = y * sX + z1 * cX;
        const p = PERSP / (PERSP - z2);
        return { x: cx + x1 * radius * p, y: cy - y2 * radius * p, z: z2, p };
      };

      ctx.clearRect(0, 0, width, height);

      // Atmosphere glow and outline
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.75, cx, cy, radius * 1.45);
      glow.addColorStop(0, rgba(colors.accent, 0.1));
      glow.addColorStop(1, rgba(colors.accent, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
      ctx.beginPath();
      // With perspective the silhouette sits ~3.5% outside the base radius
      ctx.arc(cx, cy, radius * 1.035, 0, TAU);
      ctx.strokeStyle = rgba(colors.line, 0.5);
      ctx.lineWidth = 1;
      ctx.stroke();

      // Sphere dots, batched into depth buckets
      const BUCKETS = 8;
      const paths = Array.from({ length: BUCKETS }, () => new Path2D());
      const dotScale = width < 420 ? 0.85 : 1;
      for (let i = 0; i < points.length; i += 3) {
        const q = project(points[i], points[i + 1], points[i + 2]);
        const d = (q.z + 1) / 2;
        const b = Math.min(BUCKETS - 1, Math.floor(d * BUCKETS));
        const r = (0.5 + d * 0.9) * dotScale;
        paths[b].moveTo(q.x + r, q.y);
        paths[b].arc(q.x, q.y, r, 0, TAU);
      }
      for (let b = 0; b < BUCKETS; b++) {
        const d = (b + 0.5) / BUCKETS;
        ctx.fillStyle = rgba(colors.ink, 0.04 + 0.5 * Math.pow(d, 1.7));
        ctx.fill(paths[b]);
      }

      // Arcs between services
      ctx.lineWidth = 1.2;
      const projectedArcs = arcs.map((arc) => arc.map((v) => project(v[0], v[1], v[2])));
      for (const pts of projectedArcs) {
        for (let i = 0; i < SEG; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const d = ((a.z + b.z) / 2 + 1) / 2;
          ctx.strokeStyle = rgba(colors.accent, 0.06 + 0.5 * Math.pow(d, 1.6));
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Pulses ("requests") travelling along arcs
      if (!reduced) {
        projectedArcs.forEach((pts, e) => {
          const head = (elapsed * arcSpeed[e] + arcOffset[e]) % 1;
          for (let k = 0; k < 7; k++) {
            const t = head - k * 0.018;
            if (t < 0) break;
            const f = t * SEG;
            const i = Math.min(SEG - 1, Math.floor(f));
            const u = f - i;
            const a = pts[i];
            const b = pts[i + 1];
            const x = a.x + (b.x - a.x) * u;
            const y = a.y + (b.y - a.y) * u;
            const d = ((a.z + 1) / 2) * (1 - k / 7);
            ctx.fillStyle = rgba(colors.accent, Math.max(0, 0.15 + 0.85 * Math.pow(d, 1.3)));
            ctx.beginPath();
            ctx.arc(x, y, (k === 0 ? 2.4 : 1.6) * a.p, 0, TAU);
            ctx.fill();
          }
        });
      }

      // Nodes and labels, back to front
      const nodes = nodeVecs
        .map((v, i) => ({ ...project(v[0], v[1], v[2]), i }))
        .sort((a, b) => a.z - b.z);
      ctx.font = font;
      ctx.textBaseline = "middle";
      for (const n of nodes) {
        const d = (n.z + 1) / 2;
        const pulse = reduced ? 0.5 : (elapsed / 1.8 + n.i * 0.13) % 1;
        // ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, (4 + 7 * pulse) * n.p, 0, TAU);
        ctx.strokeStyle = rgba(colors.accent, (1 - pulse) * 0.45 * d);
        ctx.lineWidth = 1;
        ctx.stroke();
        // core
        ctx.beginPath();
        ctx.arc(n.x, n.y, 3.2 * n.p, 0, TAU);
        ctx.fillStyle = rgba(colors.accent, 0.2 + 0.8 * d);
        ctx.fill();

        // label (front half only)
        const la = Math.min(1, Math.max(0, (n.z + 0.05) / 0.35));
        if (la <= 0) continue;
        const text = NODES[n.i].label;
        const tw = ctx.measureText(text).width;
        const padX = 7;
        const h = 20;
        const leftSide = n.x > cx + radius * 0.35;
        const bx = leftSide ? n.x - 12 - tw - padX * 2 : n.x + 12;
        const by = n.y - h / 2 - 8;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") ctx.roundRect(bx, by, tw + padX * 2, h, 6);
        else ctx.rect(bx, by, tw + padX * 2, h);
        ctx.fillStyle = rgba(colors.panel, 0.88 * la);
        ctx.fill();
        ctx.strokeStyle = rgba(colors.line, 0.9 * la);
        ctx.stroke();
        ctx.fillStyle = rgba(colors.ink, 0.92 * la);
        ctx.fillText(text, bx + padX, by + h / 2 + 0.5);
      }
    };

    // ── Loop & visibility ──
    let raf = 0;
    let onScreen = true;
    const running = () => !reduced && onScreen && !document.hidden;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      if (!dragging) {
        yaw += AUTO_SPIN * dt + dragVel;
        dragVel *= 0.94;
      }
      hoverYaw += (targetHoverYaw - hoverYaw) * 0.05;
      tilt += (targetTilt - tilt) * 0.05;
      draw();
      raf = running() ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!raf && running()) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    // ── Input ──
    const onWindowMove = (e: PointerEvent) => {
      if (dragging || !finePointer) return;
      const rect = canvas.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const my = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetHoverYaw = Math.max(-1, Math.min(1, mx)) * 0.35;
      targetTilt = BASE_TILT + Math.max(-1, Math.min(1, my)) * 0.22;
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      dragVel = 0;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      dragVel = dx * 0.006;
      yaw += dragVel;
      if (!running()) draw();
    };
    const onUp = () => {
      dragging = false;
    };

    // ── Theme changes ──
    const refreshColors = () => {
      colors = { ink: readRGB("--ink"), accent: readRGB("--accent"), panel: readRGB("--panel"), line: readRGB("--line-strong") };
      if (!running()) draw();
    };
    const themeObserver = new MutationObserver(refreshColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      start();
    });
    io.observe(wrap);

    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    resize();
    draw();
    start();

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onWindowMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative ${className}`}
      role="img"
      aria-label={`3D globe of my core stack: ${NODES.map((n) => n.label).join(", ")}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full font-sans cursor-grab active:cursor-grabbing touch-pan-y" />
    </div>
  );
}
