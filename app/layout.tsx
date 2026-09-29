import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Opportunity Hunter — Opportunities, found and proven",
  description:
    "A research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you.",
  metadataBase: new URL("https://opportunity-hunt.vercel.app"),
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
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Applies a saved Night/Day theme choice before first paint, so a
            reload never flashes back to Auto. See components/hunter/ThemeToggle.tsx. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("oh-theme");if(t==="night"||t==="day"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
