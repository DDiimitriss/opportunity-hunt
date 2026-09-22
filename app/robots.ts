import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-User",
          "Claude-SearchBot",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot-Extended",
          "Bingbot",
          "CCBot",
          "Meta-ExternalAgent",
          "Amazonbot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://opportunity-hunt.vercel.app/sitemap.xml",
    host: "https://opportunity-hunt.vercel.app",
  };
}
