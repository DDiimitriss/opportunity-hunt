import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import Header from "@/components/hunter/Header";
import Hero from "@/components/hunter/Hero";
import Areas from "@/components/hunter/Areas";
import Process from "@/components/hunter/Process";
import Environments from "@/components/hunter/Environments";
import Stack from "@/components/hunter/Stack";
import Value from "@/components/hunter/Value";
import Faq from "@/components/hunter/Faq";
import Footer from "@/components/hunter/Footer";
import { FloatingChip } from "@/components/hunter/primitives";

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

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Opportunity Hunter — Opportunities, found and proven",
  description:
    "An always-on research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you.",
  openGraph: {
    title: "Opportunity Hunter",
    description:
      "Verified business opportunities — sourced, proven, and delivered in minutes.",
    type: "website",
  },
};

/**
 * PHASE 1a — the shell.
 * Header (§ wordmark + nav), Hero (§01), Footer (§12).
 * Sections 02, 03, 06, 07, 08, 11 land in Phase 1b.
 * Sections 04, 05, 09, 10 stay out until real results/clients/pricing exist.
 */
export default function OpportunityHunterPage() {
  return (
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper`}>
      <Header />
      <main>
        <Hero />
        <Areas />
        <Process />
        <Environments />
        <Stack />
        <Value />
        <Faq />
        <Footer />
      </main>
      <FloatingChip href="#contact">Request a hunt</FloatingChip>
    </div>
  );
}
