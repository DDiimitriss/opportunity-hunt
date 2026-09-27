import Link from "next/link";
import type { Bundle, Combo, Section } from "@/lib/features";
import { catalog } from "@/lib/features";
import { BarButton } from "./primitives";

const money = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

/* ------------------------------------------------------------------
   FEATURE-PAGE MODE — one row of link cells, each pointing at the
   matching box on /pricing. Unchanged from the previous step.
   ------------------------------------------------------------------ */

type LinkCell = {
  key: string;
  name: string;
  priceCents: number;
  allowance?: string;
  sections: Section[];
};

function buildLinkCells(section: Section): LinkCell[] {
  const cells: LinkCell[] = [
    ...catalog.bundles.map((bundle) => ({
      key: bundle.id,
      name: bundle.name,
      priceCents: bundle.priceCents,
      allowance: bundle.allowance,
      sections: [bundle.id],
    })),
    ...catalog.combos.map((combo) => ({
      key: combo.id,
      name: combo.name,
      priceCents: combo.priceCents,
      sections: combo.sections,
    })),
  ];
  return cells.filter((cell) => cell.sections.includes(section));
}

function LinkCells({ section }: { section: Section }) {
  const cells = buildLinkCells(section);

  return (
    <>
      <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
        Available in
      </h3>

      <div className="mt-6 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {cells.map((cell) => {
          const price = money.format(cell.priceCents / 100);
          return (
            <Link
              key={cell.key}
              href={`/pricing#${cell.key}`}
              aria-label={`${cell.name}, ${price} per month, see all bundles`}
              className="group flex flex-col gap-4 bg-paper p-5 transition-colors duration-200 motion-reduce:transition-none hover:bg-paper-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
                {cell.name}
              </span>

              <div>
                <span className="font-medium leading-none tracking-[-0.02em] text-[clamp(28px,3vw,40px)]">
                  {price}
                </span>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
                  /month · excl. VAT
                </div>
              </div>

              {cell.allowance && (
                <p className="text-[13px] leading-[1.5] text-text-mute">{cell.allowance}</p>
              )}

              <span className="mt-auto font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
                See all bundles →
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------
   PRICING-PAGE MODE — bordered boxes, two groups, following the
   pricing research (spec §4e).
   ------------------------------------------------------------------ */

const LINK_FOCUS =
  "motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent">
      <path
        d="M3 8.5L6.5 12L13 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BundleBox({ bundle }: { bundle: Bundle }) {
  const features = catalog.features.filter((f) => f.section === bundle.id);

  return (
    <div id={bundle.id} className="scroll-mt-24 flex flex-col border border-rule bg-paper p-6">
      <span className="block text-[clamp(20px,2vw,24px)] font-medium leading-[1.1] tracking-[-0.02em]">
        {bundle.name}
      </span>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="font-medium leading-none tracking-[-0.02em] text-[clamp(32px,3.5vw,44px)]">
          {money.format(bundle.priceCents / 100)}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
          /month
        </span>
      </div>

      <p className="mt-3 text-[15px] leading-[1.6] text-text-mute">{bundle.role}</p>

      <ul className="mt-5 flex flex-col gap-2.5">
        {features.map((feature) => (
          <li key={feature.id}>
            <Link
              href={`/features/${feature.id}`}
              className={`flex items-center gap-2 text-[13px] leading-[1.5] text-text-mute transition-colors duration-200 hover:text-text ${LINK_FOCUS}`}
            >
              <Check />
              {feature.name}
            </Link>
          </li>
        ))}
      </ul>

      {bundle.allowance && (
        <p className="mt-4 text-[13px] leading-[1.5] text-text-mute">{bundle.allowance}</p>
      )}

      <div className="mt-auto pt-6">
        <BarButton href="/#contact" variant="secondary" className={LINK_FOCUS}>
          Choose {bundle.name}
        </BarButton>
      </div>
    </div>
  );
}

function ComboBox({ combo }: { combo: Combo }) {
  const includedBundles = catalog.bundles.filter((b) => combo.sections.includes(b.id));
  const separateCents = includedBundles.reduce((sum, b) => sum + b.priceCents, 0);
  const saveCents = separateCents - combo.priceCents;

  return (
    <div
      id={combo.id}
      className={[
        "scroll-mt-24 flex flex-col bg-paper p-6",
        combo.recommended ? "border-2 border-dashed border-accent" : "border border-rule",
      ].join(" ")}
    >
      {combo.recommended && (
        <span className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-text">
          Recommended
        </span>
      )}

      <span className="block text-[clamp(20px,2vw,24px)] font-medium leading-[1.1] tracking-[-0.02em]">
        {combo.name}
      </span>

      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="font-medium leading-none tracking-[-0.02em] text-[clamp(32px,3.5vw,44px)]">
          {money.format(combo.priceCents / 100)}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
          /month
        </span>
      </div>

      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-text">
        Save {money.format(saveCents / 100)}/month
      </p>

      <p className="mt-3 text-[15px] leading-[1.6] text-text-mute">{combo.role}</p>

      <ul className="mt-5 flex flex-col gap-2.5">
        {includedBundles.map((bundle) => (
          <li
            key={bundle.id}
            className="flex items-center gap-2 text-[13px] leading-[1.5] text-text-mute"
          >
            <Check />
            {bundle.name}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <BarButton
          href="/#contact"
          variant={combo.recommended ? "accent" : "secondary"}
          className={LINK_FOCUS}
        >
          Choose {combo.name}
        </BarButton>
      </div>
    </div>
  );
}

function Boxes() {
  return (
    <>
      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
          Bundles
        </span>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {catalog.bundles.map((bundle) => (
            <BundleBox key={bundle.id} bundle={bundle} />
          ))}
        </div>
      </div>

      <div className="mt-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-mute">
          Combine and save
        </span>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {catalog.combos.map((combo) => (
            <ComboBox key={combo.id} combo={combo} />
          ))}
        </div>
      </div>

      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
        Month-to-month, cancel anytime. Prices excl. VAT.
      </p>
    </>
  );
}

/**
 * The pricing board (spec §4e). Two modes, one component:
 *
 * - With `section` (a feature page): a one-row grid of link cells,
 *   only the ones that include that section, each linking to the
 *   matching box on /pricing.
 * - Without `section` (the /pricing page): bordered boxes in two
 *   groups — Bundles, then Combine and save — each box a checklist
 *   of what it includes and a full-width "Choose" button.
 */
export default function PricingBoard({ section }: { section?: Section }) {
  return (
    <div className="mt-10 border-t border-dashed border-rule pt-8">
      {section ? <LinkCells section={section} /> : <Boxes />}
    </div>
  );
}
