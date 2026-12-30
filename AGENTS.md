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
- Stack: Next 16.5.3 App Router, React 19.3, Tailwind v4 (tokens in `globals.css`, no `tailwind.config`), gsap 3.15 (`ScrollTrigger`), pnpm 12. No three.js. Hero art is painted to canvas in code (`src/components/art/paint/`); other scenes are inline SVG + CSS.
- `next dev` allows one dev server per directory; a second one exits and prints the existing port. Only one dev server on this app at a time.

## Layout

- `src/app/page.tsx` — home in order: `Hero` → `SelectedWork` → `About` → `Experience` → `Toolkit` → `Contact`, plus Person JSON-LD.
- `src/app/work/[slug]/page.tsx` — static case studies from `src/content/projects.ts` (`generateStaticParams`). **Keep `export const instant = false`** or dev navigation validation errors on `params`.
- `src/app/layout.tsx` — fonts, metadata, Nav/Footer/Grain; keep `data-scroll-behavior="smooth"` on `<html>` (globals set smooth scroll). Routes: `/`, `/work/[slug]`, 404, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.svg`.
- `src/content/` — all copy/data: `site.ts` (name, email, phone, GitHub, URL), `copy.ts` (headings/labels), `projects.ts` (case studies, accent colours, images in `public/work/<slug>/`), `resume.ts` (experience, openSource, education). Adding an object to `projects` creates the chapter panel and `/work/[slug]` page automatically; the panel uses a scene from `selected-work.tsx`'s `sceneBySlug` map, falling back to the cover image. Edit copy in `src/content/*`, not inline in components.
- `src/components/hero.tsx` (client) owns hero copy motion with GSAP inside `gsap.context(..., root)`: entrance timeline (`.hero-line` y→0, `.hero-fade` autoAlpha), pointer `quickTo` parallax on `.hero-layer-far/mid/near`, `ScrollTrigger` scrub on `.hero-scene`, plus a crow simulation (five crows at near/far depths driven by a `gsap.ticker` physics loop over `.hero-crow`: velocity/thrust steering with limited turn rate, banking, pitch derived from the real velocity vector, flap bursts whose downstroke adds lift/thrust while glides sink, wing pivots set to `transformOrigin: "100% 100%"` at the shoulder, `scaleX` mirror on `.hero-crow-flip` when flying left so rotation stays a small pitch/bank, landing flare + spring settle and idle sway while perched, random presence cycles that fly them off-screen and back so the sky is sometimes empty — `CROWS` + `CROW_PERCHES` in `hero-overlay.tsx`, simulation in `hero.tsx`), butterfly flutter and moss-puff blinks. Reduced-motion returns before any GSAP; CSS keeps `.hero-line`/`.hero-fade` hidden for GSAP and unhides them under reduced-motion + a `<noscript>` style in `Hero`. Because `.hero-line` starts via CSS `translate3d(0,112%,0)`, GSAP reads it as px — animate `y: 0`, not `yPercent`.
- `src/components/hero-art.tsx` — server component: full-bleed `HeroScene` poster (two crops: desktop `xMaxYMid`, mobile `960 0 420 900`) + `HeroPaint` layers (lazy paint, cover-crop, portrait anchor `0.82`) inside `.hero-scene`, plus `SceneWeather` pollen, `.art-grain`, and the dark legibility wash.
- `src/components/hero-paint.tsx` — paints the hero after idle into five canvases at 1.2× on one cover-fitted stage: sky, drifting cloud band (y 0–500), transparent land (horizon/hills/station/track/tree/meadow), grade (bloom/shafts/vignette), and a motion band (y 350–790) that redraws the painted train sprite along `heroTrackAt(p)` with steam particles via one GSAP tween (27 s pass, 3.2 s gap). Reduced-motion draws the train parked at the station instead. `art/paint/hero.ts` holds the landscape (`STATION_DX = 420` shifts the station right), `art/paint/train.ts` the sprite. `src/components/art/hero-overlay.tsx` holds the anime crows (charcoal with blue sheen, amber eye, folded-wing perch pose), butterflies and moss puffs above the canvases.
- `src/components/art/scenes.tsx` — all hand-built SVG illustrations (hero vista, reading hill, study desk, journey road, studio, dusk pond, forest). Shared helpers: `Cloud` (towering summer cumulus), `SummerTree`, `MossPuff` (original hidden sprite, eyes blink via `.puff-eyes`), `Butterfly`. No bitmap art except `public/work/`. No film characters — sprites are original.
- `src/components/scene-weather.tsx` — canvas 2D weather (`pollen` | `seeds` | `fireflies`), mounted in hero, work thumbnails, about, experience, contact. Pauses off-screen/hidden; returns early for `prefers-reduced-motion`.
- Client components (need `"use client"`): `hero`, `hero-art` (server, imports client hero-paint), `scene-weather`, `selected-work`, `experience`, `contact`, `nav`, `work/*`; `art/scenes` and `art/paint/*` are browser-API-only but imported from client code. Everything else is a server component.

## Quirks

- `next.config.ts` switches to a static export when `GITHUB_PAGES=true` (`output: "export"`, `trailingSlash`, `images.unoptimized`; served at the domain root of the `thitlwincoder.github.io` repo, so no `basePath`); otherwise it is a normal Next build. Don't remove the `turbopack.rules` CSS loader block. `cacheComponents` is off so `export const dynamic = "force-static"` is required on `robots.ts` / `sitemap.ts`.
- **Fonts must stay Latin-only.** Japanese-family Google fonts (Shippori Mincho, Zen Maru Gothic, Klee One, Noto Sans JP, …) each pull hundreds of unicode-range woff2 slices (~980 files / 25 MB in one test, slow builds, dev OOM). Current stack: **Literata** (display), **Source Sans 3** (body). After font changes check `ls .next/static/media | wc -l` (expect well under 30, ~550 KB).
- `JOURNEY_STOPS` in `scenes.tsx` is shared with the `Experience` hotspots as fractions of the 1600×900 viewBox — keep both in sync if you move the road landmarks or their SVG icons. `Experience` maps stops chronologically (`[...experience].reverse()`), so hotspot N overlays landmark icon N. Hotspot buttons are hidden below `sm` (the stop chips underneath are the mobile selector).
- Hero parallax: GSAP sets transforms on `.hero-layer-far/mid/near` (pointer `quickTo`) and scrubs `.hero-scene` on scroll; `.hero-layer` needs no CSS transform. The painted stage is cover-fitted (`portrait ? 0.82 : 1` anchor) and all canvases/overlay share that stage so logical 1600×900 coords line up with the SVG overlay (`preserveAspectRatio="none"`).
- Scene colours are richer than the UI tokens (`@theme` stays sky `#cfe0ea`, ink `#1b2420`, accent `#2c684c`, etc.); gradients live in each SVG's `<defs>` with unique prefixes (`hs-`, `rk-`, `sk-`, `jr-`, `dk-`, `fr-`, `st-`). Keep ids unique when adding defs.
- `.art-grain` (soft-light noise overlay, z-5) and `SceneWeather` (z-2) sit above scenes and below interactive buttons (z-10). Keep the order: scene → weather → grain → content.
- CSS animations on SVG `<g>` live on an inner group (CSS `transform` overrides the SVG `transform` attribute); keep `translate()` on the outer `<g>`. Every new animation class goes into the `prefers-reduced-motion` block in `globals.css`.
- Next 16 Image: use `preload` + `loading="eager"` for an LCP image, not `priority` (deprecated warning).
- eslint-config-next flat config: React hooks rules reject `setState` directly inside an effect body (use event/observer callbacks or `useSyncExternalStore`).
- Site is English-only; the earlier EN/MY locale layer was deliberately removed — don't reintroduce i18n unless asked.
- Design: cinematic painted landscape in a Totoro-summer mood — sky `#cfe0ea` / `#7eafd0`, ink `#1b2420`, meadow `#2c684c`, dusk `#1a2438`; light theme only (no dark mode). Full-bleed SVG vistas, towering cumulus, lush greens, hidden original moss puffs, short copy, no washi tape/handwritten labels/pills. Work section is compact illustrated rows (small 3:2 painted thumbnails on the right), not big panels. Details live in case studies and click-to-open Experience stops.
- `NEXT_PUBLIC_SITE_URL` is the base for metadata, OG, sitemap, robots, JSON-LD (falls back to `http://localhost:3000`). Hosted on GitHub Pages user site (`thitlwincoder/thitlwincoder.github.io`): `.github/workflows/deploy.yml` builds with `GITHUB_PAGES=true` + `NEXT_PUBLIC_SITE_URL=https://thitlwincoder.github.io` and deploys `out/`; live at https://thitlwincoder.github.io/. `public/og.png` is the static OG image (generated once from the old ImageResponse).

## Conventions

- Commits: `<type>: <lowercase summary>` (`feat:`, `fix:`, `style:`, `docs:`, `refactor:`). Commit and push `main` in logical pieces when asked.
- Reduced-motion and mobile 390px are the two regressions we hit most: check both after touching hero, scenes, or layout.
