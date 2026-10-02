import { EngineGrid, EngineSectionTag } from "./EngineConstruction";

const FAQS = [
  {
    q: "Where does the research come from?",
    a: "Public sources on the open web. Every finding links to where it was found.",
  },
  {
    q: "Which sources are left out?",
    a: "Sites the engine cannot trust. They are listed at the end of each report with a neutral reason. Exclusion is not a finding of wrongdoing.",
  },
  {
    q: "Is it written by AI?",
    a: "Yes. AI models gather sources and draft the report. Each claim must point to a source.",
  },
  {
    q: "Is every report checked before it is sent?",
    a: "Yes. During the pilot phase, every report is reviewed carefully before it is sent.",
  },
  {
    q: "What if nothing can be verified?",
    a: "The report says so. Every report ends with “What could not be established”. A clear “no verifiable buyers found” saves you chasing ones that are not real.",
  },
  {
    q: "Can you prove a specific deal or cargo is real?",
    a: "No. The engine reads public records. It cannot see private contracts, bank documents or cargo papers.",
  },
  {
    q: "Do you favour any supplier, region or sector?",
    a: "No. The engine has no preferred sources or partners unless your brief names them.",
  },
  {
    q: "Which languages?",
    a: "English and Greek.",
  },
] as const;

/**
 * "FAQ" — native <details>/<summary>, zero JS. The "+" rotates to "x" via
 * a pure-CSS `open:` variant tied to the browser's own disclosure state,
 * so keyboard use (Tab + Enter/Space) works exactly as the native element
 * already does. Server Component, matching Rules.tsx's structure and
 * tokens exactly.
 */
export default function EngineFaq() {
  return (
    <section
      id="faq"
      data-hunter
      className="relative isolate bg-paper px-gut pt-10 pb-sec-sm text-text md:pt-[60px] md:pb-sec"
    >
      <EngineGrid />
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <EngineSectionTag index="07" label="FAQ" />
        <h2 className="mt-5 max-w-[20ch] font-medium leading-[1.05] tracking-[-0.02em] text-[clamp(28px,3.4vw,44px)]">
          Questions before you send a brief.
        </h2>

        <div className="mt-10 max-w-[70ch] divide-y divide-rule border-t border-rule">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] leading-[1.6] font-semibold text-text [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                {item.q}
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-[15px] text-text-mute transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.6] text-text-mute">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
