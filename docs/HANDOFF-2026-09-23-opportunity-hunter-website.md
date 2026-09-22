# HANDOFF — Opportunity Hunter website — 2026-09-23

## State
- Repo `/root/opportunity-hunt`, branch `main`, clean tree, HEAD `3dae4e8`.
- Deployed and aliased to https://opportunity-hunt.vercel.app — verified in production (sitemap.xml, robots.txt, both `<h1>`s served).
- Dev on port 3050. Port 3000 is pm2 north-star-labs — never touch.
- Local `.env.local` has a fresh Resend key (`opportunity-hunt-local`, sending-scoped). Local contact form sent a real email that landed.

## Commits this session (from `cb9f8a8`)
- `eddbb5e` fix(a11y): h1 on /privacy and /terms — `Section.tsx` gained an optional `titleAs` prop
- `f254576` feat(seo): `app/sitemap.ts` + sitemap line in `robots.ts`
- `088ff8c` chore: removed five unused starter SVGs and the `styled-components` dependency
- `f759875` feat(hero): looping typewriter on the accent word
- `8f53d4c` feat(brand): Opportunity Hunter mark, used in the header
- `81e6554` chore(css): replaced Next starter tokens with project tokens in `body`
- `b836343` feat(seo): explicitly allow AI crawlers in robots.txt (position A — consistent with llms.txt)
- `3dae4e8` fix(hero): caret clear of the full stop, no layout shift

## New files
- `components/hunter/TypedWord.tsx` — client component. Types the accent word, holds, erases, loops. Honours `prefers-reduced-motion` (static word, no caret). Full word is in the server HTML inside `sr-only` so SEO and screen readers are unaffected. An invisible sizer span reserves word + caret width, which is what stops the full stop from shifting — do not remove it.
- `public/brand/oh-mark.svg`, `public/brand/oh-mark-construction.svg` — the mark. `currentColor` for ink, `#E4501B` for the centre diamond only.

## Locked design tokens (from globals.css)
paper `#F1EFEA` · paper-warm `#E3E0D8` · ink `#232220` · text `#1A1918` · text-mute `#6E6B66` · accent `#E4501B`. Fonts Archivo + JetBrains Mono.

## Open items
- Header nav still has no visible focus ring check done.
- Brand set incomplete: no favicon from the new mark, no OG image, no stacked lockup in the repo (the PNG lockups live in the engine's assets folder, see the engine handoff).
- Artemis illustration: keep as secondary art for report covers and editorial only, never the logo. Bowstring does not meet the arrow nock — fix before any use.
- Several AI-generated "brand packs" were produced in other chats. All PNG, all off-system (navy, gradients, wrong typefaces). Do not use them as assets.

## Blocked on Dimitris
- Pricing tiers.
- VPS / always-on host. The engine runs on `127.0.0.1:7337` on the laptop and stops when it closes.
- **Login page was requested and not built.** Deliberately deferred: registration and self-serve are blocked until the engine has a home, and a login with nothing behind it contradicts the site's own proof discipline. Ask what it is for — client portal for collecting reports, or the product track — before building.

## How we work
One verified step at a time. Back up before every change, confirm by byte count. Multi-line edits: base64 on one line, decode to a file, then splice with a unique anchor. Dimitris runs the commands and pastes output. He gates anything that spends, sends, deploys or publishes. Never infer success from the absence of an error. A green deploy proves nothing — check the screen.
