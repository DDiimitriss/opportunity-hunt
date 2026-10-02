import { EngineGrid, EngineSectionTag } from "./EngineConstruction";

const ROWS = [
  {
    lead: "Traders and importers",
    body: "Find buyers and suppliers. Check whether a counterparty has a public record.",
  },
  {
    lead: "Founders and operators",
    body: "Map a market and its competitors from what is on the record today.",
  },
  {
    lead: "Investors and advisers",
    body: "A first-pass due diligence with sources you can open yourself.",
  },
] as const;

/**
 * "Who it's for" — who the engine serves, and the one line on who it
 * doesn't. Server Component, no motion: a plain ruled list, matching
 * Rules.tsx's structure and tokens exactly.
 */
export default function WhoItsFor() {
  return (
    <section
      id="who-its-for"
      data-hunter
      className="relative isolate bg-paper px-gut pt-10 pb-sec-sm text-text md:pt-[60px] md:pb-sec"
    >
      <EngineGrid />
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <EngineSectionTag index="04" label="Who it’s for" />
        <h2 className="mt-5 max-w-[20ch] font-medium leading-[1.05] tracking-[-0.02em] text-[clamp(28px,3.4vw,44px)]">
          Built for people who act on facts.
        </h2>
        <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.6] text-text-mute">
          For anyone who needs to know what is real before they commit money, stock or a
          signature.
        </p>

        <div className="mt-10 max-w-[70ch] divide-y divide-rule border-t border-rule">
          {ROWS.map((row) => (
            <div key={row.lead} className="py-5">
              <p className="text-[15px] leading-[1.6]">
                <span className="font-semibold text-text">{row.lead}</span>{" "}
                <span className="text-text-mute">&mdash; {row.body}</span>
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-[60ch] text-[13px] leading-[1.5] text-text-mute">
          Not for private deal proof, insider data, or anything that is not on the open web.
        </p>
      </div>
    </section>
  );
}
