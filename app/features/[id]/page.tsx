import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Section from "@/components/hunter/Section";
import WordReveal from "@/components/hunter/WordReveal";
import FeatureShowcase from "@/components/hunter/FeatureShowcase";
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

function Body({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-[1.6] text-text-mute">{children}</p>;
}

export default async function FeaturePage({ params }: { params: Params }) {
  const { id } = await params;
  const feature = findFeature(id);
  if (!feature) notFound();

  const bundle = catalog.bundles.find((b) => b.id === feature.section);
  if (!bundle) notFound();

  const siblings = catalog.features.filter((f) => f.section === feature.section);

  type Box = { key: string; label?: string; fullWidth: boolean; content: ReactNode; freeTest?: boolean };

  const boxes: Box[] = [
    { key: "does", label: "What it does", fullWidth: true, content: <Body>{feature.does}</Body> },
    ...(feature.freeTest
      ? [
          {
            key: "free",
            fullWidth: true,
            freeTest: true,
            content: (
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-text">
                Free to try once after you register.
              </p>
            ),
          } satisfies Box,
        ]
      : []),
    {
      key: "how",
      label: "How it works",
      fullWidth: true,
      content: (
        <ol className="flex flex-col gap-3">
          {feature.howItWorks.map((step, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-[1.6] text-text-mute">
              <span className="shrink-0 font-mono text-[11px] tracking-[0.06em] text-text-mute">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      ),
    },
    { key: "give", label: "What you give", fullWidth: false, content: <Body>{feature.give}</Body> },
    { key: "get", label: "What you get", fullWidth: false, content: <Body>{feature.get}</Body> },
    { key: "example", label: "Worked example", fullWidth: true, content: <Body>{feature.example}</Body> },
    {
      key: "good",
      label: "Good for",
      fullWidth: !feature.sources,
      content: <Body>{feature.goodFor}</Body>,
    },
    ...(feature.sources
      ? [
          {
            key: "sources",
            label: "Sources it trusts",
            fullWidth: false,
            content: <Body>{feature.sources}</Body>,
          } satisfies Box,
        ]
      : []),
    ...(feature.wontDo
      ? [
          {
            key: "wontdo",
            label: "What it won't do",
            fullWidth: true,
            content: <Body>{feature.wontDo}</Body>,
          } satisfies Box,
        ]
      : []),
  ];

  let n = 0;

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
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {boxes.map((box) => {
              if (box.freeTest) {
                return (
                  <div key={box.key} className="border-2 border-dashed border-accent bg-paper p-6 lg:col-span-2">
                    {box.content}
                  </div>
                );
              }
              n += 1;
              return (
                <div
                  key={box.key}
                  className={`border border-rule bg-paper p-6 ${box.fullWidth ? "lg:col-span-2" : ""}`}
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.06em]">
                    <span className="text-accent">{String(n).padStart(2, "0")}</span>
                    <span className="text-text-mute"> / {box.label}</span>
                  </div>
                  <div className="mt-4">{box.content}</div>
                </div>
              );
            })}
          </div>

          <FeatureShowcase
            bundleName={bundle.name}
            items={siblings.map(({ id, name, does }) => ({ id, name, does }))}
            startId={feature.id}
          />

          <PricingBoard section={feature.section} />
        </Section>
      </main>
      <Footer basePath="/" />
    </div>
  );
}
