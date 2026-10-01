"use client";

import { useEffect, useRef } from "react";

type Service = "find" | "research" | "create";

const NODE_SIZE = 16; // px, brief/lane square nodes
const RESULT_NODE_SIZE = 26; // px, the larger RESULT node
const CELL_PATH = 6; // px — pitch of dots along each path
const DOT_PX = 2; // base trace-dot size
const HEAD_PX = 5; // comet head size
const TAIL_COUNT = 12; // comet tail length, in dots
const GLOW_BLUR_PACKET = 10; // shadowBlur on packet heads
const GLOW_BLUR_NODE = 6; // shadowBlur on glowing nodes
const LANE_DOT_ALPHA = 0.7; // ceiling for a lane's own path-dot alpha (x brightness)

const BRIGHTNESS_IDLE = 0.35; // no service picked: lane paths/nodes at a soft baseline
const BRIGHTNESS_SELECTED = 1; // the picked lane: full brightness, node glows
const BRIGHTNESS_OTHER = 0.15; // the other two, once one is picked
const RESULT_BASE = 0.5; // RESULT node baseline glow, no selection
const RESULT_SELECTED = 1; // RESULT node steady glow, once a service is picked
const EASE_S = 0.4; // ~400ms ease between brightness states

const PERIOD_IDLE_S = 2.2; // idle: one full brief->split->lanes->merge->result cycle
const PERIOD_SELECTED_S = 1.2; // selected: faster cycle
const FLASH_DURATION_S = 0.35; // RESULT node arrival flash, decaying

// Horizontal layout, as a fraction of canvas width.
const X_BRIEF = 0.04;
const X_SPLIT = 0.28;
const X_MERGE = 0.72;
const X_RESULT = 0.96;

const LANES: { key: Service; label: string; colorVar: string }[] = [
  { key: "find", label: "FIND", colorVar: "--lane-find" },
  { key: "research", label: "RESEARCH", colorVar: "--lane-research" },
  { key: "create", label: "CREATE", colorVar: "--lane-create" },
];
const TRUNK_COLOR_LANE_INDEX = 1; // research — the trunk packet's colour

type Point = { x: number; y: number; tx: number; ty: number };
type Seg = { len: number; sample: (s: number) => Point };

function hSeg(x0: number, x1: number, y: number): Seg {
  const len = Math.max(x1 - x0, 0);
  return { len, sample: (s) => ({ x: x0 + s, y, tx: 1, ty: 0 }) };
}

// A true 45deg bend: dx magnitude always equals |dy|.
function dSeg(x0: number, y0: number, dy: number): Seg {
  const span = Math.abs(dy);
  const len = span * Math.SQRT2;
  const sign = dy > 0 ? 1 : dy < 0 ? -1 : 0;
  return {
    len,
    sample: (s) => {
      const frac = len > 0 ? s / len : 0;
      const run = frac * span;
      return { x: x0 + run, y: y0 + sign * run, tx: 1 / Math.SQRT2, ty: sign / Math.SQRT2 };
    },
  };
}

function sampleAt(segs: Seg[], s: number): Point {
  let remaining = s;
  for (const seg of segs) {
    if (remaining <= seg.len || seg === segs[segs.length - 1]) {
      return seg.sample(Math.min(Math.max(remaining, 0), seg.len));
    }
    remaining -= seg.len;
  }
  return segs[segs.length - 1].sample(segs[segs.length - 1].len);
}

/**
 * Decorative "router" above EngineSetup's form: a single beam leaves
 * YOUR BRIEF, splits into three simultaneous beams (one per service lane),
 * then merges back into one beam that arrives at RESULT (flashing on
 * arrival). Picking a service keeps all three lanes firing in sync but
 * brightens the chosen one and dims the other two. Client canvas for the
 * same reason as DotRadar/DotWave: the beams need per-frame drawing.
 * Purely decorative (aria-hidden).
 */
export default function ServiceTraceBand({ selected }: { selected?: Service }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const retargetRef = useRef<(s: Service | undefined) => void>(() => {});

  // EngineSetup owns the selected-radio state; this effect just forwards
  // prop changes into the drawing closure below via a ref, so the canvas
  // setup (observers, rAF loop) only ever runs once.
  useEffect(() => {
    retargetRef.current(selected);
  }, [selected]);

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
    let labelColor = "#5b6468";
    let trunkDotColor = "rgba(26,31,34,0.7)";
    let amberColor = "#f2a33a";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const laneState = LANES.map(() => ({
      color: "#9a5b0b",
      brightness: BRIGHTNESS_IDLE,
      brightnessTarget: BRIGHTNESS_IDLE,
      midSegs: [] as Seg[],
      midLen: 0,
      laneNodeX: 0,
      laneNodeY: 0,
    }));

    let resultGlow = RESULT_BASE;
    let resultGlowTarget = RESULT_BASE;

    const readVar = (name: string, fallback: string) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    };
    const readTheme = () => {
      labelColor = readVar("--color-text-mute", labelColor);
      trunkDotColor = readVar("--radar-dot", trunkDotColor);
      amberColor = readVar("--color-amber", amberColor);
      LANES.forEach((lane, i) => {
        laneState[i].color = readVar(lane.colorVar, laneState[i].color);
      });
    };

    let briefX = 0;
    let centerY = 0;
    let resultX = 0;
    let briefTrunk: Seg | null = null;
    let resultTrunk: Seg | null = null;
    let maxMidLen = 0;

    const layout = () => {
      centerY = h / 2;
      briefX = w * X_BRIEF;
      const splitX = w * X_SPLIT;
      const mergeX = w * X_MERGE;
      resultX = w * X_RESULT;

      const laneH = h / 3;
      briefTrunk = hSeg(briefX + NODE_SIZE / 2, splitX, centerY);
      resultTrunk = hSeg(mergeX, resultX - RESULT_NODE_SIZE / 2, centerY);

      LANES.forEach((_, i) => {
        const state = laneState[i];
        const rawLaneY = laneH * (i + 0.5);
        const dy = rawLaneY - centerY;
        // A true 45deg bend needs |dy| of horizontal room too; cap it so
        // the split/merge detour never outgrows the space between them.
        const bendSpan = Math.min(Math.abs(dy), Math.max((mergeX - splitX) * 0.3, 0));
        const bendDy = dy === 0 ? 0 : dy > 0 ? bendSpan : -bendSpan;
        const laneY = centerY + bendDy;
        const x2start = splitX + bendSpan;
        const x2end = mergeX - bendSpan;

        state.midSegs = [dSeg(splitX, centerY, bendDy), hSeg(x2start, x2end, laneY), dSeg(x2end, laneY, -bendDy)];
        state.midLen = state.midSegs.reduce((sum, s) => sum + s.len, 0);
        state.laneNodeX = (x2start + x2end) / 2; // always ~50%, by construction
        state.laneNodeY = laneY;
      });

      maxMidLen = Math.max(...laneState.map((s) => s.midLen));
    };

    const drawNode = (x: number, y: number, size: number, color: string, alpha: number, glow: boolean) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      if (glow) {
        ctx.shadowColor = color;
        ctx.shadowBlur = GLOW_BLUR_NODE;
      }
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
      ctx.restore();
    };

    const drawBand = (seg: Seg, color: string, alpha: number) => {
      if (alpha <= 0) return;
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      for (let s = 0; s <= seg.len; s += CELL_PATH) {
        const p = seg.sample(s);
        const px = -p.ty;
        const py = p.tx;
        for (let off = -1; off <= 1; off++) {
          const dx = p.x + px * off * CELL_PATH;
          const dy = p.y + py * off * CELL_PATH;
          ctx.fillRect(dx - DOT_PX / 2, dy - DOT_PX / 2, DOT_PX, DOT_PX);
        }
      }
    };

    // Draws a comet (bright head + fading tail) at arc-length `sHead`
    // along a single Seg (used for the shared trunk phases).
    const drawCometOnSeg = (seg: Seg, sHead: number, color: string, alpha: number) => {
      if (sHead < 0 || sHead > seg.len) return;
      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = GLOW_BLUR_PACKET;
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      const head = seg.sample(sHead);
      ctx.fillRect(head.x - HEAD_PX / 2, head.y - HEAD_PX / 2, HEAD_PX, HEAD_PX);
      ctx.restore();

      ctx.fillStyle = color;
      for (let tail = 1; tail <= TAIL_COUNT; tail++) {
        const sTail = sHead - tail * (CELL_PATH / 1.4);
        if (sTail < 0) break;
        const tp = seg.sample(sTail);
        ctx.globalAlpha = alpha * (1 - tail / (TAIL_COUNT + 1));
        ctx.fillRect(tp.x - DOT_PX / 2, tp.y - DOT_PX / 2, DOT_PX, DOT_PX);
      }
      ctx.globalAlpha = 1;
    };

    // Same, but along a lane's own mid-segment array (so the fraction of
    // travel, not an absolute arc-length, is shared across lanes of
    // different length — that's what keeps all three in sync).
    const drawCometOnSegs = (segs: Seg[], sHead: number, color: string, alpha: number) => {
      const total = segs.reduce((sum, s) => sum + s.len, 0);
      if (sHead < 0 || sHead > total) return;
      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = GLOW_BLUR_PACKET;
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      const head = sampleAt(segs, sHead);
      ctx.fillRect(head.x - HEAD_PX / 2, head.y - HEAD_PX / 2, HEAD_PX, HEAD_PX);
      ctx.restore();

      ctx.fillStyle = color;
      for (let tail = 1; tail <= TAIL_COUNT; tail++) {
        const sTail = sHead - tail * (CELL_PATH / 1.4);
        if (sTail < 0) break;
        const tp = sampleAt(segs, sTail);
        ctx.globalAlpha = alpha * (1 - tail / (TAIL_COUNT + 1));
        ctx.fillRect(tp.x - DOT_PX / 2, tp.y - DOT_PX / 2, DOT_PX, DOT_PX);
      }
      ctx.globalAlpha = 1;
    };

    const draw = () => {
      if (!w || !h || !briefTrunk || !resultTrunk) return;
      ctx.clearRect(0, 0, w, h);

      const overallBrightness = Math.max(...laneState.map((s) => s.brightness), BRIGHTNESS_IDLE);
      drawBand(briefTrunk, trunkDotColor, overallBrightness);
      drawBand(resultTrunk, trunkDotColor, overallBrightness);

      drawNode(briefX, centerY, NODE_SIZE, trunkDotColor, 0.95, true);
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = labelColor;
      ctx.fillText("YOUR BRIEF", briefX, centerY - NODE_SIZE - 8);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;

      LANES.forEach((lane, i) => {
        const state = laneState[i];
        const b = state.brightness;
        state.midSegs.forEach((seg) => drawBand(seg, state.color, LANE_DOT_ALPHA * b));
        drawNode(state.laneNodeX, state.laneNodeY, NODE_SIZE, state.color, Math.max(b, 0.5), b > 0.9);

        ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.textBaseline = "middle";
        ctx.fillStyle = labelColor;
        ctx.globalAlpha = Math.max(b, 0.5);
        ctx.fillText(lane.label, state.laneNodeX + NODE_SIZE / 2 + 6, state.laneNodeY - NODE_SIZE);
        ctx.globalAlpha = 1;
      });

      let arrivalFlash = 0;

      if (!reduced) {
        const period = selected ? PERIOD_SELECTED_S : PERIOD_IDLE_S;
        const trunkInLen = briefTrunk.len;
        const trunkOutLen = resultTrunk.len;
        const totalRef = trunkInLen + maxMidLen + trunkOutLen;
        const trunkInDur = totalRef > 0 ? period * (trunkInLen / totalRef) : period / 3;
        const midDur = totalRef > 0 ? period * (maxMidLen / totalRef) : period / 3;
        const trunkOutDur = Math.max(period - trunkInDur - midDur, 0.0001);

        const phase = t % period;
        const trunkColor = laneState[TRUNK_COLOR_LANE_INDEX].color;
        const trunkAlpha = overallBrightness;

        if (phase < trunkInDur) {
          const frac = phase / trunkInDur;
          drawCometOnSeg(briefTrunk, frac * trunkInLen, trunkColor, trunkAlpha);
        } else if (phase < trunkInDur + midDur) {
          const frac = (phase - trunkInDur) / midDur; // shared fraction -> synchronized arrival
          LANES.forEach((_, i) => {
            const state = laneState[i];
            drawCometOnSegs(state.midSegs, frac * state.midLen, state.color, state.brightness);
          });
        } else {
          const frac = (phase - trunkInDur - midDur) / trunkOutDur;
          drawCometOnSeg(resultTrunk, frac * trunkOutLen, trunkColor, trunkAlpha);
        }

        // Flash decays over FLASH_DURATION_S right after each cycle's
        // packet lands on RESULT (at the period boundary); handle the
        // wrap-around back to phase ~0 explicitly.
        let timeSinceArrival = phase - period;
        if (timeSinceArrival < 0) timeSinceArrival += period;
        if (timeSinceArrival < FLASH_DURATION_S) {
          arrivalFlash = (1 - timeSinceArrival / FLASH_DURATION_S) * overallBrightness;
        }
      }

      drawNode(
        resultX,
        centerY,
        RESULT_NODE_SIZE,
        amberColor,
        Math.min(resultGlow + arrivalFlash, 1),
        true
      );
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      ctx.textAlign = "right";
      ctx.globalAlpha = Math.max(resultGlow, 0.5);
      ctx.fillStyle = labelColor;
      ctx.fillText("RESULT", resultX - RESULT_NODE_SIZE / 2 - 8, centerY - RESULT_NODE_SIZE);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;
    };

    const applySelection = (sel: Service | undefined) => {
      LANES.forEach((lane, i) => {
        const state = laneState[i];
        if (sel === lane.key) {
          state.brightnessTarget = BRIGHTNESS_SELECTED;
        } else if (sel) {
          state.brightnessTarget = BRIGHTNESS_OTHER;
        } else {
          state.brightnessTarget = BRIGHTNESS_IDLE;
        }
      });
      resultGlowTarget = sel ? RESULT_SELECTED : RESULT_BASE;
      if (reduced) {
        laneState.forEach((s) => {
          s.brightness = s.brightnessTarget;
        });
        resultGlow = resultGlowTarget;
        draw();
      }
    };
    retargetRef.current = applySelection;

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

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      t += dt;
      const ease = Math.min(1, dt / EASE_S);
      laneState.forEach((s) => {
        s.brightness += (s.brightnessTarget - s.brightness) * ease;
      });
      resultGlow += (resultGlowTarget - resultGlow) * ease;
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

    applySelection(selected);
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
      className="pointer-events-none block h-[150px] w-full md:h-[200px]"
    />
  );
}
