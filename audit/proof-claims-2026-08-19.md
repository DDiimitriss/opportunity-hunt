# Proof-Claims Inventory — /hunter — 2026-08-19

Read-only audit. Every factual, numeric, and proof-shaped claim rendered by
`app/hunter/page.tsx` and `components/hunter/*.tsx`, extracted per the
objective — no truth judgment made in this pass. `Traceable?` is `UNKNOWN`
for every row by design; that column is for the next pass.

**Total claims found: 51**
- **Numeric claims: 19** (durations, counts, section/step indices, a dynamic
  copyright year)
- **Prose claims: 32** (superlatives, absolutes, comparatives, verification/
  accuracy/coverage claims, named entities)

Files read with zero qualifying claims: `Header.tsx`, `Section.tsx`,
`GridLines.tsx` (structural/decorative only — nav labels, glyphs, SVG
coordinates, no visitor-facing numerals or proof-shaped prose).

Two rows are flagged **HIGH PRIORITY** — they read as the most exposed if
untraceable: a specific rule-count (`Value.tsx`, "152 rules") and a
first-person account of a real incident ("An early build found real
companies and invented their weaknesses").

---

| # | File | Line | Claim as rendered | Type | Traceable? |
|---|------|------|--------------------|------|------------|
| 1 | app/hunter/page.tsx | 31 | "Opportunity Hunter — Opportunities, found and proven" (page `<title>`) | Prose – claim word ("proven") | UNKNOWN |
| 2 | app/hunter/page.tsx | 33 | "An always-on research engine that hunts the open web for real business opportunities, then verifies every claim against a live source before it reaches you." (meta description) | Prose – coverage + accuracy/verification claim | UNKNOWN |
| 3 | app/hunter/page.tsx | 37 | "Verified business opportunities — sourced, proven, and delivered in minutes." (og:description) | Prose – accuracy claim + implicit speed claim ("minutes") | UNKNOWN |
| 4 | app/hunter/page.tsx | 62 | "Request a hunt" (FloatingChip content) | Component – FloatingChip content (CTA, not a factual claim) | UNKNOWN |
| 5 | components/hunter/Hero.tsx | 63 | PROOF stat: "~2 min" / "Per hunt, start to report" | Numeral – duration / speed claim | UNKNOWN |
| 6 | components/hunter/Hero.tsx | 64 | PROOF stat: "Every claim" / "Cited to a real source" | Prose – superlative ("Every") + accuracy/verification claim | UNKNOWN |
| 7 | components/hunter/Hero.tsx | 65 | PROOF stat: "All sectors" / "Worldwide, impartial by default" | Prose – superlative + coverage claim | UNKNOWN |
| 8 | components/hunter/Hero.tsx | 77 | `<SectionTag index="01" label="Intro" />` | Numeral – structural (section index) | UNKNOWN |
| 9 | components/hunter/Hero.tsx | 83 | "Opportunities, found and proven." (h1) | Prose – claim word ("proven") | UNKNOWN |
| 10 | components/hunter/Hero.tsx | 86–89 | "An always-on research engine that hunts the open web for real business opportunities — then verifies every claim against a live source before it reaches you." | Prose – coverage ("always-on") + accuracy claim ("every claim... live source") | UNKNOWN |
| 11 | components/hunter/Areas.tsx | 7 | "Real companies matched to what you sell, each with a verified contact path — not a scraped list." | Prose – comparative + accuracy claim | UNKNOWN |
| 12 | components/hunter/Areas.tsx | 51 | `<Section id="areas" index="02" ...>` | Numeral – structural (section index) | UNKNOWN |
| 13 | components/hunter/Areas.tsx | 57 | `<Annotation name="Operating rule" role="playbook line 85">` | Numeral – specific reference (implies a numbered internal "playbook" document) | UNKNOWN |
| 14 | components/hunter/Areas.tsx | 58 | "Verify before asserting. No claim ships without a source." | Prose – absolute claim | UNKNOWN |
| 15 | components/hunter/Areas.tsx | 89 | "Much more — any sector, any market" | Prose – superlative / coverage claim | UNKNOWN |
| 16 | components/hunter/Process.tsx | 6, 18, 31, 43 | Step numbers ".01" / ".02" / ".03" / ".04" (4 instances) | Numeral – structural (step index) | UNKNOWN |
| 17 | components/hunter/Process.tsx | 9 | "Geography and sector come from you — never from a default." | Prose – absolute claim | UNKNOWN |
| 18 | components/hunter/Process.tsx | 21 | "It casts across the open web at volume, pulling candidates, signals, and contact paths far broader than a manual search." | Prose – comparative claim ("far broader than a manual search") | UNKNOWN |
| 19 | components/hunter/Process.tsx | 34 | "It opens the real pages, not snippets, and checks every claim. Anything it can't confirm gets flagged — never invented." | Prose – accuracy/absolute claim | UNKNOWN |
| 20 | components/hunter/Process.tsx | 46 | "Each opportunity arrives as a card: what it is, why it's real, the source that proved it, and an honest confidence flag." | Prose – proof-shaped claim | UNKNOWN |
| 21 | components/hunter/Process.tsx | 60 | `<Section id="process" index="03" ...>` | Numeral – structural (section index) | UNKNOWN |
| 22 | components/hunter/Process.tsx | 112–113 | "The rule: verify before asserting — no invented weaknesses, no guessed facts, no filler leads." | Prose – accuracy/absolute claim | UNKNOWN |
| 23 | components/hunter/Environments.tsx | 117 | `<Section id="environments" index="06" ...>` | Numeral – structural (section index) | UNKNOWN |
| 24 | components/hunter/Environments.tsx | 127 | "Track 01 — Done for you" | Numeral – structural (track index) | UNKNOWN |
| 25 | components/hunter/Environments.tsx | 130–131 | "We run the hunts and hand you the verified report. No setup, no learning curve — you brief, we deliver." | Prose – accuracy claim + absolute claim | UNKNOWN |
| 26 | components/hunter/Environments.tsx | 136 | "Track 02 — The system" | Numeral – structural (track index) | UNKNOWN |
| 27 | components/hunter/Stack.tsx | 17 | `<Section index="07" ...>` | Numeral – structural (section index) | UNKNOWN |
| 28 | components/hunter/Stack.tsx | 90–96 | "No black box. Every stage leaves a trace — and the trace is the product." | Prose – absolute/totalizing claim | UNKNOWN |
| 29 | components/hunter/Value.tsx | 8 | "An early build found real companies and invented their weaknesses. That flaw is why the verification rule exists — every claim now checks against a live source, or ships flagged as unconfirmed." | Prose – **HIGH PRIORITY**: first-person account of a specific past incident involving real companies, plus an accuracy claim | UNKNOWN |
| 30 | components/hunter/Value.tsx | 14 | "It scans every sector on its own merit. No house favourites, no region bias, no steering toward whatever was hunted last week — unless you ask for it." | Prose – absolute/totalizing claim | UNKNOWN |
| 31 | components/hunter/Value.tsx | 20 | "Every opportunity cites the source that proved it. You can check the reasoning yourself instead of taking a score on faith." | Prose – totalizing/accuracy claim | UNKNOWN |
| 32 | components/hunter/Value.tsx | 26 | "It states how far it looked and what it couldn't confirm. No false confidence, no padding a thin hunt to look thorough." | Prose – absolute claim | UNKNOWN |
| 33 | components/hunter/Value.tsx | 34 | `<Section index="08" ...>` | Numeral – structural (section index) | UNKNOWN |
| 34 | components/hunter/Value.tsx | 60–61 | "Much more — the full playbook runs to 152 rules" | Numeral – **HIGH PRIORITY**: specific count claim (152 rules) | UNKNOWN |
| 35 | components/hunter/Faq.tsx | 7 | "This gives you a claim, the source that proved it, and an honest confidence flag. Anything that can't be confirmed is marked unconfirmed rather than dressed up." | Prose – proof-shaped/comparative claim | UNKNOWN |
| 36 | components/hunter/Faq.tsx | 11 | "It reads the actual pages rather than search snippets, and the verification step happens with the sources in hand. If a fact isn't in a source it found, it doesn't get stated." | Prose – accuracy/comparative claim | UNKNOWN |
| 37 | components/hunter/Faq.tsx | 15 | "All of them. Geography and sector come from your brief. With no brief, it scans impartially worldwide rather than defaulting to a home region." | Prose – superlative/coverage claim | UNKNOWN |
| 38 | components/hunter/Faq.tsx | 19 | "About two minutes from brief to report for a standard depth. Deeper runs take longer, and the report states which depth was used." | Numeral – duration/speed claim ("two minutes") | UNKNOWN |
| 39 | components/hunter/Faq.tsx | 23 | "That's the product track, currently in private build. Today the service track is live — you brief, we run it and hand back the verified report." | Prose – accuracy claim ("verified report") | UNKNOWN |
| 40 | components/hunter/Faq.tsx | 27 | "A set of opportunity cards: what it is, why it's real, the cited source, a verified contact path where one exists, and a confidence flag." | Prose – proof-shaped claim | UNKNOWN |
| 41 | components/hunter/Faq.tsx | 35 | `<Section id="help" index="11" ...>` | Numeral – structural (section index) | UNKNOWN |
| 42 | components/hunter/Footer.tsx | 29 | `<SectionTag index="12" label="Contacts" />` | Numeral – structural (section index) | UNKNOWN |
| 43 | components/hunter/Footer.tsx | 32, 35 | "contact@nstarlabs.com" (mailto href + displayed text) | Prose – named entity (contact/domain claim) | UNKNOWN |
| 44 | components/hunter/Footer.tsx | 38 | "Nicosia, Cyprus — serving worldwide" | Prose – named region + superlative coverage claim | UNKNOWN |
| 45 | components/hunter/Footer.tsx | 45–51 | "Stop searching. Start receiving verified opportunities." | Prose – claim word ("verified") | UNKNOWN |
| 46 | components/hunter/Footer.tsx | 115 | "A North Star Labs system" | Prose – named entity (company claim) | UNKNOWN |
| 47 | components/hunter/Footer.tsx | 118 | "© {new Date().getFullYear()} — All rights reserved" | Numeral – dynamic year (legal/structural) | UNKNOWN |
| 48 | components/hunter/primitives.tsx | 175–199 | `StatRow` component (`value` / `label` / children props) | Component – StatRow definition. **Not currently imported or rendered by any of the 8 live sections** — dead code as of this audit, flagged for completeness per the objective's explicit instruction to list "any StatRow or FloatingChip content" | UNKNOWN |
| 49 | components/hunter/Environments.tsx | (segment data, not individually itemized) | Six `SEGMENTS` entries (`Growing SMEs`, `Exporters & distributors`, `Agencies & consultants`, `Founders & operators`, `In-house BD teams`, `Research & strategy`) with bullet lists | Prose – persona descriptions, not product-performance claims. No numerals, no named real companies, no superlatives about the Hunter itself — included as a boundary note, not judged in-scope for rewrite | UNKNOWN |
| 50 | components/hunter/Hero.tsx / Stack.tsx | Hero 25–36; Stack 3–10 | FlowDiagram / constellation node labels ("The web", "Sources", "Evidence", "Hunter", "Open web", "Page extraction", "Reasoning layer", "Evidence vault", "Source citation", "Confidence flag") | Prose – diagram/structural labels, no numerals or explicit claims — boundary note | UNKNOWN |
| 51 | components/hunter/Process.tsx | 7, 19, 32, 44 | Stage labels "Brief in >", "Data in >", "Proof out >", "Report >" | Prose – structural labels, no explicit claim — boundary note | UNKNOWN |

---

## Notes on scope decisions (for the next pass, not a truth judgment)

- **Section/step index numerals** (rows 8, 12, 16, 21, 23, 24, 26, 27, 33,
  41, 42) are the design system's numbered-sequence convention, documented
  in `docs/HUNTER-CONTEXT.md` §4 as intentional ("Numbering stays because
  the sections *are* a sequence"). Listed for completeness per the
  objective's "every numeral" instruction, but they are not proof claims
  about the product — flagging so the next pass doesn't waste time
  "verifying" them.
- **Rows 49–51** are boundary calls: persona bullets and diagram/stage
  labels contain no numerals, no named real companies, and no
  superlative/comparative/accuracy language about the Hunter itself, so
  they don't cleanly fit the five extraction criteria — included anyway so
  the inventory is verifiably complete rather than silently dropping
  borderline content.
- `Header.tsx`, `Section.tsx`, and `GridLines.tsx` contained zero
  qualifying content (nav labels, "+" glyphs, SVG coordinates only).
