# Mock apps

Real, routed products built only from the library, for two jobs: **show the range of the system**
to anyone with a link, and **stress-test it** — every app screen is a place a component meets a
use it was not written for. Started 2026-10-17 with Yet Social; Yet Project, a project manager
from the Figma page ↪ Yet Project, followed on 2026-11-08, and Yet Order, a food delivery app drawn
only for a phone (↪ Yet Order), on 2026-12-22.

## The library, from here

Component records load only when a file in their folder is read, so working here would otherwise
mean composing from memory. The generated index below is imported so it is always in context:
every component, what it is for, where it imports from, and its Don'ts. **Before using a component
you have not used yet in this session, open a file in its folder** (`src/components/<X>/`); that
loads its full record, the Do's and the props with it. The patterns every component follows are in
`src/components/CLAUDE.md`, which does not load here by itself.

@../docs/component-index.md

## Layout

- `apps/vite.config.ts` — its own Vite project, multi-page. `index.html` is the showcase; each
  app is a folder with its own `index.html`, listed in `build.rollupOptions.input`.
- `apps/showcase/` — the front door. `apps.ts` holds one entry per app (name, a one- or two-sentence
  description, a screenshot), listed as a screenshot beside an App / Description pair and a
  View button.
- `apps/shared/` — `setup.ts` (fonts and stylesheet, imported first by every app), `app.css`
  (the token layer plus `@source '../../src'`), `theme.ts` (the document's light/dark switch).
- `apps/<app>/` — `main.tsx` (router), `shell/`, `screens/`, `components/` (app-level pieces —
  Figma's `_` local symbols), `data/` (typed fixtures), `assets/`, and `FINDINGS.md`.

```bash
npm run apps:dev      # localhost:5174 — the showcase; each app at /<slug>/
npm run apps:build    # into dist-apps/; `npm run build` runs it too, so CI type-checks and builds the apps
```

Deployed with Storybook: the Pages workflow builds the apps with `APPS_BASE=/apps/` and puts
them beside Storybook in the site it publishes, so they live at `https://yet-ds.com/apps/`.

## Rules

- **Import the library, never copy it.** A component edit has to show up in every app on the next
  reload. That is the whole stress test. Write `import { Button } from 'yet-another-design-system'`
  in new code: the name is an alias for `src/index.ts` (`paths` in `tsconfig.app.json`,
  `resolve.alias` in both Vite configs), it is the line the Storybook MCP's examples show, and it
  survives a file moving. The relative imports already here (`../../../src/components/Button`) are
  the same modules; leave them be.
- **Library changes go in their own PR.** An app PR touches `apps/` (and the wiring files), never
  `src/`. When a screen needs the library to change, log it in that app's `FINDINGS.md` as open,
  work around it in the app with a comment pointing at the entry, and fix it in `src/` separately.
- **An app component moves into the library only when a second screen or app needs it**, or it is
  plainly generic. Until then it lives in `apps/<app>/components/`, named after its Figma `_`
  symbol and citing its node.
- **Hash routes** (`#/plan/calendar`). GitHub Pages has no server to rewrite a deep path, and
  every state worth showing should have a link — put view state in the URL.
- **Every nav item goes somewhere.** A screen drawn in Figma and not built says so and links the
  frame; an area with no design says that instead (`screens/NotBuilt.tsx`).
- **Mock data is typed, and relative to today.** Yet Social's data is written around Figma's
  Monday "today", and `postDate` slides the whole schedule so that Monday lands on the real
  date, so there is always something scheduled ahead (`screens/calendar/model.ts`). Yet Project's
  today is always a Thursday: data is written in the file's dates and `day()` in `data/dates.ts`
  slides them onto this week. So dates inside prose are `{2026-11-18}` / `{2026-11-18:th}`
  placeholders rendered through `datedText`, never typed out, and a date saved from a picker goes
  through `fileIso()` or it lands a week off. Yet Social's `data/changelog.ts` is the exception:
  history, with real dates, one release per day something shipped.
- **Every `Menu.Popup` opens with a `Menu.Group`**, even for two items with no heading — the
  Group carries the 8px padding, and without it the rows sit flush against the popup's edge.
  `groups.test.ts` in `src/components/Menu/` checks the apps too.
- **Every scroll region a screen adds takes `floatingYakClearance`** (`yak/floating.ts`), so its
  last row can scroll out from behind the floating Yak bar.
- **Read each Figma block before coding it, not a screenshot.** Dump the block's node with
  `use_figma`: each instance's variant props (`Size`, `Appearance`), each text's `textStyleId`, the
  auto-layout padding and gap, and the full list of children (count them). Code from that table,
  then read the same numbers back from the DOM. The app's defaults are not the frame, and a
  composer built from a screenshot came back with seven fixes.
- **A Yak reply has a fixed shape.** The user's sent message has no avatar. The reply's Thought
  Process is open with a `Card` holding its tool calls, never loose in the scroll. Prose is in Ghost
  bubbles. Anything Yak proposes (a caption, a draft) is a Subtle `Card` among the bubbles with its
  actions inside it, and follow-ups are a "Next, I can" label over a row of small Secondary chips.
  `ChatMessage`'s InContext story is the reference.
- The library's rules hold here too: semantic tokens only, `focusRing` for focus, default sizes
  first, runtime values in custom properties read by utilities.

## Traps found building them

- **Tailwind scans from Vite's `root`.** With `root: apps/` the library's classes were never
  generated and every component rendered bare — no frame, no fills — with no error. `app.css`
  carries the `@source`. Do not import `theme.css` directly from an app.
- **`launch.json` is read at session start**, so a preview config added mid-chat is invisible to
  `preview_start` by name. Start `npm run apps:dev` and attach by URL.
- **The Browser pane freezes transitions.** A `Panel` reads 60px wide mid-slide forever. Call
  `document.getAnimations().forEach(a => a.finish())` before measuring, and do not trust a
  screenshot taken right after a state change: it can show the frame before.
- **Two files whose names differ only in case break the build on macOS.** `privateChat.ts` beside
  `PrivateChat.tsx` makes an import resolve to the wrong one and `tsc` fail. Name them apart.
- **axe runs on the live app** by fetching
  `/@fs/<repo>/node_modules/axe-core/axe.min.js` through the dev server and `axe.run(document)`.
  The stories' a11y run only sees stories; this sees composed screens.
