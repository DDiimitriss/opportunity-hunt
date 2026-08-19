import GridLines from "./GridLines";
import { BarButton, SectionTag } from "./primitives";

const NAV = [
  { label: "What it does", href: "#areas" },
  { label: "How it works", href: "#process" },
  { label: "Who it's for", href: "#environments" },
  { label: "Questions", href: "#help" },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      data-hunter
      className="relative isolate bg-ink px-gut py-sec-sm text-text-invert md:py-sec"
    >
      <GridLines tone="ink" spineAt={1} crosshairs={[{ col: 3, top: "14%" }]} />

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* top contact row */}
        <div className="grid grid-cols-1 gap-8 border-b border-dashed border-rule-invert pb-10 md:grid-cols-[20%_1fr_1fr] md:gap-0">
          <div className="md:pr-10">
            <SectionTag index="12" label="Contacts" />
          </div>
          <a
            href="mailto:hello@northstarlabs.com"
            className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert transition-colors hover:text-accent md:pl-10"
          >
            hello@northstarlabs.com
          </a>
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute md:text-right">
            Nicosia, Cyprus — serving worldwide
          </span>
        </div>

        {/* closing statement */}
        <div className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-[20%_1fr] lg:gap-0">
          <div />
          <h2 className="max-w-[18ch] font-medium leading-[1.02] tracking-[-0.03em] text-[clamp(34px,5.4vw,78px)] lg:pl-10">
            Stop searching.
            <br />
            Start receiving
            <br />
            <span className="text-accent">verified</span> opportunities.
          </h2>
        </div>

        {/* nav + legal + form */}
        <div className="grid grid-cols-2 gap-10 border-t border-dashed border-rule-invert pt-12 md:grid-cols-4">
          <nav className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
              Navigate
            </span>
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="font-mono text-[11px] uppercase tracking-[0.06em] transition-colors hover:text-accent"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <nav className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
              Legal
            </span>
            {LEGAL.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="font-mono text-[11px] uppercase tracking-[0.06em] transition-colors hover:text-accent"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="col-span-2 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
              Request a sample hunt
            </span>
            <input
              type="text"
              placeholder="NAME"
              aria-label="Name"
              className="h-11 border border-rule-invert bg-transparent px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert placeholder:text-text-mute focus:border-accent focus:outline-none"
            />
            <input
              type="email"
              placeholder="EMAIL"
              aria-label="Email"
              className="h-11 border border-rule-invert bg-transparent px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert placeholder:text-text-mute focus:border-accent focus:outline-none"
            />
            <BarButton variant="accent">Let&apos;s talk</BarButton>
          </div>
        </div>

        {/* baseline */}
        <div className="mt-14 flex flex-col gap-4 border-t border-dashed border-rule-invert pt-8 md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
            <span aria-hidden="true" className="text-accent">
              +
            </span>
            Opportunity Hunter
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
            A North Star Labs system
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
            © {new Date().getFullYear()} — All rights reserved
          </span>
        </div>
      </div>
    </footer>
  );
}
