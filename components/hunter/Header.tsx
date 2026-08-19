"use client";

import { useEffect, useState } from "react";
import { BarButton } from "./primitives";

const NAV = [
  { label: "What it does", href: "#areas" },
  { label: "How it works", href: "#process" },
  { label: "Who it's for", href: "#environments" },
  { label: "Questions", href: "#help" },
];

/**
 * Fixed 64px header (spec §5).
 * Wordmark = crosshair glyph + mono name. Standalone brand; the
 * North Star Labs relationship is stated in the footer, not here.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        data-hunter
        className={[
          "fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300",
          solid ? "bg-paper shadow-[0_1px_0_0_var(--color-rule)]" : "bg-paper",
        ].join(" ")}
      >
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-gut">
          {/* wordmark */}
          <a href="#top" className="flex items-center gap-2.5 text-text">
            <span
              aria-hidden="true"
              className="flex h-4 w-4 items-center justify-center font-mono text-[13px] leading-none text-accent"
            >
              +
            </span>
            <span className="font-mono text-[13px] font-medium uppercase tracking-[0.08em]">
              Opportunity Hunter
            </span>
          </a>

          {/* desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute transition-colors hover:text-accent"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden w-[190px] sm:block">
              <BarButton href="#contact" variant="secondary" compact>
                Request a hunt
              </BarButton>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-text-invert transition-opacity hover:opacity-85"
            >
              <span className="relative block h-[10px] w-[16px]">
                <span
                  className={[
                    "absolute left-0 block h-[1.5px] w-full bg-current transition-transform duration-200",
                    open ? "top-[4px] rotate-45" : "top-0",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 block h-[1.5px] w-full bg-current transition-transform duration-200",
                    open ? "top-[4px] -rotate-45" : "top-[8px]",
                  ].join(" ")}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile / overlay menu */}
      <div
        data-hunter
        className={[
          "fixed inset-0 z-40 bg-ink transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        <nav className="flex h-full flex-col justify-center gap-2 px-gut">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="border-b border-dashed border-rule-invert py-5 font-medium leading-[1.05] tracking-[-0.02em] text-text-invert text-[clamp(28px,5vw,48px)] transition-colors hover:text-accent"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {n.label}
            </a>
          ))}
          <div className="mt-8 max-w-sm">
            <BarButton href="#contact" variant="accent">
              Request a sample hunt
            </BarButton>
          </div>
        </nav>
      </div>
    </>
  );
}
