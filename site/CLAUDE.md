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
- `main.tsx` — the router. `written.ts` maps a path to its page, for the router and for the
  build's written-out copies (see Written out below). A Components or Data Viz entry
  loads lazily from `pages/components/{title}.tsx`, which exports `{title}Page`, so the 75 of them
  stay out of the first load. Any entry with neither renders `pages/NotWritten.tsx`.
- `shell/loadPage.ts` — loads those files. A deploy deletes the old hashed names, so a tab opened
  before it gets a 404 for any page it has not opened yet; this reloads the site once at the page
  being opened. If that fails too, `pages/PageError.tsx` shows inside the shell.
- `shell/` — `SiteShell` (contained AppShell, the rail, the top bar's search and theme switch),
  `SiteSearch`, `Logo`, `BrandIcons` (GitHub, Figma, Storybook glyphs from the file's Brand Icons).
  `hashScroll.ts` lands a `#heading` in the address on its heading inside `<main>`, on a fresh load
  and on a router navigation: the browser's own fragment jump scrolls the window, which never
  moves here, and runs before React draws the page. It holds the target in place for up to 3s
  while the page settles (a Tabs panel mounting, tables filling in), until the reader scrolls.
- `docs/DocPage.tsx` — `DocPage` (article ≤ 800 + sticky 280 Outline, 40 apart, centered as one block), `DocSection`
  (an `h2` the Outline lists), `Callout` (the file's `_Best Practice Guidance` box). `DocPage`'s
  `meta` is the Foundations frames' mono line under the title.
- `docs/BestPractices.tsx` — the Foundations frames' last section: a Guidance / Practices table,
  Do and Don't as green and red Badges.
- `docs/tokens.tsx` + `docs/tokenValues.ts` + `docs/hex.ts` — the color token tables (see Color
  below).
- `docs/ComponentPage.tsx` — `ComponentPage` (the component frames' Overview / Properties /
  Accessibility, as Tabs panels of one page) and `ComponentUsage` (the Overview's Usage section).
  `docs/Example.tsx` — `ExampleCard` (the recessed preview, then Description / Code and Open in
  Storybook) and `Example` (an `h3` and a line above one). `docs/install.tsx` — `ThemeSetup`, the
  stylesheet, shadcn-init warning and fonts that Getting started and every Usage share.
  `docs/Playground.tsx` — the Properties tab (`Playground`, `PropRow`, and `ChoiceControl` /
  `TextControl` / `ToggleControl`); `docs/jsxCode.ts` — `jsxElement`, which writes its code;
  `docs/TwoColumns.tsx` — the Anatomy and Accessibility tables.
- `pages/` — one file per page; the Foundations pages in `pages/foundations/`, the component pages
  in `pages/components/`.

## Rules

- **Real paths, not hashes.** The apps use `#/` routes because Pages cannot rewrite a deep path.
  Here the build writes an `index.html` into each page's folder instead (`pageFolders()` in
  `vite.config.ts`), so `/docs/theming` is a real file that answers 200. **A new page is an entry
  in `paths.ts` and a line in `written.ts`**, and the folder comes with it. A component
  page needs only the entry, titled as the component is imported, and its file.
- **Links inside the site go through the router**: `render={<RouterLink to=… />}` on NavItem,
  ClickableCard and Link. Links that leave the site are plain `href`s.
- The golden rule and the Menu.Group test scan `site/` as well as `src/` and `apps/`.
- Library gaps go in `FINDINGS.md`, and library fixes in their own PR, as in `apps/`.

## Written out, for agents and search

A page needs JavaScript to draw, so until 2026-12-23 every address answered with the same empty
HTML. Now the build renders each page once more and writes, beside the app: the page's own
`index.html` (title, description, canonical, link preview, and its words inside `#root`), the page
as Markdown at the same address plus `.md`, and `llms.txt` and `sitemap.xml`. `robots.txt` and
`share.png` (the hero at 1200 × 630) are in `public/`.

- **There is one copy of the words.** `plain/entry.tsx` renders the real pages in
  `PlainContext` (`docs/plain.ts`), and the shared parts answer it: `ExampleCard` gives its
  description and code, `ComponentPage` all three tabs, `Playground` its props without controls,
  `ContrastTable` and the token tables their names without values, which only a browser can
  measure. **A new shared part that shows something the words don't say needs the same.**
- **A drawing with no words of its own gets `data-demo`** (specimens, tiles, the Scale table's
  phone copy), and is left out. So are controls, icons and anything `aria-hidden`. A table column
  that is empty in every row goes too.
- `plain/tree.ts` reads React's own markup, which is always well formed; it is not an HTML parser
  for anything else. `plain/write.ts` turns it into blocks, and both the Markdown and the HTML are
  written from those. `plain/prerender.ts` is the build step; it adds about two seconds.
- **A page's description is its own**: a component's Usage paragraph, or the page's first line.
  Only Customize, which has nothing to read, carries one in `paths.ts`. An address that sends
  people on is `moved` there, which keeps it out of the sitemap and search.
- With JavaScript the words are hidden before the first paint (`data-js`, set in `index.html`), and
  React replaces them, so a reader never sees them flash.
- **The design skill is served as it is in the repo**: the build copies `.claude/skills/yads-design`
  to `/skills/yads-design/`. Build with an agent and `llms.txt` link to it (`DESIGN_SKILL` in
  `paths.ts`), and `@yads/design-skill` installs the same files.
- The files exist only in a build: `npm run site:build`, then `npm run site:preview`.

`/docs/agents`, Build with an agent, has no Figma frame. Home's agent card leads to it.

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
  (#432 made the first and third work on a section). A block is `inert` until it lands. The dot
  grid holds still in the viewport while the blocks arrive (CSS sticky, in a rail that starts a
  viewport above the section), then leaves with the landed wall and fades as the section scrolls out.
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

## Customize

`/customize` is the Figma Customize frame (App Shell `40006666:53299`, section "Home ·
Customize"): a page header, 28 showcase cards in three columns, a Spans grid of four, and the
Customize panel beside the page.

- **Cards.** `blocks/kit.tsx` holds the card recipe both pages share (`Block`, `Header`, `Tile`,
  `Row`, `BLOCK_WIDTH`). Home's eight wall blocks stay in `home/blocks.tsx`, now exported; the
  other 24 are in `customize/cards/a.tsx`, `b.tsx`, `c.tsx`, each built from its Figma node.
  Home floats its blocks; Customize draws them flat, through the `BlockFloating` context.
  Banner and Toast are bare, as Figma draws them, with no card around them.
- **Columns.** From 66rem of page width (not window width: the panel takes 384), the cards sit
  in Figma's three columns exactly. Narrower, each column is `display: contents` and the same
  cards flow into two CSS columns, then one. The page stops at Figma's 1274.
- **Panel.** `customize/CustomizePanel.tsx`, in the shell, because App frame, Page and the
  floating rail redraw the shell. Each option is a Clickable Card that opens a Menu of every
  value, current one checked (settled with Nathan, 2026-12-17). It starts open from 768px, where
  Panel sits beside the page, and closed on a phone, where it would stack under it.
- **State.** `customize/state.tsx`'s `CustomizeProvider` wraps the shell, so settings survive
  leaving and coming back. They go onto `<html>` only while the route is `/customize`, and come
  off when you leave, as Theming's previews do. UI is the site's own light/dark setting.
- **Fonts.** Four curated pairs, swapped through `--font-sans` / `--font-mono`. Geist and IBM Plex
  are site-only dev dependencies, fetched the first time a pair is picked (`FONT_FILES`).
- **Copy theme.css** (the panel's button and the top bar's icon) builds a stylesheet to load
  after the library's: each picked mode's variable block from `theme.css`, read with `?raw` only
  on copy, redeclared on `:root` so no attribute is needed, plus notes for dark, page, frame and a
  floating rail. Defaults are left out.

## Color

`/docs/foundations/color` is `Foundations / Color` (`40006711:19384`). Its tables are not copied
from the frame: every swatch and hex is read off the live tokens, so they follow the neutral ramp
and primary theme on `<html>` and cannot go stale against `theme.css`.

- **Both modes at once.** `theme.css` has no light scope (FINDINGS 19): under `html.dark`,
  `.dark [data-neutral]` wins everywhere. So `tokenValues.ts` puts two probes,
  `<div data-neutral>` and `<div class="dark" data-neutral>`, in a shadow root holding its own
  copy of `theme.css` (`?raw`, loaded on first use). Document styles don't reach in; inheritance
  does, which brings the primitives, the neutral tier and the primary theme from `<html>`. A
  `MutationObserver` on `data-neutral` / `data-primary-theme` re-reads them.
- **Tokens are named without `--color-`** (`surface-canvas`) because the probe reads
  `var(--surface-canvas)`; the `--color-*` names are `@theme inline` aliases.
- **Hex.** `hex.ts` converts the computed `rgb()` / `oklch()` / `oklab()` / `color(srgb)` by the
  OKLab matrices rather than through a canvas, which premultiplies alpha and loses a transparent
  color's hue. Values land within a unit of Figma's (`#F5F5F4` vs the frame's `#F5F5F5`).
- `TokenTable` (Token / Light / Dark), `PairTable` (a family per row, a role per column, each cell
  a Light/Dark pair or a dash) and `RampTable` (Data viz strips) are what the other Foundations
  pages with colors can reuse. All three are the library `Table`, so they scroll inside their
  frame on a phone.

## Typography

`/docs/foundations/typography` is `Foundations / Typography` (`40006763:37732`). The scale's
numbers live in `pages/foundations/typeScale.ts`, and `typeScale.test.ts` reads `theme.css` and
fails if a size, line height or letter spacing stops matching. Figma's −2% tracking from `3xl`
up comes with the `text-*` class (`--text-*--letter-spacing`, FINDINGS 21), so specimens need no
`tracking-*`, mono included. The frame's Best practices header reads
"Practice"; `BestPractices` keeps Color's "Practices" for every page.

The Scale table is Figma's four columns only where they fit: Token, Size and Line height need
310px and the specimen column its widest word ("Quick" at 60px, 182px), so 494px with the frame's
borders. A `@container` swaps in a two-column table below that (Size and Line height fold under
the token as `30 / 36px`), which is what a 1024px window with the contents rail open and every
phone get. Specimens wrap between words instead of `whitespace-nowrap`. Measure a change with the
scroller's `clientWidth` against its `scrollWidth`, at 1024, 1096/1095 (the switch) and 390.

## Spacing

`/docs/foundations/spacing` is `Foundations / Spacing` (`40006762:44604`). Spacing is one token,
so `pages/foundations/spacingScale.ts` lists the steps and works out each value and Figma
variable name from the 4px base; `spacingScale.test.ts` fails if `--spacing` in `theme.css`
stops being 4px. Each Size bar is `w-{step}`, the step itself, so it moves with the token.

## Radius

`/docs/foundations/radius` is `Foundations / Radius` (`40006764:39006`). Both tables live in
`pages/foundations/radiusScale.ts`, and `radiusScale.test.ts` fails if a step's value, or the step
a role points at in any mode, stops matching `theme.css`. The Shape modes demo is the library's
own Input and Button inside four cards that each set `data-radius`, so it shows the real modes
rather than a drawing of them. The frame's copy says the attribute works at the root only; it
works on any element (FINDINGS 22).

## Elevation

`/docs/foundations/elevation` is `Foundations / Elevation` (`40006765:40431`). Shadows, inset
shadows and blur steps live in `pages/foundations/elevationScale.ts`, and
`elevationScale.test.ts` fails if any offset, blur or step stops matching `theme.css`. The demo
tiles wear the real `shadow-*` and `inset-shadow-*` utilities on `bg-surface-canvas`, so they
deepen in dark mode as the tokens do. The "Used in" lists are the frame's, checked against `src/`
when written; no component uses the inset shadows yet (FINDINGS 23).

## Motion

`/docs/foundations/motion` is `Foundations / Motion` (`40006766:41659`). Durations and the curve
live in `pages/foundations/motionScale.ts`, and `motionScale.test.ts` fails if a duration, the
`--ease-standard` curve or the 1ms reduced-motion clamp the page describes stops matching
`theme.css`. Bars are in proportion to `slow-max` at 360px, as the frame draws them; the
`ease-standard` curve is an SVG drawn from the token's own control points, not the frame's export.

## Icons

`/docs/foundations/icons` is `Foundations / Icons` (`40006767:42575`). The Sizes table lives in
`pages/foundations/iconSizes.ts`, and `iconSizes.test.ts` reads `Icon.tsx` and `theme.css`: it
fails if a size's utility changes, a size is added, or the 1.5 stroke weight and
`non-scaling-stroke` the Stroke section describes stop holding. Specimens and the Common glyphs grid
render the real `Icon`, so they can't drift from it. The Best practices are `Icon`'s own, word for
word, so change them in `src/components/Icon/CLAUDE.md` and Figma's `↪ Icon` too.

## All tokens

`/docs/foundations/all-tokens` is `Foundations / All tokens` (`40006768:43613`). Its numbers live in
`pages/foundations/tokenCollections.ts` (not `allTokens.ts`: on a case-insensitive disk that
collides with `AllTokens.tsx`). `tokenCollections.test.ts` reads `tokens/*.json` and `theme.css`,
and fails if a collection's variable or mode count, a switch's values or scope, a reference-only
value, or a token the examples name stops matching; it also fails if anything starts reading
`--border-width-*` or `--opacity-*` directly, which the page says nothing does. The Foundations
table links to the other seven pages. The frame's switch-scope line is stale (FINDINGS 24).

## Component pages

A component's page is the three frames in `Docs · Components` (`40006772:103787`), one page with
three Tabs panels: Overview, Properties, Accessibility. **Panels, not routes**: they share one
title, and Tabs' own Best practices say a tab strip never navigates. The tab is still in the
address as `?tab=properties`, written with `replace` so Back leaves the page, and the Outline lists
the mounted panel only (Base UI unmounts the rest). `DocPage`'s `nav` takes the strip; with it,
children go in as they are, and each panel divides its own sections with `Sections`.

- **Overview** — an `ExampleCard hero` (Code first, 40px around the preview), Usage, Examples,
  Anatomy, Best practices. Figma's cards are a `Card` with padding `spacing/1` and corner
  `container-outer`, so the 8px preview nests in a 12px card: `padding={0}` plus those classes.
- **Properties** — `Playground`: a live preview, its code, and a Props table whose last column
  holds a control per prop (`layout: 'fill'`, or the Selects hug their value). Each page's
  `<name>Code.ts` writes the code through `jsxElement`, defaults left out, one attribute a line
  past 72 characters, and is tested in node. The Property column is as wide as the longest prop
  name in mono, which can't wrap: 124 for Button, 168 for Radial (`interactiveLegend`).
- **Accessibility** — Keyboard, Screen readers, Color contrast. Button's contrast figures are
  Figma's; every other page's are measured live by `docs/ContrastTable.tsx` from token pairs
  (`contrast.ts`, WCAG 2.2, a translucent color laid over what is under it, rounded down so a
  fail never reads as a pass), in Light and Dark at the page's current ramp and primary theme.

Only Button and Radial have Figma frames. Every other component and chart page (2026-12-21) was
written in code from the same template, at Nathan's call: the frames defined the template, so the
rest need no frames of their own. Their copy comes from each component's record, source and
stories, and Best practices are the record's word for word. A chart's page shows the rules that
are that chart's alone; the family's are on the Chart page. Shared pieces they lean on:

- `docs/jsxCode.ts` — `jsxBlock` (an element with JSX children, indented) and `typedNumber` (a
  text control read as a number, or left out) beside `jsxElement`.
- `ComponentUsage`'s `folder` and `imports`, for a folder whose exports aren't named after it
  (Chat, Chart, Nav, Resize), and `note` for a second paragraph.
- `LinkPlayground.tsx`'s `StayHere` cancels in-page link clicks in a preview; `NavPlayground.tsx`'s
  `NavDemo` does the same for nav previews (a nav inside `AppShell.Page` reads no shell, #492);
  `TreeMap.tsx`'s `PlateContrast` measures text on a translucent plate over each categorical color.
- A family in one folder is one page: the playground drives the main part, and a Parts section
  lists the others' props.

Overlays preview as a trigger that opens the real thing, never held open.

**Previews hold real landmarks, so nothing around them may be one (FINDINGS 38).** `DocSection` and
`Example` are `<section>`s with no name, because a named section is a landmark: it nested a Panel's
`<aside>` one level too deep, and shared its name with the Table inside it. An `<aside>` or a `<nav>`
straight inside the site's `<main>` is allowed. Two landmarks of one kind on a page need two names,
so the site's own bars are "Site" and a page's demos are named apart. Only a preview with a `<main>`
(AppShell) is drawn `inert`, since a page has one.

### Button

`/docs/components/button` is `Components / Button` (`40006700:14559`), `· Properties`
(`40006706:17330`) and `· Accessibility` (`40006706:19742`). States' hover and focus are drawn with
the classes those states apply, so that preview is `inert`: a picture, not four buttons. Its
contrast figures are Figma's. Measured live on 2026-12-18 they land within 0.1–0.3 of them (Figma
rounds to hex, the code is oklch), and every claim in the Measured against column holds.

### Radial

`/docs/data-viz/radial` is `Data Viz / Radial` (`40006700:17763`), `· Properties`
(`40006732:14525`) and `· Accessibility` (`40006732:16299`). Its Overview adds a Data section
after Usage. Chart previews sit on `surface="primary"`, white as the frames and the chart stories
draw them, not the recessed gray a control gets. The data is the frame's five teams
(`radialCode.ts`, the stories' `radialData(5)`); the playground's `rolloutAll` adds three for a
long legend. Best practices are the frame's four, which are Radial's record's too.

## Choosing a chart

`/docs/data-viz/choosing-a-chart` is `Data Viz / Choosing a chart` (`40006751:34590`): five
questions, three chart cards each, then Common mix-ups (`BestPractices` with its own `id` and
`title`). Each thumbnail is the real chart, with its Storybook Playground's data, drawn at a size it
lays out well at and scaled into the 128px well (`Thumbnail`), as the frame's are the components at
about 40%. The thumbnail is `aria-hidden` and `inert`, so a card reads as its name and description.
Each card links to its chart's page.
The Outline uses the frame's shorter names, through `DocSection`'s `outlineLabel`.

## Built so far

Shell, Home (hero, the two scroll scenes, the footer's four ways in), Customize (`40006666:53299`), Getting started (`40006691:13096`), Theming (`40006679:125239`), Color (`40006711:19384`), Typography (`40006763:37732`), Spacing (`40006762:44604`), Radius (`40006764:39006`), Elevation (`40006765:40431`), Motion (`40006766:41659`), Icons (`40006767:42575`), All tokens (`40006768:43613`), Button (`40006700:14559`), Radial (`40006700:17763`), Choosing a chart (`40006751:34590`), and every other component and chart page (code only, 2026-12-21). `/yet-order` was a coming-soon page until Yet Order was built; the address now sends people on to `/apps/order/`, and the rail row leaves for `/apps/` like the other two. Theming's
tokens preview on the page by setting `data-neutral`, `data-primary-theme` and `data-radius` on
`<html>`, and take them off again when the page unmounts.

Every frame in `↪ Doc site` is written. The Home page has several rounds
of options on the canvas (`Home · Options`, `Home · Hero and footer options`, `Home · Round 2`,
`Home · Motion options`). How it was built and the bento follow the end state and Bento frames
on the Home frame itself, as Nathan asked on 2026-12-17, and so does the hero (the `Hero` frame
there, the warped-wordmark one).
