# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitors are people evaluating Thit Lwin Soe's work: hiring managers, collaborators, and clients looking at a senior Flutter developer in Myanmar. They typically arrive to understand who he is, see selected work, and decide whether to get in touch.

This audience is inferred from the portfolio's purpose and content. It was not separately interviewed.

## Product Purpose

The site is Thit Lwin Soe's personal portfolio. It presents who he is, two case studies (ThitKhet Reader and Momiyuri), a short work history, the tools he uses, and how to contact him. Success is that a visitor can read the work, open a case study, and reach email, phone, or GitHub without friction.

## Positioning

A senior Flutter developer in Myanmar who ships learning, reading, and everyday software, with particular care for Myanmar-first products: Burmese text, offline use, and tools that work without accounts.

## Operating Context

One-page home plus two static case-study routes. Content lives in `src/content/`. The site is English-only. Case-study screenshots live in `public/work/thitkhet/` and `public/work/momiyuri/`. Live products: https://thitkhet.pages.dev and https://www.momiyuri.com.

## Capabilities and Constraints

- Routes: `/`, `/work/thitkhet-reader`, `/work/momiyuri`, 404, sitemap, robots, Open Graph image, icon.
- Home sections: hero, selected work, about, experience (click-to-open role details), toolkit, contact.
- Stack already in the repo: Next.js App Router, React, TypeScript, Tailwind CSS v4, pnpm.
- Fonts must stay Latin-only. Japanese-family Google fonts are not used.
- Respect `prefers-reduced-motion`. Check mobile at 390px.
- Gate: `pnpm lint` and `pnpm build`. No test runner or CI.
- `NEXT_PUBLIC_SITE_URL` is the canonical URL; hosting is still undecided.
- Do not reintroduce i18n unless asked.
- Do not invent testimonials, clients, metrics, or biography beyond the existing copy and resume data.

## Brand Commitments

- Name: Thit Lwin Soe. Role: Senior Flutter Developer.
- Existing voice is short, plain, and specific. Keep factual copy unless the user asks to change it.
- User asked for a cinematic Ghibli anime-style portfolio: painted landscapes, wide sky, quiet film-still frames. Original artwork only; no Studio Ghibli characters, logos, or film stills.
- User rejected the current storybook look (cream paper, washi tape, handwritten labels, scrapbook cards, toy 3D countryside).

## Evidence on Hand

- Identity and contact: `src/content/site.ts`
- Home copy: `src/content/copy.ts`
- Case studies and screenshots: `src/content/projects.ts`, `public/work/`
- Experience, open source, education: `src/content/resume.ts`
- No press, testimonials, or additional case studies on hand.

## Product Principles

- Show the real work and the real person; do not decorate over missing proof.
- Keep copy short on the home page; details live in case studies and experience details.
- Myanmar-first product care is part of the story, not a slogan.
- The site should feel like entering a painted world, while remaining a usable portfolio.

## Accessibility & Inclusion

Keyboard focus, readable contrast, and reduced-motion fallbacks are required. No additional product-specific accessibility standard was established.
