import { Fragment } from "react";

/**
 * Word-by-word title reveal (spec §5b). CSS-only, no client JS: each
 * word is a span carrying the `.word-rise` class (globals.css) with
 * a staggered delay; that class's own `@media (prefers-reduced-motion:
 * reduce)` override disables the animation for reduced-motion users,
 * so every word is already in its finished, fully-visible state.
 *
 * Real space characters sit between the spans (not margin/gap), so
 * the rendered text still reads and copies correctly.
 */
export default function WordReveal({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="inline-block word-rise" style={{ animationDelay: `${i * 120}ms` }}>
            {word}
          </span>
        </Fragment>
      ))}
    </>
  );
}
