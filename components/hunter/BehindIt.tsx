import type { ReactNode } from "react";
import { EngineGrid, EngineSectionTag } from "./EngineConstruction";

const FACTS = [
  { label: "SINCE 1986", value: "running companies" },
  { label: "ELEKAT", value: "CEO since 2023" },
  { label: "NORTH STAR LABS", value: "founder" },
  { label: "NICOSIA", value: "base" },
] as const;

/**
 * A secondary-style external link, matching BarButton's "secondary" skin
 * (primitives.tsx) exactly, hand-built here rather than extending that
 * shared component — BarButton has no target/rel passthrough, and this
 * section needs real target="_blank" links out to Calendly and LinkedIn.
 */
function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative isolate flex h-[52px] w-full max-w-[220px] items-center justify-between overflow-hidden bg-bone px-5 text-[13px] font-mono font-medium uppercase tracking-[0.06em] text-text transition-colors duration-200 hover:text-text-invert"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100"
      />
      <span>{children}</span>
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
        &rarr;
      </span>
    </a>
  );
}

/**
 * "Who's behind it" — the one real person behind the engine. Server
 * Component, no motion: matches Rules.tsx's structure and tokens exactly.
 * No amber anywhere here — amber is reserved for the page's one primary
 * action elsewhere, and these links use the same secondary skin as
 * BarButton without touching that shared component.
 */
export default function BehindIt() {
  return (
    <section
      id="behind"
      data-hunter
      className="relative isolate bg-paper px-gut pt-10 pb-sec-sm text-text md:pt-[60px] md:pb-sec"
    >
      <EngineGrid />
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <EngineSectionTag index="06" label="Behind" />
        <h2 className="mt-5 max-w-[22ch] font-medium leading-[1.05] tracking-[-0.02em] text-[clamp(28px,3.4vw,44px)]">
          Forty years of running companies. Now one engine.
        </h2>

        <div className="mt-6 max-w-[70ch] space-y-4">
          <p className="text-[15px] leading-[1.6] text-text-mute">
            Opportunity Hunter is built and run by Dimitrios Garoufalias in Nicosia, Cyprus,
            under North Star Labs.
          </p>
          <p className="text-[15px] leading-[1.6] text-text-mute">
            He has run companies since 1986 &mdash; first the family firm, M. Garoufalias &amp;
            Sons, then trading and consulting businesses in Cyprus and Indonesia. Since 2023 he
            has been CEO of ELEKAT International Trading, sourcing food and beverages direct
            from producers for B2B partners.
          </p>
          <p className="text-[15px] leading-[1.6] text-text-mute">
            In trade, a fake supplier or a buyer who does not exist costs real money. That is
            why the engine checks every claim against the public record.
          </p>
        </div>

        <div className="mt-10 grid max-w-[70ch] grid-cols-2 gap-x-8 gap-y-5 border-t border-rule pt-8 sm:grid-cols-4">
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                {fact.label}
              </span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
                &mdash; {fact.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <SecondaryLink href="https://calendly.com/demetrisgaroufalias/30min">
            Book a call
          </SecondaryLink>
          <SecondaryLink href="https://www.linkedin.com/in/dimitrios-garoufalias-2487369b">
            LinkedIn
          </SecondaryLink>
        </div>
      </div>
    </section>
  );
}
