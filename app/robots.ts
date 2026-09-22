import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://opportunity-hunt.vercel.app/sitemap.xml",
    host: "https://opportunity-hunt.vercel.app",
  };
}
