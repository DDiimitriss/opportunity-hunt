import { z } from "zod";

export const SectionId = z.enum(["research", "find", "create"]);

export const FeatureId = z.enum([
  "deepdive", "fullreport", "dd", "strategy", "seo", "geo", "guide",
  "opportunity", "matchmaker", "briefing", "customhunt", "pastmatches",
  "picture", "editpic", "docbuilder",
]);

const FeatureSchema = z.object({
  id: FeatureId,
  section: SectionId,
  name: z.string().min(1),
  does: z.string().min(1),
  give: z.string().min(1),
  get: z.string().min(1),
  example: z.string().min(1),
  freeTest: z.boolean(),
  howItWorks: z.array(z.string().min(1)).min(1),
  goodFor: z.string().min(1),
  sources: z.string().min(1).optional(),
  wontDo: z.string().min(1).optional(),
});

const BundleSchema = z.object({
  id: SectionId,
  name: z.string().min(1),
  role: z.string().min(1),
  priceCents: z.number().int().positive(),
  allowance: z.string().min(1).optional(),
});

const ComboSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: z.string().min(1),
  sections: z.array(SectionId).min(2),
  priceCents: z.number().int().positive(),
  recommended: z.boolean().optional(),
});

const CatalogSchema = z
  .object({
    currency: z.literal("EUR"),
    vatIncluded: z.literal(false),
    billing: z.literal("monthly"),
    bundles: z.array(BundleSchema).length(3),
    combos: z.array(ComboSchema).length(4),
    features: z.array(FeatureSchema).length(15),
  })
  .superRefine((c, ctx) => {
    if (c.features.filter((f) => f.freeTest).length !== 1) {
      ctx.addIssue({ code: "custom", message: "Exactly one free-test feature is required." });
    }
    if (c.combos.filter((combo) => combo.recommended).length > 1) {
      ctx.addIssue({ code: "custom", message: "At most one recommended combination is allowed." });
    }
    for (const combo of c.combos) {
      const sum = combo.sections.reduce(
        (s, id) => s + (c.bundles.find((b) => b.id === id)?.priceCents ?? 0),
        0,
      );
      if (combo.priceCents >= sum) {
        ctx.addIssue({ code: "custom", message: `${combo.id} must cost less than its bundles bought separately.` });
      }
    }
  });

export type Section = z.infer<typeof SectionId>;
export type Feature = z.infer<typeof FeatureSchema>;
export type Bundle = z.infer<typeof BundleSchema>;
export type Combo = z.infer<typeof ComboSchema>;
export type Catalog = z.infer<typeof CatalogSchema>;

export const catalog: Catalog = CatalogSchema.parse({
  currency: "EUR",
  vatIncluded: false,
  billing: "monthly",
  bundles: [
    {
      id: "research", name: "Research & Analysis", priceCents: 24900,
      role: "Answers the questions you ask about a company, market or idea, with every figure sourced.",
      allowance: "One report per day, one Full report per week",
    },
    {
      id: "find", name: "Find Opportunities", priceCents: 14900,
      role: "Finds new leads, partners, products and market gaps for you, scored and ranked.",
    },
    {
      id: "create", name: "Create", priceCents: 1900,
      role: "Produces the images and formatted documents you need to present your work.",
    },
  ],
  combos: [
    {
      id: "find-create", name: "Find + Create", sections: ["find", "create"], priceCents: 15900,
      role: "Find openings, then present them.",
    },
    {
      id: "research-create", name: "Research + Create", sections: ["research", "create"], priceCents: 25900,
      role: "Research a subject, then turn the findings into finished material.",
    },
    {
      id: "find-research", name: "Find + Research", sections: ["find", "research"], priceCents: 34900,
      role: "Find openings, then check them in depth before you commit.",
      recommended: true,
    },
    {
      id: "all", name: "All three", sections: ["research", "find", "create"], priceCents: 37900,
      role: "Every feature: find openings, research them, and present the results.",
    },
  ],
  features: [
    {
      id: "deepdive", section: "research", name: "Deep dive", freeTest: true,
      does: "Researches one subject on the live web and writes an impartial report that answers your questions in the order you ask them.",
      give: "Your full questions in plain words, not just a link.",
      get: "A PDF report. Every figure carries a source link or is marked unverified. It ends with What could not be established and Sources, and gives no advice or verdict unless you ask for one.",
      example: "What does company X do, what do its services cost in Cyprus, and how would it appoint a representative there? You receive one section per question, then what could not be established, then the sources.",
      howItWorks: [
        "You write your questions.",
        "It searches the live web and collects sources.",
        "It writes one section per question, using only what the sources show.",
        "Anything it can't source goes to What could not be established.",
      ],
      goodFor: "Checking a company before a meeting, understanding costs or rules in a new market, or getting a sourced answer to one specific business question.",
      sources: "Official and government sources first, then the company's own pages, then established news outlets. It never takes facts or figures from complaint sites or forums.",
      wontDo: "Give advice or a verdict unless you ask for one, or guess a figure it can't source.",
    },
    {
      id: "fullreport", section: "research", name: "Full report", freeTest: false,
      does: "Plans a multi-section report from your questions, shows you the sections to approve, then researches each one on the live web.",
      give: "Every question you want answered. You also choose impartial or advisory, the language, and optional cover details: prepared for, client, classification.",
      get: "A PDF report with one section per part of your request. Every figure is source-linked, anything unsourced moves to What could not be established, and all sources are merged into one list.",
      example: "What does company X do, what does it charge in Cyprus, who competes with it there? You approve the planned sections, then receive the full report.",
      howItWorks: [
        "You write your questions and choose impartial or advisory, plus the language.",
        "It plans 5 to 12 sections and shows them to you. Nothing is researched yet.",
        "You approve.",
        "It researches each section on the live web and writes it.",
        "All sources are merged into one list.",
      ],
      goodFor: "A complete picture of a company or market before a big decision, or a report you will share with partners or investors.",
      sources: "Every figure links to its source. Numbers it calculates show their inputs and working, and are labelled estimates.",
      wontDo: "Research anything before you approve the plan, or include a figure it can't source.",
    },
    {
      id: "dd", section: "research", name: "Due diligence", freeTest: false,
      does: "Checks a company before you deal with it.",
      give: "The company name, website, country, and what you want to know.",
      get: "Who they are, their reputation, warning signs, and open questions.",
      example: "Supplier Y, website, Greece: are they established, and are there complaints about late delivery?",
      howItWorks: [
        "You give the company's name, website, country and your question.",
        "It checks who they are, their reputation and any warning signs.",
        "It returns its findings and the open questions.",
      ],
      goodFor: "Checking a new supplier, distributor or partner before you sign or pay.",
      wontDo: "Replace a legal, financial or on-site audit. It works from public information only.",
    },
    {
      id: "strategy", section: "research", name: "Strategy", freeTest: false,
      does: "Writes a business roadmap for a company or idea.",
      give: "A description of the company. More detail gives a sharper plan.",
      get: "Positioning, priorities, and next moves.",
      example: "Family olive oil producer in Cyprus, selling locally, wants to export.",
      howItWorks: [
        "You describe the company or idea.",
        "It sets out positioning, priorities and next moves.",
      ],
      goodFor: "A first roadmap for a new product, market or business.",
      wontDo: "Know what you don't tell it. More detail gives a sharper plan.",
    },
    {
      id: "seo", section: "research", name: "SEO", freeTest: false,
      does: "Shows how a site or business can rank on Google.",
      give: "The business, website, market, and main products.",
      get: "Keywords, pages to create, and fixes to make.",
      example: "Dental clinic in Limassol, website, main services.",
      howItWorks: [
        "You give the business, website, market and products.",
        "It lists keywords, pages to create and fixes to make.",
      ],
      goodFor: "Knowing what to change so customers find you on Google.",
      wontDo: "Change your website, or guarantee rankings.",
    },
    {
      id: "geo", section: "research", name: "GEO", freeTest: false,
      does: "Shows how to get a business cited in AI answers from ChatGPT, Claude, Perplexity and Gemini.",
      give: "The business, website, market, and main products.",
      get: "The content and signals to add.",
      example: "Boutique hotel in Paphos, website, main guest types.",
      howItWorks: [
        "You give the business details.",
        "It lists the content and signals that make AI assistants cite you.",
      ],
      goodFor: "Showing up when customers ask ChatGPT, Claude, Perplexity or Gemini for a recommendation.",
      wontDo: "Guarantee citations. AI answers change over time.",
    },
    {
      id: "guide", section: "research", name: "Full guide", freeTest: false,
      does: "Strategy, SEO and GEO in one run.",
      give: "A description of the company.",
      get: "One combined guide covering all three, the longest and most complete of the four.",
      example: "Accounting firm in Nicosia serving small businesses, website.",
      howItWorks: [
        "Strategy, SEO and GEO run together.",
        "They come back as one guide.",
      ],
      goodFor: "A complete plan for a business in one document.",
      wontDo: "Change your website or guarantee results.",
    },
    {
      id: "opportunity", section: "find", name: "Opportunity hunt", freeTest: false,
      does: "Hunts for leads, partners, products or market gaps (B2B, B2C, C2B) and scores each one.",
      give: "What to hunt for, and a depth setting.",
      get: "A scored list of openings.",
      example: "EU distributors for Greek wines.",
      howItWorks: [
        "You say what to hunt for and how deep.",
        "It searches for leads, partners, products or gaps.",
        "It scores each one.",
      ],
      goodFor: "Finding distributors, suppliers, partners or market gaps.",
      wontDo: "Steer you toward any sector or region you didn't ask for.",
    },
    {
      id: "matchmaker", section: "find", name: "Matchmaker", freeTest: false,
      does: "Finds real, named candidates that fit what you are looking for, worldwide, and ranks them.",
      give: "Who you are (side A) and what you want to find (side B).",
      get: "A ranked shortlist with fit verdicts and contact paths. Every figure is source-linked or marked unverified. Delivered as a PDF.",
      example: "Side A: PDF-to-Excel tool for bookkeepers. Side B: bookkeeping communities that could promote it.",
      howItWorks: [
        "You describe yourself (side A) and who you want to find (side B).",
        "It finds real, named candidates worldwide.",
        "It ranks them with a fit verdict and a contact path.",
      ],
      goodFor: "Finding distributors, partners, communities or buyers that fit you.",
      sources: "Every figure is source-linked or marked unverified.",
      wontDo: "List a candidate it can't name.",
    },
    {
      id: "briefing", section: "find", name: "Morning briefing", freeTest: false,
      does: "A fast, skeptical scan of what is new.",
      give: "A focus, or leave it empty for a neutral worldwide scan.",
      get: "Findings with green, yellow or red verdicts.",
      example: "Focus: AI tools for small business.",
      howItWorks: [
        "You set a focus, or leave it empty.",
        "It scans what is new.",
        "It marks each finding green, yellow or red.",
      ],
      goodFor: "A fast daily view of what is changing in your field.",
      wontDo: "Favour any sector or region unless you set one as the focus.",
    },
    {
      id: "customhunt", section: "find", name: "Custom hunt", freeTest: false,
      does: "Studies exactly the sources you point it at.",
      give: "Video links, your own instructions, or both.",
      get: "A report on what those sources show.",
      example: "Three video links plus: focus on services a small agency could resell.",
      howItWorks: [
        "You give video links, instructions, or both.",
        "It studies exactly those.",
        "It reports what they show.",
      ],
      goodFor: "Getting the useful parts of long videos or specific sources without watching them all.",
      wontDo: "Go beyond the sources and instructions you give it.",
    },
    {
      id: "pastmatches", section: "find", name: "Past matches", freeTest: false,
      does: "Reopens every shortlist you have made.",
      give: "Nothing. Click a shortlist to open it.",
      get: "Your saved shortlists, newest first.",
      example: "Reopen last month's distributor shortlist before a call.",
      howItWorks: ["Every Matchmaker shortlist you make is saved, newest first."],
      goodFor: "Going back to a shortlist before a call or a follow-up.",
      wontDo: "Show anyone else's shortlists.",
    },
    {
      id: "picture", section: "create", name: "Create an image", freeTest: false,
      does: "Generates a picture from your description.",
      give: "What it should show, and an optional style.",
      get: "The image, usually in under a minute.",
      example: "Mediterranean café terrace at golden hour, photographic.",
      howItWorks: [
        "You describe the picture and an optional style.",
        "It generates it, usually in under a minute.",
      ],
      goodFor: "Social posts, presentations and product mock-ups.",
    },
    {
      id: "editpic", section: "create", name: "Edit an image", freeTest: false,
      does: "Changes an existing picture the way you describe.",
      give: "A picture link, or your last picture, plus the change you want.",
      get: "The edited image.",
      example: "Turn this product photo into a winter scene.",
      howItWorks: [
        "You give a picture link, or use your last picture.",
        "You describe the change.",
        "It returns the edited version.",
      ],
      goodFor: "New seasons, settings or styles for photos you already have.",
    },
    {
      id: "docbuilder", section: "create", name: "Build a report", freeTest: false,
      does: "Builds a finished, formatted document from your instructions.",
      give: "What it is for, who reads it, the sections, the tone, and the facts to include.",
      get: "A formatted report, letter, one-pager or brochure.",
      example: "One-page company profile for a trade fair, formal tone, three sections.",
      howItWorks: [
        "You say what it is for, who reads it, the sections, the tone and the facts to include.",
        "It builds the formatted document.",
      ],
      goodFor: "Company profiles, one-pagers, letters and brochures.",
      wontDo: "Draft contracts or legal agreements.",
    },
  ],
});
