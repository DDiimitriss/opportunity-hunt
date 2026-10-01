import type { Metadata } from "next";
import { z } from "zod";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Console from "@/components/hunter/Console";
import EngineStages from "@/components/hunter/EngineStages";
import Rules from "@/components/hunter/Rules";
import WhoItsFor from "@/components/hunter/WhoItsFor";
import EngineSetup from "@/components/hunter/EngineSetup";
import BehindIt from "@/components/hunter/BehindIt";
import EngineFaq from "@/components/hunter/EngineFaq";

export const metadata: Metadata = {
  title: "Engine Room · Opportunity Hunter",
  robots: { index: false, follow: false },
};

const briefParamSchema = z.string().max(2000).optional();

type SearchParams = Promise<{ brief?: string | string[] }>;

export default async function EngineRoomPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.brief) ? sp.brief[0] : sp.brief;
  const parsed = briefParamSchema.safeParse(raw);
  const brief = parsed.success ? parsed.data : undefined;

  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <Header basePath="/" />
      <main>
        <Console brief={brief} />
        <EngineStages />
        <Rules />
        <WhoItsFor />
        <EngineSetup brief={brief} />
        <BehindIt />
        <EngineFaq />
      </main>
      <Footer basePath="/" />
    </div>
  );
}
