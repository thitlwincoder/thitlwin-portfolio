<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# thitlwin-portfolio — agent notes

Personal portfolio of Thit Lwin Soe (Thit Lwin). One-page home + two case studies. Leave the two generated Next blocks above alone — `next dev` rewrites them.

## Gate

No test runner and no CI. Verify with:

```bash
pnpm lint
pnpm build
```

- `pnpm build` runs the TypeScript check (there is no `typecheck` script). Playwright screenshots at 1280×900 and 390×844 were used during development; no E2E specs live in this repo — don't add any unless asked.
- Stack: Next 16.5.3 App Router, React 19.3, Tailwind v4 (tokens in `globals.css`, no `tailwind.config`), three 0.188, pnpm 12.
- `next dev` allows one dev server per directory; a second one exits and prints the existing port. Only one dev server on this app at a time.

## Layout

- `src/app/page.tsx` — home in order: `Hero` → `MeadowStrip` → `SelectedWork` → `About` → `Experience` → `Toolkit` → `Contact`, plus Person JSON-LD.
- `src/app/work/[slug]/page.tsx` — static case studies from `src/content/projects.ts` (`generateStaticParams`). **Keep `export const instant = false`** or dev navigation validation errors on `params`.
- `src/app/layout.tsx` — fonts, metadata, Nav/Footer/Grain; keep `data-scroll-behavior="smooth"` on `<html>` (globals set smooth scroll). Routes: `/`, `/work/[slug]`, 404, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg`.
- `src/content/` — all copy/data: `site.ts` (name, email, phone, GitHub, URL), `copy.ts` (headings/labels), `projects.ts` (case studies, accent colours, images in `public/work/<slug>/`), `resume.ts` (experience, openSource, education). Adding an object to `projects` creates the chapter panel and `/work/[slug]` page automatically; the panel uses a scene from `selected-work.tsx`'s `sceneBySlug` map, falling back to the cover image. Edit copy in `src/content/*`, not inline in components.
- `src/components/hero-3d/scene.ts` — raw three.js Ghibli countryside diorama (toon materials, outlines, train, poles, clouds, instanced grass, steam, birds). `hero-3d/index.tsx` lazy-mounts it after first paint over the SVG poster and owns the fallbacks (no WebGL, `prefers-reduced-motion`, Save-Data → SVG only). `hero-art.tsx` layers poster + canvas + paper wash + `WindField`.
- `src/components/art/scenes.tsx` — all hand-built SVG illustrations (hero poster, reading hill, study desk, journey road, studio, dusk, forest, meadow strip). No bitmap art except `public/work/`.
- Client components (need `"use client"`): `selected-work`, `experience`, `contact`, `hero-art`, `hero-3d/*`, `wind-field`, `tilt-frame`, `work/*`, `art/scenes` is server-safe. Everything else is a server component.

## Quirks

- `next.config.ts` enables `cacheComponents` + `partialPrefetching`. Route segment `dynamicParams` is rejected under `cacheComponents` — unknown slugs fall through to `notFound()`. Don't remove the `turbopack.rules` CSS loader block.
- **Fonts must stay Latin-only.** Japanese-family Google fonts (Shippori Mincho, Zen Maru Gothic, Klee One, Noto Sans JP, …) each pull hundreds of unicode-range woff2 slices (~980 files / 25 MB in one test, slow builds, dev OOM). Current stack: **Lora** (display), **Nunito** (body), **Caveat** (handwritten `.eyebrow` / `.font-hand`). After font changes check `ls .next/static/media | wc -l` (expect well under 30, ~550 KB).
- Three.js r188: don't use `THREE.Clock` (deprecated, logs a warning) — `scene.ts` times frames with `performance.now()`. `setViewForAspect()` holds the three camera presets (desktop / tablet / portrait). `JOURNEY_STOPS` in `scenes.tsx` is shared with the `Experience` hotspots as fractions of the 1600×900 viewBox — keep both in sync if you move landmarks. `Experience` maps stops chronologically (`[...experience].reverse()`), so hotspot N overlays landmark icon N.
- CSS animations on SVG `<g>` live on an inner group (CSS `transform` overrides the SVG `transform` attribute); keep `translate()` on the outer `<g>`. Every new animation class goes into the `prefers-reduced-motion` block in `globals.css`.
- Next 16 Image: use `preload` + `loading="eager"` for an LCP image, not `priority` (deprecated warning).
- eslint-config-next flat config: React hooks rules reject `setState` directly inside an effect body (use event/observer callbacks or `useSyncExternalStore`).
- Site is English-only; the earlier EN/MY locale layer was deliberately removed — don't reintroduce i18n unless asked.
- Design: "Daylight Edition" — cream paper `#f6efe0`, ink `#2a2a24`, meadow green `#4f7a5b`, peach, sky, dusk indigo; light theme only (no dark mode). Aesthetic is Ghibli-style storybook: painted SVG scenes, washi tape, soft rounded cards, short copy (hero = eyebrow + 3-line headline + two CTAs; details live in case studies and click-to-open Experience postcards).
- `NEXT_PUBLIC_SITE_URL` is the base for metadata, OG, sitemap, robots, JSON-LD (falls back to `http://localhost:3000`); set it before deploying. Hosting is still undecided — Vercel was the zero-config suggestion.

## Conventions

- Commits: `<type>: <lowercase summary>` (`feat:`, `fix:`, `style:`, `docs:`, `refactor:`). Commit and push `main` in logical pieces when asked.
- Reduced-motion and mobile 390px are the two regressions we hit most: check both after touching hero, scenes, or layout.
