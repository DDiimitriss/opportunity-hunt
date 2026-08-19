import type { ReactNode } from "react";

/* ------------------------------------------------------------------
   SECTION TAG — spec §5
   Orange numeral square + white label chip. Sits in the left rail.
   Source stays sentence-case; uppercase is applied in CSS so screen
   readers don't spell the label out letter by letter (spec §10).
   ------------------------------------------------------------------ */
export function SectionTag({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-stretch gap-1.5">
      <span className="flex h-[18px] w-[22px] items-center justify-center bg-accent font-mono text-[10px] font-medium text-bone">
        {index}
      </span>
      <span className="tag-mono flex h-[18px] items-center bg-bone px-2 text-text">
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------
   BAR BUTTON — spec §5
   Sharp corners, full column width, background wipes from left on hover.
   No scale, no shadow.
   ------------------------------------------------------------------ */
type BarVariant = "secondary" | "primary" | "accent";

export function BarButton({
  children,
  href,
  variant = "secondary",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  variant?: BarVariant;
  className?: string;
}) {
  const base =
    "group relative isolate flex h-13 w-full items-center justify-between overflow-hidden px-5 " +
    "font-mono text-[13px] font-medium uppercase tracking-[0.06em] " +
    "transition-colors duration-200 ease-hunter";

  const skins: Record<BarVariant, string> = {
    secondary: "bg-bone text-text hover:text-bone",
    primary: "bg-ink text-text-invert hover:text-ink",
    accent: "bg-accent text-bone hover:text-accent",
  };

  const wipes: Record<BarVariant, string> = {
    secondary: "bg-ink",
    primary: "bg-paper",
    accent: "bg-ink",
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={href}
      className={`${base} ${skins[variant]} ${className}`}
      {...(!href ? { type: "button" as const } : {})}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-200 ease-hunter group-hover:scale-x-100 ${wipes[variant]}`}
      />
      <span>{children}</span>
      <span aria-hidden="true" className="translate-x-0 transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </Tag>
  );
}

/* ------------------------------------------------------------------
   ICON TILE — spec §5
   34x34 white square, hairline border, orange line icon centered.
   `ghost` renders the dotted "placement" outline behind it.
   ------------------------------------------------------------------ */
export function IconTile({
  children,
  ghost = false,
}: {
  children: ReactNode;
  ghost?: boolean;
}) {
  return (
    <span className="relative inline-flex">
      {ghost && (
        <span
          aria-hidden="true"
          className="absolute -left-1.5 -top-1.5 h-[34px] w-[34px] border border-dashed border-rule"
        />
      )}
      <span className="relative flex h-[34px] w-[34px] items-center justify-center border border-rule bg-bone text-accent">
        {children}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------
   ANNOTATION — spec §5
   Halftone avatar + mono name/role + a 2-line uppercase statement.
   Lives at the bottom of the left rail.
   ------------------------------------------------------------------ */
export function Annotation({
  name,
  role,
  children,
}: {
  name: string;
  role: string;
  children: ReactNode;
}) {
  return (
    <figure className="mt-10 max-w-[26ch]">
      <figcaption className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-[26px] w-[26px] shrink-0 rounded-full bg-text-mute/25 grayscale"
        />
        <span className="label-mono text-text-mute">
          {name} — {role}
        </span>
      </figcaption>
      <blockquote className="label-mono mt-3 text-text">{children}</blockquote>
    </figure>
  );
}

/* ------------------------------------------------------------------
   STAT ROW — spec §5
   numeral | mono uppercase label | body sentence, divided by dashed rule.
   L-bracket tick on the top-left corner.
   ------------------------------------------------------------------ */
export function StatRow({
  value,
  label,
  children,
}: {
  value: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="relative grid grid-cols-1 gap-4 border-t border-dashed border-rule py-8 md:grid-cols-[auto_1fr_1fr] md:gap-10">
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-accent"
      />
      <span className="numeral text-text">{value}</span>
      <span className="label-mono self-center text-text-mute">{label}</span>
      <p className="body-copy self-center text-text">{children}</p>
    </div>
  );
}
