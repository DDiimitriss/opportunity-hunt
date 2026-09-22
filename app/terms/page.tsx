import type { Metadata } from "next";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Section from "@/components/hunter/Section";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms that apply to using the Opportunity Hunter website.",
};

export default function TermsPage() {
  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <Header basePath="/" />
      <main>
        <Section index="—" tag="Legal" title="Terms" titleAs="h1">
          <div className="max-w-[70ch]">
            <div className="border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                What this site is
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                An information page describing the Opportunity Hunter, a research service.
                Nothing on it is an offer, a contract, or a guarantee of results.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                What&apos;s on the page
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                We describe what the tool does and how it works. Figures and examples reflect
                our own testing. They are not a promise of what any particular piece of research
                will find.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Getting in touch
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                Sending us a message doesn&apos;t create any obligation on either side. Any
                actual work would be agreed separately in writing.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Ownership
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                The text, design, and code on this site belong to Dimitrios Garoufalias. Please
                don&apos;t copy them.
              </p>
            </div>

            <div className="mt-10 border-t border-dashed border-rule pt-8">
              <h3 className="text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.02em]">
                Governing law
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-text-mute">
                The laws of the Republic of Cyprus.
              </p>
            </div>

            <p className="mt-10 border-t border-dashed border-rule pt-8 font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute">
              Last updated 19 August 2026.
            </p>
          </div>
        </Section>
      </main>
      <Footer basePath="/" />
    </div>
  );
}
