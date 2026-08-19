import Section from "./Section";
import { IconTile } from "./primitives";

const STEPS = [
  {
    n: ".01",
    stage: "Brief in >",
    title: "Frame the hunt",
    body: "You describe what you're looking for in plain language. Geography and sector come from you — never from a default.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" />
        <path d="M7 9h10M7 13h6" />
      </>
    ),
  },
  {
    n: ".02",
    stage: "Data in >",
    title: "Gather wide",
    body: "It casts across the open web at volume, pulling candidates, signals, and contact paths far broader than a manual search.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M2 12h20" />
        <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
      </>
    ),
  },
  {
    n: ".03",
    stage: "Proof out >",
    title: "Read & verify",
    body: "It opens the real pages, not snippets, and checks every claim. Anything it can't confirm gets flagged — never invented.",
    icon: (
      <>
        <path d="M12 2 4 7v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V7z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    n: ".04",
    stage: "Report >",
    title: "Deliver with evidence",
    body: "Each opportunity arrives as a card: what it is, why it's real, the source that proved it, and an honest confidence flag.",
    icon: (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="M8 9h8M8 13h8M8 17h4" />
      </>
    ),
  },
];

export default function Process() {
  return (
    <Section
      id="process"
      index="03"
      tag="Process"
      title="Four steps. One rule."
      tone="warm"
      spineAt={0}
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((s, i) => (
          <div key={s.n} className="relative">
            <div className="flex items-center gap-3">
              <span className="flex h-[34px] w-[40px] items-center justify-center bg-bone font-mono text-[13px] font-medium text-text">
                {s.n}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                {s.stage}
              </span>
            </div>

            <div className="mt-8 flex items-center">
              <IconTile>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  {s.icon}
                </svg>
              </IconTile>

              {/* dotted connector to the next step */}
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="ml-3 hidden h-px flex-1 border-t border-dashed border-rule xl:block"
                />
              )}
            </div>

            <span className="mt-6 block font-mono text-[11px] font-medium uppercase tracking-[0.06em]">
              {s.title}
            </span>
            <p className="mt-3 max-w-[30ch] text-[15px] leading-[1.5] text-text-mute">
              {s.body}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-14 border-t border-dashed border-rule pt-8 font-mono text-[11px] uppercase leading-[1.7] tracking-[0.06em] text-text-mute">
        The rule: <span className="text-accent">verify before asserting</span> — no
        invented weaknesses, no guessed facts, no filler leads.
      </p>
    </Section>
  );
}
