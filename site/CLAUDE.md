# Doc site

The documentation site at **https://yet-ds.com**, built from the library it documents. Started
2026-12-17 from the Figma page `↪ Doc site` (`40006666:8405`).

```bash
npm run site:dev      # localhost:5175
npm run site:build    # into dist-site/; `npm run build` runs it too, so CI type-checks and builds it
```

## Where it lives on the domain

The Pages workflow (`.github/workflows/deploy-storybook.yml`) assembles one site: this build at
`/`, Storybook at `/storybook/`, the mock apps at `/apps/`, and the shadcn registry at `/r/` once
`PUBLISH_REGISTRY` is on. Before the custom domain, Storybook was the root, so `index.html`
forwards an old story link (`?path=` / `?id=`) to `/storybook/`, and `public/404.html` forwards
Storybook's own files (`/iframe.html`, `/index.json`).

## Layout

- `paths.ts` — every page in nav order: path, title, nav group, and a Storybook story id for a page
  that is designed but not written yet. Plain data, because `vite.config.ts` imports it too.
- `main.tsx` — the router. `written` maps a path to its page; every other entry in `paths.ts`
  renders `pages/NotWritten.tsx`, which says so and links to Storybook.
- `shell/` — `SiteShell` (contained AppShell, the rail, the top bar's search and theme switch),
  `SiteSearch`, `Logo`, `BrandIcons` (GitHub, Figma, Storybook glyphs from the file's Brand Icons).
- `docs/DocPage.tsx` — `DocPage` (article ≤ 800 + sticky 280 Outline, 40 apart), `DocSection`
  (an `h2` the Outline lists), `Callout` (the file's `_Best Practice Guidance` box).
- `pages/` — one file per page.

## Rules

- **Real paths, not hashes.** The apps use `#/` routes because Pages cannot rewrite a deep path.
  Here the build copies `index.html` into each page's folder instead (`pageFolders()` in
  `vite.config.ts`), so `/docs/theming` is a real file that answers 200. **A new page is an entry
  in `paths.ts` and a line in `main.tsx`'s `written`**, and the folder comes with it.
- **Links inside the site go through the router**: `render={<RouterLink to=… />}` on NavItem,
  ClickableCard and Link. Links that leave the site are plain `href`s.
- The golden rule and the Menu.Group test scan `site/` as well as `src/` and `apps/`.
- Library gaps go in `FINDINGS.md`, and library fixes in their own PR, as in `apps/`.

## Home

`home/Hero.tsx` is the Figma `Hero` frame (`40006889:60966`): four warped Yet wordmarks
framing the headline. The SVGs are the frame's own exports in `public/home/hero-*.svg`, used as
masks over a `decorative-green` box, so the marks follow dark mode. It lays out by its own width
(`@container`), not the window's: from 896px of panel it is the whole frame, the headline block
scaled with it; narrower, only the top and bottom marks, in proportion.

`home/` also holds Home's two scroll-driven sections, from the Home frame (`40006873:65555`) and
Nathan's scroll prototype (claude.ai artifact `TTu51i12aXBnuN8Mw8wAxw`):

- `HowItWasBuilt.tsx` — eight blocks ride in on a wide arc, peel off and settle into a 4-column
  masonry (2 under 720px), then the story and stats rise in. `blocks.tsx` holds the blocks: the
  Customize showcase's cards, built from real components at their 408px showcase width and scaled
  to the column. Each wears its own `data-neutral` / `data-primary-theme` / `data-radius` / `.dark`
  (#432 made the first and third work on a section). A block is `inert` until it lands.
- `Bento.tsx` — the Figma `Bento` frame drawn at 1158 × 1072 and scaled to the page; three cards
  start as a small tilted deck and spread into the grid. Under 720px it is a plain stack, and each
  card rises in as it comes on screen, again each time it comes back (from 50px lower at 60% size,
  as the case studies on nathansanders.me do), on `duration-medium-max` and `ease-standard`. Colors
  are the `decorative-*` tokens, which also follow dark mode. Images in `public/home/`, from the
  frame, at 2x, **as PNG**: the screenshots have transparent rounded corners and shadows, which a
  JPG fills with white.
- `motion.ts` — the pieces both share. **The shell's `<main>` scrolls, not the window**, so scroll
  listeners, viewport height and IntersectionObserver roots all go through `useShellScroll()`.
  Transforms are written straight to the DOM each frame, never through React state. The bento
  eases on `--ease-standard`, read off the token at runtime.
- Reduced motion: both render their end state, unpinned. Check it by stubbing `matchMedia` and
  remounting Home through the router: a reload resets the stub.

## Built so far

Shell, Home (hero, the two scroll scenes, the footer's four ways in), Getting started (`40006691:13096`), Theming (`40006679:125239`). Theming's
tokens preview on the page by setting `data-neutral`, `data-primary-theme` and `data-radius` on
`<html>`, and take them off again when the page unmounts.

Not written yet, each with a Figma frame in `↪ Doc site`: Customize, the eight Foundations pages,
Button (three frames), Choosing a chart and Radial (three frames). The Home page has several rounds
of options on the canvas (`Home · Options`, `Home · Hero and footer options`, `Home · Round 2`,
`Home · Motion options`). How it was built and the bento follow the end state and Bento frames
on the Home frame itself, as Nathan asked on 2026-12-17, and so does the hero (the `Hero` frame
there, the warped-wordmark one).
