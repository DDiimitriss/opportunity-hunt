import Section from "./Section";
import { Annotation } from "./primitives";

const VALUES = [
  {
    n: ".01",
    title: "It refuses to guess",
    body: "Before the evidence rules existed, an early build found real companies and invented their weaknesses. That flaw is why the verification rule exists — every claim now checks against a live source, or ships flagged as unconfirmed.",
    offset: "xl:mt-0",
  },
  {
    n: ".02",
    title: "Impartial by default",
    body: "It scans every sector on its own merit. No house favourites, no region bias, no steering toward whatever was hunted last week — unless you ask for it.",
    offset: "xl:mt-16",
  },
  {
    n: ".03",
    title: "It shows its work",
    body: "Every opportunity cites the source that proved it. You can check the reasoning yourself instead of taking a score on faith.",
    offset: "xl:mt-6",
  },
  {
    n: ".04",
    title: "Honest about depth",
    body: "It states how far it looked and what it couldn't confirm. No false confidence, no padding a thin hunt to look thorough.",
    offset: "xl:mt-24",
  },
];

export default function Value() {
  return (
    <Section
      index="08"
      tag="Value"
      title="Why this one."
      spineAt={1}
      crosshairs={[{ col: 3, top: "24%" }]}
      quote={
        <Annotation name="Design constraint" role="architecture note">
          The verifier had to see the sources itself. That decision cost speed and bought trust.
        </Annotation>
      }
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
        {VALUES.map((v) => (
          <div key={v.n} className={v.offset}>
            <span className="font-mono text-[13px] font-medium text-accent">{v.n}</span>
            <span className="mt-4 block max-w-[16ch] font-medium leading-[1.1] tracking-[-0.02em] text-[clamp(22px,2.2vw,30px)]">
              {v.title}
            </span>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.5] text-text-mute">
              {v.body}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-16 border-t border-dashed border-rule pt-8 font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
        <span className="text-accent">+</span> Much more — every claim checked
        against a live source, anything unconfirmed flagged.
      </p>
    </Section>
  );
}
