# thitlwin-portfolio

Personal portfolio of **Thit Lwin Soe**, Senior Flutter Developer — software for the way we read, learn and remember.

A cinematic painted-landscape one-page site with two case studies:

- **01 — ThitKhet Reader**: an offline-first, Myanmar-first ebook reader.
- **02 — Momiyuri**: a JLPT N5–N1 learning platform written in Myanmar.

Sections: hero vista → two things I've made → About → Experience (a painted road with click-to-open stops) → Toolkit → Contact.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (tokens + utilities in `src/app/globals.css`, no `tailwind.config`)
- `next/font`: Literata (display), Source Sans 3 (body) — Latin-only on purpose; Japanese-family Google fonts pull hundreds of woff2 slices.
- Hero artwork is painted at runtime onto layered canvases by a small brush engine (`src/components/art/paint/engine.ts`, `hero.ts`, `train.ts`): a summer sky, towering cumulus, a countryside railway and an empty station — no people. A painted steam train crosses the line on a GSAP tween with steam puffs, while GSAP also drives the entrance, pointer/scroll parallax, drifting clouds, wandering crows that perch in the camphor, butterflies and moss-puff blinks. The other scenes are hand-built inline SVG (`src/components/art/scenes.tsx`) in the same summer palette.
- Weather is a small canvas 2D field (`src/components/scene-weather.tsx`): pollen in the hero and work rows, dandelion seeds on the Experience road, fireflies at Contact. Pauses off-screen; respects `prefers-reduced-motion`.
- `gsap` (with `ScrollTrigger`) owns the hero motion; `SceneWeather` is a small canvas 2D layer for pollen, seeds and fireflies.
- Original hidden "moss puff" sprites peek out in several scenes; no third-party characters.

## Run it

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

## Edit content

| What | Where |
| --- | --- |
| Name, email, phone, GitHub, site URL | `src/content/site.ts` |
| Section copy, nav, footer, 404, labels | `src/content/copy.ts` |
| Case studies (text, stats, gallery, links, accent) | `src/content/projects.ts` |
| Experience, open source, education | `src/content/resume.ts` |
| Project screenshots | `public/work/<slug>/` |
| Painted scenes | `src/components/art/scenes.tsx` |

Adding a case study: add an object to `projects` in `src/content/projects.ts` and drop its images in `public/work/<slug>/`. The work row and `/work/[slug]` page (static params, metadata, next-project link) pick it up automatically; add an entry to `sceneBySlug` in `src/components/selected-work.tsx` for a painted thumbnail, otherwise the cover image is used.

## Environment

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL in metadata, sitemap, robots, JSON-LD. Falls back to `http://localhost:3000`. |

## Deploy

- **GitHub Pages** (live at https://thitlwincoder.github.io/thitlwin-portfolio/): push to `main`; `.github/workflows/deploy.yml` runs `pnpm build` with `GITHUB_PAGES=true` and `NEXT_PUBLIC_SITE_URL=https://thitlwincoder.github.io/thitlwin-portfolio`, then deploys `out/`. `next.config.ts` turns on `output: "export"`, `basePath: "/thitlwin-portfolio"`, `trailingSlash`, unoptimized images and `NEXT_PUBLIC_BASE_PATH` (used by `src/lib/asset.ts` for `public/` images). Pages source must stay set to **GitHub Actions**.
- **Vercel / other Node hosts**: build without `GITHUB_PAGES`, set `NEXT_PUBLIC_SITE_URL` to the domain.
- Local static build check: `GITHUB_PAGES=true NEXT_PUBLIC_SITE_URL=https://thitlwincoder.github.io/thitlwin-portfolio pnpm build` → `out/`.

## Structure

```
src/
  app/
    page.tsx                  home + Person JSON-LD
    work/[slug]/page.tsx      static case studies
    opengraph-image.tsx       1200×630 social card
    not-found.tsx             forest-path 404
    sitemap.ts, robots.ts     SEO routes
    globals.css               tokens, type, art motion, grain, hero layers, view transitions
  components/
    art/scenes.tsx            HeroScene, ReadingHillScene, StudyDeskScene, StudioScene,
                              JourneyRoadScene, DuskScene, ForestScene + Cloud/MossPuff/Butterfly
    scene-weather.tsx         canvas pollen / seeds / fireflies
    hero.tsx                  hero copy + GSAP entrance, parallax, bird/butterfly/puff loops
    hero-art.tsx              SVG poster + painted layers + wash + weather + grain
    hero-paint.tsx            lazy layered paint, crop-fit stage, train pass + steam, cloud drift
    art/hero-overlay.tsx      birds, butterflies and moss puffs above the canvases
    art/paint/                brush engine, hero landscape, train sprite
    selected-work.tsx         compact illustrated project rows
    work/case-study.tsx       case study layout
    work/case-study-sections.tsx  sticky scene + scroll-scrubbed sections
    hero.tsx, about.tsx, experience.tsx, toolkit.tsx, contact.tsx, nav.tsx, footer.tsx
  content/
    copy.ts, projects.ts, resume.ts, site.ts
public/work/                  case study screenshots
```
