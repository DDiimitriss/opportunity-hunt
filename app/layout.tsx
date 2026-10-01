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
        {/* Applies the theme before first paint, so there's no flash. A
            saved Night/Day choice wins; otherwise Auto follows the
            visitor's own clock (day 07:00-19:00, night otherwise), not
            the OS setting. See components/hunter/ThemeToggle.tsx. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("oh-theme");if(t==="night"||t==="day"){document.documentElement.setAttribute("data-theme",t)}else{var h=new Date().getHours();document.documentElement.setAttribute("data-theme",(h>=7&&h<19)?"day":"night")}}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
