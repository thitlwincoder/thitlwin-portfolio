# thitlwin-portfolio

Personal portfolio of **Thit Lwin Soe**, Senior Flutter Developer — software for the way we read, learn and remember.

Editorial dark ("Night Edition") one-page site with two full case studies:

- **01 — ThitKhet Reader**: an offline-first, Myanmar-first ebook reader.
- **02 — Momiyuri**: a JLPT N5–N1 learning platform written in Myanmar.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- `next/font`: Geist (display + body), JetBrains Mono (labels)
- Zero animation libraries: one raw WebGL fragment shader for the hero, CSS 3D for tilt, React `ViewTransition` for the shared image morph, CSS scroll-driven animations for reveals.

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
| Name, email, GitHub, site URL | `src/content/site.ts` |
| Section copy, nav, footer, 404, labels | `src/content/copy.ts` |
| Case studies (text, stats, gallery, links) | `src/content/projects.ts` |
| Experience, open source, education | `src/content/resume.ts` |
| Project images | `public/work/<slug>/` |

Adding a case study: add an object to `projects` in `src/content/projects.ts` and drop its images in `public/work/<slug>/`. The home list and `/work/[slug]` page (static params, metadata, next-project link) pick it up automatically.

## Environment

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL in metadata, sitemap, robots, JSON-LD. Falls back to `http://localhost:3000`. |

## Deploy

- **Vercel**: import the repo, no configuration needed.
- **Cloudflare Pages / other Node hosts**: use the OpenNext adapter, or switch to a static export (`output: "export"` and `images: { unoptimized: true }` in `next.config.ts`). The site is fully static either way; set `NEXT_PUBLIC_SITE_URL` to the real domain before building.

## Structure

```
src/
  app/
    page.tsx                  home (hero, work, about, experience, toolkit, contact + JSON-LD)
    work/[slug]/page.tsx      case study route
    opengraph-image.tsx       1200×630 social card
    not-found.tsx             custom 404
    sitemap.ts, robots.ts     SEO routes
    globals.css               tokens, editorial type, motion, tilt, view transitions
  components/
    ink-field.tsx             WebGL hero shader (static + reduced-motion safe)
    selected-work.tsx         work rows with cursor-tracked 3D preview
    work/case-study.tsx       case study layout
    work/case-study-sections.tsx  sticky visual + scroll-scrubbed sections
    tilt-frame.tsx            CSS-3D tilt + glare wrapper
    hero.tsx, marquee.tsx, about.tsx, experience.tsx, toolkit.tsx, contact.tsx
  content/
    copy.ts, projects.ts, resume.ts, site.ts
public/work/                  case study images
```
