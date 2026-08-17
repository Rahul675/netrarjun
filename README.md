# Netrarjun Infotech — marketing site

A single-page, credibility-for-outbound-sales site for Netrarjun Infotech:
enterprise ERP (Infor LN) implementation and custom software for mid-market
companies in construction, real estate, manufacturing, and heavy engineering.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (design system in `tailwind.config.ts`)
- **Framer Motion** (scroll reveals, metric count-ups, the hero reticle)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Design system

- **Palette** — deep ink-charcoal base (`#15171B`), warm off-white paper
  (`#F4F0E8`), one navy accent (`#2F4B6C`). Tokens live in `tailwind.config.ts`.
- **Type** — Fraunces (display), Inter (body/UI), Poppins (uppercase eyebrows,
  indices, metric labels). Wired as CSS variables in `app/layout.tsx`.
- **Signature** — a precision reticle (`components/Reticle.tsx`) that resolves
  from diffuse to focused on hero load. Used once, in the hero only.
- **Logo** — `components/Logo.tsx` inlines the mark so it recolours via
  `currentColor` (set with a Tailwind text utility); `variant` crops to the
  full lockup, the wordmark, or the mark. Source SVGs live in `public/logos/`,
  and `app/icon.svg` is the favicon.
- **Client logos** — drop files in `public/clients/` named to match
  `lib/content.ts` (`blue-chip.png`, `unify-systems.png`). `ClientMark` renders
  them in neutral cards and falls back to the org name if a file is missing, so
  the Proof section is presentable with or without the assets.

## Narrative spine (one scroll)

Hero → **Infor LN (the pinnacle)** → Cascade / Custom Dev → Products
(Netrum, Build Brain) → Proof → Company → Contact. The page descends from a
dark summit into warm paper and back to a dark close — the colour shift carries
the "same expertise, right-sized" story.

## Content

All copy is typed data in [`lib/content.ts`](lib/content.ts) — no strings are
hard-coded in components. Each export maps cleanly to a future Sanity document
type, so a CMS migration touches only this file plus a fetch layer.

## Forms

The early-access capture (`components/EarlyAccessForm.tsx`) is **simulated** —
there is no backend in this build. The single integration point (where it would
POST to an endpoint or CRM) is marked with a comment in that file.

## Architected future routes (scaffolds, not yet built)

- `app/services/infor-ln/page.tsx` — deeper Infor LN services page
- `app/products/[slug]/page.tsx` — individual product pages (Netrum, Build Brain)

These reserve the routes, params, and metadata so full pages slot in later
without changing the home page, which already links to them.

## Accessibility

Semantic landmarks, a skip link, visible keyboard focus, sufficient contrast,
and full `prefers-reduced-motion` support (Framer `useReducedMotion` per
component plus a CSS fallback in `app/globals.css`).
