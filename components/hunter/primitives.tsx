import type { ReactNode } from "react";

/* ------------------------------------------------------------------
   SECTION TAG — spec §5
   ------------------------------------------------------------------ */
export function SectionTag({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-stretch gap-1.5">
      <span className="flex h-[18px] w-[22px] items-center justify-center bg-accent font-mono text-[10px] font-medium text-bone">
        {index}
      </span>
      <span className="flex h-[18px] items-center bg-bone px-2 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-text">
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------
   BAR BUTTON — spec §5
   Sharp corners, wipes from left on hover, no scale/shadow.
   ------------------------------------------------------------------ */
type BarVariant = "secondary" | "primary" | "accent" | "amber";

export function BarButton({
  children,
  href,
  variant = "secondary",
  compact = false,
  className = "",
  type = "button",
  disabled = false,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: BarVariant;
  compact?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const base = [
    "group relative isolate flex w-full items-center justify-between overflow-hidden",
    compact ? "h-9 px-3.5 text-[11px]" : "h-[52px] px-5 text-[13px]",
    "font-mono font-medium uppercase tracking-[0.06em]",
    "transition-colors duration-200",
    "disabled:opacity-60 disabled:cursor-not-allowed",
  ].join(" ");

  const skins: Record<BarVariant, string> = {
    secondary: "bg-bone text-text hover:text-text-invert",
    primary: "bg-ink text-text-invert hover:text-text",
    accent: "bg-accent text-bone hover:text-accent",
    amber: "bg-amber text-on-amber hover:text-amber",
  };

  const wipes: Record<BarVariant, string> = {
    secondary: "bg-ink",
    primary: "bg-paper",
    accent: "bg-ink",
    amber: "bg-ink",
  };

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${wipes[variant]}`}
      />
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`${base} ${skins[variant]} ${className}`}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${skins[variant]} ${className}`}
    >
      {inner}
    </button>
  );
}

/* ------------------------------------------------------------------
   FLOATING CHIP — spec §5
   Persistent CTA, fixed bottom-right, 20px inset.
   ------------------------------------------------------------------ */
export function FloatingChip({
  children,
  href,
}: {
  children: ReactNode;
  href: string;
}) {
  return (
    <a
      href={href}
      data-hunter
      className="group fixed bottom-5 right-5 z-40 hidden items-center gap-3 overflow-hidden bg-bone px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text shadow-[0_1px_0_0_rgba(26,25,24,0.14)] transition-colors duration-200 hover:text-bone md:flex"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100"
      />
      <span aria-hidden="true" className="text-accent group-hover:text-bone">
        +
      </span>
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------
   ICON TILE — spec §5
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
        <span className="font-mono text-[11px] uppercase leading-[1.5] tracking-[0.06em] text-text-mute">
          {name} — {role}
        </span>
      </figcaption>
      <blockquote className="mt-3 font-mono text-[11px] uppercase leading-[1.5] tracking-[0.06em]">
        {children}
      </blockquote>
    </figure>
  );
}

/* ------------------------------------------------------------------
   STAT ROW — spec §5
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
      <span className="font-medium leading-none tracking-[-0.02em] text-[clamp(52px,5vw,64px)]">
        {value}
      </span>
      <span className="self-center font-mono text-[11px] uppercase leading-[1.5] tracking-[0.06em] text-text-mute">
        {label}
      </span>
      <p className="max-w-[30ch] self-center text-[15px] leading-[1.5]">{children}</p>
    </div>
  );
}
