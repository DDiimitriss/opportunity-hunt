/**
 * Animated four-stage process diagram for §03 (Process).
 * Server Component — pure CSS + inline SVG, no client JS.
 *
 * Each icon self-draws on an SVG stroke-dashoffset loop, with an
 * accent shape popping in partway through (ph-appear) and small
 * dashed "marching" details layered on top (ph-march / ph-march-slow).
 * Negative animation-delays stagger the four icons so they read as
 * already mid-cycle at different offsets, not four clocks ticking in
 * sync.
 *
 * Colour mapping from the reference build (stated per house process):
 *   #D64518 -> var(--color-accent)     (direct match)
 *   #54504A -> var(--color-text-mute)  (base icon linework)
 *   #C7C2BA -> var(--color-rule)       (column-to-column connectors —
 *     matches the role every other faint line in this codebase uses
 *     this token for, including the existing connector in Process.tsx)
 *
 * Reduced motion: every element's stroke-dashoffset/opacity/transform
 * happens to fall back to its own CSS-initial value when the
 * animation is removed (0, 1, and `none` respectively), and those
 * initial values already equal each animation's finished state — so
 * disabling the animation alone would already leave every icon fully
 * drawn and visible, not blank. Explicit final-state values are set
 * below anyway, as a deliberate belt-and-suspenders measure rather
 * than relying on that implicit fallback.
 */

const STAGES = [
  { label: "Brief in >" },
  { label: "Data in >" },
  { label: "Proof out >" },
  { label: "Report >" },
] as const;

function DataInIcon() {
  return (
    <svg
      width="52"
      height="42"
      viewBox="0 0 52 42"
      fill="none"
      stroke="var(--color-text-mute)"
      strokeWidth="1.5"
    >
      <g strokeDasharray="130" className="ph-draw" style={{ animationDelay: "-11.97s" }}>
        <rect x="1.5" y="6.5" width="43" height="29" />
        <path d="M1.5 13.5H44.5" />
        <path d="M5.5 10h3M10.5 10h3" />
      </g>
      <rect
        x="18"
        y="21"
        width="9"
        height="9"
        fill="var(--color-accent)"
        stroke="none"
        style={{ transformOrigin: "22.5px 25.5px" }}
        className="ph-appear"
      />
      <path d="M31 25.5h8M31 29.5h5" strokeDasharray="2 2" className="ph-march" />
    </svg>
  );
}

function DecisionIcon() {
  return (
    <svg
      width="52"
      height="42"
      viewBox="0 0 52 42"
      fill="none"
      stroke="var(--color-accent)"
      strokeWidth="1.4"
    >
      <g strokeDasharray="130" className="ph-draw" style={{ animationDelay: "-8.89s" }}>
        <path d="M4 9h9l22 24h9" />
        <path d="M4 33h9l22-24h9" />
        <path d="M40 5.5l4 3.5-4 3.5" strokeLinejoin="round" />
        <path d="M40 29.5l4 3.5-4 3.5" strokeLinejoin="round" />
      </g>
      <path
        d="M4 21h10"
        stroke="var(--color-text-mute)"
        strokeDasharray="2 2"
        className="ph-march"
      />
    </svg>
  );
}

function ExecutionIcon() {
  return (
    <svg
      width="52"
      height="42"
      viewBox="0 0 52 42"
      fill="none"
      stroke="var(--color-text-mute)"
      strokeWidth="1.5"
    >
      <g strokeDasharray="130" className="ph-draw" style={{ animationDelay: "-5.82s" }}>
        <path d="M2.5 33.5V8.5h14l4 5h22v20z" />
        <path d="M6 28.5h3M11 28.5h3M16 28.5h3" />
      </g>
      <path
        d="M31.9 22.6l4.6-2.6 4.6 2.6v5.3l-4.6 2.6-4.6-2.6z"
        fill="var(--color-accent)"
        stroke="var(--color-accent)"
        style={{ transformOrigin: "36.5px 25.5px", animationDelay: "-5.82s" }}
        className="ph-appear"
      />
    </svg>
  );
}

function ResultIcon() {
  return (
    <svg
      width="52"
      height="42"
      viewBox="0 0 52 42"
      fill="none"
      stroke="var(--color-text-mute)"
      strokeWidth="1.5"
    >
      <rect
        x="2.5"
        y="6.5"
        width="34"
        height="29"
        strokeDasharray="3 3"
        className="ph-march-slow"
      />
      <g
        stroke="var(--color-accent)"
        strokeWidth="1.4"
        strokeDasharray="130"
        className="ph-draw"
        style={{ animationDelay: "-3.02s" }}
      >
        <path d="M11 29L28 13" />
        <path d="M21 13h7v7" />
      </g>
    </svg>
  );
}

const ICONS = [DataInIcon, DecisionIcon, ExecutionIcon, ResultIcon];

export default function ProcessDiagram() {
  return (
    <div aria-hidden="true" className="mt-14">
      <style>{`
        @keyframes ph-march { to { stroke-dashoffset: -12 } }
        @keyframes ph-march-slow { to { stroke-dashoffset: -12 } }
        @keyframes ph-draw {
          0%   { stroke-dashoffset: 130; opacity: 0 }
          1%   { opacity: 1 }
          10%  { stroke-dashoffset: 0 }
          100% { stroke-dashoffset: 0; opacity: 1 }
        }
        @keyframes ph-appear {
          0%, 5%   { opacity: 0; transform: scale(.5) }
          9%       { opacity: 1; transform: scale(1.15) }
          12%,100% { opacity: 1; transform: scale(1) }
        }
        @keyframes ph-beam {
          0%   { left: 0;    opacity: 0 }
          2%   { opacity: 1 }
          97%  { opacity: 1 }
          100% { left: 100%; opacity: 0 }
        }
        .ph-draw   { animation: ph-draw 12s linear infinite }
        .ph-appear { animation: ph-appear 12s linear infinite }
        .ph-march  { animation: ph-march 3.2s linear infinite }
        .ph-march-slow { animation: ph-march-slow 5s linear infinite }
        .ph-beam   { animation: ph-beam 12s linear infinite }
        @media (prefers-reduced-motion: reduce) {
          .ph-draw, .ph-appear, .ph-march, .ph-march-slow, .ph-beam { animation: none }
          .ph-draw { stroke-dashoffset: 0; opacity: 1; }
          .ph-appear { opacity: 1; transform: scale(1); }
          .ph-march, .ph-march-slow { stroke-dashoffset: 0; }
          .ph-beam { display: none; }
        }
      `}</style>
      <div className="relative">
        <span
          aria-hidden="true"
          className="ph-beam pointer-events-none absolute top-[21px] left-0 hidden h-[5px] w-[5px] rounded-full bg-accent sm:block"
        />
        <div className="grid grid-cols-2 gap-y-10 sm:grid-cols-4 sm:gap-x-4">
          {STAGES.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <div key={s.label} className="flex items-start">
                <div>
                  <div>
                    <Icon />
                  </div>
                </div>
                {i < STAGES.length - 1 && (
                  <svg
                    viewBox="0 0 40 12"
                    preserveAspectRatio="none"
                    className="mt-[15px] hidden h-3 flex-1 sm:block"
                  >
                    <path
                      d="M0 6H32"
                      stroke="var(--color-rule)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                      fill="none"
                    />
                    <path
                      d="M28 2L34 6L28 10"
                      stroke="var(--color-rule)"
                      strokeWidth="1"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
