---
tags: [handoff, session, opportunity-hunter, website, vercel, github]
date: 2026-09-01
project: Opportunity Hunter — presentation page
status: live-and-deployable
supersedes: HANDOFF-2026-08-19.md (sections 2 and 5 — routes and deployment)
---

# 🔄 Session Handoff — Opportunity Hunter

> Paste into a fresh Claude session to continue seamlessly.
> Read `CLAUDE.md` in the repo root first — it is the operating constitution and it still applies in full.

---

## 1. One-line goal

A public presentation page explaining what the Opportunity Hunter is, what it does, and what companies gain from it.

## 2. Where we are right now

**Live, and — as of tonight — deployable again.** The site has been serving publicly for some time, but from 1 September it could no longer be rebuilt from source. That is now fixed.

- **Live URL:** https://opportunity-hunt.vercel.app — HTTP 200, ~139KB
- **Repo:** https://github.com/DDiimitriss/opportunity-hunt (private) — branch `main`
- **Local path:** `/root/opportunity-hunt` (WSL, Ubuntu, root)
- **Vercel project:** `opportunity-hunt` under team `demetrisgaroufalias-5089s-projects`, Hobby plan

### Route change since the 19 Aug handoff

That handoff described two pages at `/hunter` and `/opportunity-hunter`. Commit `d768179` moved the hunter page to the **root route** — it now lives at `app/page.tsx`. Current routes:

- `/` — the hunter page (blueprint/engineering-drawing aesthetic, the version that won)
- `/privacy`
- `/terms`

The Editorial-Prestige fallback version is no longer present as a separate route.

## 3. What we did this session (1 September)

This session was **repair, not feature work.** Three problems were found and fixed.

### Problem 1 — the source existed nowhere but this laptop

`/root/opportunity-hunt` was a local git repo with **no remote**. Months of work, one disk, no backup.

**Fixed:** created private repo `DDiimitriss/opportunity-hunt`, pushed all 262 objects and full commit history. Verified `.env.local` is gitignored (`.env*` on line 34) and has never appeared in history — no secrets went up.

### Problem 2 — Vercel was building the wrong repository

The Vercel project's Git integration was connected to **`DDiimitriss/agentic-os`** — the Python agent system, which contains no Next.js app. Every push triggered a build that failed with:

```
sh: line 1: next: command not found
Error: Command "next build" exited with 127
```

The live site was being served from an old CLI deployment (`vercel deploy`, 22 Aug). **The site worked but could not be updated.** Any change would have failed to build and the old version would have stayed up — a silent failure with no outward symptom.

The connection was made roughly 3 hours before it was found, and had been failing on every `agentic-os` push, including the nightly auto-backup commit.

**Fixed:** disconnected `agentic-os`, connected `opportunity-hunt`, production branch `main`.

### Problem 3 — verification before deploying

Confirmed before triggering a build, rather than after:

- Production environment variables present and correct: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (all scoped Production, added 22 Aug) — matching `.env.local` exactly
- Domain `opportunity-hunt.vercel.app` preserved through the disconnect
- Branch tracking set to `main`

**Result:** deployment `98b0934` — Ready, 20s, Production. Live page byte count changed from 139,236 → 139,257, proving the new build genuinely replaced the old deployment.

## 4. Key decisions (do not second-guess)

- **Decision:** repoint the *existing* Vercel project rather than create a new one — **because** it preserves the `opportunity-hunt.vercel.app` URL, the two additional domains, and the three production env vars. Creating a new project would have produced a second project with a different URL and no variables.
- **Decision:** the hunter page lives at the root route, not `/hunter` — settled in commit `d768179`.
- **Rejected:** committing `.env.local` to the repo. It stays local; Vercel holds its own copy in project settings.
- **Still deferred:** the `nstarlabs.com` subdomain decision from the 19 Aug handoff. Unresolved.

## 5. Key files

| File | Role |
|------|------|
| `CLAUDE.md` | Operating constitution — read first, every session |
| `app/page.tsx` | The hunter page (root route) |
| `app/actions.ts` | Server actions — contact form submission |
| `components/hunter/` | 15 components: Hero, Areas, Process, ProcessDiagram, Environments, Stack, Value, Faq, ContactForm, Header, Footer, Section, GridLines, DotWave, primitives |
| `app/globals.css` | Tailwind v4 `@theme` tokens |
| `.env.local` | Local secrets — gitignored, never committed |

**Stack:** Next.js 16.2.10 · React 19.2.4 · Tailwind 4 · styled-components 6 · Resend 6 (email) · Zod 4 (validation) · TypeScript 5

## 6. Environment variables

Names only — values live in `.env.local` locally and in Vercel project settings for production.

- `RESEND_API_KEY` — contact form email delivery via Resend
- `CONTACT_FROM_EMAIL` — sender address
- `CONTACT_TO_EMAIL` — destination address

⚠️ `RESEND_API_KEY` is a live credential sitting in plaintext in `.env.local` on a machine with no backup of that file. Worth rotating and storing properly.

## 7. Next steps (in order)

1. **Verify the contact form actually sends.** — *done when:* a test submission arrives at `CONTACT_TO_EMAIL`. The env vars are present but the form has not been tested since the repoint.
2. **Fix the site's own AI-readiness score.** — *done when:* a re-audit scores 80+. The WebMCP Mystery Shopper scored this site **60/100** on 1 Sept, with four misses: no `llms.txt`, no Schema.org, no H1, no canonical URL. Note: the Shopper reads server HTML only and does not execute JavaScript, so some findings describe the shell rather than the rendered page — check the source by eye before fixing. This matters commercially: the site sells AI-readiness auditing while failing its own audit.
3. **Add a real README.** — *done when:* it describes this project. Currently still the default `create-next-app` boilerplate.
4. **Resolve the `nstarlabs.com` subdomain question.** Open since 19 August.

## 8. Open questions / blockers

- How did the Vercel project get connected to `agentic-os`? Unexplained. Worth knowing so it doesn't recur.
- Should this project also get GitHub Actions CI (typecheck/lint on push)? Plumbing was proven on `agentic-os` tonight and would port easily.

## 9. Guardrails for the next session

- Follow **`CLAUDE.md`** — it is not optional. One tiny step at a time; wait for explicit approval; never declare "done" until the screen proves it.
- Back up before every risky change. Surgical edits to working files over rebuilds.
- Nothing spends, sends, publishes, or deploys without Dimitris's approval.
- **New rule earned this session:** a green light is not proof. This site served HTTP 200 for days while being undeployable. Verify the thing itself, not the indicator.

---

### ▶️ Paste-ready kickoff prompt

```
Read CLAUDE.md in this repo, then read HANDOFF-2026-09-01-opportunity-hunter.md.
We're continuing the Opportunity Hunter. Current state: live at
opportunity-hunt.vercel.app, repo and Vercel now correctly wired, deployable again.
Next step is verifying the contact form sends end to end.
Do NOT write code yet — give me a short plan first and wait for my approval.
```
