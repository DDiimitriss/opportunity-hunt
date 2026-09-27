import type { Metadata } from "next";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Section from "@/components/hunter/Section";
import WordReveal from "@/components/hunter/WordReveal";
import PricingBoard from "@/components/hunter/PricingBoard";

export const metadata: Metadata = {
  title: "Pricing · Opportunity Hunter",
  robots: { index: false, follow: false },
};

export default function PricingPage() {
  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <Header basePath="/" />
      <main>
        <Section
          index="—"
          tag="Pricing"
          title={<WordReveal text="Bundles and prices" />}
          titleAs="h1"
        >
          <div className="max-w-[70ch]">
            <p className="text-[15px] leading-[1.6] text-text-mute">
              Prices per month, excl. VAT. Month-to-month; annual billing gets 2 months free.
            </p>
          </div>

          <PricingBoard />
        </Section>
      </main>
      <Footer basePath="/" />
    </div>
  );
}
