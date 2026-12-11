# Verifying in a browser

How to check that a component or screen really works, and the ways each instrument lies. Almost
every trap here has the same shape: **the instrument makes correct work look broken**, or broken
work look fine. Treat a surprising number as an instrument problem until the instrument is ruled
out.

## Pick the instrument

- **A story's `play` function first.** `npm test` runs the stories in real headless Chromium
  through Playwright, where scrolling, observers, transitions and focus all behave. Most behavior
  is proven there before any other browser is opened.
- **A throwaway Playwright script for what a `play` can't reach**: hover states (a tooltip only
  exists under a real pointer), reduced motion, menus picked with a real pointer, and dnd-kit drags
  with stepped mouse moves. Run it from the repo root so `import { chromium } from 'playwright'`
  resolves, against `/iframe.html?id=<story-id>&viewMode=story`. Add `&globals=theme:dark` for dark
  mode. `browser.newContext({ reducedMotion: 'reduce' })` checks a `motion-reduce:` rule, and a
  second page needs its own context (`page.context().newPage()` throws).
- **The Browser pane for looking, and for static computed styles.** It is the weakest instrument
  for anything that moves; the next section says why.
- **axe on a live app screen**: see `apps/CLAUDE.md`.

## The Browser pane

- **Check `window.innerWidth` and `document.hidden` before measuring anything.**
  - An `innerWidth` of 0 makes everything sized from its parent measure 0 or 1px, while hug-width
    elements measure fine. `resize_window({ preset: 'desktop' })` leaves it at 0; only explicit
    `resize_window({ width: 1440, height: 900 })` fixes it.
  - A hidden pane never runs rendering steps. Showing the pane fixes it; `tabs_select` does not.
- **A hidden pane freezes everything that needs a frame.**
  - The animation clock stays at 0, so transitioned properties read their start values forever.
  - `requestAnimationFrame` never fires. Base UI clears `data-starting-style` in a rAF, so a popup
    opened by a JS-dispatched event sits at its starting style. A ContextMenu measured exactly ×0.95
    everywhere, its `scale-95` start.
  - `ResizeObserver` and `IntersectionObserver` never deliver, so a self-measuring component
    renders its fallback and the DOM reports that fallback faithfully. Charts took their percentage
    radii; Carousel read slide 1 forever.
  - `scrollTo`, `scrollLeft = …` and `behavior: 'smooth'` don't stick.
  - Screenshots come back as a blank canvas-colored image, with no error.
  - "Half working" proves nothing: a library's synchronous scroll can land while your rAF-deferred
    one does not.
- **Real input from the `computer` tool runs the clock; synthetic events don't.** A real click,
  hover or key press settles transitions and also produces `:focus-visible`, which `element.focus()`
  from JS never matches. Synthesize events only when you don't need to measure the result. Failing
  real input, `el.getAnimations().forEach((a) => a.finish())`, after removing any
  `data-starting-style` by hand.
- **Never `await` a bare `requestAnimationFrame` in `javascript_tool`.** In a hidden pane the promise
  never settles, and the call burns its 45-second timeout with an error that reads like a crashed
  browser. Race it:
  `await new Promise((r) => { requestAnimationFrame(() => r(true)); setTimeout(() => r(false), 500) })`.
- **Take a screenshot after every `navigate`, before the first click.** A `ref` click is resolved
  against the last screenshot in that tab. With none, it lands somewhere else, reports success, and
  the page doesn't react, which reads as a broken component.
- **Headless capture can't see an animation.** Screenshots, scrubbing and screencasts all show the
  settled frame (Nav's record has the details). A person in a real browser is the only check for how
  motion looks.
- **Prove a color with `getComputedStyle`, not a picture.** Read the token
  (`getComputedStyle(document.documentElement).getPropertyValue('--…')`) or paint a probe with it.
  Screenshots are for layout and composition.

## Storybook servers

- **`launch.json` is read when the session starts**, so a config added later is invisible to
  `preview_start` by name. Storybook is pinned to 6006 by the `storybook` script, so `autoPort` can't
  help either. Attach by URL instead:
  `preview_start({ url: 'http://localhost:6006/iframe.html?id=<story-id>&viewMode=story' })`.
- **A running server can have a stale Tailwind scan.** A class that first appears in a file newer
  than the server is missing from the served CSS, and a reload doesn't fix it. That is true of a
  server from an earlier session, and also of one started this session for files written after it.
  `touch` the file to make Tailwind rescan it. To tell, `npm run build` and grep `dist/assets/*.css`
  for the class. Vitest builds fresh, so the suite can be green while the browser shows a broken
  component.
- **The story iframe holds a hidden `h1.sb-nopreview_heading`.** `document.querySelector('h1')`
  returns that, in Storybook's own gray, which reads as a contrast bug. Query inside
  `#storybook-root`.
- **The Vitest browser runner doesn't reliably forward `console` output** to the terminal. Debug a
  story in a live Storybook tab with `javascript_tool` instead.

## Measuring

- **Measure a state on an element otherwise at rest, and assert the change.** Hovering the selected
  Nav row read a correct-looking background off the *selected* token and hid a missing hover style.
  Pick the plainest element, read before and after, and assert `rest !== hovered`, not
  `hovered === <token>`.
- **`getBoundingClientRect()` ignores the standalone `translate` property**, so mid-transition it
  reports the settled position while the element is still sliding. And Tailwind v4's `rotate-180`
  sets `rotate`, not `transform`, so a rotated element reports `transform: none`. Both are in Nav's
  record.
- **`getTiming().easing` reads `linear` for every CSS animation.** The easing lives on the keyframes
  (Skeleton's record).

## Reading reference docs

- **Astryx's docs are client-rendered.** WebFetch returns the navigation only. In the Browser pane:
  `get_page_text` for the overview and Do/Don't rules; the Properties tab for every prop; the
  per-example `Code` toggles are not buttons, so `find "Code"`, click each, and read every `<pre>`.
  The ARIA model is in the rendered DOM: dump the example's `[role]` tree with its `aria-*` and
  `tabindex`. Astryx can name props YADS deliberately lacks, so check each against the component.

## Worktrees

- **A git worktree with a symlinked `node_modules` breaks parts of Vite.** Vite's file-serving
  allowlist sees the real path outside the worktree. The Vitest browser project fails with "Failed
  to fetch dynamically imported module …setup-file.js", and the apps dev server refuses fonts and
  axe. Run `npm ci` in the worktree instead of symlinking when you need either. The node `tokens`
  project, lint and build work either way.
