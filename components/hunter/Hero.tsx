import GridLines from "./GridLines";
import DotWave from "./DotWave";
import TypedWord from "./TypedWord";
import { BarButton, SectionTag } from "./primitives";

/* Flow diagram (spec §7B) — static build.
   Center bracketed tile + three satellite nodes on dotted connectors.
   Motion (pulse along connectors, breathing brackets, mouse parallax)
   lands in Phase 2; the static form must read correctly first. */
function FlowDiagram() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[420px]"
    >
      <svg viewBox="0 0 400 400" className="h-full w-full">
        {/* connectors */}
        <g stroke="var(--color-rule)" strokeDasharray="3 5" fill="none">
          <path d="M200 172 L200 70" />
          <path d="M228 200 L330 200" />
          <path d="M200 228 L200 330" />
        </g>

        {/* satellite nodes */}
        <g>
          <rect x="160" y="42" width="80" height="28" fill="var(--color-bone)" stroke="var(--color-rule)" />
          <text x="200" y="60" textAnchor="middle" className="fill-[var(--color-text-mute)] font-mono text-[9px] uppercase tracking-[0.08em]">
            The web
          </text>

          <rect x="302" y="186" width="80" height="28" fill="var(--color-bone)" stroke="var(--color-rule)" />
          <text x="342" y="204" textAnchor="middle" className="fill-[var(--color-text-mute)] font-mono text-[9px] uppercase tracking-[0.08em]">
            Sources
          </text>

          <rect x="160" y="330" width="80" height="28" fill="var(--color-bone)" stroke="var(--color-rule)" />
          <text x="200" y="348" textAnchor="middle" className="fill-[var(--color-text-mute)] font-mono text-[9px] uppercase tracking-[0.08em]">
            Evidence
          </text>
        </g>

        {/* center tile */}
        <rect x="150" y="176" width="100" height="48" fill="var(--color-bone)" stroke="var(--color-rule)" />
        <text x="200" y="205" textAnchor="middle" className="fill-[var(--color-text)] font-mono text-[10px] font-medium uppercase tracking-[0.08em]">
          Hunter
        </text>

        {/* corner brackets on the center tile */}
        <g stroke="var(--color-accent)" strokeWidth="1.5" fill="none">
          <path d="M144 182 L144 170 L156 170" />
          <path d="M244 170 L256 170 L256 182" />
          <path d="M256 218 L256 230 L244 230" />
          <path d="M156 230 L144 230 L144 218" />
        </g>

        {/* crosshair accents */}
        <text x="200" y="124" textAnchor="middle" className="fill-[var(--color-accent)] font-mono text-[10px]">+</text>
        <text x="200" y="286" textAnchor="middle" className="fill-[var(--color-accent)] font-mono text-[10px]">+</text>
      </svg>
    </div>
  );
}

const PROOF = [
  { k: "One brief", v: "In, one verified report out" },
  { k: "Every fact", v: "Linked to the page it came from" },
  { k: "All sectors", v: "Worldwide, impartial by default" },
];

export default function Hero() {
  return (
    <section id="top" data-hunter className="relative isolate scroll-mt-20 bg-paper px-gut pb-16 pt-40 text-text md:pb-20 md:pt-40">
      <GridLines tone="paper" spineAt={0} crosshairs={[{ col: 2, top: "18%" }]} />
      <DotWave />

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[20%_1fr_420px] lg:gap-0">
          {/* rail */}
          <div className="lg:pr-10">
            <SectionTag index="01" label="Intro" />
          </div>

          {/* headline column */}
          <div className="lg:pl-10 lg:pr-16">
            <h1 className="max-w-[15ch] font-medium leading-[0.95] tracking-[-0.03em] text-[clamp(48px,6.2vw,92px)]">
              Opportunities, found and <TypedWord text="proven" className="text-accent" />.
            </h1>

            <p className="mt-8 max-w-[46ch] font-mono text-[12px] uppercase leading-[1.7] tracking-[0.06em] text-text-mute">
              A research engine that hunts the open web for real business
              opportunities — then verifies every claim against a live source before
              it reaches you.
            </p>

            <div className="mt-10 grid max-w-[560px] grid-cols-1 gap-3 sm:grid-cols-2">
              <BarButton href="#contact" variant="accent">
                Request a sample hunt
              </BarButton>
              <BarButton href="https://calendly.com/demetrisgaroufalias/30min" variant="primary">
                Book a call
              </BarButton>
            </div>

            <p className="mt-4 w-fit max-w-[560px] bg-paper py-1 font-mono text-[11px] uppercase leading-[1.5] tracking-[0.06em] text-text-mute">
              Demo by North Star Labs. This page shows how the engine works.
            </p>
          </div>

          {/* diagram */}
          <div className="flex items-center justify-center lg:pl-10">
            <FlowDiagram />
          </div>
        </div>

        {/* proof stats pinned to the bottom edge */}
        <div className="mt-20 grid grid-cols-1 border-t border-dashed border-rule sm:grid-cols-3">
          {PROOF.map((p) => (
            <div key={p.k} className="relative border-b border-dashed border-rule px-0 py-6 sm:border-b-0 sm:px-6 sm:first:pl-0">
              <span aria-hidden="true" className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-accent sm:left-6 sm:first:left-0" />
              <span className="block font-medium leading-none tracking-[-0.02em] text-[clamp(28px,3vw,38px)]">
                {p.k}
              </span>
              <span className="mt-2 block font-mono text-[11px] uppercase leading-[1.5] tracking-[0.06em] text-text-mute">
                {p.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
