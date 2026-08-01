# AGENTS.md - iMark Agency Website

## Build & Dev Commands

```bash
# Dev server (MUST use --webpack, Turbopack is unsupported on this Windows platform)
npx next dev --webpack

# Production build (includes TypeScript checking)
npx next build --webpack

# SWC warnings on build are harmless (WASM fallback on Windows)
```

## Deployment

- **Live URL:** https://imark-web.vercel.app (also referenced as the demo CTA in nemonade's project 3)
- **Hosting:** Vercel. Build command on Vercel: `npx next build --webpack`
- Git repo setup is pending (imark-web currently has no `.git`). Push to a repo wired to Vercel when ready.

## Tech Stack

- Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/postcss`)
- Motion (Framer Motion) for scroll reveals and menu transitions
- Phosphor Icons (`@phosphor-icons/react` / `@phosphor-icons/react/dist/ssr`)
- Fonts: Google Sans (both display and body) via `next/font/google` (weights 400-700)

## Design System (preserved iMark original)

- **Colors:** Deep Navy `#131C35` (ink/text/bg), Midnight `#21263F`, Ember `#FF743A` (accent), Iris `#A956DB` (secondary accent), paper `#F6F4EF` (page bg), surface `#FFFFFF`, line `#E5DFD3`
- **Tokens in `src/app/globals.css`** under `@theme inline`: `--color-*`, `--font-display`, `--font-body`
- **Typography:** Agrandir display + Poppins body per the original system. Currently both display and body render in Google Sans (nearest free match). To swap in the real Agrandir: add `@font-face` in `globals.css` and update `--font-display` order (`'Agrandir'` first).
- **Buttons:** rounded-full pills. Ember buttons use ink text. Hover inverts to ink bg + paper text.
- **Cards:** `rounded-2xl`, `ring-1 ring-line`, surface bg. One corner-radius scale (pill for interactive, 16px for cards).

## Code Conventions

- English only (no i18n).
- NO emojis, NO hand-coded arrow characters (Phosphor SVG icons only), NO em-dashes.
- Tailwind utility classes only. No CSS modules.
- Images: `next/image` with `fill` + `sizes`. Placeholders via `picsum.photos/seed/{seed}/WxH` (configured as remotePattern in `next.config.ts`).
- Animations: `ScrollReveal` wrapper for fade-ins, Motion for menu/step transitions. Respect `prefers-reduced-motion` (marquee collapses to static).
- One marquee max per page (LogoMarquee on home only).

## Structure

```
src/
  app/
    layout.tsx      — fonts + Navbar + Footer
    page.tsx        — home (Hero, LogoMarquee, ServicesList, Testimonials, CtaBand, JoinTeam)
    services/page.tsx — 4 services (Editorial + Split layouts alternating)
    work/page.tsx   — portfolio grid (featured wide case + cards)
    contact/page.tsx — 3-step wizard form + contact details
    globals.css     — @theme tokens, marquee keyframes, base styles
  components/
    Navbar.tsx, Footer.tsx, Logo.tsx, LogoMarquee.tsx, LinkButton.tsx,
    ScrollReveal.tsx, CaseCard.tsx, ContactForm.tsx (3-step wizard),
    FoldCta.tsx (hero CTA - folded-corner gradient button),
    site.ts (all content data: services, testimonials, clients, cases, contact),
    home/ (Hero, ServicesList, Testimonials, CtaBand, JoinTeam)
```

## Content Data

All user-facing copy lives in `src/components/site.ts` (contact info, nav, services, testimonials, clients, portfolio cases). Edit there, not in components.

## Contact Details (real)

- Phone: +961 81 528588
- Email: hello@imarkagency.net
- Instagram: instagram.com/imark.agency · Facebook + LinkedIn linked in `site.ts`

## Key Decisions Log

- Light-only editorial theme (user direction; no dark mode toggle). Brand CTA band uses Deep Navy as the single color-block moment.
- 3-step contact wizard mirrors the original site (Personal Details -> About You -> Your Project), client-side only, success state on submit.
- Agrandir not available locally -> Google Sans used for display and body until the licensed font file is added.
- Testimonials tightened to <=3 lines per quote for editorial rhythm while keeping the original client names and voices.
- Portfolio uses real client names with placeholder imagery; swap picsum seeds for real screenshots when available.
- Animated hero aurora gradient was tried (CSS blobs, ember/iris/navy) and REJECTED by client as AI slop. Undone — hero stays clean centered text on paper.
- Hero now: headline "Unlock Growth With Our Creative Approach." + a `FoldCta` button (adapted from uiverse.io/ilkhoeri/foolish-shrimp-59, MIT) that links to /contact.
- The drag-to-switch slider was abandoned after repeated rendering/layout problems. `SwipeCta.tsx` is DELETED. Do not reintroduce motion `drag`/`useSpring` knobs in `overflow-hidden` pills.
- `FoldCta`: gradient (ember `#e85f21`→`#ff743a` + iris radial glow), folded top-right corner that unfolds on hover, 10 floating white points, lightning-bolt SVG that draws itself on hover. CSS lives in `globals.css` (`.fold-cta*` classes, prefixed to avoid collisions). Rebranded from the original purple. Reduced-motion: points hidden, transitions + draw animation disabled.
- "We see all types of projects as if they were ours." section (Partners.tsx) removed per client; nav About link removed since its #about anchor is gone. Nav is now Portfolio / Services / Contact us.
- Testimonials avatars: initials replaced with picsum placeholder images (`avatar-*` seeds, 96x96) via next/image `fill`; swap for real client photos when available.
- Footer social icon buttons: transparent bg by default, ember at low opacity (`bg-ember/10`) on hover.
