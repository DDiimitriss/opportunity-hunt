import type { ReactNode } from "react";
import GridLines from "./GridLines";
import { SectionTag } from "./primitives";

type Tone = "paper" | "warm" | "ink";

const toneSkin: Record<Tone, string> = {
  paper: "bg-paper text-text",
  warm: "bg-paper-warm text-text",
  ink: "bg-ink text-text-invert",
};

/**
 * The one section primitive (spec §10).
 *
 * Renders: tone background, the drawn grid frame, the left rail
 * (tag + title + optional quote), and the 4-column content area.
 *
 * Every home-page section composes this — the numbering is part of
 * the design, so `index` and `tag` are required.
 */
export default function Section({
  index,
  tag,
  title,
  titleAs: TitleTag = "h2",
  tone = "paper",
  quote,
  spineAt = 0,
  crosshairs,
  children,
  id,
}: {
  index: string;
  tag: string;
  title?: ReactNode;
  titleAs?: "h1" | "h2";
  tone?: Tone;
  quote?: ReactNode;
  spineAt?: number;
  crosshairs?: { col: number; top: string }[];
  children: ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      data-hunter
      className={`relative isolate scroll-mt-20 px-gut py-sec-sm md:py-sec ${toneSkin[tone]}`}
    >
      <GridLines tone={tone} spineAt={spineAt} crosshairs={crosshairs} />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-[20%_1fr] lg:gap-0">
        {/* left rail */}
        <div className="lg:pr-10">
          <SectionTag index={index} label={tag} />
          {title && <TitleTag className="font-medium tracking-[-0.02em] leading-[1.05] text-[clamp(34px,3.6vw,54px)] mt-6 max-w-[14ch]">{title}</TitleTag>}
          {quote}
        </div>

        {/* content columns */}
        <div className="lg:pl-10">{children}</div>
      </div>
    </section>
  );
}
