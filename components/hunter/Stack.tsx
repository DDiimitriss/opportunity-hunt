"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Section from "./Section";

// Each label is drawn on two lines (readable on phones); `label` is what
// screen readers hear, as one phrase.
const NODES = [
  { label: "Open web", lines: ["Open", "web"], x: 200, y: 46 },
  { label: "Page extraction", lines: ["Page", "extraction"], x: 352, y: 140 },
  { label: "Reasoning layer", lines: ["Reasoning", "layer"], x: 352, y: 300 },
  { label: "Evidence vault", lines: ["Evidence", "vault"], x: 200, y: 394 },
  { label: "Source citation", lines: ["Source", "citation"], x: 48, y: 300 },
  { label: "Gaps listed", lines: ["Gaps", "listed"], x: 48, y: 140 },
];

// Box size and the two baselines, in SVG units (font 14).
const BOX_W = 120;
const BOX_H = 46;
const LINE_1_DY = -3.5;
const LINE_2_DY = 13.5;

// Where the line from HUNTER (200, 220) to a node's centre meets that node's
// box edge — connectors, dots and their end points stop there, not inside the box.
const CX = 200;
const CY = 220;
function edgePoint(n: { x: number; y: number }) {
  const dx = n.x - CX;
  const dy = n.y - CY;
  const s = Math.min(
    dx === 0 ? Infinity : BOX_W / 2 / Math.abs(dx),
    dy === 0 ? Infinity : BOX_H / 2 / Math.abs(dy)
  );
  return { x: n.x - dx * s, y: n.y - dy * s };
}

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

// Entry sequence (once, on scroll into view).
const CONNECTOR_DURATION = 1100;
const CONNECTOR_STAGGER = 140;
const NODE_DURATION = 700;
const NODE_GAP = 150;
const BRACKET_DURATION = 600;
const REVEAL_FADE_DURATION = 300; // crossfade: solid reveal -> dashed texture

// Ambient loop (infinite, starts once the entry sequence finishes).
const DOT_TRAVEL_DURATION = 4500;
const DOT_TRAVEL_STAGGER = 750;
const DASH_DRIFT_DURATION = 8000;
const ORBIT_DURATION = 24000;

const connectorDelay = (i: number) => i * CONNECTOR_STAGGER;
const connectorFinish = (i: number) => connectorDelay(i) + CONNECTOR_DURATION;
const nodeDelay = (i: number) => connectorFinish(i) + NODE_GAP;
const nodeFinish = (i: number) => nodeDelay(i) + NODE_DURATION;
// Brackets close the sequence last, once the final node has landed.
const bracketDelay = nodeFinish(NODES.length - 1);
const ENTRY_DURATION = bracketDelay + BRACKET_DURATION;

/* Static projected constellation (spec §7C).
   Rotation and z-depth land in Phase 3; the flat form must read first.

   Entry motion (once, on scroll into view): connectors draw outward from
   HUNTER, nodes fade + rise in as their connector completes, corner
   brackets close last — ~3.25s total.

   Ambient loop (starts once entry finishes, infinite until unmounted):
   dots travel outward from HUNTER along each connector, the connectors'
   dashed texture drifts outward, and a dashed ring orbits HUNTER.

   Instant final state, no ambient loop, under prefers-reduced-motion. */
export default function Stack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [ambient, setAmbient] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedMotion(true);
      setDrawn(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!drawn || reducedMotion) return;
    const id = setTimeout(() => setAmbient(true), ENTRY_DURATION);
    return () => clearTimeout(id);
  }, [drawn, reducedMotion]);

  const t = (ms: number) => (reducedMotion ? "0ms" : `${ms}ms`);

  return (
    <Section
      index="07"
      tag="Stack"
      title="The pipeline, end to end."
      tone="ink"
      spineAt={2}
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div ref={wrapRef} className="relative mx-auto w-full max-w-[470px]">
          <svg viewBox="-14 0 428 440" role="group" aria-label="Hunt pipeline" className="h-full w-full">
            {/* radial connectors — texture path (A) + solid draw-in reveal (B) */}
            <g stroke="var(--color-rule-invert)" strokeDasharray="2 5" fill="none">
              {NODES.map((n, i) => (
                <g key={n.label}>
                  {/* A: resting dashed texture — fades in as B's draw completes,
                      then drifts outward once the ambient loop starts */}
                  <path
                    d={`M${CX} ${CY} L${edgePoint(n).x} ${edgePoint(n).y}`}
                    style={{
                      opacity: drawn ? 1 : 0,
                      animation:
                        ambient && !reducedMotion
                          ? `stack-dash-drift ${DASH_DRIFT_DURATION}ms linear infinite`
                          : undefined,
                      transition: reducedMotion
                        ? "none"
                        : `opacity ${REVEAL_FADE_DURATION}ms ${EASE}`,
                      transitionDelay: t(connectorFinish(i)),
                    }}
                  />
                  {/* B: solid draw-in reveal — fades out once fully drawn,
                      leaving A visible */}
                  <path
                    d={`M${CX} ${CY} L${edgePoint(n).x} ${edgePoint(n).y}`}
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={drawn ? 0 : 1}
                    style={{
                      opacity: drawn ? 0 : 1,
                      transition: reducedMotion
                        ? "none"
                        : `stroke-dashoffset ${CONNECTOR_DURATION}ms ${EASE}, opacity ${REVEAL_FADE_DURATION}ms ${EASE}`,
                      transitionDelay: reducedMotion
                        ? undefined
                        : `${connectorDelay(i)}ms, ${connectorFinish(i)}ms`,
                    }}
                  />
                </g>
              ))}
            </g>

            {/* accent dots — ambient: travel outward from HUNTER on loop.
                Reduced motion: static at their old entry-arrival position. */}
            <g fill="var(--color-accent)">
              {NODES.map((n, i) => {
                const end = edgePoint(n);
                if (reducedMotion) {
                  // Unchanged positions (34–58% of the way to the node centre):
                  // all lie on the shortened connector, outside every box.
                  const frac = 0.34 + (i % 3) * 0.12;
                  return (
                    <circle
                      key={n.label}
                      cx={CX + (n.x - CX) * frac}
                      cy={CY + (n.y - CY) * frac}
                      r={2}
                    />
                  );
                }
                const style: CSSProperties = ambient
                  ? ({
                      opacity: 0,
                      animation: `stack-dot-travel ${DOT_TRAVEL_DURATION}ms linear infinite`,
                      animationDelay: `${i * DOT_TRAVEL_STAGGER}ms`,
                      "--dot-dx": `${end.x - CX}px`,
                      "--dot-dy": `${end.y - CY}px`,
                    } as CSSProperties)
                  : { opacity: 0 };
                return <circle key={n.label} cx={200} cy={220} r={2} style={style} />;
              })}
            </g>

            {/* satellite nodes — fade up after their connector draws */}
            {NODES.map((n, i) => (
              <g
                key={n.label}
                role="img"
                aria-label={n.label}
                style={{
                  opacity: drawn ? 1 : 0,
                  transform: drawn ? "translateY(0)" : "translateY(8px)",
                  transition: reducedMotion
                    ? "none"
                    : `opacity ${NODE_DURATION}ms ${EASE}, transform ${NODE_DURATION}ms ${EASE}`,
                  transitionDelay: t(nodeDelay(i)),
                }}
              >
                <rect
                  x={n.x - BOX_W / 2}
                  y={n.y - BOX_H / 2}
                  width={BOX_W}
                  height={BOX_H}
                  fill="none"
                  stroke="var(--color-rule-invert)"
                />
                <text
                  aria-hidden="true"
                  textAnchor="middle"
                  className="fill-[var(--color-text-invert)] font-mono text-[14px] uppercase tracking-[0.08em]"
                >
                  <tspan x={n.x} y={n.y + LINE_1_DY}>
                    {n.lines[0]}
                  </tspan>
                  <tspan x={n.x} y={n.y + LINE_2_DY}>
                    {n.lines[1]}
                  </tspan>
                </text>
              </g>
            ))}

            {/* orbit ring — ambient only, sits behind the HUNTER mark and
                brackets; never contains or rotates any text */}
            <circle
              cx={200}
              cy={220}
              r={58}
              fill="none"
              stroke="var(--color-accent)"
              strokeOpacity={0.35}
              strokeWidth={1}
              strokeDasharray="3 9"
              style={{
                opacity: reducedMotion ? 1 : ambient ? 1 : 0,
                transformOrigin: "200px 220px",
                transition: reducedMotion ? "none" : `opacity 600ms ${EASE}`,
                animation:
                  ambient && !reducedMotion
                    ? `stack-orbit-spin ${ORBIT_DURATION}ms linear infinite`
                    : undefined,
              }}
            />

            {/* center mark — one named image for screen readers */}
            <g role="img" aria-label="Hunter">
              <rect x="146" y="196" width="108" height="48" fill="var(--color-ink)" stroke="var(--color-rule-invert)" />
              <text
                aria-hidden="true"
                x="200"
                y="225"
                textAnchor="middle"
                className="fill-[var(--color-text-invert)] font-mono text-[14px] font-medium uppercase tracking-[0.08em]"
              >
                Hunter
              </text>
            </g>

            {/* corner brackets — close the sequence last */}
            <g stroke="var(--color-accent)" strokeWidth="1.5" fill="none">
              <path
                d="M140 202 L140 190 L152 190"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={drawn ? 0 : 1}
                style={{
                  transition: reducedMotion
                    ? "none"
                    : `stroke-dashoffset ${BRACKET_DURATION}ms ${EASE}`,
                  transitionDelay: t(bracketDelay),
                }}
              />
              <path
                d="M248 190 L260 190 L260 202"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={drawn ? 0 : 1}
                style={{
                  transition: reducedMotion
                    ? "none"
                    : `stroke-dashoffset ${BRACKET_DURATION}ms ${EASE}`,
                  transitionDelay: t(bracketDelay),
                }}
              />
              <path
                d="M260 238 L260 250 L248 250"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={drawn ? 0 : 1}
                style={{
                  transition: reducedMotion
                    ? "none"
                    : `stroke-dashoffset ${BRACKET_DURATION}ms ${EASE}`,
                  transitionDelay: t(bracketDelay),
                }}
              />
              <path
                d="M152 250 L140 250 L140 238"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={drawn ? 0 : 1}
                style={{
                  transition: reducedMotion
                    ? "none"
                    : `stroke-dashoffset ${BRACKET_DURATION}ms ${EASE}`,
                  transitionDelay: t(bracketDelay),
                }}
              />
            </g>
          </svg>
        </div>

        <div className="max-w-[34ch] lg:text-right">
          <p className="font-mono text-[11px] uppercase leading-[1.8] tracking-[0.06em] text-text-mute">
            No black box.
            <br />
            Every stage leaves a trace —
            <br />
            <span className="text-accent">and the trace is the product.</span>
          </p>
        </div>
      </div>
    </Section>
  );
}
