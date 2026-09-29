"use client";

import { useEffect, useRef } from "react";

/**
 * Bayer-dither cloud field for the lower hero band.
 *
 * A 4x4 ordered-dither matrix thresholds a computed density field of
 * three undulating sine ridges. The threshold step is what produces
 * clustered dots with irregular holes and ragged edges — a smooth
 * mask cannot do this, which is why earlier SVG attempts read flat.
 *
 * This is the ONE component besides ContactForm that ships client JS.
 * Approved deliberately: the effect requires per-frame drawing.
 * Under prefers-reduced-motion it draws a single static frame and
 * never starts the animation loop.
 */
export default function DotWave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let last = 0;
    let raf = 0;
    let dotColor = "rgba(35,34,32,0.42)"; // overwritten by readDotColor() before first draw

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const readDotColor = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--dot").trim();
      if (v) dotColor = v;
    };

    const bayer = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];

    const bands = [
      { y: 0.42, amp: 0.085, drift: 0.055, f: 4.3, thick: 0.3, weight: 0.75 },
      { y: 0.6, amp: 0.06, drift: 0.03, f: 7.1, thick: 0.36, weight: 1.0 },
      { y: 0.8, amp: 0.04, drift: 0.017, f: 11.6, thick: 0.3, weight: 0.85 },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw();
    };

    const draw = () => {
      if (!w || !h) return;
      const cell = 4;
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      ctx.fillStyle = dotColor;
      for (let cx = 0; cx < cols; cx++) {
        const u = cx / cols;
        for (let cy = 0; cy < rows; cy++) {
          const v = cy / rows;
          let d = 0;
          for (let i = 0; i < bands.length; i++) {
            const b = bands[i];
            const p = u + t * b.drift;
            const top =
              b.y -
              b.amp *
                (Math.sin(p * b.f * 6.2831 + i * 1.7) * 0.6 +
                  Math.sin(p * b.f * 2.1 * 6.2831 + i * 3.1 + t * 0.25) * 0.4);
            if (v < top) continue;
            const k = (v - top) / b.thick;
            if (k > 1) continue;
            d +=
              b.weight *
              Math.pow(1 - k, 0.55) *
              (0.6 + 0.4 * Math.sin(p * 9.3 + i * 2.2));
          }
          d = Math.min(Math.max(d, 0), 0.92);
          if (d * 16 > bayer[cy % 4][cx % 4]) {
            ctx.fillRect(cx * cell, cy * cell, 2, 2);
          }
        }
      }
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      draw();
      raf = requestAnimationFrame(tick);
    };

    readDotColor();
    resize();
    window.addEventListener("resize", resize);
    if (!reduced) raf = requestAnimationFrame(tick);

    // Theme can change without a reload: an explicit data-theme pick
    // (MutationObserver) or the OS switching light/dark while on Auto
    // (matchMedia). Either way, re-read --dot and, if the animation loop
    // isn't running (reduced motion), redraw the single static frame.
    const onThemeChange = () => {
      readDotColor();
      if (reduced) draw();
    };
    const themeObserver = new MutationObserver(onThemeChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    colorSchemeQuery.addEventListener("change", onThemeChange);

    return () => {
      window.removeEventListener("resize", resize);
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", onThemeChange);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 block h-[62%] w-full"
    />
  );
}
