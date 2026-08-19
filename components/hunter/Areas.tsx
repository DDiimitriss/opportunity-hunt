import Section from "./Section";
import { Annotation, BarButton, IconTile } from "./primitives";

const AREAS = [
  {
    label: "Leads & prospects",
    body: "Real companies matched to what you sell, each with a verified contact path — not a scraped list.",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    label: "Partners & suppliers",
    body: "Distributors, manufacturers, and collaborators sourced against your actual requirements.",
    icon: (
      <>
        <path d="M8 7h8M8 12h8M8 17h5" />
        <rect x="3" y="3" width="18" height="18" />
      </>
    ),
  },
  {
    label: "Market gaps",
    body: "Underserved niches and regulatory openings, spotted while they're still open.",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 3 3 5-5" />
      </>
    ),
  },
  {
    label: "Competitive ground",
    body: "Who already occupies a market, what they actually offer, and where the room is.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </>
    ),
  },
];

export default function Areas() {
  return (
    <Section
      id="areas"
      index="02"
      tag="Areas"
      title="What it hunts for."
      spineAt={0}
      crosshairs={[{ col: 2, top: "28%" }]}
      quote={
        <Annotation name="Operating rule" role="verify before asserting">
          No claim ships without a source. What can't be confirmed ships
          flagged, not quietly dropped.
        </Annotation>
      }
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
        {AREAS.map((a) => (
          <div key={a.label}>
            <IconTile ghost>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {a.icon}
              </svg>
            </IconTile>
            <span className="mt-5 block font-mono text-[11px] font-medium uppercase tracking-[0.06em]">
              {a.label}
            </span>
            <p className="mt-3 max-w-[30ch] text-[15px] leading-[1.5] text-text-mute">
              {a.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start gap-6 border-t border-dashed border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
          <span className="text-accent">+</span> Much more — any sector, any market
        </span>
        <div className="w-full max-w-[240px]">
          <BarButton href="#process" variant="primary">
            See how it works
          </BarButton>
        </div>
      </div>
    </Section>
  );
}
