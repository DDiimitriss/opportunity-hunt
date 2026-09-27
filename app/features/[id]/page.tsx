import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Section from "@/components/hunter/Section";
import WordReveal from "@/components/hunter/WordReveal";
import PricingBoard from "@/components/hunter/PricingBoard";
import { catalog } from "@/lib/features";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.features.map((feature) => ({ id: feature.id }));
}

type Params = Promise<{ id: string }>;

function findFeature(id: string) {
  return catalog.features.find((f) => f.id === id);
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const feature = findFeature(id);
  if (!feature) return {};

  return {
    title: `${feature.name} · Opportunity Hunter`,
    description: feature.does,
    robots: { index: false, follow: false },
  };
}

export default async function FeaturePage({ params }: { params: Params }) {
  const { id } = await params;
  const feature = findFeature(id);
  if (!feature) notFound();

  const bundle = catalog.bundles.find((b) => b.id === feature.section);
  if (!bundle) notFound();

  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <Header basePath="/" />
      <main>
        <Section
          index="—"
          tag={bundle.name}
          title={<WordReveal text={feature.name} />}
          titleAs="h1"
        >
          <div className="max-w-[70ch]">
            <div>
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                What it does
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">{feature.does}</p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                What you give
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">{feature.give}</p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                What you get
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">{feature.get}</p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Worked example
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">{feature.example}</p>
            </div>

            {feature.freeTest && (
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.06em] text-text">
                Free to try once after you register.
              </p>
            )}
          </div>

          <PricingBoard section={feature.section} />
        </Section>
      </main>
      <Footer basePath="/" />
    </div>
  );
}
