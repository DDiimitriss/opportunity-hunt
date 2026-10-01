const STAGES = [
  {
    label: "BRIEF",
    body: "You describe what you need in plain words. Seven short questions keep it precise.",
  },
  {
    label: "SEARCH",
    body: "The engine searches the open web for companies, records and reports that match.",
  },
  {
    label: "VERIFY",
    body: "Every source is checked. Sellers describing themselves, trade directories and known fake sites are excluded — and named in your report.",
  },
  {
    label: "REPORT",
    body: "You receive what was found, each claim linked to its source, and what could not be established.",
  },
] as const;

/**
 * "Inside the engine" — the four-stage overview. Server Component, no
 * motion: a static row of hairline-bordered boxes with a shared divider
 * standing in for the connecting line between stages on desktop.
 */
export default function EngineStages() {
  return (
    <section data-hunter className="relative isolate bg-paper px-gut py-sec-sm text-text md:py-sec">
      <div className="mx-auto w-full max-w-[1600px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
          Inside the engine
        </span>
        <h2 className="mt-3 max-w-[20ch] font-medium leading-[1.05] tracking-[-0.02em] text-[clamp(28px,3.4vw,44px)]">
          Four stages. Nothing skipped.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-rule lg:border lg:border-rule">
          {STAGES.map((stage, i) => (
            <div key={stage.label} className="border border-rule p-6 lg:border-0">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-text">
                {stage.label}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-text-mute">{stage.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
