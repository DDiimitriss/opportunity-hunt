"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, ScanSearch, ShieldCheck, FileCheck2, type LucideIcon } from "lucide-react";

const NODE_ICONS: LucideIcon[] = [FileText, ScanSearch, ShieldCheck, FileCheck2];
const FRAME_SIZE = 46;
const ICON_SIZE = 26;

const CELL = 6; // px — pitch of dots along the path, matches ServiceTraceBand
const DOT_PX = 2;
const HEAD_PX = 5;
const TAIL_COUNT = 12;
const GLOW_BLUR = 10;
const TRACE_ALPHA = 0.8;
const TRAVEL_FULL_S = 4; // constant speed: full path width/height in 4s
const PACKET_COUNT = 2; // evenly spaced, always on the path
const GLOW_FADE_S = 0.6; // icon frame glow fade after a packet passes
const ICON_IDLE_OPACITY = 0.6;

type Point = { x: number; y: number; tx: number; ty: number };
type Seg = { len: number; sample: (s: number) => Point };

function lineSeg(x0: number, y0: number, x1: number, y1: number): Seg {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const tx = len > 0 ? dx / len : 1;
  const ty = len > 0 ? dy / len : 0;
  return { len, sample: (s) => ({ x: x0 + tx * s, y: y0 + ty * s, tx, ty }) };
}

function mod(a: number, n: number) {
  return ((a % n) + n) % n;
}

/**
 * Decorative connector for EngineStages: a dot path running edge to edge
 * through 4 node positions (measured from the actual DOM position of each
 * stage's number so they sit exactly on it), with two glowing packets
 * looping continuously and each node's icon frame flashing as a packet
 * passes. The canvas draws only the path and packets; the 4 nodes are a
 * DOM icon overlay (lucide-react, not reused from the old Process
 * section) positioned at the measured coordinates, lit directly via refs
 * from the canvas's own rAF loop so lighting never triggers a React
 * re-render. Rendered twice by EngineStages via `orientation` — horizontal
 * above the stage boxes on desktop, vertical to their left on mobile — so
 * it stays a small client child and EngineStages itself stays a Server
 * Component. Client canvas for the same reason as the other dot effects:
 * per-frame drawing. Purely decorative (aria-hidden on the canvas).
 */
export default function StageTrace({ orientation }: { orientation: "horizontal" | "vertical" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const [positions, setPositions] = useState<{ x: number; y: number }[]>([]);
  const [iconColor, setIconColor] = useState("#1D7FB8");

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
    let visible = true;
    let dotColor = "rgba(26,31,34,0.7)";
    let litColor = "#1D7FB8";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readVar = (name: string, fallback: string) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    };
    const readTheme = () => {
      dotColor = readVar("--radar-dot", dotColor);
      litColor = readVar("--lane-research", litColor);
      setIconColor(litColor);
    };

    let path: Seg | null = null;
    let nodeS: number[] = []; // each node's arc-length position along `path`
    let nodePerp = 0; // the path's fixed cross-axis coordinate

    const nodePoint = (s: number): Point =>
      orientation === "horizontal" ? { x: s, y: nodePerp, tx: 1, ty: 0 } : { x: nodePerp, y: s, tx: 0, ty: 1 };

    // Measures each [data-stage-num] element's position relative to this
    // canvas, so icon frames land exactly above (desktop) / left of
    // (mobile) their number — not just at even fractions of the band.
    const measure = () => {
      if (!w || !h) return;
      const section = cv.closest("section");
      const numberEls = section ? Array.from(section.querySelectorAll<HTMLElement>("[data-stage-num]")) : [];
      const canvasRect = cv.getBoundingClientRect();

      if (orientation === "horizontal") {
        nodePerp = h / 2;
        path = lineSeg(0, nodePerp, w, nodePerp);
      } else {
        nodePerp = w / 2;
        path = lineSeg(nodePerp, 0, nodePerp, h);
      }

      if (numberEls.length === 4) {
        nodeS = numberEls.map((el) => {
          const r = el.getBoundingClientRect();
          return orientation === "horizontal"
            ? r.left + r.width / 2 - canvasRect.left
            : r.top + r.height / 2 - canvasRect.top;
        });
      } else {
        // Fallback (shouldn't normally happen): evenly spaced.
        nodeS = [0.125, 0.375, 0.625, 0.875].map((f) => f * path!.len);
      }

      setPositions(nodeS.map((s) => {
        const p = nodePoint(s);
        return { x: p.x, y: p.y };
      }));
    };

    const draw = () => {
      if (!w || !h || !path) return;
      ctx.clearRect(0, 0, w, h);

      // dot band, 3 dots wide, the full edge-to-edge path
      ctx.fillStyle = dotColor;
      ctx.globalAlpha = TRACE_ALPHA;
      for (let s = 0; s <= path.len; s += CELL) {
        const p = path.sample(s);
        const px = -p.ty;
        const py = p.tx;
        for (let off = -1; off <= 1; off++) {
          const dx = p.x + px * off * CELL;
          const dy = p.y + py * off * CELL;
          ctx.fillRect(dx - DOT_PX / 2, dy - DOT_PX / 2, DOT_PX, DOT_PX);
        }
      }
      ctx.globalAlpha = 1;

      const speed = path.len / TRAVEL_FULL_S;
      const heads = reduced
        ? []
        : Array.from({ length: PACKET_COUNT }, (_, k) => mod(t * speed + k * (path!.len / PACKET_COUNT), path!.len));

      // icon-frame lighting, applied directly via refs — no React re-render
      nodeS.forEach((s, i) => {
        let glowAmt = reduced ? 1 : 0;
        if (!reduced) {
          for (const headS of heads) {
            const timeSincePass = mod(headS - s, path!.len) / speed;
            if (timeSincePass < GLOW_FADE_S) {
              glowAmt = Math.max(glowAmt, 1 - timeSincePass / GLOW_FADE_S);
            }
          }
        }
        const el = frameRefs.current[i];
        if (el) {
          el.style.opacity = String(ICON_IDLE_OPACITY + (1 - ICON_IDLE_OPACITY) * glowAmt);
          el.style.boxShadow = glowAmt > 0.03 ? `0 0 ${10 * glowAmt}px ${litColor}` : "none";
        }
      });

      if (!reduced) {
        for (const sHead of heads) {
          ctx.save();
          ctx.shadowColor = litColor;
          ctx.shadowBlur = GLOW_BLUR;
          ctx.fillStyle = litColor;
          ctx.globalAlpha = 1;
          const head = path.sample(sHead);
          ctx.fillRect(head.x - HEAD_PX / 2, head.y - HEAD_PX / 2, HEAD_PX, HEAD_PX);
          ctx.restore();

          ctx.fillStyle = litColor;
          for (let tail = 1; tail <= TAIL_COUNT; tail++) {
            const sTail = mod(sHead - tail * (CELL / 1.4), path.len);
            const tp = path.sample(sTail);
            ctx.globalAlpha = 1 - tail / (TAIL_COUNT + 1);
            ctx.fillRect(tp.x - DOT_PX / 2, tp.y - DOT_PX / 2, DOT_PX, DOT_PX);
          }
          ctx.globalAlpha = 1;
        }
      }
    };

    const resize = () => {
      const rect = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measure();
      draw();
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
    const section = cv.closest("section");
    if (section) resizeObserver.observe(section);

    document.fonts?.ready?.then(() => {
      measure();
      draw();
    });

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
  }, [orientation]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={
          orientation === "horizontal"
            ? "pointer-events-none block h-14 w-full"
            : "pointer-events-none block h-full w-14"
        }
      />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {NODE_ICONS.map((Icon, i) => {
          const pos = positions[i];
          if (!pos) return null;
          return (
            <div
              key={i}
              ref={(el) => {
                frameRefs.current[i] = el;
              }}
              className="absolute flex items-center justify-center bg-paper-warm"
              style={{
                left: pos.x,
                top: pos.y,
                width: FRAME_SIZE,
                height: FRAME_SIZE,
                transform: "translate(-50%, -50%)",
                border: `1px solid color-mix(in srgb, ${iconColor} 40%, transparent)`,
                opacity: ICON_IDLE_OPACITY,
              }}
            >
              <Icon size={ICON_SIZE} strokeWidth={1.5} color={iconColor} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
