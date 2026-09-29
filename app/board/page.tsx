import type { Metadata } from "next";
import Link from "next/link";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Section from "@/components/hunter/Section";
import WordReveal from "@/components/hunter/WordReveal";
import { catalog } from "@/lib/features";

export const metadata: Metadata = {
  title: "Your board · Opportunity Hunter",
  robots: { index: false, follow: false },
};

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function BoardPage() {
  let rowIndex = 0;

  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <Header basePath="/" />
      <main>
        <Section
          index="—"
          tag="Your board"
          title={<WordReveal text="Choose what to run" />}
          titleAs="h1"
        >
          <div className="max-w-[70ch]">
            <p className="text-[15px] leading-[1.6] text-text-mute">
              Your free test is Deep dive. Every other tool opens its page, with what it does and
              the bundle it belongs to.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {catalog.bundles.map((bundle, i) => {
              const features = catalog.features.filter((f) => f.section === bundle.id);
              return (
                <div key={bundle.id} className="flex flex-col border border-rule bg-paper p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1 text-[clamp(22px,2vw,28px)] font-bold leading-[1.1] tracking-[-0.02em] text-text">
                    {bundle.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.6] text-text-mute">{bundle.role}</p>

                  <div className="mt-5 flex flex-col divide-y divide-rule border-t border-rule">
                    {features.map((feature, fi) => {
                      const delay = rowIndex * 60;
                      rowIndex += 1;
                      return (
                        <Link
                          key={feature.id}
                          href={`/features/${feature.id}`}
                          style={{ animationDelay: `${delay}ms` }}
                          className={[
                            "group relative flex min-h-14 items-center justify-between gap-4 overflow-hidden px-2 py-3 text-in transition-colors duration-200 motion-reduce:transition-none hover:bg-paper-warm active:translate-y-px motion-reduce:transform-none",
                            FOCUS,
                            feature.freeTest ? "border-2 border-dashed border-accent" : "",
                          ].join(" ")}
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-0 top-0 h-full w-[3px] origin-bottom scale-y-0 bg-accent transition-transform duration-200 motion-reduce:transition-none motion-reduce:transform-none group-hover:scale-y-100 group-focus-visible:scale-y-100"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] tracking-[0.06em] text-text-mute transition-colors duration-200 motion-reduce:transition-none group-hover:text-accent group-focus-visible:text-accent">
                                {String(fi + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[15px] text-text">{feature.name}</span>
                            </div>
                            <p className="mt-1 text-[13px] leading-[1.4] text-text-mute">{feature.does}</p>
                          </div>
                          {feature.freeTest ? (
                            <span className="shrink-0 bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text-invert transition-colors duration-200 motion-reduce:transition-none group-hover:bg-amber group-hover:text-on-amber">
                              Try it free →
                            </span>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="shrink-0 text-text-mute transition-[color,transform] duration-200 motion-reduce:transition-none motion-reduce:transform-none group-hover:translate-x-1.5 group-hover:text-accent group-focus-visible:translate-x-1.5 group-focus-visible:text-accent"
                            >
                              →
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              href="/pricing"
              className={`font-mono text-[11px] uppercase tracking-[0.06em] text-text-mute transition-colors duration-200 motion-reduce:transition-none hover:text-text ${FOCUS}`}
            >
              See all bundles and prices →
            </Link>
          </div>
        </Section>
      </main>
      <Footer basePath="/" />
    </div>
  );
}
