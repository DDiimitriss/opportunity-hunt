import type { Metadata } from "next";
import { archivo, jetbrains } from "@/lib/hunter-fonts";
import Header from "@/components/hunter/Header";
import Hero from "@/components/hunter/Hero";
import Areas from "@/components/hunter/Areas";
import Process from "@/components/hunter/Process";
import Environments from "@/components/hunter/Environments";
import Stack from "@/components/hunter/Stack";
import Value from "@/components/hunter/Value";
import Faq from "@/components/hunter/Faq";
import Footer from "@/components/hunter/Footer";

export const revalidate = 3600;

const SITE_URL = "https://opportunity-hunt.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Opportunity Hunter — Opportunities, found and proven",
  description:
    "A research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Opportunity Hunter",
    title: "Opportunity Hunter — Opportunities, found and proven",
    description:
      "A research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you.",
    url: SITE_URL,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Opportunity Hunter — Opportunities, found and proven",
      },
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Opportunity Hunter",
  serviceType: "Business opportunity research",
  url: SITE_URL,
  description:
    "A done-for-you research service that hunts the open web for real business opportunities and verifies every claim against a live source before it reaches you.",
  provider: {
    "@type": "Organization",
    name: "North Star Labs",
  },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "What it hunts for",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Customer research",
          description:
            "Real companies matched to what you sell, each with a verified contact path.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Partner sourcing",
          description:
            "Distributors, manufacturers and collaborators sourced against your requirements.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Market gap research",
          description:
            "Underserved niches and regulatory openings, spotted while they are still open.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Competitor mapping",
          description:
            "Who occupies a market, what they offer, and where the room is.",
        },
      },
    ],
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
    <div className={`${archivo.variable} ${jetbrains.variable} bg-paper font-display`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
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
    </div>
  );
}
