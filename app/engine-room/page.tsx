import type { Metadata } from "next";
import { z } from "zod";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Footer from "@/components/hunter/Footer";
import Console from "@/components/hunter/Console";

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
  // Reserved for later use (e.g. pre-filling a brief carried over from
  // this page's own form). Not rendered yet.
  const brief = parsed.success ? parsed.data : undefined;
  void brief;

  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <Header basePath="/" />
      <main>
        <Console />
      </main>
      <Footer basePath="/" />
    </div>
  );
}
