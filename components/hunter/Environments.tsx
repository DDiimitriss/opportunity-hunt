import Section from "./Section";
import { BarButton, IconTile } from "./primitives";

type Segment = {
  track: "Service" | "Product";
  name: string;
  points: string[];
  icon: React.ReactNode;
};

const SEGMENTS: Segment[] = [
  {
    track: "Service",
    name: "Growing SMEs",
    points: [
      "No research team in-house",
      "Need qualified leads, not lists",
      "Want the work done for them",
      "Buy on proof, not promises",
    ],
    icon: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M10 21v-6h4v6" />
      </>
    ),
  },
  {
    track: "Service",
    name: "Exporters & distributors",
    points: [
      "Entering unfamiliar markets",
      "Need verified counterparties",
      "Cross-border, multi-language",
      "Risk of bad partners is real",
    ],
    icon: (
      <>
        <path d="M2 12h20" />
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
      </>
    ),
  },
  {
    track: "Service",
    name: "Agencies & consultants",
    points: [
      "Research is billable but slow",
      "Client deliverables need sources",
      "Margin lost to manual hours",
      "White-label the output",
    ],
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
  },
  {
    track: "Product",
    name: "Founders & operators",
    points: [
      "Validating a market fast",
      "Hunting on their own terms",
      "Want the engine, not the agency",
      "Run it as often as needed",
    ],
    icon: (
      <>
        <path d="M12 2 4 7v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V7z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    track: "Product",
    name: "In-house BD teams",
    points: [
      "Pipeline needs constant feeding",
      "Existing tools return noise",
      "Need auditable sources",
      "Daily scans, not one-offs",
    ],
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 3 3 5-5" />
      </>
    ),
  },
  {
    track: "Product",
    name: "Research & strategy",
    points: [
      "Evidence standards are high",
      "Fabrication is disqualifying",
      "Need depth, stated honestly",
      "Every claim traced to source",
    ],
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
        <path d="M11 8v6M8 11h6" />
      </>
    ),
  },
];

export default function Environments() {
  return (
    <Section
      id="environments"
      index="06"
      tag="Environments"
      title="Who it's for."
      spineAt={0}
      crosshairs={[{ col: 1, top: "20%" }]}
    >
      {/* two tracks */}
      <div className="mb-12 grid grid-cols-1 gap-6 border-b border-dashed border-rule pb-10 md:grid-cols-2">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
            Track 01 — Done for you
          </span>
          <p className="mt-3 max-w-[36ch] text-[15px] leading-[1.5] text-text-mute">
            We run the hunts and hand you the verified report. No setup, no learning
            curve — you brief, we deliver.
          </p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-mute">
            Track 02 — The system
          </span>
          <p className="mt-3 max-w-[36ch] text-[15px] leading-[1.5] text-text-mute">
            The whole engine, running for your team on your own terms. Currently in
            private build — join the waitlist.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {SEGMENTS.map((s) => (
          <div key={s.name}>
            <div className="flex items-center gap-3">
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
              <span
                className={[
                  "font-mono text-[10px] uppercase tracking-[0.08em]",
                  s.track === "Service" ? "text-accent" : "text-text-mute",
                ].join(" ")}
              >
                {s.track}
              </span>
            </div>

            <span className="mt-5 block font-mono text-[11px] font-medium uppercase tracking-[0.06em]">
              {s.name}
            </span>

            <ul className="mt-4 flex flex-col gap-2">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[14px] leading-[1.5] text-text-mute">
                  <span aria-hidden="true" className="text-accent">
                    &gt;
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 grid max-w-[520px] grid-cols-1 gap-3 border-t border-dashed border-rule pt-8 sm:grid-cols-2">
        <BarButton href="#contact" variant="secondary">
          Request a sample hunt
        </BarButton>
        <BarButton href="#contact" variant="secondary">
          Join the waitlist
        </BarButton>
      </div>
    </Section>
  );
}
