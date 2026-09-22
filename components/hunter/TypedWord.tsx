"use client";

import { useEffect, useState } from "react";

export default function TypedWord({
  text,
  className = "",
  typeSpeed = 120,
  eraseSpeed = 60,
  holdFull = 2600,
  holdEmpty = 600,
  startDelay = 700,
}: {
  text: string;
  className?: string;
  typeSpeed?: number;
  eraseSpeed?: number;
  holdFull?: number;
  holdEmpty?: number;
  startDelay?: number;
}) {
  const [shown, setShown] = useState("");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    setAnimate(true);

    let i = 0;
    let erasing = false;
    let timer = 0;

    const tick = () => {
      i = erasing ? i - 1 : i + 1;
      setShown(text.slice(0, i));

      let wait = erasing ? eraseSpeed : typeSpeed;
      if (!erasing && i >= text.length) {
        erasing = true;
        wait = holdFull;
      } else if (erasing && i <= 0) {
        erasing = false;
        wait = holdEmpty;
      }
      timer = window.setTimeout(tick, wait);
    };

    timer = window.setTimeout(tick, startDelay);
    return () => window.clearTimeout(timer);
  }, [text, typeSpeed, eraseSpeed, holdFull, holdEmpty, startDelay]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-grid">
        <span className="invisible" style={{ gridArea: "1 / 1" }}>
          {text}
          <span style={{ fontWeight: 300 }}>|</span>
        </span>
        <span className={className} style={{ gridArea: "1 / 1" }}>
          {shown || "\u00a0"}
          {animate && (
            <span className="hunter-caret" aria-hidden="true">
              |
            </span>
          )}
        </span>
      </span>
    </>
  );
}
