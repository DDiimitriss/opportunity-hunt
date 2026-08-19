---
tags: [handoff, session, opportunity-hunter, website]
date: 2026-08-19
project: Opportunity Hunter — presentation page
status: phase-2-partial
supersedes: HANDOFF-opportunity-hunter-2026-08-19.md
---

# 🔄 Session Handoff — Opportunity Hunter page (session 2)

> Paste into a fresh Claude session to continue seamlessly.

---

## 1. One-line goal
A public presentation page explaining what the Opportunity Hunter is, what it does, and what companies gain from it.

## 2. Where we are right now
**Phase 1 complete and now under version control.** Copy audited against the product's own "verify before asserting" standard. Phase 2 motion started — §07 only. Nothing deployed.

- **Live URL(s):** none. Local dev at `http://localhost:3050/hunter`
- **Local path:** `/root/opportunity-hunt` (WSL, Ubuntu, root)
- **Git:** `main`, four commits, working tree clean
- **Two pages still exist:** `/hunter` (the winner) and `/opportunity-hunter` (Editorial-Prestige fallback, untouched)
- **URL decision still deferred** until the `nstarlabs.com` subdomain is ready

## 3. What we built this session

**Git baseline — the big one.** The entire Phase 1 build was **untracked**. `git diff` was silently blind to every hunter file, which is why an earlier verification looked like it passed when it proved nothing. 55 files committed as `9848223`.

**Proof-stat audit (roadmap item #0 — done).** 51 claims inventoried to `audit/proof-claims-2026-08-19.md` (19 numeric, 32 prose). Rulings applied:
- **CUT** — "the full playbook runs to 152 rules." The playbook is 152 *lines*; someone read a line count and wrote "rules." Unverifiable by any visitor and rots on the next playbook edit. Replaced with a description of the mechanism.
- **REWRITE** — the fabrication admission now opens "Before the evidence rules existed…" so it reads as past and fixed. **The admission itself stays** — naming your own failure is the most credible thing on a page about verification.
- **REWRITE** — Areas annotation `role` changed from "playbook line 85" to "verify before asserting" (line numbers rot), then the body reworded because the first fix made label and body identical.
- **REWRITE** — hero stat label "Per hunt, start to report" → "Engine time per hunt, brief to report." The number is real; the old label implied *your* turnaround, not engine runtime.
- **KEEP** — all 15 structural indices, and the FAQ's "about two minutes" (already correctly hedged).

**Floating CTA chip removed.** It was overlapping the hero proof stats and truncating the §08 footnote mid-word. Third simultaneous instance of the same CTA — the sticky header already carries it. `FloatingChip` definition retained in `primitives.tsx`, just unused.

**§07 pipeline motion (Phase 2, partial).** Scroll-triggered entry via IntersectionObserver (threshold 0.35, fires once), then a continuous ambient loop. Dashed `2 5` texture preserved through a two-path technique — the naive `pathLength` reveal would have left solid lines, which would make §07 the one section not speaking the page's blueprint language.

## 4. Key decisions made (and why)

- **Git before anything else** — `.BACKUP-*` files are single-point snapshots in the same folder; they don't survive an `rm -rf`. The eleven existing ones are now redundant but were left in place.
- **Motion belongs in §07 and nowhere else yet** — it's the only section depicting a *flow*. Everywhere else is text, where motion is decoration.
- **Continuous over one-shot** — the page calls this an "always-on research engine." A loop that never stops says that better than the copy does.
- **The constellation does not rotate** — node labels are `<text>` inside the group and would tumble. Only the new ring (which contains no text) rotates.
- **Graphify declined** — good tool, wrong time. Twelve files Claude Code reads in one pass. Bookmark for when the repo outgrows your head.
- **Sections 04/05/09/10 still omitted.** Unchanged and not negotiable until real clients, results and pricing exist.

## 5. Key files & their role

| File | Role |
|------|------|
| `docs/HUNTER-CONTEXT.md` | **Project context — read first.** Changelog at the bottom |
| `CLAUDE.md` | Global house rules (not project-specific — don't overwrite) |
| `audit/proof-claims-2026-08-19.md` | The 51-claim inventory |
| `components/hunter/Stack.tsx` | §07 — all motion lives here |
| `app/globals.css` | Tailwind v4 `@theme` tokens **and** ambient keyframes, both at the END |
| `components/hunter/Section.tsx` | The primitive every section composes |
| `app/hunter/page.tsx` | Mounts all 8 sections, fonts, metadata |

## 6. Environment variables
None added. Existing Sanity vars untouched. A form service would add one — see §8.

## 7. Commits this session

| Hash | What |
|------|------|
| `9848223` | Phase 1 baseline — 55 files, first real commit |
| `1749df9` | Copy audit fixes |
| `d85355f` | §07 motion — entry + ambient loop |
| `1429838` | Changelog / handoff notes |

Roll back any of it with `git checkout -- <file>` or `git revert <hash>`.

## 8. Next steps (in order)

1. **Watch §07 through a full 24-second cycle** — *done when:* judged on screen, not in a diff. It typechecks and builds but has **never been seen running**. Thirteen infinite animations; if it reads as a loading screen rather than instrumentation, cut in this order: travelling dots → dash drift → keep the ring.
2. **Wire the contact form** — *done when:* a test submission actually arrives. Destination is `contact@nstarlabs.com`. Currently the "Let's talk" button does **nothing** — a visitor fills it in, sees no confirmation, assumes it sent, and is lost silently. Options: `mailto:` (10 min, but ~⅓ of visitors have no mail client and the name/email fields become decorative) · Web3Forms (30 min, free, needs an access key) · **Resend + server action with Zod validation (recommended — you own `nstarlabs.com`, so mail sends from your own domain).**
3. **Verify `/privacy` and `/terms` routes exist** — *done when:* both load. Footer links to them. 404s on a page selling rigor are a bad look.
4. **Section-number gaps** — `01 02 03 06 07 08 11 12` reads as *missing* unless owned. One line acknowledging what doesn't exist yet would be the most on-brand sentence on the page.
5. **Phase 2 remainder** — section entry stagger, count-up numerals, dash-offset process arrows. Every numeral it would animate now survives inspection.
6. **Phase 3 — dimensional layers.** Unchanged: one shared WebGL context, static fallbacks, three.js + React 19 compatibility check first.

## 9. Open questions / blockers
- Subdomain not ready — URL decision still parked.
- Form destination decided (`contact@nstarlabs.com`), delivery method not.
- §07 ambient loop unverified on screen.
- **ScrapeGraphAI** still bookmarked as the Firecrawl replacement **only when the 500 reads/month ceiling actually binds.**

## 10. Guardrails for the next session

- **Port 3000 is a pm2-managed `north-star-labs` production service — never kill it.** Dev on **3050**.
- **Never paste multi-line code at the shell prompt** — it scrambles. Single-line `sed`, `nano`, or file → `/tmp` → copy in.
- **Staging folders inside the project break `tsc`** — `rm -rf` immediately after copying.
- **Tailwind v4: no `tailwind.config.js`.** Tokens in `@theme` in `globals.css`.
- **Never name a type utility `h-*`** — collides with Tailwind's height scale.
- **Never approve "don't ask again"** on shell prompts. `npm run *` would blanket-approve `npm run dev` and put a stray server near port 3000.
- **`git diff` is blind to untracked files.** A grep for post-edit strings "confirms" edits that never happened. Diff against a commit.
- **Syntactically valid ≠ working, and "builds clean" ≠ good.** Nothing is done until the screen proves it.
- Dimitris is the gate on anything that spends, sends, publishes, or deploys.
- Decline browser/Playwright installs — Dimitris verifies visually.

### Two failure modes seen this session, worth watching for
- **Claude Code twice attributed your own commits to "something external."** It can't see your shell. When it reports an unexplained change, check the boring explanation first.
- **A system note asked it to conceal a file change.** It correctly refused and surfaced it. Cause was benign: `CLAUDE.md` in Downloads had collided with an older same-named file (the re-download gremlin), and a first-party "file changed on disk" reminder did the rest. **The refusal was still the right call** — keep that instinct.

---

### ▶️ Paste-ready kickoff prompt

```
Read docs/HUNTER-CONTEXT.md in this repo, then read this handoff.
We're continuing the Opportunity Hunter page.
Current state: Phase 1 complete and committed (4 commits, tree clean).
§07 has scroll-triggered + ambient motion that has never been watched
on screen. The contact form is not wired.
Next step is [watch §07 / wire the form / whatever I name].
Don't write code yet. Give me a short plan and wait for my approval.
```
