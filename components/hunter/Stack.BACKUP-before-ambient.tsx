"use client";

import { useEffect, useRef, useState } from "react";
import Section from "./Section";

const NODES = [
  { label: "Open web", x: 200, y: 46 },
  { label: "Page extraction", x: 352, y: 140 },
  { label: "Reasoning layer", x: 352, y: 300 },
  { label: "Evidence vault", x: 200, y: 394 },
  { label: "Source citation", x: 48, y: 300 },
  { label: "Confidence flag", x: 48, y: 140 },
];

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const CONNECTOR_DURATION = 700;
const CONNECTOR_STAGGER = 90;
const NODE_DURATION = 500;
const NODE_GAP = 150;
const DOT_DURATION = 300;
const BRACKET_DURATION = 400;

const connectorDelay = (i: number) => i * CONNECTOR_STAGGER;
const connectorFinish = (i: number) => connectorDelay(i) + CONNECTOR_DURATION;
const nodeDelay = (i: number) => connectorFinish(i) + NODE_GAP;
const nodeFinish = (i: number) => nodeDelay(i) + NODE_DURATION;
const dotDelay = (i: number) => connectorFinish(i);
// Brackets close the sequence last, once the final node has landed.
const bracketDelay = nodeFinish(NODES.length - 1);

/* Static projected constellation (spec §7C).
   Rotation and z-depth land in Phase 3; the flat form must read first.

   Entry motion (once, on scroll into view): connectors draw outward from
   HUNTER, nodes fade + rise in as their connector completes, accent dots
   arrive on connector completion, corner brackets close last. Total
   sequence ~2.2s. Instant final state under prefers-reduced-motion. */
export default function Stack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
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
        <div ref={wrapRef} className="relative mx-auto w-full max-w-[440px]">
          <svg viewBox="0 0 400 440" className="h-full w-full">
            {/* radial connectors */}
            <g stroke="var(--color-rule-invert)" strokeDasharray="2 5" fill="none">
              {NODES.map((n, i) => (
                <path
                  key={n.label}
                  d={`M200 220 L${n.x} ${n.y}`}
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={drawn ? 0 : 1}
                  style={{
                    transition: reducedMotion
                      ? "none"
                      : `stroke-dashoffset ${CONNECTOR_DURATION}ms ${EASE}`,
                    transitionDelay: t(connectorDelay(i)),
                  }}
                />
              ))}
            </g>

            {/* accent dots — single arrival on their connector's completion */}
            <g fill="var(--color-accent)">
              {NODES.map((n, i) => {
                const frac = 0.34 + (i % 3) * 0.12;
                return (
                  <circle
                    key={n.label}
                    cx={200 + (n.x - 200) * frac}
                    cy={220 + (n.y - 220) * frac}
                    r={drawn ? 2 : 0}
                    style={{
                      transition: reducedMotion ? "none" : `r ${DOT_DURATION}ms ${EASE}`,
                      transitionDelay: t(dotDelay(i)),
                    }}
                  />
                );
              })}
            </g>

            {/* satellite nodes — fade up after their connector draws */}
            {NODES.map((n, i) => (
              <g
                key={n.label}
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
                  x={n.x - 52}
                  y={n.y - 13}
                  width="104"
                  height="26"
                  fill="none"
                  stroke="var(--color-rule-invert)"
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  className="fill-[var(--color-text-invert)] font-mono text-[8.5px] uppercase tracking-[0.08em]"
                >
                  {n.label}
                </text>
              </g>
            ))}

            {/* center mark */}
            <rect x="146" y="196" width="108" height="48" fill="var(--color-ink)" stroke="var(--color-rule-invert)" />
            <text
              x="200"
              y="225"
              textAnchor="middle"
              className="fill-[var(--color-text-invert)] font-mono text-[10px] font-medium uppercase tracking-[0.08em]"
            >
              Hunter
            </text>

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
