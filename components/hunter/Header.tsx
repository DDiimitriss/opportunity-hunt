"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BarButton } from "./primitives";
import ThemeToggle from "./ThemeToggle";

/**
 * Fixed 64px header (spec §5).
 * Wordmark = crosshair glyph + mono name. Standalone brand; the
 * North Star Labs relationship is stated in the footer, not here.
 *
 * `basePath` lets non-/hunter routes (privacy, terms) point these
 * section anchors back at /hunter. Defaults to "" so /hunter itself
 * is untouched — same in-page hash links as always. #contact is left
 * unprefixed everywhere: its target (the footer) travels with this
 * component on every route, so it never needs the prefix.
 */
export default function Header({ basePath = "" }: { basePath?: string }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  const NAV = [
    { label: "What it does", href: `${basePath}#areas` },
    { label: "How it works", href: `${basePath}#process` },
    { label: "Who it's for", href: `${basePath}#environments` },
    { label: "Questions", href: `${basePath}#help` },
    // Dev-only preview link — must never appear in a production build.
    ...(process.env.NODE_ENV === "development"
      ? [{ label: "Engine Room", href: "/engine-room" }]
      : []),
  ];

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

  const closeMenu = () => {
    document.body.style.overflow = "";
    setOpen(false);
  };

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
          <Link
            href={`${basePath}#top`}
            onClick={closeMenu}
            className="flex items-center gap-2.5 text-text"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 330 120"
              className="h-5 w-auto shrink-0"
            >
              <g fill="currentColor">
                <path d="M40 44 L56 60 L40 76 L33 69 L42 60 L33 51 Z" />
                <path d="M66 44 L82 60 L66 76 L59 69 L68 60 L59 51 Z" />
                <rect x="86" y="56.5" width="118" height="7" />
                <path d="M230 10 L240 50 L320 60 L240 70 L230 110 L220 70 L190 60 L220 50 Z" />
              </g>
              <path d="M230 51 L239 60 L230 69 L221 60 Z" fill="#E4501B" />
            </svg>
            <span className="font-mono text-[13px] font-medium uppercase tracking-[0.08em]">
              Opportunity Hunter
            </span>
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={closeMenu}
                className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute transition-colors hover:text-accent"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden w-[190px] sm:block">
              <BarButton href="#contact" variant="secondary" compact onClick={closeMenu}>
                Request a hunt
              </BarButton>
            </div>
            <ThemeToggle />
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
            <Link
              key={n.href}
              href={n.href}
              onClick={closeMenu}
              className="border-b border-dashed border-rule-invert py-5 font-medium leading-[1.05] tracking-[-0.02em] text-text-invert text-[clamp(28px,5vw,48px)] transition-colors hover:text-accent"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {n.label}
            </Link>
          ))}
          <div className="mt-8 max-w-sm">
            <BarButton href="#contact" variant="secondary" onClick={closeMenu}>
              Request a sample hunt
            </BarButton>
          </div>
        </nav>
      </div>
    </>
  );
}
