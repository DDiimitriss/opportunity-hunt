"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import WordReveal from "./WordReveal";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type Item = { id: string; name: string; does: string };

/**
 * Interactive feature showcase (spec §5e). Client component —
 * justified by real interactivity: active-index state, arrow/tile
 * navigation, keyboard support and an autoplay timer.
 *
 * Autoplay advances every 6s, pauses while the pointer or focus is
 * inside the showcase, and is paused for good the moment the user
 * presses an arrow or a tile — from then on only the explicit
 * Play/Pause button (WCAG 2.2.2) restarts it. It never starts at all
 * under prefers-reduced-motion.
 */
export default function FeatureShowcase({
  bundleName,
  items,
  startId,
}: {
  bundleName: string;
  items: Item[];
  startId: string;
}) {
  const startIndex = Math.max(0, items.findIndex((item) => item.id === startId));
  const [activeIndex, setActiveIndex] = useState(startIndex);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const total = items.length;
  const active = items[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = (matches: boolean) => {
      setReducedMotion(matches);
      if (matches) setPaused(true);
    };
    apply(mq.matches);
    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || hovering || focused || reducedMotion || total < 2) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 6000);
    return () => clearInterval(id);
  }, [paused, hovering, focused, reducedMotion, total]);

  const goTo = (i: number) => {
    setActiveIndex(((i % total) + total) % total);
    setPaused(true);
  };
  const goPrev = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const nn = String(activeIndex + 1).padStart(2, "0");
  const totalPadded = String(total).padStart(2, "0");

  return (
    <div
      ref={containerRef}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="mt-10 grid grid-cols-1 border border-rule lg:grid-cols-[1fr_1.2fr_1fr]"
    >
      <div aria-live="polite" className="sr-only">
        {active.name}, {nn} of {totalPadded}
      </div>

      {/* left */}
      <div className="flex flex-col gap-6 border-b border-rule p-6 lg:border-b-0 lg:border-r">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
            {bundleName}
          </span>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em]">
            <span className="text-accent">{nn}</span>
            <span className="text-text-mute"> / {totalPadded}</span>
          </div>
        </div>
        <div className="font-medium leading-[1.05] tracking-[-0.03em] text-[clamp(40px,4.5vw,64px)]">
          <WordReveal key={active.id} text={active.name} />
        </div>
      </div>

      {/* middle */}
      <div className="flex flex-col gap-4 border-b border-rule p-6 lg:border-b-0 lg:border-r">
        <div
          key={active.id}
          className="tile-in relative flex aspect-square items-center justify-center overflow-hidden bg-paper-warm"
          style={{
            backgroundImage: "radial-gradient(circle, var(--color-dot) 1.1px, transparent 1.3px)",
            backgroundSize: "8px 8px",
          }}
        >
          <span className="bg-paper px-4 py-2 font-mono font-medium leading-none text-text text-[clamp(96px,12vw,160px)]">
            {nn}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${item.name}`}
              aria-current={i === activeIndex ? "true" : undefined}
              className={[
                "flex h-9 w-9 items-center justify-center bg-paper font-mono text-[11px] transition-colors duration-200 motion-reduce:transition-none hover:text-text",
                FOCUS,
                i === activeIndex
                  ? "border-2 border-dashed border-accent text-text"
                  : "border border-rule text-text-mute",
              ].join(" ")}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>

      {/* right */}
      <div className="flex flex-col justify-between gap-6 p-6">
        <div key={active.id} className="text-in">
          <p className="text-[15px] leading-[1.6] text-text-mute">{active.does}</p>
          {active.id !== startId && (
            <Link
              href={`/features/${active.id}`}
              className={`mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text transition-colors duration-200 motion-reduce:transition-none hover:text-accent ${FOCUS}`}
            >
              Open this feature →
            </Link>
          )}
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className={`font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute transition-colors duration-200 motion-reduce:transition-none hover:text-text ${FOCUS}`}
          >
            {paused ? "Play" : "Pause"}
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous feature"
              className={`flex h-14 w-14 items-center justify-center border border-rule bg-paper text-text transition-colors duration-200 motion-reduce:transition-none hover:bg-paper-warm ${FOCUS}`}
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next feature"
              className={`flex h-14 w-14 items-center justify-center bg-ink text-text-invert transition-opacity duration-200 motion-reduce:transition-none hover:opacity-85 ${FOCUS}`}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
