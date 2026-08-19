# CLAUDE.md — Opportunity Hunter page

Read this file at the start of every session. Update it after every completed step.

**Repo:** `/root/opportunity-hunt` (WSL Ubuntu, root)
**Owner:** Dimitris — non-technical founder, final gate on anything that spends, sends, publishes, or deploys.
**Status:** Phase 1 complete. 8 sections live at `http://localhost:3050/hunter`. Nothing deployed.

---

## 1. What this page is

A public page explaining what the Opportunity Hunter is, what it does, and what a company gets from it.

The product's entire claim is **verify before asserting**. That constraint governs the page itself: no number, stat, logo, quote, or case study appears here unless it traces to something real. A page about verification cannot ship invented proof.

**Primary conversion goal (assumed — confirm or change):** a booked discovery call for the done-for-you service track. Waitlist signup is the secondary action for the self-serve product track, which does not exist yet.

---

## 2. Commands

```bash
cd /root/opportunity-hunt

npm run dev -- -p 3050     # dev server — ALWAYS 3050
npx tsc --noEmit           # typecheck — must pass before any task is "done"
npm run lint
npm run build              # production build — must compile clean
```

**Port 3000 is a pm2-managed `north-star-labs` production service. Never kill it, never bind to it.**

There is no e2e suite. "Verified" means: `tsc` clean, `build` clean, and Dimitris has seen it on screen. Do not install Playwright or a headless browser — he verifies visually.

---

## 3. Architecture

| Path | Role |
|------|------|
| `app/hunter/page.tsx` | The page — mounts all 8 sections, fonts, metadata, ISR |
| `components/hunter/Section.tsx` | The one primitive every section composes (rail + tag + grid + tone) |
| `components/hunter/GridLines.tsx` | Dashed column rules, accent spine, crosshairs, draw-in on scroll |
| `components/hunter/primitives.tsx` | SectionTag, BarButton, IconTile, Annotation, StatRow, FloatingChip |
| `app/globals.css` | Tailwind v4 `@theme` tokens live at the **END** of this file |
| `components/hunter/{Hero,Areas,Process,Environments,Stack,Value,Faq,Footer}.tsx` | The 8 sections |

**Live sections:** 01 Hero · 02 Areas · 03 Process · 06 Environments · 07 Stack · 08 Value · 11 FAQ · 12 Footer.

**Sections 04 (Results), 05 (Case studies), 09 (Testimonials), 10 (Pricing) are deliberately absent.** No real clients, results, or pricing exist. Do not add them. Do not add them with placeholder content. Do not suggest adding them.

**A second page exists:** `/opportunity-hunter` — the earlier Editorial-Prestige version (dark/gold/serif). Kept as a fallback. Do not edit it, do not delete it. URL consolidation is parked until the `nstarlabs.com` subdomain is ready.

**CMS:** the page is static TSX today. The Sanity port is deferred until the copy is final — porting unverified copy into a CMS only moves the problem. Existing Sanity vars in the repo are untouched. This overrides the general "never hardcode client-facing content" default for this route only.

---

## 4. Design system (locked — do not reopen)

Blueprint / engineering-drawing. The measurement grid is load-bearing: it *means* something for a verification product. Chosen over Editorial-Prestige for exactly that reason.

**Tokens** (Tailwind v4 `@theme` in `globals.css`):

```
--paper       #F1EFEA
--paper-warm  #E3E0D8
--ink         #232220
--accent      #E4501B   (single, load-bearing — do not add a second accent)
```

**Fonts:** Archivo (display/body) + JetBrains Mono (utility/data), self-hosted via `next/font`. Chosen over PP Neue Montreal / Suisse Intl to avoid commercial licence cost. Do not swap in Inter or a system stack.

**Structure:** 4-column grid + left rail, drawn dashed rules, numbered sections. Numbering stays because the sections *are* a sequence and the gaps in it (04, 05, 09, 10) are honest.

**Standing rules:** no pure black or white · generous whitespace · ~200ms motion on `cubic-bezier(0.16, 1, 0.3, 1)` · `prefers-reduced-motion` respected · visible keyboard focus · mobile-first.

**Project palette overrides the global Warm/Cinematic and Cool/Modern-Tech defaults.** This project uses neither.

---

## 5. Traps that have already cost time

- **Never paste multi-line code at the shell prompt.** It scrambles reliably on this Windows Terminal / WSL setup. Use single-line `sed`, `nano`, or deliver a file → `/tmp` → copy in.
- **Staging folders inside the project break `tsc`.** The `**/*.tsx` glob compiles them in place and produces phantom `Cannot find module './GridLines'`. Always `rm -rf` the staging folder immediately after copying.
- **Tailwind v4 has no `tailwind.config.js`.** A config file is silently ignored. Tokens go in `@theme` in `globals.css`.
- **Never name a type utility `h-*`.** It collides with Tailwind's height scale — `h-sec` silently became `height: 120px`.
- **`_save_hunt`-class bug:** syntactically valid is not working. Prove on screen.
- Back up before every change: `cp file file.BACKUP-before-<change>`.

**Existing backups:** `app/globals.css.BACKUP-before-hunter-tokens` · `components/hunter/primitives.BACKUP-phase0.tsx` · `app/hunter/page.BACKUP-phase0.tsx` · `components/hunter/{Hero,Footer}.BACKUP-1a.tsx` · `app/hunter/page.BACKUP-1a.tsx`

---

## 6. Roadmap

| # | Task | State |
|---|------|-------|
| 0 | **Proof-stat audit** — every numeral and proof claim on the page traced to a real source, rewritten, or removed | **Next** |
| 1 | Phase 2 — motion (section entry stagger, grid draw-in, count-up numerals, dash-offset process arrows) | Blocked on #0 — count-up numerals animate the very numbers under audit |
| 2 | Phase 3 — dimensional layers (dot topography, animated hero flow, rotating constellation, shader halftone). One shared WebGL context, static fallbacks. Needs a three.js + React 19 compatibility check first | Parked |
| 3 | URL / subdomain consolidation | Parked on `nstarlabs.com` |
| 4 | Sections 04 / 05 / 09 / 10 | Only when real clients, results, and pricing exist |
| 5 | Sanity port for `/hunter` | Only after copy is final |

**ScrapeGraphAI** (MIT, self-hosted LLM scraping) is bookmarked as the Firecrawl replacement **when the 500 reads/month ceiling actually binds** — not before. It needs Playwright and burns tokens.

**Rejected, do not revisit:** Distribb SEO skill (backlink-exchange scheme — Google penalty risk plus a paid funnel).

---

## 7. Working method

1. Plan first. Get explicit approval. Then one verified step at a time.
2. Nothing is done until the screen proves it.
3. If a task touches more than 3 files, split it into sequential sub-tasks.
4. Error recovery: fix once → on the second failure stop coding, read the type definitions or the docs, log the diagnosis here → one final informed attempt → then escalate with the diagnostic, never a blind retry.
5. Model routing: Opus for architecture and multi-file surgery, Sonnet for routine section tweaks and copy edits after the scaffold exists.

---

## 8. Changelog

- **2026-08-19** — Phase 1 complete: 8 sections built, typechecked, building clean, verified on screen. Header overlap fixed (solid bg + hairline rule), hero top padding raised to `pt-40`. CLAUDE.md created.

- **2026-08-19 (session 2)** — Git baseline established (9848223). Proof-stat audit: 51 claims inventoried, "152 rules" cut as unverifiable, early-build admission date-qualified, hero stat relabelled "engine time per hunt". Floating CTA chip removed (was truncating the section 08 footnote). Areas annotation de-duplicated. Section 07 motion: scroll-triggered draw-in, dashed texture preserved via two-path technique, continuous ambient loop (travelling dots, dash drift, 24s orbit ring). Commits: 9848223, 1749df9, d85355f.
  - **UNVERIFIED:** section 07 ambient loop never watched through a full 24s cycle. If busy, cut travelling dots first, dash drift second, keep the ring.
  - **OPEN:** contact form is not wired. Destination is contact@nstarlabs.com. Decide mailto vs Web3Forms vs Resend. Resend is the natural fit since the domain is owned.
  - **OPEN:** Privacy and Terms footer links may 404 — verify routes exist before any deploy.
  - **NOTE:** section numbering shows gaps (01 02 03 06 07 08 11 12). Consider one line owning them.

- **2026-08-19 (session 3)** — Contact form wired: `components/hunter/ContactForm.tsx` (new, `"use client"`, `useActionState`) replaces the two bare inputs in `Footer.tsx`; `app/hunter/actions.ts` (`"use server"`) validates via `lib/contact.ts` (Zod: name/email/message + honeypot) and sends through Resend; `BarButton` gained optional `type`/`disabled` props. `.env.local` has `RESEND_API_KEY` and `CONTACT_TO_EMAIL` empty, `CONTACT_FROM_EMAIL=onboarding@resend.dev` (sandbox — see comment in `actions.ts`, `nstarlabs.com` not yet verified in Resend). No test email sent; working tree left uncommitted for review.
  - **OPEN:** the "OPEN: contact form is not wired" line above is resolved by this entry — still true until Dimitris fills the two empty keys and actually sends a test message.
