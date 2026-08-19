import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import OpportunityHunter from "./ui";
import "./opportunity-hunter.css";

// Self-hosted at build time by next/font — no external Google Fonts request in production.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// ISR: regenerate at most once an hour (Phase 2 wires this to Sanity content).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "The Opportunity Hunter — Verified Intelligence, Delivered",
  description:
    "An always-on research engine that hunts the open web for real, verified business opportunities — and proves each one before it reaches your desk.",
  openGraph: {
    title: "The Opportunity Hunter",
    description:
      "Verified business opportunities, sourced and proven — impartial, global, delivered in minutes.",
    type: "website",
  },
};

export default function Page() {
  return (
    <main className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}>
      <OpportunityHunter />
    </main>
  );
}
