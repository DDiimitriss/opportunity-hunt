"use client";

import { useEffect, useRef } from "react";

const GRID = 40; // dots per side
const ROTATION_IDLE_S = 12; // one full sweep rotation, idle
const ROTATION_ENGAGED_S = 6; // one full sweep rotation, engaged
const ENERGY_EASE_S = 0.6; // ~600ms ease between idle and engaged
const TRAIL = Math.PI / 2; // sweep trailing fade, ~90deg
const PULSE_PERIOD_S = 3;
const PULSE_BAND = 0.018; // fraction of radius the pulse ring lights dots across
const DOT_R = 1.0;
const SWEEP_DOT_R = 1.5;
const PULSE_DOT_R = 1.1;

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

function lerp(a: number, b: number, k: number) {
  return a + (b - a) * k;
}

/**
 * Decorative dot-matrix radar for the Engine Room console. Client canvas —
 * justified the same way as DotWave.tsx: the sweep/pulse/blip effects need
 * per-frame drawing. Purely decorative (aria-hidden), so it stays paused
 * whenever it isn't on screen.
 *
 * Idle vs engaged: "engaged" means the #brief textarea currently has text
 * (checked on every "input" and "focus"). An eased 0..1 "energy" value
 * (reached over ~600ms, no sudden jumps) interpolates the sweep's rotation
 * speed and scales the sweep's alpha, the sonar pulse and the blips'
 * green/label state — idle is the same radar, just quieter, never off.
 * Under prefers-reduced-motion there's no animation loop: energy snaps
 * straight to 0 (dim) or 1 (blips lit) and one static frame is redrawn.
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
    let angle = -Math.PI / 2;
    let energy = 0; // 0 = idle, 1 = engaged; eased toward `engaged` each frame
    let last = 0;
    let raf = 0;
    let visible = true;
    let engaged = false;
    let dotColor = "rgba(26,31,34,0.55)"; // overwritten by readTheme() before first draw
    let ruleColor = "rgba(26,31,34,0.14)";
    let sweepColor = "#1D8FC9";
    let blipColor = "#12A866";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readVar = (name: string, fallback: string) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    };
    const readTheme = () => {
      dotColor = readVar("--radar-dot", dotColor);
      ruleColor = readVar("--rule", ruleColor);
      sweepColor = readVar("--radar-sweep", sweepColor);
      blipColor = readVar("--radar-blip", blipColor);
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
      const sweepAngle = angle;
      const pulseRadius = reduced ? -1 : R * ((t % PULSE_PERIOD_S) / PULSE_PERIOD_S);
      const pulseAlpha = reduced ? 0 : Math.max(0, 1 - (t % PULSE_PERIOD_S) / PULSE_PERIOD_S) * energy;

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

      // dot grid: sweep-brighten (ice blue, fading trail, idle-halved) and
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
          let radius = DOT_R;

          if (!reduced) {
            const ang = Math.atan2(dy, dx);
            const sweepFade = angleDiff(sweepAngle, ang);
            if (sweepFade < TRAIL) {
              color = sweepColor;
              const baseAlpha = 0.4 + (1 - sweepFade / TRAIL) * 0.6;
              alpha = baseAlpha * lerp(0.75, 1, energy); // idle: quieter, not silent
              radius = SWEEP_DOT_R;
            } else if (Math.abs(dist - pulseRadius) < R * PULSE_BAND && pulseAlpha > 0) {
              color = ruleColor;
              alpha = pulseAlpha; // already energy-scaled above; 0 when idle
              radius = PULSE_DOT_R;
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

      // blips: always drawn as a dim dot; the green lit state (dot, ping
      // ring, label) is layered on top at `energy` opacity, so idle fades
      // smoothly to plain dim dots with no green and no labels.
      ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      for (const b of BLIPS) {
        const bx = cx + b.x * R;
        const by = cy + b.y * R;
        const ang = Math.atan2(by - cy, bx - cx);
        const passFrac = reduced ? 0 : angleDiff(sweepAngle, ang) / TRAIL;
        const passing = reduced || passFrac < 0.5;

        ctx.globalAlpha = 0.7;
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(bx, by, 1.6, 0, Math.PI * 2);
        ctx.fill();

        const litAlpha = passing ? energy : 0;
        if (litAlpha > 0.01) {
          ctx.globalAlpha = litAlpha;
          ctx.fillStyle = blipColor;
          ctx.beginPath();
          ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
          ctx.fill();

          if (!reduced) {
            const ringT = Math.min(passFrac / 0.5, 1);
            ctx.globalAlpha = Math.max(0, 1 - ringT) * energy;
            ctx.strokeStyle = blipColor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(bx, by, 3 + ringT * 12, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.globalAlpha = litAlpha;
          ctx.fillStyle = blipColor;
          ctx.fillText(b.label, bx + 6, by);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      const target = engaged ? 1 : 0;
      const ease = Math.min(1, dt / ENERGY_EASE_S);
      energy += (target - energy) * ease;
      const period = lerp(ROTATION_IDLE_S, ROTATION_ENGAGED_S, energy);
      angle += dt * ((Math.PI * 2) / period);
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

    const textarea = document.getElementById("brief") as HTMLTextAreaElement | null;
    const checkEngaged = () => {
      engaged = !!(textarea && textarea.value.trim().length > 0);
      if (reduced) {
        energy = engaged ? 1 : 0;
        draw();
      }
    };
    checkEngaged();
    textarea?.addEventListener("input", checkEngaged);
    textarea?.addEventListener("focus", checkEngaged);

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
      textarea?.removeEventListener("input", checkEngaged);
      textarea?.removeEventListener("focus", checkEngaged);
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
