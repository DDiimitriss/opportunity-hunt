import { EngineGrid, EngineSectionTag } from "./EngineConstruction";

const RULES = [
  {
    lead: "No invented proof.",
    body: "Every claim links to a source. If there is no source, the claim is not made.",
  },
  {
    lead: "No hidden gaps.",
    body: "What could not be established is reported, not left out.",
  },
  {
    lead: "No unreliable sources.",
    body: "Fake terminals, directories and self-promotion are excluded and listed by name.",
  },
  {
    lead: "No unchecked reports.",
    body: "A person reviews every report before it reaches you.",
  },
] as const;

/**
 * "The rules" — what the engine will not do. Server Component, no motion:
 * a plain numbered list, each row separated by a hairline rule.
 */
export default function Rules() {
  return (
    <section data-hunter className="relative isolate bg-paper px-gut pt-10 pb-sec-sm text-text md:pt-[60px] md:pb-sec">
      <EngineGrid />
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <EngineSectionTag index="03" label="Rules" />
        <h2 className="mt-5 max-w-[20ch] font-medium leading-[1.05] tracking-[-0.02em] text-[clamp(28px,3.4vw,44px)]">
          What the engine will not do.
        </h2>

        <div className="mt-10 max-w-[70ch] divide-y divide-rule border-t border-rule">
          {RULES.map((rule, i) => (
            <div key={rule.lead} className="flex gap-4 py-5 sm:items-baseline">
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[15px] leading-[1.6]">
                <span className="font-semibold text-text">{rule.lead}</span>{" "}
                <span className="text-text-mute">{rule.body}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
