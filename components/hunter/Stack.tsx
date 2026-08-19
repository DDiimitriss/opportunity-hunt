import Section from "./Section";

const NODES = [
  { label: "Open web", x: 200, y: 46 },
  { label: "Page extraction", x: 352, y: 140 },
  { label: "Reasoning layer", x: 352, y: 300 },
  { label: "Evidence vault", x: 200, y: 394 },
  { label: "Source citation", x: 48, y: 300 },
  { label: "Confidence flag", x: 48, y: 140 },
];

/* Static projected constellation (spec §7C).
   Rotation and z-depth land in Phase 3; the flat form must read first. */
export default function Stack() {
  return (
    <Section
      index="07"
      tag="Stack"
      title="The pipeline, end to end."
      tone="ink"
      spineAt={2}
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div className="relative mx-auto w-full max-w-[440px]">
          <svg viewBox="0 0 400 440" className="h-full w-full">
            {/* radial connectors */}
            <g stroke="var(--color-rule-invert)" strokeDasharray="2 5" fill="none">
              {NODES.map((n) => (
                <path key={n.label} d={`M200 220 L${n.x} ${n.y}`} />
              ))}
            </g>

            {/* drifting dots on the lines */}
            <g fill="var(--color-accent)">
              {NODES.map((n, i) => {
                const t = 0.34 + (i % 3) * 0.12;
                return (
                  <circle
                    key={n.label}
                    cx={200 + (n.x - 200) * t}
                    cy={220 + (n.y - 220) * t}
                    r="2"
                  />
                );
              })}
            </g>

            {/* satellite nodes */}
            {NODES.map((n) => (
              <g key={n.label}>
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
            <g stroke="var(--color-accent)" strokeWidth="1.5" fill="none">
              <path d="M140 202 L140 190 L152 190" />
              <path d="M248 190 L260 190 L260 202" />
              <path d="M260 238 L260 250 L248 250" />
              <path d="M152 250 L140 250 L140 238" />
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
