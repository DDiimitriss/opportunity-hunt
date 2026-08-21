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

- **2026-08-20 (session 4)** — `/privacy` and `/terms` routes created (`app/privacy/page.tsx`, `app/terms/page.tsx`), resolving the "Privacy and Terms footer links may 404" line above — both routes confirmed HTTP 200 on port 3050. Plain text pages, no motion/SVG, matching `/hunter`'s font/token setup; supplied copy used verbatim. `.env.local` now has real `RESEND_API_KEY` and `CONTACT_FROM_EMAIL=hunter@nstarlabs.com` / `CONTACT_TO_EMAIL=contact@nstarlabs.com` filled in by Dimitris — the `// SANDBOX` comment in `app/hunter/actions.ts` is now stale (says nstarlabs.com isn't verified) and needs updating once that's confirmed. Working tree left uncommitted for review.

- **2026-08-20 (session 5)** — `/privacy` and `/terms` rebuilt to read as pages of the same site: both now compose `Header` → `Section` (`index="—"`, `tag="Legal"`) → `Footer`, same as `/hunter`'s own sections, with dashed-rule dividers between subsections matching the site's existing pattern. Copy unchanged. Font config deduplicated from three separate `Archivo`/`JetBrains_Mono` calls (`/hunter`, `/privacy`, `/terms`) down to one shared `lib/hunter-fonts.ts`, imported by all three pages.
  - **OPEN (diagnosis, not fixed — separate session):** site-wide font bug. `globals.css`'s first `@theme` block sets `--font-sans: var(--font-geist-sans)`, but `--font-geist-sans` is never defined anywhere (dead leftover from the Next.js starter template) — this invalidates Tailwind v4 Preflight's base `font-family` on `html`, so any element without an explicit font utility falls back to the browser default rather than Archivo. Separately, `font-display` (the hunter route's own correctly-guarded font token) is never actually applied to any heading or body paragraph in `Section.tsx`, `Hero.tsx`, `Footer.tsx`, `Value.tsx`, or elsewhere — only the small mono labels (`font-mono`) render in the intended font. This predates the privacy/terms work and affects `/hunter` itself, not just the new pages. Not fixed here — touches too many existing section components for this task's scope.
  - **OPEN:** `Footer`'s "Navigate" links (`#areas`, `#process`, `#environments`, `#help`) and `Header`'s wordmark (`#top`) are same-page hash anchors — inert (no-op) when `Header`/`Footer` are rendered on `/privacy` or `/terms` instead of `/hunter`. Flagged, not fixed in this session.

- **2026-08-20 (session 6)** — Resolved the session 5 nav-anchor item above. `Header` and `Footer` both gained an optional `basePath?: string` prop (default `""`, so `/hunter`'s own hrefs are unchanged — confirmed on the running dev server, all six anchors still render as bare `#fragment`s there). Their `NAV` arrays moved from module scope into the component body so they can read the prop. `/privacy` and `/terms` now pass `basePath="/hunter"`, so their five section-nav links correctly resolve to `/hunter#areas` etc.; the two `#contact` CTAs were deliberately left unprefixed on every route, since their target (`<footer id="contact">`) is always rendered alongside them. The plain `<a>` tags used for these specific links (wordmark + both NAV arrays) were swapped for `next/link`'s `Link` for a client-side transition on the cross-page case; `Footer` stays a Server Component — `Link` doesn't require client. `LEGAL` links untouched (already absolute paths). tsc and build clean; working tree left uncommitted.

- **2026-08-20/21 (session 7)** — Site-wide font bug from session 5, narrowed to `/hunter` only, in two steps.
  - First pass halted correctly: `archivo.variable`/`jetbrains.variable` are only on the page-level wrapper div, never on `<html>` (no `app/hunter/layout.tsx` exists — `/hunter` renders under the root `app/layout.tsx`), so fixing `--font-sans`'s value alone couldn't have worked — Preflight's `html { font-family: var(--font-sans) }` is an ancestor of that div, and CSS custom properties don't cascade upward. Also found: `<html>` already defines its own `--font-sans` via `hankenGrotesk.variable` (`variable: "--font-sans"` in `app/layout.tsx`) — a real name collision with Tailwind's `--font-sans` theme token, independent of the scope problem. Both left for Dimitris to decide; `<html>`/`app/layout.tsx` stayed out of scope by design.
  - This session did the narrower fix instead: `@theme` Block 1 in `globals.css` — `--font-sans: var(--font-geist-sans)` (dead, `--font-geist-sans` defined nowhere in the repo) replaced with a concrete fallback stack (`ui-sans-serif, system-ui, sans-serif`); the redundant dead `--font-mono: var(--font-geist-mono)` line deleted outright (Block 2's later `--font-mono: var(--font-jetbrains), ui-monospace, monospace` already superseded it). Separately, `font-display` — declared in Block 2, never applied anywhere despite `font-mono` working fine on the same `--font-*` namespace — added directly to `/hunter`'s own wrapper div (`app/hunter/page.tsx`), the one place `--font-archivo` is actually in scope. Confirmed in the built CSS: `.font-display{font-family:var(--font-archivo), ui-sans-serif, system-ui, sans-serif}` is generated and used. Two-line diff in `globals.css`, one-line diff in `page.tsx`; two backups made. `/privacy`, `/terms`, `app/layout.tsx`, and every section component untouched, per this task's scope. `/privacy`/`/terms` still don't have `font-display` on their own wrapper divs — same fix, not yet applied there.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 8)** — Same `font-display` fix applied to `/privacy` and `/terms`, closing the gap noted at the end of session 7. Both already carried `archivo.variable`/`jetbrains.variable` on their own wrapper divs, so it was a one-line addition per file, nothing else touched. `globals.css`, `app/layout.tsx`, and every section component untouched. tsc and build clean; both routes confirmed 200 with `font-display` present in the served HTML on the existing port-3050 dev server (no second instance spawned). Backups made for both files. Working tree uncommitted.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 9)** — Root cause of the dead in-page anchors found and fixed, `components/hunter/Header.tsx` only. Real cause: the mobile-overlay `useEffect` that clears `document.body.style.overflow` runs *after* the browser's anchor-scroll for that click, so a stale `overflow: hidden` was blocking the scroll on the very click that should have cleared it. Fixed with a synchronous `closeMenu()` handler that clears the overflow lock and calls `setOpen(false)` in the same tick, wired to the wordmark link (previously had no close handler at all) and all four mobile overlay nav links (previously called `setOpen(false)` alone). Second, unrelated bug fixed in the same pass: the overlay container and the hamburger button had no responsive hide class, so at desktop widths the mobile overlay could render `fixed inset-0` on top of the visible `lg:flex` desktop nav — both now gained `lg:hidden`. The existing overflow-sync `useEffect` was left in place; it still handles the hamburger toggle. tsc and build clean; diff confirmed scoped to `Header.tsx` only. Backup made. Same port-3050 dev server, no second instance. Working tree uncommitted.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 10)** — Two follow-ups closing out the anchor-scroll work, five files: `primitives.tsx`, `Header.tsx`, `Section.tsx`, `Hero.tsx`, `Footer.tsx`.
  - `BarButton` gained an optional `onClick?: () => void`, passed through to both its `<a>` and `<button>` branches — nothing else on the component changed. Wired to the mobile overlay's "Request a sample hunt" `BarButton` in `Header.tsx` (`onClick={closeMenu}`), so it now closes the overlay like the other overlay links already did. The header's own "Request a hunt" `BarButton` deliberately left alone — it isn't inside the overlay.
  - `scroll-mt-20` added to the three actual anchor targets: `Section.tsx`'s root `<section>` (covers Areas/Process/Environments/Faq), `Hero.tsx`'s `id="top"` section, and `Footer.tsx`'s `id="contact"` footer — so a scrolled-to section no longer lands flush against and partly under the 64px fixed header.
  - tsc and build clean; diff confirmed scoped to exactly these five files. Backups made for all five. Same port-3050 dev server, no second instance; port 3000 untouched. Working tree uncommitted.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 11)** — Inline desktop nav removed from `Header.tsx`; the overlay is now the only navigation at every width. Deleted the `<nav className="hidden items-center gap-8 lg:flex">` block and its four mapped links (the shared `NAV` array itself untouched — the overlay still maps over it). Removed `lg:hidden` from both the hamburger button and the overlay container, since there's no longer a separate desktop nav for `lg:` to defer to. `closeMenu`, both overflow effects, the wordmark, and the header's own "Request a hunt" `BarButton` left exactly as they were. Backup written to `/root/opportunity-hunt-backups/` (external, not in-repo, per the new backup convention established at commit `a34bf75`). tsc and build clean; diff confirmed scoped to `Header.tsx` only.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 12)** — One-line follow-up to session 11: the header's own "Request a hunt" `BarButton` sits in the fixed `z-50` header, above the `z-40` overlay, so it stayed clickable (and navigable) while the overlay was open without closing it. Added `onClick={closeMenu}` to that `BarButton`, matching the overlay's own CTA and nav links. `Header.tsx` only; tsc and build clean.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 13)** — Partially reverses `fb03eca` ("single overlay navigation at all widths"): the inline desktop `<nav>` is back in `Header.tsx`, restored byte-for-byte from `git show fb03eca^:components/hunter/Header.tsx` at its original position (between the wordmark and the CTA/hamburger group). Reason for the reversal — Dimitris wants both navigations live at every width, not overlay-only; `lg:hidden` was deliberately *not* re-added to either the hamburger button or the overlay container, so the hamburger and overlay stay visible at desktop widths alongside the restored desktop nav, which is the actual point of this change. Each restored desktop nav link also got `onClick={closeMenu}`, so using it while the overlay happens to be open still closes it. `closeMenu`, both effects, the wordmark, the header's "Request a hunt" `BarButton`, and the overlay itself all untouched. Diff is a single insertion block, nothing removed. tsc and build clean; `Header.tsx` only. Backup in `/root/opportunity-hunt-backups/`.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 14)** — New `components/hunter/DotWave.tsx`: a decorative dot-field wave in the lower band of the hero, mounted as a sibling of `GridLines` in `Hero.tsx` (before the `z-10` content wrapper, so it sits behind everything). Pure Server Component, no `"use client"`, zero client JS — a tiled `<pattern>` of one `<circle>` (`var(--color-ink)` at 0.18 opacity), masked into a single broad crest (`Q400,120` quadratic curve) so dots only show inside the wave band, with a second gradient mask fading the whole field bottom-to-top before it reaches the body copy above. A thin `var(--color-accent)` stroke at 0.35 opacity traces the crest's top edge. Drift is a CSS `transform` animation on the `<pattern>` itself (28s linear infinite, one 24px tile-width translate, seamless loop) — kept in a `<style>` tag local to the component rather than `globals.css`, since nothing else needs to reference these keyframes by name and it keeps the decorative feature fully self-contained. `@media (prefers-reduced-motion: reduce)` disables the animation, per spec. `globals.css` untouched — diff is exactly `Hero.tsx` (2-line addition: import + mount) plus the new `DotWave.tsx` file. tsc and build clean; confirmed present in the served HTML on the existing port-3050 dev server, no second instance. Backup made.
  - **NOTE:** the task brief said the diagram sits in the "lower half" of the hero and its labels are "THE WEB / HUNTER / SOURCES" — neither is quite accurate (diagram is vertically centered in the upper content grid; labels are "The web" / "Sources" / "Evidence" / "Hunter"). Not a blocker — `DotWave`'s position is fixed by CSS (`bottom-0`, `h-[55%]`), independent of exactly where the diagram sits — but flagging since it wasn't retyped from the actual file.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 15)** — `DotWave.tsx` rewritten: replaced the single drawn crest arc + one dot band with three overlapping dot masses (like distant hills), no drawn line or accent colour anywhere — ink only, per instruction. Each mass has its own `<pattern>` tile spacing (14px/20px/28px, densest at the front), its own `<mask>` with an irregular ragged silhouette built from unevenly-offset bezier segments (not a smooth curve), and its own opacity (0.28/0.16/0.10). One shared bottom-to-top gradient mask dissolves all three masses upward before the body copy — deliberately shared rather than duplicated per layer, since all three use identical gradient bounds so a shared instance is visually indistinguishable from three separate ones; reasoning noted in the component's own doc comment. Each layer's pattern drifts sideways at a different speed (34s/46s/60s, linear infinite, one-tile-width translate per layer for a seamless loop), all covered by a single `@media (prefers-reduced-motion: reduce)` block. `globals.css` and `Hero.tsx` both confirmed untouched (empty diff on `Hero.tsx`, no `globals.css` changes) — diff is entirely within `DotWave.tsx`. tsc and build clean; all three layer IDs confirmed present in the served HTML on the existing port-3050 dev server, no second instance. Backup made.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 16)** — Three bugs fixed in `DotWave.tsx` from session 15's build. (1) Nothing animated: CSS `transform` was applied to the `<pattern>` elements, which browsers don't reliably support — moved the drift animation onto a wrapping `<g>` around each layer's dot-filled `<rect>` instead, with the rect drawn wider than the viewBox (`x="-100" width="1000"` overhang on an 800-wide viewBox) so it still fully covers the masked area at every point in the loop; translate distance still exactly one tile width per layer (14/20/28px), 34s/46s/60s unchanged. (2) Hard edges and uniform density: added a shared `<filter>` (`feGaussianBlur stdDeviation="18"`, `filterUnits="userSpaceOnUse"` with a generous region so the blur isn't clipped) applied to each mask's white silhouette path — dots now fade gradually in every direction instead of cutting off, denser toward each bank's middle by construction (only the edges catch the blur). Also widened and repositioned all three silhouettes to span the full 0–800 viewBox width with real overlap, closing the gaps that existed at the left/right edges in session 15's narrower shapes (which spanned 0–420 / 250–650 / 100–750). Tile densities (14/20/28px) and opacities (0.28/0.16/0.10) unchanged. (3) Band raised: wrapper `h-[55%]` → `h-[70%]`, no other CSS touched — the existing bottom-to-top fade mask still dissolves it before the body copy, unaffected by the height change since it operates in the SVG's own internal viewBox coordinates. `Hero.tsx` confirmed untouched (zero diff against `aab2987`). tsc and build clean; confirmed on the running dev server via rendered HTML — `h-[70%]` present, old `h-[55%]` gone, `feGaussianBlur` present, drift classes now on `<g>` elements rather than `<pattern>`. Same port-3050 instance, no second one. Backup made.
  - **NOTE:** this task's brief said the tree was "clean at aab2987" — it wasn't; session 15's rewrite was still sitting uncommitted on top of it. Not a blocker since the actual file content was exactly the "v2" the task's objective described, but noted for accuracy.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21 (session 17)** — Root-caused and fixed the oversized/sparse dots and imperceptible drift in `DotWave.tsx`: `preserveAspectRatio="none"` on an 800-wide viewBox was being stretched ~2.3x horizontally by the real ~1800px container, scaling every dot along with it. Removed `preserveAspectRatio="none"` entirely (now uniform `xMidYMid meet` scaling — may letterbox slightly against the actual container aspect ratio, which is the correct tradeoff for circular rather than stretched-elliptical dots) and changed the viewBox to `0 0 1600 500`. All three mask silhouette paths, the blur filter's region, and every mask/rect bounding box rescaled proportionally (×2 horizontal, ×5/3 vertical) so they still span the new viewBox edge to edge with the same overlap as before — hand-computed and cross-checked coordinate by coordinate. Pattern tile sizes 14/20/28 → 6/9/13, circle radii → 1/0.9/0.8, opacities unchanged (0.28/0.16/0.10). Drift made perceptible: each layer's `<g>` now translates a whole number of its own tile widths (60px = 10×6, 72px = 8×9, 78px = 6×13) over 24s/34s/46s; rect overhang increased to `x="-200" width="2000"` (height also bumped to 500 to match the new viewBox height — not explicitly stated in the brief but necessary, since a height="300" rect would leave the bottom of the taller viewBox uncovered). Reduced-motion block, gradient fade, `h-[70%]`, ink-only colouring all unchanged. tsc and build clean; confirmed on the running dev server — new viewBox present, `preserveAspectRatio` gone, 6/9/13 tile sizes present. Same port-3050 instance, no second one. Backup made. `DotWave.tsx` is the only file touched.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.

- **2026-08-21** — Several further `DotWave.tsx` iterations were attempted after session 17 (faster/counter-motion drift, a four-layer turbulence rewrite with SMIL morphing, five-layer bezier variants, band-height and gradient-fade variants) and all were reverted. The committed version remains session 17's three-layer bezier drift.

- **2026-08-21** — `DotWave.tsx` replaced entirely: the SVG/bezier-mask approach (session 17) is gone, swapped for a `<canvas>`-based Bayer-dither cloud field. A 4×4 ordered-dither matrix thresholds a per-pixel density field built from three undulating sine ridges, redrawn every animation frame — the threshold step is what produces clustered dots with irregular holes and ragged edges, which none of the SVG mask attempts achieved. **This is a deliberate, explicitly approved exception** to the "no client JS beyond `ContactForm`" rule that governed every earlier `DotWave` iteration — `DotWave.tsx` is now the second (and only other) client component on `/hunter`, marked `"use client"`. Under `prefers-reduced-motion` it draws exactly one static frame via `resize()` and never starts the `requestAnimationFrame` loop — no CSS-only fallback needed since the gating happens in JS before any frame is scheduled. `Hero.tsx`'s mount (`<DotWave />` as a sibling of `<GridLines />`) and `globals.css` both confirmed untouched — this was a single-file replacement, `DotWave.tsx` only. tsc and build clean; `<canvas>` element with the correct classes confirmed present in the served HTML on the existing port-3050 dev server, no second instance (actual drawing happens client-side post-hydration, as expected for canvas). Backup made.
  - **NOT YET DONE:** Dimitris has not confirmed on screen. Do not treat this as resolved until he has.
