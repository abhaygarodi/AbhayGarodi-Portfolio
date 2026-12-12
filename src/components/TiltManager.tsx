"use client";

import { useEffect } from "react";

/**
 * One pointer listener for the whole site. Any element with `data-tilt="<max deg>"`
 * (and the `tilt` class for the CSS) leans towards the pointer in 3D, with a soft glare.
 * Mouse only, and off when the user prefers reduced motion.
 */
export default function TiltManager() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let active: HTMLElement | null = null;
    let frame = 0;
    let px = 0;
    let py = 0;

    const reset = (el: HTMLElement) => {
      el.dataset.active = "false";
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    const apply = () => {
      frame = 0;
      const el = active;
      if (!el) return;
      const max = parseFloat(el.dataset.tilt || "5") || 5;
      const r = el.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (px - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (py - r.top) / r.height));
      el.dataset.active = "true";
      el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? (e.target.closest("[data-tilt]") as HTMLElement | null) : null;
      if (active && active !== target) reset(active);
      active = target;
      if (!target) return;
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return null;
}
