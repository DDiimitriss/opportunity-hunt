import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Opportunity Hunter — Opportunities, found and proven",
  description:
    "A research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you.",
  metadataBase: new URL("https://opportunity-hunt.vercel.app"),
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Opportunity Hunter",
    title: "Opportunity Hunter — Opportunities, found and proven",
    description:
      "A research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you.",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Opportunity Hunter — Opportunities, found and proven",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Opportunity Hunter — Opportunities, found and proven",
    description:
      "A research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
