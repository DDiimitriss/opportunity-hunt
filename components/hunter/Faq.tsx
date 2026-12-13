import Section from "./Section";
import { BarButton } from "./primitives";

const FAQ = [
  {
    q: "How is this different from a lead list?",
    a: "A list gives you names. This gives you a claim, the source that proved it, and an honest confidence flag. Anything that can't be confirmed is marked unconfirmed rather than dressed up.",
  },
  {
    q: "What stops it from making things up?",
    a: "It reads the actual pages rather than search snippets, and the verification step happens with the sources in hand. If a fact isn't in a source it found, it doesn't get stated.",
  },
  {
    q: "Which markets and sectors does it cover?",
    a: "All of them. Geography and sector come from your brief. With no brief, it scans impartially worldwide rather than defaulting to a home region.",
  },
  {
    q: "How long does a hunt take?",
    a: "About two minutes from brief to report for a standard depth. Deeper runs take longer, and the report states which depth was used.",
  },
  {
    q: "Can I run it myself?",
    a: "That's the product track, currently in private build. Today it works as a service: you send a brief, I run the hunt and send back the verified report.",
  },
  {
    q: "What do I get back?",
    a: "A set of opportunity cards: what it is, why it's real, the cited source, a verified contact path where one exists, and a confidence flag.",
  },
];

export default function Faq() {
  return (
    <Section
      id="help"
      index="11"
      tag="Help"
      title="Questions."
      tone="warm"
      spineAt={0}
    >
      <div className="grid grid-cols-1 border-t border-dashed border-rule md:grid-cols-2">
        {FAQ.map((f) => (
          <details
            key={f.q}
            className="group border-b border-dashed border-rule px-0 py-6 md:odd:pr-8 md:even:border-l md:even:pl-8"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
              <span className="max-w-[24ch] font-mono text-[11px] font-medium uppercase leading-[1.6] tracking-[0.06em]">
                {f.q}
              </span>
              <span
                aria-hidden="true"
                className="mt-0.5 shrink-0 font-mono text-[14px] leading-none text-accent transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.5] text-text-mute">
              {f.a}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
          Got some other questions?
        </span>
        <div className="w-full max-w-[240px]">
          <BarButton href="#contact" variant="primary">
            Ask directly
          </BarButton>
        </div>
      </div>
    </Section>
  );
}
