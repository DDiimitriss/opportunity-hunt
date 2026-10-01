"use client";

import { useEffect, useRef } from "react";

const ICE_BLUE = "#6CC8F0";
const GREEN = "#3DD68C";
const GRID = 22; // dots per side
const ROTATION_S = 6; // one full sweep rotation
const TRAIL = Math.PI / 2; // sweep trailing fade, ~90deg
const PULSE_PERIOD_S = 3;
const PULSE_BAND = 0.018; // fraction of radius the pulse ring lights dots across

// Fixed, pseudo-random blip positions (normalized -1..1 within the circle,
// kept away from dead centre and the very edge) and their labels.
const BLIPS = [
  { x: -0.42, y: -0.3, label: "SOURCE" },
  { x: 0.38, y: -0.52, label: "LEAD" },
  { x: 0.55, y: 0.22, label: "MATCH" },
  { x: -0.18, y: 0.48, label: "CHECKED" },
  { x: 0.08, y: -0.1, label: "SOURCE" },
] as const;

function angleDiff(a: number, b: number) {
  let d = (a - b) % (Math.PI * 2);
  if (d < 0) d += Math.PI * 2;
  return d;
}

/**
 * Decorative dot-matrix radar for the Engine Room console. Client canvas —
 * justified the same way as DotWave.tsx: the sweep/pulse/blip effects need
 * per-frame drawing. Purely decorative (aria-hidden), so it stays paused
 * whenever it isn't on screen and reduces to one static, already-lit frame
 * under prefers-reduced-motion.
 */
export default function DotRadar() {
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
    let visible = true;
    let dotColor = "rgba(26,31,34,0.35)"; // overwritten by readTheme() before first draw
    let ruleColor = "rgba(26,31,34,0.14)";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readVar = (name: string, fallback: string) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    };
    const readTheme = () => {
      dotColor = readVar("--dot", dotColor);
      ruleColor = readVar("--rule", ruleColor);
    };

    const resize = () => {
      const rect = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) / 2 - 6;
      const sweepAngle = -Math.PI / 2 + t * ((Math.PI * 2) / ROTATION_S);
      const pulseRadius = reduced ? -1 : R * ((t % PULSE_PERIOD_S) / PULSE_PERIOD_S);
      const pulseAlpha = reduced ? 0 : Math.max(0, 1 - (t % PULSE_PERIOD_S) / PULSE_PERIOD_S);

      // range rings
      ctx.strokeStyle = ruleColor;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (R * i) / 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // crosshair
      ctx.beginPath();
      ctx.moveTo(cx - R, cy);
      ctx.lineTo(cx + R, cy);
      ctx.moveTo(cx, cy - R);
      ctx.lineTo(cx, cy + R);
      ctx.stroke();

      // dot grid: sweep-brighten (ice blue, fading trail) and
      // pulse-brighten (a ring of these same dots lighting as it expands)
      const cell = (R * 2) / GRID;
      for (let gx = 0; gx <= GRID; gx++) {
        for (let gy = 0; gy <= GRID; gy++) {
          const px = cx - R + gx * cell;
          const py = cy - R + gy * cell;
          const dx = px - cx;
          const dy = py - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > R) continue;

          let color = dotColor;
          let alpha = 1;
          let radius = 1.1;

          if (!reduced) {
            const ang = Math.atan2(dy, dx);
            const sweepFade = angleDiff(sweepAngle, ang);
            if (sweepFade < TRAIL) {
              color = ICE_BLUE;
              alpha = 0.25 + (1 - sweepFade / TRAIL) * 0.75;
              radius = 1.6;
            } else if (Math.abs(dist - pulseRadius) < R * PULSE_BAND && pulseAlpha > 0) {
              color = ruleColor;
              alpha = pulseAlpha;
              radius = 1.5;
            }
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // blips
      ctx.font = "9px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      for (const b of BLIPS) {
        const bx = cx + b.x * R;
        const by = cy + b.y * R;
        const ang = Math.atan2(by - cy, bx - cx);
        const passFrac = reduced ? 0 : angleDiff(sweepAngle, ang) / TRAIL;
        const lit = reduced || passFrac < 0.5;

        if (lit) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = GREEN;
          ctx.beginPath();
          ctx.arc(bx, by, 2.6, 0, Math.PI * 2);
          ctx.fill();

          if (!reduced) {
            const ringT = Math.min(passFrac / 0.5, 1);
            ctx.globalAlpha = Math.max(0, 1 - ringT);
            ctx.strokeStyle = GREEN;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(bx, by, 3 + ringT * 12, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.globalAlpha = 1;
          ctx.fillStyle = GREEN;
          ctx.fillText(b.label, bx + 6, by);
        } else {
          ctx.globalAlpha = 0.7;
          ctx.fillStyle = dotColor;
          ctx.beginPath();
          ctx.arc(bx, by, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      draw();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduced || raf) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    readTheme();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(cv);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
      else stopLoop();
    });
    intersectionObserver.observe(cv);

    if (!reduced && visible) startLoop();

    // Theme can change without a reload: an explicit data-theme pick
    // (MutationObserver) or the OS switching light/dark while on Auto
    // (matchMedia). Either way, re-read the tokens and, if the animation
    // loop isn't running (reduced motion, or offscreen), redraw the frame.
    const onThemeChange = () => {
      readTheme();
      if (!raf) draw();
    };
    const themeObserver = new MutationObserver(onThemeChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    colorSchemeQuery.addEventListener("change", onThemeChange);

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", onThemeChange);
      stopLoop();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none block aspect-square w-full"
    />
  );
}
