import { BarButton } from "./primitives";
import DotRadar from "./DotRadar";

/**
 * Engine Room console — the first thing a visitor sees. Server Component:
 * the brief form is a plain HTML GET form (no client JS needed for a GET
 * submit), and DotRadar carries its own 'use client' boundary.
 */
export default function Console({ brief }: { brief?: string }) {
  return (
    <section data-hunter className="relative isolate bg-paper px-gut pt-10 pb-sec-sm text-text md:pt-[60px] md:pb-sec">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* text column */}
        <div>
          <div className="inline-flex border border-rule px-3 py-1.5">
            <span className="font-mono text-[10px] uppercase leading-[1.6] tracking-[0.08em] text-text-mute">
              Accepting briefs &middot; Reply within 24h &middot; Fake-source filter active
            </span>
          </div>

          <h1 className="mt-6 max-w-[20ch] font-medium leading-[1.02] tracking-[-0.03em] text-[clamp(34px,4.6vw,58px)]">
            Opportunities hunted on the open web. Every claim checked.
          </h1>

          <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.6] text-text-mute">
            Tell the engine what you are looking for. It searches, checks every source, and reports
            what it found &mdash; and what it could not establish.
          </p>

          <form method="get" action="#setup" className="mt-8 flex flex-col gap-3">
            <label htmlFor="brief" className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
              Your brief
            </label>
            <textarea
              id="brief"
              name="brief"
              required
              maxLength={2000}
              rows={4}
              autoComplete="off"
              defaultValue={brief}
              placeholder="e.g. Buyers of 20L rice bran oil for restaurants in Australia"
              className="w-full border border-rule bg-bone px-3 py-3 text-[15px] leading-[1.5] text-text placeholder:text-text-mute focus:border-accent focus:outline-none"
            />
            <p className="text-[13px] leading-[1.5] text-text-mute">
              Best results: say what, who, where, terms, must-haves, exclusions, and who you have
              already contacted.
            </p>
            <div className="max-w-[220px]">
              <BarButton type="submit" variant="amber">
                Start engine
              </BarButton>
            </div>
            <p className="text-[13px] leading-[1.5] text-text-mute">
              A person reviews every brief. You get a reply within 24 hours.
            </p>
          </form>
        </div>

        {/* radar column */}
        <div className="mx-auto w-full max-w-[360px] lg:max-w-none">
          <DotRadar />
        </div>
      </div>
    </section>
  );
}
