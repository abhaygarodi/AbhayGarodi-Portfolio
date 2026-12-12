"use client";

import { useEffect, useRef } from "react";

/*
 * Site-wide 3D backdrop, drawn on one fixed 2D canvas (no 3D library).
 *
 * - Gold particles sit at different depths. Scrolling moves the camera down the
 *   page, so near particles pass faster than far ones (real perspective parallax).
 *   Fast scrolling stretches them into short streaks.
 * - Nearby particles are joined into faint constellations.
 * - Wireframe solids are anchored at points down the page and spin as you scroll.
 * - The mouse turns the camera a few degrees.
 *
 * Pauses when the tab is hidden; draws one still frame with reduced motion.
 */

type V3 = [number, number, number];
type RGB = [number, number, number];
type Mesh = { v: V3[]; e: [number, number][] };

const FOCAL = 900; // px; larger = flatter perspective
const PIVOT_Z = 520; // the camera turns around this depth
const FIELD_DEPTH = 1500;
const LINK_DIST = 170; // world units for constellation lines

/* ── Meshes ── */

function edgesByShortest(v: V3[]): [number, number][] {
  let min = Infinity;
  const d = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) min = Math.min(min, d(v[i], v[j]));
  const e: [number, number][] = [];
  for (let i = 0; i < v.length; i++)
    for (let j = i + 1; j < v.length; j++) if (Math.abs(d(v[i], v[j]) - min) < 1e-3) e.push([i, j]);
  return e;
}

const normalize = (p: V3): V3 => {
  const l = Math.hypot(p[0], p[1], p[2]);
  return [p[0] / l, p[1] / l, p[2] / l];
};

function icosahedron(): Mesh {
  const t = (1 + Math.sqrt(5)) / 2;
  const v = (
    [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ] as V3[]
  ).map(normalize);
  return { v, e: edgesByShortest(v) };
}

function octahedron(): Mesh {
  const v: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  return { v, e: edgesByShortest(v) };
}

function torus(R = 0.78, r = 0.3, U = 22, V = 9): Mesh {
  const v: V3[] = [];
  const e: [number, number][] = [];
  for (let i = 0; i < U; i++) {
    const u = (i / U) * Math.PI * 2;
    for (let j = 0; j < V; j++) {
      const w = (j / V) * Math.PI * 2;
      v.push([(R + r * Math.cos(w)) * Math.cos(u), r * Math.sin(w), (R + r * Math.cos(w)) * Math.sin(u)]);
      const a = i * V + j;
      e.push([a, ((i + 1) % U) * V + j]); // around the ring
      e.push([a, i * V + ((j + 1) % V)]); // around the tube
    }
  }
  return { v, e };
}

function cube(): Mesh {
  const v: V3[] = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push([x * 0.62, y * 0.62, z * 0.62]);
  return { v, e: edgesByShortest(v) };
}

/*
 * Where the solids sit. fx: horizontal position as a fraction of half the
 * viewport (negative = left). at: page position, either in viewport heights
 * from the top (unit "vh") or as a fraction of the document height ("doc").
 */
const SOLIDS: { mesh: () => Mesh; size: number; fx: number; at: number; unit: "vh" | "doc"; z: number; spin: number }[] = [
  { mesh: icosahedron, size: 180, fx: 1.0, at: 0.16, unit: "vh", z: 620, spin: 1 },
  { mesh: torus, size: 190, fx: -1.12, at: 0.34, unit: "doc", z: 560, spin: -0.8 },
  { mesh: octahedron, size: 150, fx: 1.1, at: 0.58, unit: "doc", z: 480, spin: 1.2 },
  { mesh: cube, size: 160, fx: -1.1, at: 0.82, unit: "doc", z: 600, spin: -1 },
];

/* ── Helpers ── */

function readRGB(name: string, fallback: RGB): RGB {
  const parts = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number);
  return parts.length === 3 && parts.every((n) => Number.isFinite(n)) ? [parts[0], parts[1], parts[2]] : fallback;
}

const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;

// Seeded random so the scene looks the same on every visit
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const wrap = (v: number, range: number) => ((((v + range / 2) % range) + range) % range) - range / 2;

type Particle = { x: number; y: number; z: number; phase: number; gold: boolean };

export default function Scene3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const meshes = SOLIDS.map((s) => s.mesh());

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let accent = readRGB("--accent", [212, 175, 106]);
    let ink = readRGB("--ink", [242, 239, 233]);
    let strength = 1; // dimmer in light mode

    // Camera state
    let yaw = 0;
    let pitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let scrollVel = 0;
    let lastScroll = window.scrollY;
    let time = 0;
    let last = performance.now();
    let raf = 0;

    const readTheme = () => {
      accent = readRGB("--accent", accent);
      ink = readRGB("--ink", ink);
      strength = document.documentElement.classList.contains("dark") ? 1 : 0.75;
    };

    const scaleAt = (z: number) => FOCAL / (FOCAL + z);

    const seedParticles = () => {
      const rand = mulberry32(7);
      const count = Math.round(Math.min(190, Math.max(70, (width * height) / 8000)) * (finePointer ? 1 : 0.7));
      particles = Array.from({ length: count }, () => {
        const z = -60 + rand() * FIELD_DEPTH;
        const s = scaleAt(z);
        return {
          z,
          x: (rand() * 2 - 1) * (width * 0.62) / s,
          y: rand() * ((height * 1.3) / s),
          phase: rand() * Math.PI * 2,
          gold: rand() < 0.72,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    // World point (y relative to the viewport centre) -> screen, with camera turn
    const project = (x: number, y: number, z: number) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const zc = z - PIVOT_Z;
      const x1 = x * cy + zc * sy;
      const z1 = -x * sy + zc * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp + PIVOT_Z;
      const s = scaleAt(z2);
      return { x: width / 2 + x1 * s, y: height / 2 + y2 * s, z: z2, s };
    };

    const draw = () => {
      const scrollY = window.scrollY;
      const docH = document.documentElement.scrollHeight;
      ctx.clearRect(0, 0, width, height);

      /* Particles */
      const pts: { x: number; y: number; s: number; wx: number; wy: number; wz: number; gold: boolean }[] = [];
      for (const p of particles) {
        const s0 = scaleAt(p.z);
        const range = (height * 1.3) / s0;
        const wy = wrap(p.y - scrollY - height / 2, range);
        const wx = p.x + Math.sin(time * 0.18 + p.phase) * 10;
        const wyd = wy + Math.cos(time * 0.15 + p.phase) * 10;
        const q = project(wx, wyd, p.z);
        if (q.s <= 0 || q.x < -40 || q.x > width + 40 || q.y < -60 || q.y > height + 60) continue;
        pts.push({ x: q.x, y: q.y, s: q.s, wx, wy: wyd, wz: p.z, gold: p.gold });
      }

      // Constellation lines between near neighbours (3D distance)
      ctx.lineWidth = 0.6;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        if (a.s < 0.5) continue;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          if (b.s < 0.5) continue;
          const d = Math.hypot(a.wx - b.wx, a.wy - b.wy, a.wz - b.wz);
          if (d > LINK_DIST) continue;
          ctx.strokeStyle = rgba(accent, (1 - d / LINK_DIST) * 0.2 * Math.min(a.s, b.s) * strength);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Dots, stretched into streaks while scrolling fast
      ctx.lineCap = "round";
      for (const p of pts) {
        const r = 0.45 + 1.7 * p.s * p.s;
        const alpha = (0.12 + 0.6 * p.s * p.s) * strength;
        const col = p.gold ? accent : ink;
        const streak = Math.max(-70, Math.min(70, -scrollVel * 0.9 * p.s));
        if (Math.abs(streak) > 2) {
          ctx.strokeStyle = rgba(col, alpha);
          ctx.lineWidth = r * 1.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y - streak);
          ctx.stroke();
        } else {
          ctx.fillStyle = rgba(col, alpha);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      /* Wireframe solids */
      SOLIDS.forEach((solid, k) => {
        const mesh = meshes[k];
        const anchor = solid.unit === "vh" ? solid.at * height : solid.at * docH;
        const s0 = scaleAt(solid.z);
        const cx = (solid.fx * width) / 2 / s0;
        const cy = anchor - scrollY - height / 2;
        // Skip when well off screen
        if (Math.abs(cy * s0) > height * 0.5 + solid.size * 1.6) return;

        const ry = time * 0.12 * solid.spin + scrollY * 0.0014 * solid.spin + k;
        const rx = time * 0.08 + scrollY * 0.0009 + k * 0.7;
        const cY = Math.cos(ry);
        const sY = Math.sin(ry);
        const cX = Math.cos(rx);
        const sX = Math.sin(rx);

        const proj = mesh.v.map(([x, y, z]) => {
          const x1 = x * cY + z * sY;
          const z1 = -x * sY + z * cY;
          const y2 = y * cX - z1 * sX;
          const z2 = y * sX + z1 * cX;
          return { ...project(cx + x1 * solid.size, cy + y2 * solid.size, solid.z + z2 * solid.size), depth: z2 };
        });

        ctx.lineWidth = 1;
        for (const [a, b] of mesh.e) {
          const pa = proj[a];
          const pb = proj[b];
          const front = 1 - ((pa.depth + pb.depth) / 2 + 1) / 2; // 1 = nearest edge
          ctx.strokeStyle = rgba(accent, (0.04 + 0.24 * front) * strength);
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        }
        for (const p of proj) {
          const front = 1 - (p.depth + 1) / 2;
          ctx.fillStyle = rgba(accent, (0.08 + 0.4 * front) * strength);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1 + 1.2 * front, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      const y = window.scrollY;
      scrollVel += (y - lastScroll - scrollVel) * 0.25;
      lastScroll = y;
      yaw += (targetYaw - yaw) * 0.05;
      pitch += (targetPitch - pitch) * 0.05;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduced || document.hidden) return;
      last = performance.now();
      lastScroll = window.scrollY;
      raf = requestAnimationFrame(tick);
    };

    const onPointer = (e: PointerEvent) => {
      targetYaw = (e.clientX / window.innerWidth - 0.5) * 0.14;
      targetPitch = (e.clientY / window.innerHeight - 0.5) * -0.09;
    };

    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (reduced) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);

    document.addEventListener("visibilitychange", start);
    if (finePointer && !reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    readTheme();
    resize();
    draw();
    start();

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full lg:left-64 lg:w-[calc(100%-16rem)]"
    />
  );
}
