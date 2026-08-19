import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import Section from "@/components/hunter/Section";
import {
  Annotation,
  BarButton,
  IconTile,
  StatRow,
} from "@/components/hunter/primitives";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Foundation — Opportunity Hunter",
  robots: { index: false, follow: false },
};

/**
 * PHASE 0 PROVING HARNESS.
 *
 * Not a real page. It mounts every foundation primitive so the token
 * layer, grid frame, and components can be verified on screen before
 * any real section is built on top of them.
 *
 * Replaced by the real home page in Phase 1.
 */
export default function HunterFoundation() {
  return (
    <main className={`${archivo.variable} ${jetbrains.variable} bg-paper`}>
      <Section
        index="00"
        tag="Foundation"
        title="Every primitive, proven on screen."
        crosshairs={[{ col: 1, top: "22%" }]}
        quote={
          <Annotation name="North Star" role="build log">
            Nothing is done until the screen proves it.
          </Annotation>
        }
      >
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          <div>
            <span className="label-mono text-text-mute">Icon tile — plain</span>
            <div className="mt-3">
              <IconTile>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </IconTile>
            </div>
          </div>

          <div>
            <span className="label-mono text-text-mute">
              Icon tile — with placement ghost
            </span>
            <div className="mt-3">
              <IconTile ghost>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M3 3v18h18" />
                  <path d="m7 14 4-4 3 3 5-5" />
                </svg>
              </IconTile>
            </div>
          </div>

          <div>
            <span className="label-mono text-text-mute">Body copy</span>
            <p className="body-copy mt-3">
              Body paragraphs stay short — three or four lines, never a wall. The
              grid supplies the structure, not the text.
            </p>
          </div>

          <div className="flex flex-col gap-3 self-end">
            <span className="label-mono text-text-mute">Bar buttons</span>
            <BarButton variant="secondary">Secondary</BarButton>
            <BarButton variant="primary">Primary</BarButton>
            <BarButton variant="accent">Emphasis</BarButton>
          </div>
        </div>
      </Section>

      <Section index="01" tag="Warm band" title="Tone: warm." tone="warm" spineAt={1}>
        <StatRow value="8" label="True sections">
          Built only where real content exists. The rest wait for evidence.
        </StatRow>
        <StatRow value="2" label="Fonts, zero cost">
          Archivo and JetBrains Mono, self-hosted at build time.
        </StatRow>
      </Section>

      <Section index="02" tag="Ink band" title="Tone: ink." tone="ink" spineAt={2}>
        <p className="body-copy text-text-invert">
          Dark sections punctuate the page. Used twice on the home page, never as
          decoration.
        </p>
        <div className="mt-8 max-w-xs">
          <BarButton variant="accent">Start a hunt</BarButton>
        </div>
      </Section>
    </main>
  );
}
