"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  MessageSquareText,
  Crosshair,
  FileSearch,
  PenTool,
  PackageCheck,
  type LucideIcon,
} from "lucide-react";

type Service = "find" | "research" | "create";

const FRAME_SIZE = 46; // px, icon frame (brief + lane nodes)
const RESULT_FRAME_SIZE = 56; // px, RESULT's frame — proportionally larger
const ICON_SIZE = 26;
const RESULT_ICON_SIZE = 32;
const ICON_IDLE_OPACITY = 0.6;
const GLOW_FADE_S = 0.6; // icon frame glow fade after a packet passes/arrives

const CELL_PATH = 6; // px — pitch of dots along each path
const DOT_PX = 2.5; // base trace-dot size
const HEAD_PX = 5; // comet head size
const TAIL_COUNT = 16; // comet tail length, in dots
const GLOW_BLUR_PACKET = 10; // shadowBlur on packet heads
const LANE_DOT_ALPHA = 0.9; // ceiling for a lane's own path-dot alpha (x brightness)

const BRIGHTNESS_IDLE = 0.35; // no service picked: lane paths at a soft baseline
const BRIGHTNESS_SELECTED = 1; // the picked lane: full brightness
const BRIGHTNESS_OTHER = 0.35; // the other two, once one is picked — dimmer, never stopped
const RESULT_BASE = ICON_IDLE_OPACITY; // RESULT baseline, no selection
const RESULT_SELECTED = 1; // RESULT steady glow, once a service is picked
const EASE_S = 0.4; // ~400ms ease between brightness states

const PERIOD_IDLE_S = 2.2; // idle: one full brief->split->lanes->merge->result cycle
const PERIOD_SELECTED_S = 1.2; // selected: faster cycle

const MERGE_PULSE_RADIUS = 18; // px
const MERGE_PULSE_DECAY_S = 0.4;

const NODE_FLASH_DECAY_S = 0.4; // lane node pass-through flash, decay after the packet crosses it
const NODE_FLASH_GLOW_BLUR = 12; // px, extra bracket/icon glow blur at full flash

const BRACKET_ARM = 5; // px, corner-bracket arm length (matches CornerBrackets' look)
const BRACKET_OFFSET = 4; // px, gap between the node's own edge and its brackets

// Horizontal layout, as a fraction of canvas width.
const X_BRIEF = 0.04;
const X_SPLIT = 0.28;
const X_MERGE = 0.72;
const X_RESULT = 0.96;

const LANES: { key: Service; label: string; colorVar: string; icon: LucideIcon }[] = [
  { key: "find", label: "FIND", colorVar: "--lane-find", icon: Crosshair },
  { key: "research", label: "RESEARCH", colorVar: "--lane-research", icon: FileSearch },
  { key: "create", label: "CREATE", colorVar: "--lane-create", icon: PenTool },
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

type IconPos = { x: number; y: number };

/**
 * Decorative "router" above EngineSetup's form: a single beam leaves
 * YOUR BRIEF, splits into three simultaneous beams (one per service lane),
 * then merges back into one beam that arrives at RESULT (flashing on
 * arrival, in the status-green token — amber stays reserved for the
 * page's one action button). Picking a service brightens the chosen lane
 * to full and keeps the other two running at a dim-but-alive ~35%, never
 * stopped. The canvas draws the path, packets, a merge-point pulse, and
 * corner brackets + mono labels around every node; the 5 nodes themselves
 * are a DOM icon overlay (lucide-react)
 * positioned at the computed coordinates, lit directly via refs from the
 * canvas's own rAF loop so lighting never triggers a React re-render.
 * Client canvas for the same reason as DotRadar/DotWave: the beams need
 * per-frame drawing. Purely decorative (aria-hidden on the canvas).
 */
export default function ServiceTraceBand({ selected }: { selected?: Service }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const retargetRef = useRef<(s: Service | undefined) => void>(() => {});
  const briefFrameRef = useRef<HTMLDivElement | null>(null);
  const laneFrameRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const resultFrameRef = useRef<HTMLDivElement | null>(null);

  const [briefPos, setBriefPos] = useState<IconPos | null>(null);
  const [lanePos, setLanePos] = useState<IconPos[]>([]);
  const [resultPos, setResultPos] = useState<IconPos | null>(null);
  const [briefColor, setBriefColor] = useState("#1D7FB8");
  const [laneColors, setLaneColors] = useState<string[]>(["#0E8F57", "#1D7FB8", "#6B4FC8"]);
  const [resultColor, setResultColor] = useState("#0E8F57");

  // EngineSetup owns the selected-radio state; this effect just forwards
  // prop changes into the drawing closure below via a ref, so the canvas
  // setup (observers, rAF loop) only ever runs once.
  useEffect(() => {
    retargetRef.current(selected);
  }, [selected]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let last = 0;
    let raf = 0;
    let onScreen = true;
    let tabVisible = typeof document !== "undefined" ? !document.hidden : true;
    let labelColor = "#5b6468";
    let trunkDotColor = "rgba(26,31,34,0.7)";
    let resultGreenColor = "#0E8F57"; // status-green token (--lane-find) — see file doc comment
    let bracketColor = "#5b6468"; // --color-text-mute
    let monoFont = "ui-monospace, monospace";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const laneState = LANES.map(() => ({
      color: "#9a5b0b",
      brightness: BRIGHTNESS_IDLE,
      brightnessTarget: BRIGHTNESS_IDLE,
      iconGlow: ICON_IDLE_OPACITY,
      iconGlowTarget: ICON_IDLE_OPACITY,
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
      resultGreenColor = readVar("--lane-find", resultGreenColor);
      bracketColor = readVar("--color-text-mute", bracketColor);
      monoFont = readVar("--font-mono", monoFont);
      LANES.forEach((lane, i) => {
        laneState[i].color = readVar(lane.colorVar, laneState[i].color);
      });
      setBriefColor(laneState[TRUNK_COLOR_LANE_INDEX].color);
      setLaneColors(laneState.map((s) => s.color));
      setResultColor(resultGreenColor);
    };

    let briefX = 0;
    let centerY = 0;
    let mergeX = 0;
    let resultX = 0;
    let briefTrunk: Seg | null = null;
    let resultTrunk: Seg | null = null;
    let maxMidLen = 0;

    const layout = () => {
      centerY = h / 2;
      briefX = w * X_BRIEF;
      const splitX = w * X_SPLIT;
      mergeX = w * X_MERGE;
      resultX = w * X_RESULT;

      const laneH = h / 3;
      briefTrunk = hSeg(briefX + FRAME_SIZE / 2, splitX, centerY);
      resultTrunk = hSeg(mergeX, resultX - RESULT_FRAME_SIZE / 2, centerY);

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

      setBriefPos({ x: briefX, y: centerY });
      setLanePos(laneState.map((s) => ({ x: s.laneNodeX, y: s.laneNodeY })));
      setResultPos({ x: resultX, y: centerY });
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

    const drawPulse = (x: number, y: number, radius: number, color: string, alpha: number) => {
      if (alpha <= 0) return;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, color);
      grad.addColorStop(1, "transparent");
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // Four L-shaped corner brackets around a node, matching
    // EngineConstruction.tsx's CornerBrackets look (same arm length and
    // offset), drawn on canvas since the nodes here are a DOM overlay
    // sitting on top of this same spot.
    const drawNodeBrackets = (
      cx: number,
      cy: number,
      nodeHalf: number,
      color: string,
      alpha: number,
      glowBlur = 0
    ) => {
      const off = nodeHalf + BRACKET_OFFSET;
      const arm = BRACKET_ARM;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      if (glowBlur > 0) {
        ctx.shadowColor = color;
        ctx.shadowBlur = glowBlur;
      }
      ctx.beginPath();
      ctx.moveTo(cx - off, cy - off + arm);
      ctx.lineTo(cx - off, cy - off);
      ctx.lineTo(cx - off + arm, cy - off);
      ctx.moveTo(cx + off - arm, cy - off);
      ctx.lineTo(cx + off, cy - off);
      ctx.lineTo(cx + off, cy - off + arm);
      ctx.moveTo(cx + off, cy + off - arm);
      ctx.lineTo(cx + off, cy + off);
      ctx.lineTo(cx + off - arm, cy + off);
      ctx.moveTo(cx - off + arm, cy + off);
      ctx.lineTo(cx - off, cy + off);
      ctx.lineTo(cx - off, cy + off - arm);
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      if (!w || !h || !briefTrunk || !resultTrunk) return;
      ctx.clearRect(0, 0, w, h);

      const overallBrightness = Math.max(...laneState.map((s) => s.brightness), BRIGHTNESS_IDLE);
      drawBand(briefTrunk, trunkDotColor, overallBrightness);
      drawBand(resultTrunk, trunkDotColor, overallBrightness);

      // Shared animation timing, computed up front so the node
      // pass-through flash below (drawn with the static brackets) reads
      // the same phase as the comets drawn further down.
      const period = selected ? PERIOD_SELECTED_S : PERIOD_IDLE_S;
      const trunkInLen = briefTrunk.len;
      const trunkOutLen = resultTrunk.len;
      const totalRef = trunkInLen + maxMidLen + trunkOutLen;
      const trunkInDur = totalRef > 0 ? period * (trunkInLen / totalRef) : period / 3;
      const midDur = totalRef > 0 ? period * (maxMidLen / totalRef) : period / 3;
      const trunkOutDur = Math.max(period - trunkInDur - midDur, 0.0001);
      const phase = t % period;

      // Each lane's node sits at the midpoint of its own flat segment —
      // i.e. always at exactly midLen/2, by construction — so all three
      // packets cross their node at the same instant: the midpoint of
      // the mid phase. One shared flash fraction covers all three lanes.
      let nodeFlashFrac = 0;
      if (!reduced) {
        const nodePassTime = trunkInDur + midDur / 2;
        const timeSinceNodePass = phase - nodePassTime;
        if (timeSinceNodePass >= 0 && timeSinceNodePass < NODE_FLASH_DECAY_S) {
          nodeFlashFrac = 1 - timeSinceNodePass / NODE_FLASH_DECAY_S;
        }
      }

      ctx.font = `11px ${monoFont}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = labelColor;
      // Clamp the label's centre so it never clips past either canvas
      // edge on narrow widths — briefX sits only 4% in from the left.
      const briefLabelHalf = ctx.measureText("YOUR BRIEF").width / 2;
      const briefLabelX = Math.min(Math.max(briefX, 4 + briefLabelHalf), w - 4 - briefLabelHalf);
      ctx.fillText("YOUR BRIEF", briefLabelX, centerY - FRAME_SIZE / 2 - 10);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;
      drawNodeBrackets(briefX, centerY, FRAME_SIZE / 2, bracketColor, 0.9);

      const laneNodeFlash: number[] = [];

      LANES.forEach((lane, i) => {
        const state = laneState[i];
        const b = state.brightness;
        const isChosen = selected === lane.key;
        state.midSegs.forEach((seg) => drawBand(seg, state.color, LANE_DOT_ALPHA * b));

        // Node pass-through flash: with nothing selected, every node
        // flashes to FULL lane colour as its packet passes. Once a
        // service is chosen, the chosen node still flashes full
        // strength, but the two dim lanes flash only at their own dim
        // ceiling — never brighter than their steady selected state.
        const flashCeiling = selected ? (isChosen ? 1 : BRIGHTNESS_OTHER) : 1;
        const flashPeak = nodeFlashFrac * flashCeiling;
        laneNodeFlash.push(flashPeak);

        // The three lanes stack too tightly (46px icons in a 150-200px
        // canvas) for a label centered directly above each one without
        // colliding with the node above it — so each label sits above
        // and alongside its own node instead, same baseline height as
        // its icon's top edge, reading as a left-to-right pair.
        ctx.font = `11px ${monoFont}`;
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        ctx.fillStyle = isChosen ? state.color : labelColor;
        ctx.globalAlpha = Math.max(b, 0.5);
        ctx.fillText(lane.label, state.laneNodeX + FRAME_SIZE / 2 + 10, state.laneNodeY - FRAME_SIZE / 2 + 2);
        ctx.globalAlpha = 1;

        drawNodeBrackets(
          state.laneNodeX,
          state.laneNodeY,
          FRAME_SIZE / 2,
          flashPeak > 0 ? state.color : isChosen ? state.color : bracketColor,
          Math.max(b, 0.5, flashPeak),
          flashPeak * NODE_FLASH_GLOW_BLUR
        );
      });

      ctx.font = `11px ${monoFont}`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "right";
      ctx.globalAlpha = Math.max(resultGlow, 0.5);
      ctx.fillStyle = resultGlow > 0.9 ? resultGreenColor : labelColor;
      // Same clamp as YOUR BRIEF, mirrored for a right-aligned label.
      const resultLabelWidth = ctx.measureText("RESULT").width;
      const resultLabelX = Math.min(Math.max(resultX - RESULT_FRAME_SIZE / 2 - 8, 4 + resultLabelWidth), w - 4);
      ctx.fillText("RESULT", resultLabelX, centerY - RESULT_FRAME_SIZE / 2 - 2);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;
      drawNodeBrackets(
        resultX,
        centerY,
        RESULT_FRAME_SIZE / 2,
        resultGlow > 0.9 ? resultGreenColor : bracketColor,
        Math.max(resultGlow, 0.5)
      );

      let arrivalFlash = 0;
      let briefFlash = 0;
      let mergeFlash = 0;

      if (!reduced) {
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

        // Merge-point pulse: the instant the three lane packets converge
        // back into one, right at the mid->trunk-out boundary.
        const timeSinceMerge = phase - (trunkInDur + midDur);
        if (timeSinceMerge >= 0 && timeSinceMerge < MERGE_PULSE_DECAY_S) {
          mergeFlash = (1 - timeSinceMerge / MERGE_PULSE_DECAY_S) * overallBrightness;
        }

        // RESULT flash decays over GLOW_FADE_S right after each cycle's
        // packet lands (at the period boundary); handle the wrap-around
        // back to phase ~0 explicitly.
        let timeSinceArrival = phase - period;
        if (timeSinceArrival < 0) timeSinceArrival += period;
        if (timeSinceArrival < GLOW_FADE_S) {
          arrivalFlash = (1 - timeSinceArrival / GLOW_FADE_S) * overallBrightness;
        }

        // BRIEF pulses once per cycle, right as a new packet departs
        // (phase resets to ~0 at that exact moment).
        if (phase < GLOW_FADE_S) {
          briefFlash = 1 - phase / GLOW_FADE_S;
        }
      }

      drawPulse(mergeX, centerY, MERGE_PULSE_RADIUS, laneState[TRUNK_COLOR_LANE_INDEX].color, mergeFlash);

      // icon-frame lighting, applied directly via refs — no React re-render
      const briefGlow = reduced
        ? 1
        : ICON_IDLE_OPACITY + (1 - ICON_IDLE_OPACITY) * briefFlash;
      applyIconGlow(briefFrameRef.current, laneState[TRUNK_COLOR_LANE_INDEX].color, briefGlow);

      laneState.forEach((state, i) => {
        const flashPeak = reduced ? 0 : laneNodeFlash[i];
        const glow = reduced ? 1 : Math.max(state.iconGlow, flashPeak);
        applyIconGlow(laneFrameRefs.current[i], state.color, glow, flashPeak);
      });

      const resultGlowAmt = reduced ? 1 : Math.min(resultGlow + arrivalFlash, 1);
      applyIconGlow(resultFrameRef.current, resultGreenColor, resultGlowAmt);
    };

    const applyIconGlow = (el: HTMLDivElement | null, color: string, glowAmt: number, flashAmt = 0) => {
      if (!el) return;
      el.style.opacity = String(glowAmt);
      const blur = 10 * glowAmt + NODE_FLASH_GLOW_BLUR * flashAmt;
      el.style.boxShadow = glowAmt > ICON_IDLE_OPACITY + 0.03 || flashAmt > 0.03 ? `0 0 ${blur}px ${color}` : "none";
      // Border brightens toward the node's own lane colour during its
      // pass-through flash, same 40% baseline as the static CSS the rest
      // of the time — written every frame so the flash can fade it back.
      el.style.borderColor = `color-mix(in srgb, ${color} ${Math.round(40 + flashAmt * 55)}%, transparent)`;
    };

    const applySelection = (sel: Service | undefined) => {
      LANES.forEach((lane, i) => {
        const state = laneState[i];
        if (sel === lane.key) {
          state.brightnessTarget = BRIGHTNESS_SELECTED;
          state.iconGlowTarget = 1;
        } else if (sel) {
          state.brightnessTarget = BRIGHTNESS_OTHER;
          state.iconGlowTarget = ICON_IDLE_OPACITY;
        } else {
          state.brightnessTarget = BRIGHTNESS_IDLE;
          state.iconGlowTarget = ICON_IDLE_OPACITY;
        }
      });
      resultGlowTarget = sel ? RESULT_SELECTED : RESULT_BASE;
      if (reduced) {
        laneState.forEach((s) => {
          s.brightness = s.brightnessTarget;
          s.iconGlow = s.iconGlowTarget;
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
        s.iconGlow += (s.iconGlowTarget - s.iconGlow) * ease;
      });
      resultGlow += (resultGlowTarget - resultGlow) * ease;
      draw();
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

    applySelection(selected);
    readTheme();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(cv);

    document.fonts?.ready?.then(() => {
      readTheme();
      layout();
      draw();
    });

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
      document.removeEventListener("visibilitychange", onVisibilityChange);
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", onThemeChange);
      stopLoop();
    };
  }, []);

  const frameStyle = (pos: IconPos, color: string, size: number = FRAME_SIZE): CSSProperties => ({
    left: pos.x,
    top: pos.y,
    width: size,
    height: size,
    transform: "translate(-50%, -50%)",
    border: `1px solid color-mix(in srgb, ${color} 40%, transparent)`,
    opacity: ICON_IDLE_OPACITY,
  });

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block h-[150px] w-full md:h-[200px]"
      />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {briefPos && (
          <div
            ref={briefFrameRef}
            className="absolute flex items-center justify-center bg-paper-warm"
            style={frameStyle(briefPos, briefColor)}
          >
            <MessageSquareText size={ICON_SIZE} strokeWidth={1.5} color={briefColor} />
          </div>
        )}
        {LANES.map((lane, i) => {
          const pos = lanePos[i];
          if (!pos) return null;
          const color = laneColors[i] ?? briefColor;
          const Icon = lane.icon;
          return (
            <div
              key={lane.key}
              ref={(el) => {
                laneFrameRefs.current[i] = el;
              }}
              className="absolute flex items-center justify-center bg-paper-warm"
              style={frameStyle(pos, color)}
            >
              <Icon size={ICON_SIZE} strokeWidth={1.5} color={color} />
            </div>
          );
        })}
        {resultPos && (
          <div
            ref={resultFrameRef}
            className="absolute flex items-center justify-center bg-paper-warm"
            style={frameStyle(resultPos, resultColor, RESULT_FRAME_SIZE)}
          >
            <PackageCheck size={RESULT_ICON_SIZE} strokeWidth={1.5} color={resultColor} />
          </div>
        )}
      </div>
    </div>
  );
}
