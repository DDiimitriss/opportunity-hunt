"use client";

import { useEffect, useRef } from "react";

const CELL = 8; // px — fixed grid cell, matches DotWave's density-by-pixel approach
const DOT_PX = 2; // base square dot size — leaves clear gaps within the 8px cell, like DotWave
const SWEEP_DOT_PX = 3; // dots inside the sweep trail
const BLIP_DOT_R = 2.6; // blip contact dot radius (still drawn as a circle, not a grid dot)
const ROTATION_IDLE_S = 12; // one full sweep rotation, idle
const ROTATION_ENGAGED_S = 6; // one full sweep rotation, engaged
const PULSE_PERIOD_IDLE_S = 6;
const PULSE_PERIOD_ENGAGED_S = 3;
const ENERGY_EASE_S = 0.6; // ~600ms ease between energy levels
const SUBMIT_DELAY_MS = 1500; // burst-then-navigate delay after "Start engine" is pressed
const TRAIL_IDLE = Math.PI / 3; // sweep trailing fade, idle: 60deg
const TRAIL_ENGAGED = (100 * Math.PI) / 180; // sweep trailing fade, engaged: 100deg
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

function lerp(a: number, b: number, k: number) {
  return a + (b - a) * k;
}

/**
 * Decorative dot-matrix radar for the Engine Room console. Client canvas —
 * justified the same way as DotWave.tsx: the sweep/pulse/blip effects need
 * per-frame drawing. Purely decorative (aria-hidden), so it stays paused
 * whenever it isn't on screen.
 *
 * Engagement is a three-level "energy" target, eased smoothly (~600ms,
 * no sudden jumps) rather than snapped: idle 0, the #brief textarea
 * holding text 0.35 (a quiet warm-up — checked on every "input" and
 * "focus"), and pressing "Start engine" 1 (full energy, with an
 * immediate pulse "ping" as instant feedback). Energy interpolates the
 * sweep's rotation speed (12s idle -> 6s engaged) and the sonar pulse's
 * period (6s idle -> 3s engaged). On submit the native navigation is
 * deferred ~1.5s so the burst is visible before the page leaves (skipped
 * entirely under prefers-reduced-motion, which submits immediately and
 * has no animation loop at all — one static frame per energy level).
 * Returning to this page with a brief already carried over in the URL
 * starts at energy 1, not 0, since the engine already received it.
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
    let energy = 0; // 0 idle / 0.35 typing / 1 submitted; eased toward `energyTarget` each frame
    let energyTarget = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    let submitting = false; // true once "Start engine" is pressed, until navigation fires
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
      const trail = lerp(TRAIL_IDLE, TRAIL_ENGAGED, energy);
      // Idle keeps a slow pulse (6s) rather than going silent; engaged
      // quickens it to 3s. Period eases with `energy` like rotation does.
      const pulsePeriod = lerp(PULSE_PERIOD_IDLE_S, PULSE_PERIOD_ENGAGED_S, energy);
      const pulseRadius = reduced ? -1 : R * ((t % pulsePeriod) / pulsePeriod);
      const pulseEnvelope = reduced ? 0 : Math.max(0, 1 - (t % pulsePeriod) / pulsePeriod);
      // Pulse ring rides in --radar-sweep, never a dark/--rule ring: capped
      // low at idle (0.35) and brighter engaged (0.7).
      const pulseAlpha = pulseEnvelope * lerp(0.35, 0.7, energy);

      // range rings + crosshair, drawn twice for double the visual weight
      // of a single --rule stroke
      ctx.strokeStyle = ruleColor;
      ctx.lineWidth = 1;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 1; i <= 3; i++) {
          ctx.beginPath();
          ctx.arc(cx, cy, (R * i) / 3, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - R, cy);
        ctx.lineTo(cx + R, cy);
        ctx.moveTo(cx, cy - R);
        ctx.lineTo(cx, cy + R);
        ctx.stroke();
      }

      // dot grid: a fixed-pixel cell (matching DotWave's density-by-pixel
      // approach, not a fixed count) so density stays constant at any
      // canvas size. Square dots via fillRect, same as DotWave. Base dots
      // dim to half alpha at idle; sweep dots brighten in --radar-sweep
      // across a trailing wedge that both narrows (60deg) and quiets
      // (x0.45) at idle, widening to 100deg at full alpha once engaged.
      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      for (let gx = 0; gx <= cols; gx++) {
        const px = gx * CELL;
        const dx = px - cx;
        for (let gy = 0; gy <= rows; gy++) {
          const py = gy * CELL;
          const dy = py - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > R) continue;

          let color = dotColor;
          let alpha = lerp(0.5, 1, energy); // base dots: dimmer idle, full engaged
          let size = DOT_PX;

          if (!reduced) {
            const ang = Math.atan2(dy, dx);
            const sweepFade = angleDiff(sweepAngle, ang);
            if (sweepFade < trail) {
              color = sweepColor;
              const trailAlpha = 0.4 + (1 - sweepFade / trail) * 0.6;
              alpha = trailAlpha * lerp(0.45, 1, energy); // idle: quieter, not silent
              size = SWEEP_DOT_PX;
            } else if (Math.abs(dist - pulseRadius) < R * PULSE_BAND && pulseAlpha > 0) {
              color = sweepColor;
              alpha = pulseAlpha;
              size = DOT_PX;
            }
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;

      // blips: a solid --radar-blip contact dot shows at rest (idle and
      // engaged both); the ping ring and label are layered on top only
      // once engaged and the sweep is passing over it.
      ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      for (const b of BLIPS) {
        const bx = cx + b.x * R;
        const by = cy + b.y * R;
        const ang = Math.atan2(by - cy, bx - cx);
        const passFrac = reduced ? 0 : angleDiff(sweepAngle, ang) / trail;
        const passing = reduced || passFrac < 0.5;

        ctx.globalAlpha = 1;
        ctx.fillStyle = blipColor;
        ctx.beginPath();
        ctx.arc(bx, by, BLIP_DOT_R, 0, Math.PI * 2);
        ctx.fill();

        const litAlpha = passing ? energy : 0;
        if (litAlpha > 0.01) {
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
      const ease = Math.min(1, dt / ENERGY_EASE_S);
      energy += (energyTarget - energy) * ease;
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
      if (submitting) return; // held at full energy until the page navigates away
      const hasText = !!(textarea && textarea.value.trim().length > 0);
      energyTarget = hasText ? 0.35 : 0;
      if (reduced) {
        energy = energyTarget;
        draw();
      }
    };

    // Returning to this page with a brief already carried over in the URL
    // (?brief=... after a submit) starts fully engaged, not at the quiet
    // typing level — the engine already has it.
    const hasTextAtMount = !!(textarea && textarea.value.trim().length > 0);
    energy = hasTextAtMount ? 1 : 0;
    energyTarget = energy;

    textarea?.addEventListener("input", checkEngaged);
    textarea?.addEventListener("focus", checkEngaged);

    const form = textarea?.form ?? null;
    let submitTimeout = 0;
    const handleSubmit = (e: Event) => {
      if (submitting) return;
      e.preventDefault();
      submitting = true;
      energyTarget = 1;
      t = 0; // fire the sonar pulse immediately as a "ping" for the press
      if (reduced) {
        energy = 1;
        draw();
        form?.submit(); // native submit — does not re-fire this listener
      } else {
        startLoop(); // make sure the burst is visible even if somehow paused
        submitTimeout = window.setTimeout(() => form?.submit(), SUBMIT_DELAY_MS);
      }
    };
    form?.addEventListener("submit", handleSubmit);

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
      form?.removeEventListener("submit", handleSubmit);
      if (submitTimeout) window.clearTimeout(submitTimeout);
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
