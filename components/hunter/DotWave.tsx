/**
 * Decorative dot-field wave behind the hero diagram — ambient texture
 * for the lower hero band. Pure inline SVG + CSS, no client JS, so it
 * renders and animates before (and without) hydration.
 *
 * A tiled <pattern> of one <circle> is masked into a single broad
 * crest shape, then additionally faded bottom-to-top so the field
 * dies out before reaching the body copy above. The tile drifts
 * sideways via a CSS-animated `transform` on the <pattern> itself
 * (SVG2; the pattern's own coordinate space is userSpaceOnUse, so a
 * translateX equal to one tile width loops seamlessly).
 */
export default function DotWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[55%] overflow-hidden"
    >
      <style>{`
        @keyframes dotwave-drift {
          from { transform: translateX(0); }
          to { transform: translateX(24px); }
        }
        .dotwave-pattern {
          animation: dotwave-drift 28s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .dotwave-pattern {
            animation: none;
          }
        }
      `}</style>
      <svg viewBox="0 0 800 300" preserveAspectRatio="none" width="100%" height="100%">
        <defs>
          <pattern
            id="dotwave-dots"
            className="dotwave-pattern"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="12" cy="12" r="1.4" fill="var(--color-ink)" fillOpacity="0.18" />
          </pattern>

          <mask id="dotwave-crest" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="300">
            <rect width="800" height="300" fill="black" />
            <path d="M0,220 Q400,120 800,220 L800,300 L0,300 Z" fill="white" />
          </mask>

          <linearGradient id="dotwave-fade" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="dotwave-fade-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="300">
            <rect width="800" height="300" fill="url(#dotwave-fade)" />
          </mask>
        </defs>

        <g mask="url(#dotwave-fade-mask)">
          <g mask="url(#dotwave-crest)">
            <rect width="800" height="300" fill="url(#dotwave-dots)" />
          </g>
          <path
            d="M0,220 Q400,120 800,220"
            fill="none"
            stroke="var(--color-accent)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
}
