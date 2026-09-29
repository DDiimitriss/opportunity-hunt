"use client";

import { useEffect, useState } from "react";

type Mode = "auto" | "night" | "day";
const KEY = "oh-theme";
const ORDER: Mode[] = ["auto", "night", "day"];
const LABEL: Record<Mode, string> = { auto: "Auto", night: "Night", day: "Day" };

function apply(mode: Mode) {
  try {
    const root = document.documentElement;
    if (mode === "auto") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", mode);
    }
  } catch {
    /* private-window / blocked storage: theme just won't persist */
  }
}

/**
 * Cycles Auto → Night → Day, setting data-theme on <html> and
 * remembering the choice in localStorage. The matching inline script
 * in layout.tsx's <head> applies a saved Night/Day choice before
 * first paint, so there's no flash back to Auto on reload.
 */
export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("auto");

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

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${LABEL[mode]}. Press to change.`}
      className="flex h-11 shrink-0 items-center gap-1.5 border border-rule bg-bone px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute transition-colors duration-200 motion-reduce:transition-none hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {LABEL[mode]}
    </button>
  );
}
