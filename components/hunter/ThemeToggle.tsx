"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "auto" | "night" | "day";
const KEY = "oh-theme";
const ORDER: Mode[] = ["auto", "night", "day"];
const LABEL: Record<Mode, string> = { auto: "Auto", night: "Night", day: "Day" };
const RECHECK_MS = 10 * 60 * 1000; // 10 minutes

/** Auto's rule: the visitor's own local clock, not the OS setting. */
function autoTheme(): "day" | "night" {
  const h = new Date().getHours();
  return h >= 7 && h < 19 ? "day" : "night";
}

function apply(mode: Mode) {
  try {
    document.documentElement.setAttribute("data-theme", mode === "auto" ? autoTheme() : mode);
  } catch {
    /* private-window / blocked storage: theme just won't persist */
  }
}

/**
 * Cycles Auto → Night → Day, setting data-theme on <html> and
 * remembering the choice in localStorage. Auto follows the visitor's
 * own clock (day 07:00-19:00, night otherwise) and re-checks every 10
 * minutes while active, so a long-open tab crosses the boundary
 * correctly. The matching inline script in layout.tsx's <head> applies
 * the same rule before first paint, so there's no flash on reload.
 */
export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("auto");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as Mode | null;
      if (saved && ORDER.includes(saved)) {
        setMode(saved);
      }
    } catch {
      /* ignore: falls back to Auto */
    }
  }, []);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (mode === "auto") {
      intervalRef.current = setInterval(() => apply("auto"), RECHECK_MS);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [mode]);

  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
    setMode(next);
    apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore: this session just won't remember the choice */
    }
  };

  const ariaLabel =
    mode === "auto" ? "Theme: Auto (day 07:00–19:00 your time)" : `Theme: ${LABEL[mode]}. Press to change.`;

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={ariaLabel}
      className="flex h-11 shrink-0 items-center gap-1.5 border border-rule bg-bone px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute transition-colors duration-200 motion-reduce:transition-none hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {LABEL[mode]}
    </button>
  );
}
