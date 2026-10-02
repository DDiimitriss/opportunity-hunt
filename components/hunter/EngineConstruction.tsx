/**
 * Engine Room's own "construction layer" — the blueprint decoration the
 * homepage's Section.tsx/GridLines.tsx/primitives.tsx already establish
 * (vertical column guides, "+" crosshairs, numbered section tags), built
 * fresh here rather than imported because:
 * - GridLines.tsx is a 'use client' component (scroll-triggered draw-in +
 *   reduced-motion detection) scoped to a single section's own box. This
 *   mission asks for guide lines spanning the full page, behind every
 *   section, as a plain Server Component — a different shape of the same
 *   idea, not a drop-in reuse. Mounting the SAME horizontal line
 *   positions inside each section (no scroll animation needed here) reads
 *   as one continuous set of lines down the page without needing to
 *   measure real layout height client-side.
 * - primitives.tsx's SectionTag fills its index chip with `bg-accent`.
 *   This layer is explicitly barred from amber/accent (Start Engine owns
 *   the one accent moment per screen), so the chip here uses panel/mute
 *   tokens instead — same two-chip shape, different fill.
 *
 * Everything here is decorative: aria-hidden and pointer-events-none, so
 * it never intercepts clicks or gets read by assistive tech.
 */

/**
 * Vertical guide lines on the page's 4-column grid (after a 20% rail,
 * then every 20%), full section height, plus a small "+" mark at the top
 * of each line — i.e. at this section's boundary with whatever precedes
 * it. Mount once per section, as that section's own first child, so the
 * lines sit behind that section's content; stacked sections produce one
 * visually continuous set of lines down the whole page.
 */
export function EngineGrid({ tone = "paper" }: { tone?: "paper" | "warm" }) {
  const ruleToken = tone === "warm" ? "border-rule" : "border-rule";
  const boundaries = [0, 1, 2, 3].map((i) => `${20 + i * 20}%`);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {boundaries.map((left) => (
        <div key={left} className={`absolute top-0 bottom-0 border-l border-dashed ${ruleToken}`} style={{ left }} />
      ))}
      {boundaries.map((left) => (
        <span
          key={`mark-${left}`}
          className="absolute top-0 select-none font-mono text-[9px] leading-none text-[var(--lane-find)]"
          style={{ left, transform: "translate(-50%, -50%)" }}
        >
          +
        </span>
      ))}
    </div>
  );
}

/**
 * Numbered section tag for the left gutter — same two-chip shape as
 * primitives.tsx's SectionTag, with the index chip recoloured to a
 * panel/mute fill instead of accent (see file doc comment above).
 */
export function EngineSectionTag({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-stretch gap-1.5">
      <span className="flex h-[18px] w-[22px] items-center justify-center bg-paper-warm font-mono text-[10px] font-medium text-[var(--radar-label-verified)]">
        {index}
      </span>
      <span className="flex h-[18px] items-center bg-bone px-2 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-text">
        {label}
      </span>
    </div>
  );
}

/**
 * Reusable corner-bracket frame, for wrapping a future graph/tile (radar,
 * a router node, a stage icon). Not mounted anywhere yet — this mission
 * only readies it. Same construction as the existing corner-mark used on
 * primitives.tsx's StatRow (border-only L shapes, not drawn SVG paths),
 * just made generic and reusable: four small absolutely-positioned
 * corners around whatever this wraps, offset outward by `inset`.
 */
export function CornerBrackets({
  size = 14,
  inset = 6,
  className = "",
  colorClassName = "border-rule",
}: {
  size?: number;
  inset?: number;
  className?: string;
  colorClassName?: string;
}) {
  const corner = (edge: string) => `absolute border ${colorClassName} ${edge}`;
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <span
        className={corner("border-r-0 border-b-0")}
        style={{ top: -inset, left: -inset, width: size, height: size }}
      />
      <span
        className={corner("border-l-0 border-b-0")}
        style={{ top: -inset, right: -inset, width: size, height: size }}
      />
      <span
        className={corner("border-l-0 border-t-0")}
        style={{ bottom: -inset, right: -inset, width: size, height: size }}
      />
      <span
        className={corner("border-r-0 border-t-0")}
        style={{ bottom: -inset, left: -inset, width: size, height: size }}
      />
    </span>
  );
}
