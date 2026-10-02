import type { CSSProperties } from "react";
import { CornerBrackets } from "./EngineConstruction";

type Orientation = "horizontal" | "vertical";

// Node positions along the main axis (edge to edge, 0..1) — BRIEF / SEARCH
// / VERIFY / REPORT, matching the 4 equal-width stage boxes below.
const NODE_X = [0.125, 0.375, 0.625, 0.875];
const NODE_LABELS = ["BRIEF", "SEARCH", "VERIFY", "REPORT"];

const CYCLE_S = 6; // one full wave: enter -> fan -> verify (drop/survive) -> stack -> reset

type Waypoint = { t: number; x: number; y: number; opacity: number; colorVar: string };

function lerp(a: number, b: number, k: number) {
  return a + (b - a) * k;
}

// Converts a list of (time, x-fraction, y-fraction, opacity, colour) stops
// into a CSS @keyframes block. `x` always means "along the main axis"
// (BRIEF -> REPORT) and `y` "across the rows" — swapped onto left/top
// depending on orientation, so the same waypoint data drives both the
// horizontal (desktop) and vertical (mobile) bands.
function buildKeyframes(name: string, waypoints: Waypoint[], orientation: Orientation) {
  const stops = waypoints.map((wp) => {
    const left = orientation === "horizontal" ? wp.x * 100 : wp.y * 100;
    const top = orientation === "horizontal" ? wp.y * 100 : wp.x * 100;
    return `${(wp.t * 100).toFixed(2)}% { left: ${left.toFixed(2)}%; top: ${top.toFixed(2)}%; opacity: ${wp.opacity}; background-color: var(${wp.colorVar}); }`;
  });
  return `@keyframes ${name} {\n  ${stops.join("\n  ")}\n}`;
}

// The "composed" frame reduced-motion freezes on: wherever that packet's
// story ends up — mid-fall-and-fade for a dropped packet, stacked at
// REPORT for a survivor — so the whole narrative reads in one static
// frame instead of requiring motion to understand it.
function staticState(waypoints: Waypoint[], orientation: Orientation) {
  // Every waypoint list here is authored to end with a fade-to-zero pair
  // (the "..., opacity 0" stop, then the same held to t=1.0) — so the
  // third-from-last stop is consistently the last fully-visible, meaningful
  // moment: stacked-and-green for a survivor, mid-fall-and-mute for a
  // dropped packet, mid-journey for the entry packet. length-2 would land
  // on the fade-to-zero stop itself (invisible) for every packet here.
  const wp = waypoints[waypoints.length - 3];
  const left = orientation === "horizontal" ? wp.x * 100 : wp.y * 100;
  const top = orientation === "horizontal" ? wp.y * 100 : wp.x * 100;
  return { left: `${left}%`, top: `${top}%`, opacity: wp.opacity, backgroundColor: `var(${wp.colorVar})` };
}

function buildTrace(orientation: Orientation, rows: number) {
  // Both orientations render at once (one just CSS-hidden, not removed
  // from the DOM), so their @keyframes must never share a name — the
  // later-rendered <style> block would silently overwrite the earlier
  // one's same-named rule for every element using it, site-wide.
  const ns = orientation === "horizontal" ? "st-h" : "st-v";
  const entryRow = Math.floor(rows / 2);
  const rowY = Array.from({ length: rows }, (_, i) => (i + 0.5) / rows);
  // Explicit, not formula-derived: for 5 rows drop the two outermost (0,
  // 4), survive the three inner rows (1, 2, 3); for 3 rows (mobile) drop
  // just one edge row (0), survive the other two. An earlier
  // distance-from-edge formula here was inverted and dropped 4 of 5 rows
  // instead of 2 — caught by inspecting rendered packet count, not by
  // reading the code.
  const dropRows = rows >= 5 ? [0, rows - 1] : [0];
  const surviveRows = Array.from({ length: rows }, (_, i) => i).filter((i) => !dropRows.includes(i));

  const [briefX, searchX, verifyX, reportX] = NODE_X;
  const entryY = rowY[entryRow];

  const packets: { name: string; waypoints: Waypoint[] }[] = [];

  // the single entry packet: BRIEF -> SEARCH, one row only
  packets.push({
    name: `${ns}-entry`,
    waypoints: [
      { t: 0.0, x: briefX, y: entryY, opacity: 0, colorVar: "--radar-sweep" },
      { t: 0.02, x: briefX + 0.02, y: entryY, opacity: 1, colorVar: "--radar-sweep" },
      { t: 0.23, x: searchX - 0.02, y: entryY, opacity: 1, colorVar: "--radar-sweep" },
      { t: 0.25, x: searchX, y: entryY, opacity: 0, colorVar: "--radar-sweep" },
      { t: 1.0, x: searchX, y: entryY, opacity: 0, colorVar: "--radar-sweep" },
    ],
  });

  // one fan packet per row: SEARCH -> VERIFY (fanning out), then either
  // drop-and-fade (mute) or continue-and-survive (green) to REPORT, where
  // survivors settle into a small stacked offset and hold before fading
  // for the next cycle.
  rowY.forEach((y, i) => {
    const survives = surviveRows.includes(i);
    const stackIndex = surviveRows.indexOf(i);
    const stackOffset = (stackIndex - (surviveRows.length - 1) / 2) * (0.5 / rows);

    const base: Waypoint[] = [
      { t: 0.25, x: searchX, y: entryY, opacity: 0, colorVar: "--radar-sweep" },
      { t: 0.27, x: searchX + 0.03, y: lerp(entryY, y, 0.15), opacity: 1, colorVar: "--radar-sweep" },
      { t: 0.45, x: verifyX, y, opacity: 1, colorVar: "--radar-sweep" },
    ];

    const waypoints: Waypoint[] = survives
      ? [
          ...base,
          { t: 0.47, x: verifyX + 0.015, y, opacity: 1, colorVar: "--lane-find" },
          { t: 0.65, x: reportX, y, opacity: 1, colorVar: "--lane-find" },
          { t: 0.85, x: reportX, y: y + stackOffset, opacity: 1, colorVar: "--lane-find" },
          { t: 0.88, x: reportX, y: y + stackOffset, opacity: 0, colorVar: "--lane-find" },
          { t: 1.0, x: reportX, y: y + stackOffset, opacity: 0, colorVar: "--lane-find" },
        ]
      : [
          ...base,
          { t: 0.47, x: verifyX + 0.02, y: Math.min(y + 0.05, 0.94), opacity: 0.8, colorVar: "--mute" },
          { t: 0.58, x: verifyX + 0.08, y: Math.min(y + 0.18, 0.97), opacity: 0, colorVar: "--mute" },
          { t: 1.0, x: verifyX + 0.08, y: Math.min(y + 0.18, 0.97), opacity: 0, colorVar: "--mute" },
        ];

    packets.push({ name: `${ns}-row${i}`, waypoints });
  });

  return { rowY, packets, entryRow };
}

/**
 * "Inside the engine" connector — a server-rendered, CSS-only dot band
 * telling the actual story of the 4 stages: a packet enters at BRIEF on
 * one row, fans out across all rows at SEARCH, a share of them drop out
 * (fall and fade, mute) at VERIFY while the rest continue in green, and
 * survivors stack into a small pile at REPORT before the loop resets.
 * Every node (BRIEF/SEARCH/VERIFY/REPORT) sits in a CornerBrackets frame
 * with a mono label; dotted connectors drop from each node into its card
 * below. Pure CSS keyframes (each packet's full path is computed here at
 * render time into its own @keyframes block, the same technique as the
 * H1 typewriter) — no client JS, so this stays a plain Server Component.
 * prefers-reduced-motion freezes every packet at the last meaningful
 * point in its own story (mid-fall for a dropped packet, stacked at
 * REPORT for a survivor) — one static frame that tells the whole
 * narrative without needing motion to follow it.
 */
export default function StageTrace({ orientation }: { orientation: Orientation }) {
  const rows = orientation === "horizontal" ? 5 : 3;
  const { rowY, packets } = buildTrace(orientation, rows);

  const bandRowStyle = (y: number): CSSProperties =>
    orientation === "horizontal"
      ? { top: `${y * 100}%`, left: 0, right: 0, height: 3 }
      : { left: `${y * 100}%`, top: 0, bottom: 0, width: 3 };

  return (
    <div className={orientation === "horizontal" ? "w-full" : "h-full"}>
      {/* nodes: mono label in a CornerBrackets frame, at each stage's x */}
      <div className={orientation === "horizontal" ? "relative h-6 w-full" : "relative h-full w-6"}>
        {NODE_X.map((x, i) => (
          <div
            key={NODE_LABELS[i]}
            className="absolute flex items-center justify-center"
            style={
              orientation === "horizontal"
                ? { left: `${x * 100}%`, top: "50%", transform: "translate(-50%, -50%)" }
                : { top: `${x * 100}%`, left: "50%", transform: "translate(-50%, -50%)" }
            }
          >
            <span className="relative px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.06em] text-text-mute">
              <CornerBrackets size={8} inset={2} />
              {NODE_LABELS[i]}
            </span>
          </div>
        ))}
      </div>

      {/* the dot band itself: faint rows (CSS background pattern, not
          solid lines) plus the animated packets */}
      <div
        className={
          orientation === "horizontal"
            ? "relative mt-1 h-12 w-full"
            : "relative mt-1 h-full w-12"
        }
      >
        {rowY.map((y, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute"
            style={{
              ...bandRowStyle(y),
              backgroundImage: "radial-gradient(var(--radar-dot) 1.1px, transparent 1.2px)",
              backgroundSize: orientation === "horizontal" ? "7px 3px" : "3px 7px",
            }}
          />
        ))}

        {packets.map((p) => (
          <span
            key={p.name}
            aria-hidden="true"
            className="st-packet absolute h-[5px] w-[5px]"
            style={{ animationName: p.name, ...staticState(p.waypoints, orientation) }}
          />
        ))}
      </div>

      {/* dotted connectors from each node down (horizontal) / across
          (vertical) into its card below */}
      <div className={orientation === "horizontal" ? "relative h-4 w-full" : "relative h-full w-4"}>
        {NODE_X.map((x, i) => (
          <span
            key={NODE_LABELS[i]}
            aria-hidden="true"
            className={
              orientation === "horizontal"
                ? "absolute top-0 bottom-0 border-l border-dashed border-rule"
                : "absolute left-0 right-0 border-t border-dashed border-rule"
            }
            style={orientation === "horizontal" ? { left: `${x * 100}%` } : { top: `${x * 100}%` }}
          />
        ))}
      </div>

      <style>{`
        .st-packet {
          animation-duration: ${CYCLE_S}s;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
          transition: background-color 200ms ease, opacity 200ms ease;
        }
        ${packets.map((p) => buildKeyframes(p.name, p.waypoints, orientation)).join("\n")}
        @media (prefers-reduced-motion: reduce) {
          .st-packet {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
