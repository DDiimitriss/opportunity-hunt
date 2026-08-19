"use client";

import { useEffect, useRef, useState } from "react";

type Tone = "paper" | "warm" | "ink";

/**
 * Decorative grid frame for a section.
 *
 * Per spec §3: the grid lines ARE the borders — content blocks never carry
 * their own. These are absolutely-positioned, pointer-events-none and
 * aria-hidden so content reflows freely and screen readers ignore them.
 *
 * Lines draw in (scaleY 0 -> 1, origin top) when the section enters view.
 */
export default function GridLines({
  tone = "paper",
  /** Which column boundary carries the accent spine (0-indexed boundary). */
  spineAt = 0,
  /** Grid intersections that get an orange crosshair. Max 1-2 per section. */
  crosshairs = [],
}: {
  tone?: Tone;
  spineAt?: number;
  crosshairs?: { col: number; top: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDrawn(true);
      return;
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ruleColor = tone === "ink" ? "border-rule-invert" : "border-rule";

  // 4 content columns => boundaries after the rail at 20%, then every 20%.
  const boundaries = [0, 1, 2, 3].map((i) => `${20 + i * 20}%`);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {boundaries.map((left, i) => (
        <div
          key={left}
          className={[
            "absolute top-0 bottom-0 border-l border-dashed origin-top",
            i === spineAt ? "border-rule-accent" : ruleColor,
            "transition-transform duration-700 ease-hunter",
            drawn ? "scale-y-100" : "scale-y-0",
          ].join(" ")}
          style={{ left, transitionDelay: `${i * 70}ms` }}
        />
      ))}

      {crosshairs.map((c, i) => (
        <span
          key={i}
          className={[
            "absolute font-mono text-[9px] leading-none text-accent select-none",
            "transition-opacity duration-500",
            drawn ? "opacity-100" : "opacity-0",
          ].join(" ")}
          style={{
            left: `${20 + c.col * 20}%`,
            top: c.top,
            transform: "translate(-50%, -50%)",
            transitionDelay: `${400 + i * 120}ms`,
          }}
        >
          +
        </span>
      ))}
    </div>
  );
}
