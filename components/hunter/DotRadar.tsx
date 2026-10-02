"use client";

import { useEffect, useRef, useState } from "react";
import { CornerBrackets } from "./EngineConstruction";

const CELL = 8; // px — fixed grid cell, matches DotWave's density-by-pixel approach
const DOT_PX = 2; // base square dot size at the centre (falls off toward the edge)
const SWEEP_DOT_PX = 3; // dots inside the sweep trail
const BLIP_DOT_R = 2.6; // blip contact dot radius (drawn as a circle, not a grid dot)
const ROTATION_IDLE_S = 12; // one full sweep rotation, idle
const ROTATION_ENGAGED_S = 6; // one full sweep rotation, engaged
const PULSE_PERIOD_IDLE_S = 6;
const PULSE_PERIOD_ENGAGED_S = 3;
const ENERGY_EASE_S = 0.6; // ~600ms ease between energy levels
const SUBMIT_DELAY_MS = 1500; // burst-then-navigate delay after "Start engine" is pressed
const TRAIL = (35 * Math.PI) / 180; // fixed ~35deg sweep wedge
const PULSE_BAND = 0.018; // fraction of radius the pulse ring lights dots across
const FLARE_DECAY_S = 2; // a blip stays flared for ~2s after the sweep passes it
const REDUCED_ANGLE = -Math.PI / 2 + Math.PI / 4; // reduced-motion: fixed at bearing 045

type BlipKind = "plain" | "verified" | "pending" | "excluded";

// Fixed, pseudo-random blip positions (normalized -1..1 within the circle,
// kept away from dead centre and the very edge). Three carry a callout;
// the rest are plain unlabeled contacts.
const BLIPS: { x: number; y: number; kind: BlipKind; label?: string }[] = [
  { x: -0.42, y: -0.3, kind: "plain" },
  { x: 0.38, y: -0.52, kind: "plain" },
  { x: 0.55, y: 0.22, kind: "verified", label: "VERIFIED" },
  { x: -0.18, y: 0.48, kind: "pending", label: "PENDING" },
  { x: 0.08, y: -0.1, kind: "plain" },
  { x: -0.52, y: 0.1, kind: "excluded", label: "EXCLUDED" },
  { x: 0.22, y: 0.56, kind: "plain" },
];

const CALLOUT_BLIPS = BLIPS.map((b, i) => ({ ...b, i })).filter((b) => b.label);

function angleDiff(a: number, b: number) {
  let d = (a - b) % (Math.PI * 2);
  if (d < 0) d += Math.PI * 2;
  return d;
}

function lerp(a: number, b: number, k: number) {
  return a + (b - a) * k;
}

type Pt = { x: number; y: number };
type Overlay = {
  compass: (Pt & { text: string })[];
  ranges: (Pt & { text: string })[];
  callouts: (Pt & { lx: number; ly: number; label: string; colorVar: string; hollow: boolean })[];
};

const CALLOUT_COLOR_VAR: Record<string, string> = {
  verified: "--radar-label-verified",
  pending: "--radar-label-pending",
  excluded: "--mute",
};

/**
 * Decorative dot-matrix radar for the Engine Room console. Client canvas —
 * justified the same way as DotWave.tsx: the sweep/pulse/blip effects need
 * per-frame drawing. Purely decorative (aria-hidden), so it stays paused
 * whenever it isn't on screen or the tab is hidden.
 *
 * Engagement is a three-level "energy" target, eased smoothly (~600ms,
 * no sudden jumps) rather than snapped: idle 0, the #brief textarea
 * holding text 0.35 (a quiet warm-up — checked on every "input" and
 * "focus"), and pressing "Start engine" 1 (full energy, with an
 * immediate pulse "ping" and every blip flaring at once as instant
 * feedback). Energy interpolates the sweep's rotation speed (12s idle ->
 * 6s engaged) and the sonar pulse's period (6s idle -> 3s engaged); the
 * sweep wedge itself stays a fixed ~35deg at every energy level. On
 * submit the native navigation is deferred ~1.5s so the burst is visible
 * before the page leaves (skipped entirely under prefers-reduced-motion,
 * which submits immediately and has no animation loop at all — one
 * static frame, sweep fixed at bearing 045, blips/callouts at mid
 * brightness). Returning to this page with a brief already carried over
 * in the URL starts at energy 1, not 0, since the engine already
 * received it.
 *
 * The bearing ring's four compass labels, the three range-ring labels and
 * the three blip callouts are an HTML overlay (not canvas text) for crisp
 * mono type — positions are plain React state (recomputed on resize, a
 * rare event); callout OPACITY is driven every frame directly via refs,
 * bypassing React, so a blip flaring never triggers a re-render.
 */
export default function DotRadar() {
  const ref = useRef<HTMLCanvasElement>(null);
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [overlay, setOverlay] = useState<Overlay>({ compass: [], ranges: [], callouts: [] });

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
    let onScreen = true;
    let tabVisible = typeof document !== "undefined" ? !document.hidden : true;
    let submitting = false; // true once "Start engine" is pressed, until navigation fires
    let dotColor = "rgba(26,31,34,0.55)"; // overwritten by readTheme() before first draw
    let ruleColor = "rgba(26,31,34,0.14)";
    let deepColor = "#1a1f22";
    let sweepColor = "#1D8FC9";
    let blipColor = "#12A866";
    let muteColor = "#5b6468";
    let verifiedColor = "#0b6b40";
    let pendingColor = "#156090";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const blipState = BLIPS.map(() => ({ lastSweptAt: -Infinity }));

    const readVar = (name: string, fallback: string) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    };
    const readTheme = () => {
      dotColor = readVar("--radar-dot", dotColor);
      ruleColor = readVar("--rule", ruleColor);
      deepColor = readVar("--deep", deepColor);
      sweepColor = readVar("--radar-sweep", sweepColor);
      blipColor = readVar("--radar-blip", blipColor);
      muteColor = readVar("--mute", muteColor);
      verifiedColor = readVar("--radar-label-verified", verifiedColor);
      pendingColor = readVar("--radar-label-pending", pendingColor);
    };
    const calloutColor = (kind: string) =>
      kind === "verified" ? verifiedColor : kind === "pending" ? pendingColor : muteColor;

    const layout = () => {
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) / 2 - 6;

      const compass = [
        { deg: 0, text: "000" },
        { deg: 90, text: "090" },
        { deg: 180, text: "180" },
        { deg: 270, text: "270" },
      ].map(({ deg, text }) => {
        const a = -Math.PI / 2 + (deg * Math.PI) / 180;
        return { x: cx + Math.cos(a) * (R + 14), y: cy + Math.sin(a) * (R + 14), text };
      });

      const rangeAngle = (-3 * Math.PI) / 4;
      const ranges = [1, 2, 3].map((i) => ({
        x: cx + Math.cos(rangeAngle) * ((R * i) / 3),
        y: cy + Math.sin(rangeAngle) * ((R * i) / 3),
        text: `R${i}`,
      }));

      const callouts = CALLOUT_BLIPS.map((b) => {
        const bx = cx + b.x * R;
        const by = cy + b.y * R;
        const ang = Math.atan2(by - cy, bx - cx);
        const lx = bx + Math.cos(ang) * 16;
        const ly = by + Math.sin(ang) * 16;
        return { x: bx, y: by, lx, ly, label: b.label!, colorVar: CALLOUT_COLOR_VAR[b.kind], hollow: b.kind === "excluded" };
      });

      setOverlay({ compass, ranges, callouts });
    };

    const resize = () => {
      const rect = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
      draw();
    };

    const draw = (frameDt = 0) => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) / 2 - 6;
      const sweepAngle = reduced ? REDUCED_ANGLE : angle;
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

      // bearing ring: ticks every 10deg, longer every 30deg
      ctx.strokeStyle = ruleColor;
      ctx.lineWidth = 1;
      for (let deg = 0; deg < 360; deg += 10) {
        const a = -Math.PI / 2 + (deg * Math.PI) / 180;
        const len = deg % 30 === 0 ? 8 : 4;
        const x0 = cx + Math.cos(a) * R;
        const y0 = cy + Math.sin(a) * R;
        const x1 = cx + Math.cos(a) * (R + len);
        const y1 = cy + Math.sin(a) * (R + len);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      // dot grid: a fixed-pixel cell (matching DotWave's density-by-pixel
      // approach, not a fixed count) so density stays constant at any
      // canvas size. Square dots via fillRect. Depth: both size and base
      // alpha fall off from centre to edge, not a uniform grid. Sweep
      // dots brighten in --radar-sweep across a fixed ~35deg trailing
      // wedge — brightest right at the leading edge, fading across the
      // trail — regardless of idle/engaged (only rotation speed changes).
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

          const depth = 1 - 0.55 * (dist / R); // 1 at centre -> 0.45 at the rim

          let color = dotColor;
          let alpha = lerp(0.5, 1, energy) * depth; // base dots: dimmer idle, full engaged, falls off with depth
          let size = DOT_PX * (0.7 + 0.3 * depth);

          if (!reduced) {
            const ang = Math.atan2(dy, dx);
            const sweepFade = angleDiff(sweepAngle, ang);
            if (sweepFade < TRAIL) {
              color = sweepColor;
              const edgeBoost = sweepFade < 0.05 ? 1.25 : 1; // the leading edge itself reads brightest
              const trailAlpha = Math.min((0.35 + (1 - sweepFade / TRAIL) * 0.65) * edgeBoost, 1);
              alpha = trailAlpha * lerp(0.45, 1, energy);
              size = SWEEP_DOT_PX * (0.8 + 0.2 * depth);
            } else if (Math.abs(dist - pulseRadius) < R * PULSE_BAND && pulseAlpha > 0) {
              color = sweepColor;
              alpha = pulseAlpha;
              size = DOT_PX;
            }
          } else {
            const ang = Math.atan2(dy, dx);
            const sweepFade = angleDiff(sweepAngle, ang);
            if (sweepFade < TRAIL) {
              color = sweepColor;
              alpha = (0.35 + (1 - sweepFade / TRAIL) * 0.65) * 0.7;
              size = SWEEP_DOT_PX * (0.8 + 0.2 * depth);
            }
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;

      // blips: dim at rest; flare brightly when the sweep's leading edge
      // passes over them, decaying back to dim over FLARE_DECAY_S. Under
      // reduced motion every blip sits at a fixed mid brightness instead.
      ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      BLIPS.forEach((b, i) => {
        const bx = cx + b.x * R;
        const by = cy + b.y * R;
        const ang = Math.atan2(by - cy, bx - cx);

        if (!reduced) {
          const sweepFade = angleDiff(sweepAngle, ang);
          // Per-frame angular step, so the crossing window scales with the
          // actual rotation speed and frame rate rather than a guessed
          // constant — a blip is "just swept" if the leading edge moved
          // past its angle within roughly the last frame or two.
          const angularStep = frameDt * ((Math.PI * 2) / lerp(ROTATION_IDLE_S, ROTATION_ENGAGED_S, energy));
          if (sweepFade < Math.max(angularStep * 1.5, 0.01)) {
            blipState[i].lastSweptAt = t;
          }
        }

        const flare = reduced ? 0.5 : Math.max(0, 1 - (t - blipState[i].lastSweptAt) / FLARE_DECAY_S);
        const restAlpha = 0.35;
        const color = b.kind === "plain" ? blipColor : calloutColor(b.kind);
        const dotAlpha = restAlpha + (1 - restAlpha) * flare;

        if (b.label) {
          // short leader line from the blip out to its callout label
          const lx = bx + Math.cos(ang) * 16;
          const ly = by + Math.sin(ang) * 16;
          ctx.globalAlpha = dotAlpha * 0.8;
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(bx + Math.cos(ang) * (BLIP_DOT_R + 1), by + Math.sin(ang) * (BLIP_DOT_R + 1));
          ctx.lineTo(lx, ly);
          ctx.stroke();
        }

        ctx.globalAlpha = dotAlpha;
        ctx.beginPath();
        ctx.arc(bx, by, BLIP_DOT_R, 0, Math.PI * 2);
        if (b.kind === "excluded") {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.fill();
        }

        if (!reduced && flare > 0.05 && b.kind !== "plain") {
          const ringT = Math.min(1 - flare, 1);
          ctx.globalAlpha = Math.max(0, 1 - ringT) * 0.6;
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(bx, by, 3 + ringT * 10, 0, Math.PI * 2);
          ctx.stroke();
        }

        // callout label opacity is driven via refs (see below), not here
      });
      ctx.globalAlpha = 1;

      // depth vignette: a subtle radial darkening toward the rim, drawn
      // last so it reads as an overlay rather than tinting the dots
      // underneath it.
      const vignette = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R);
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, deepColor);
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = vignette;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // callout overlay opacity, applied directly via refs — no re-render
      CALLOUT_BLIPS.forEach((b, ci) => {
        const flare = reduced ? 0.5 : Math.max(0, 1 - (t - blipState[b.i].lastSweptAt) / FLARE_DECAY_S);
        const el = calloutRefs.current[ci];
        if (el) el.style.opacity = String(0.45 + 0.55 * flare);
      });
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      const ease = Math.min(1, dt / ENERGY_EASE_S);
      energy += (energyTarget - energy) * ease;
      const period = lerp(ROTATION_IDLE_S, ROTATION_ENGAGED_S, energy);
      angle += dt * ((Math.PI * 2) / period);
      draw(dt);
      if (onScreen && tabVisible) raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduced || raf || !onScreen || !tabVisible) return;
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
      blipState.forEach((s) => {
        s.lastSweptAt = 0; // every blip flares together for the burst
      });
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
    if (reduced) draw();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(cv);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) startLoop();
      else stopLoop();
    });
    intersectionObserver.observe(cv);

    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
      if (tabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!reduced && onScreen && tabVisible) startLoop();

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
      document.removeEventListener("visibilitychange", onVisibilityChange);
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", onThemeChange);
      stopLoop();
    };
  }, []);

  return (
    <div className="relative aspect-square w-full">
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none block h-full w-full" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {overlay.compass.map((c) => (
          <span
            key={c.text}
            className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[9px] leading-none text-text-mute"
            style={{ left: c.x, top: c.y }}
          >
            {c.text}
          </span>
        ))}
        {overlay.ranges.map((r) => (
          <span
            key={r.text}
            className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[8px] leading-none text-text-mute opacity-70"
            style={{ left: r.x, top: r.y }}
          >
            {r.text}
          </span>
        ))}
        {overlay.callouts.map((c, i) => (
          <div
            key={c.label}
            ref={(el) => {
              calloutRefs.current[i] = el;
            }}
            className="absolute"
            style={{ left: c.lx, top: c.ly, transform: "translate(-50%, -50%)" }}
          >
            <span
              className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.06em]"
              style={{ color: `var(${c.colorVar})` }}
            >
              {c.label}
            </span>
          </div>
        ))}
      </div>
      <CornerBrackets size={16} inset={8} />
    </div>
  );
}
