/**
 * Decorative dot-field wave behind the hero diagram — ambient texture
 * for the lower hero band. Pure inline SVG + CSS, no client JS, so it
 * renders and animates before (and without) hydration.
 *
 * Three overlapping dot masses (like distant hills / a data cloud),
 * each its own <pattern> tile spacing (density) and its own <mask>.
 * The mask's white silhouette is a wide, ragged bezier shape run
 * through a Gaussian blur, so dots dissolve gradually in every
 * direction — denser toward the middle of each bank, thinning to
 * nothing at the fringes — rather than cutting off at a hard edge.
 * No drawn line anywhere: the shape is entirely where dots are and
 * are not. A single shared bottom-to-top gradient mask dissolves
 * every mass upward before it reaches the body copy above (identical
 * gradient bounds per layer, so one shared instance is visually
 * equivalent to three separate ones).
 *
 * viewBox is 1600x500 with NO preserveAspectRatio override (so it
 * scales uniformly, not stretched) — an earlier version used
 * preserveAspectRatio="none" on an 800-wide viewBox, which stretched
 * every dot ~2.3x horizontally once the real container (~1800px)
 * scaled it. Uniform scaling may letterbox slightly against the
 * actual container aspect ratio; that's the correct tradeoff for
 * dots that read as circles instead of ellipses.
 *
 * Drift: CSS `transform` does not reliably animate an SVG <pattern>
 * element itself, so each layer's dot-filled <rect> is wrapped in
 * its own <g> and *that* is what animates — the rect is drawn wider
 * than the viewBox (overhang on both sides) so it still covers the
 * masked area at every point in the translate loop. Each layer's
 * translate distance is a whole number of its own tile widths (10 /
 * 8 / 6 tiles respectively), large enough to read as visible motion.
 */
export default function DotWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[70%] overflow-hidden"
    >
      <style>{`
        @keyframes dotwave-drift-1 {
          from { transform: translateX(0); }
          to { transform: translateX(60px); }
        }
        @keyframes dotwave-drift-2 {
          from { transform: translateX(0); }
          to { transform: translateX(72px); }
        }
        @keyframes dotwave-drift-3 {
          from { transform: translateX(0); }
          to { transform: translateX(78px); }
        }
        .dotwave-drift-1 { animation: dotwave-drift-1 24s linear infinite; }
        .dotwave-drift-2 { animation: dotwave-drift-2 34s linear infinite; }
        .dotwave-drift-3 { animation: dotwave-drift-3 46s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .dotwave-drift-1,
          .dotwave-drift-2,
          .dotwave-drift-3 {
            animation: none;
          }
        }
      `}</style>
      <svg viewBox="0 0 1600 500" width="100%" height="100%">
        <defs>
          {/* densest, most foreground mass */}
          <pattern id="dotwave-dots-1" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1" fill="var(--color-ink)" />
          </pattern>
          {/* mid mass */}
          <pattern id="dotwave-dots-2" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="0.9" fill="var(--color-ink)" />
          </pattern>
          {/* sparsest, farthest-back mass */}
          <pattern id="dotwave-dots-3" width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="6.5" cy="6.5" r="0.8" fill="var(--color-ink)" />
          </pattern>

          <filter
            id="dotwave-blur"
            filterUnits="userSpaceOnUse"
            x="-100"
            y="-83"
            width="1800"
            height="667"
          >
            <feGaussianBlur stdDeviation="18" />
          </filter>

          {/* full-width, overlapping, ragged silhouettes — no gaps at either edge.
              Rescaled from the previous 800x300 viewBox (x2, y*5/3). */}
          <mask id="dotwave-mask-1" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="500">
            <rect width="1600" height="500" fill="black" />
            <path
              filter="url(#dotwave-blur)"
              d="M0,500 L0,350 C100,300 180,367 280,317 C380,267 460,342 560,292 C660,242 740,325 840,275 C940,225 1020,300 1120,250 C1220,200 1300,283 1400,233 C1480,192 1540,250 1600,217 L1600,500 Z"
              fill="white"
            />
          </mask>
          <mask id="dotwave-mask-2" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="500">
            <rect width="1600" height="500" fill="black" />
            <path
              filter="url(#dotwave-blur)"
              d="M0,500 L0,400 C120,350 200,408 300,367 C400,325 490,392 600,342 C710,292 790,367 900,317 C1010,267 1090,342 1200,292 C1310,242 1390,317 1500,267 L1600,292 L1600,500 Z"
              fill="white"
            />
          </mask>
          <mask id="dotwave-mask-3" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="500">
            <rect width="1600" height="500" fill="black" />
            <path
              filter="url(#dotwave-blur)"
              d="M0,500 L0,442 C140,408 220,450 320,417 C420,383 510,442 620,400 C730,358 810,425 920,383 C1030,342 1110,408 1220,367 C1330,325 1410,392 1520,350 L1600,367 L1600,500 Z"
              fill="white"
            />
          </mask>

          <linearGradient id="dotwave-fade" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="dotwave-fade-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="500">
            <rect width="1600" height="500" fill="url(#dotwave-fade)" />
          </mask>
        </defs>

        <g mask="url(#dotwave-fade-mask)">
          <g mask="url(#dotwave-mask-3)" opacity="0.10">
            <g className="dotwave-drift-3">
              <rect x="-200" width="2000" height="500" fill="url(#dotwave-dots-3)" />
            </g>
          </g>
          <g mask="url(#dotwave-mask-2)" opacity="0.16">
            <g className="dotwave-drift-2">
              <rect x="-200" width="2000" height="500" fill="url(#dotwave-dots-2)" />
            </g>
          </g>
          <g mask="url(#dotwave-mask-1)" opacity="0.28">
            <g className="dotwave-drift-1">
              <rect x="-200" width="2000" height="500" fill="url(#dotwave-dots-1)" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
