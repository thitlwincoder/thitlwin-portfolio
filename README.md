# thitlwin-portfolio

Personal portfolio of **Thit Lwin Soe**, Senior Flutter Developer — software for the way we read, learn and remember.

A soft slice-of-life anime ("Daylight Edition") one-page site with two full case studies:

- **01 — ThitKhet Reader**: an offline-first, Myanmar-first ebook reader.
- **02 — Momiyuri**: a JLPT N5–N1 learning platform written in Myanmar.

Plus About, Experience (from the resume), Toolkit and Contact.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- `next/font`: Lora (headlines), Nunito (body), Caveat (handwritten labels)
- **three.js** for the hero diorama: a live 3D Ghibli-style countryside — rolling fields, drifting clouds, telephone poles and wires, a little steam train crossing the track, a reader on the hill, swaying instanced grass and birds — with toon shading, ink outlines, pointer parallax and a scroll pull-back. It is lazily loaded after first paint and falls back to the inline SVG scene when WebGL is unavailable, `prefers-reduced-motion` is set, or Save-Data is on.
- The four section illustrations (hero poster, studio, dusk, forest) are hand-built inline SVG scenes (`src/components/art/scenes.tsx`); drifting leaves and fireflies are a small canvas 2D field (`src/components/wind-field.tsx`); soft tilt and React `ViewTransition` provide the rest.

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

Adding a case study: add an object to `projects` in `src/content/projects.ts` and drop its images in `public/work/<slug>/`. The chapter list and `/work/[slug]` page (static params, metadata, next-project link) pick it up automatically.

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
    opengraph-image.tsx       1200×630 paper-and-hills social card
    not-found.tsx             forest-path 404
    sitemap.ts, robots.ts     SEO routes
    globals.css               Daylight tokens, type, motion, tape, tilt, view transitions
  components/
    art/scenes.tsx            HeroScene, StudioScene, DuskScene, ForestScene (inline SVG)
    hero-art.tsx              hero layering: SVG poster, 3D canvas, paper wash, wind
    hero-3d/index.tsx         lazy mount, fallback rules, fade-in
    hero-3d/scene.ts          three.js countryside world + animation loop
    wind-field.tsx            canvas 2D leaves / fireflies
    selected-work.tsx         chapter rows with a cursor-tracked postcard preview
    work/case-study.tsx       case study layout
    work/case-study-sections.tsx  sticky plate + scroll-scrubbed sections
    tilt-frame.tsx            soft CSS tilt + glare wrapper
    hero.tsx, marquee.tsx, about.tsx, experience.tsx, toolkit.tsx, contact.tsx
  content/
    copy.ts, projects.ts, resume.ts, site.ts
public/work/                  case study images
```
