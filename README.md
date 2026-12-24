# Yet Another Design System

![A collage of the library's components around the YET wordmark and a "Built with" row of four tool
logos: a context menu, success and info banners, a text-formatting toolbar, a card with a slider and
a token input, a profile card, a pair of radio options, and a warning banner.](src/yads-hero.png)

A themeable React component library whose entire look is driven by design tokens exported from
Figma — so the code and the design file stay in sync, and dark mode costs nothing to support.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, and [Base UI](https://base-ui.com), with
[Recharts](https://recharts.org) behind the charts. Previewed in Storybook.

**[Browse the components →](https://yet-ds.com/storybook/)** ·
**[Open the Figma file →](https://www.figma.com/community/file/1677462869180640981/yet-another-design-system)**

## Quick start

```bash
npm install
npm run dev          # token playground at localhost:5173
npm run storybook    # component library at localhost:6006
```

| Script | What it does |
|---|---|
| `npm run dev` | Playground showing every token, with a dark-mode toggle |
| `npm run storybook` | Every component, every variant, light and dark |
| `npm run build` | Type-check and build |
| `npm run typecheck` | Type-check only, without building |
| `npm run lint` | Lint with oxlint |
| `npm test` | Run every story in real Chromium, checked with axe |
| `python3 generate.py` | Rebuild `theme.css` from `tokens/*.json` |
| `npm run site:dev` | The doc site, [yet-ds.com](https://yet-ds.com), at localhost:5175 |
| `npm run registry` | Rebuild `registry.json` and the shadcn registry in `dist-registry/r` |

Lint, build and the story suite all run on every pull request — see
[`.github/workflows/ci.yml`](.github/workflows/ci.yml). Every push to `main` also
publishes Storybook to GitHub Pages — see
[`.github/workflows/deploy-storybook.yml`](.github/workflows/deploy-storybook.yml).

## Use it in your app

YADS is not an npm package. Like shadcn/ui, it is **copied into your project** with the
[shadcn CLI](https://ui.shadcn.com/docs/cli), so the components are yours to read and change.
It needs React 19, Tailwind CSS v4 and TypeScript, and a `components.json` (from `npx shadcn init`,
or written by hand).

1. Register the YADS registry in `components.json`:

   ```json
   "registries": {
     "@yads": "https://yet-ds.com/r/{name}.json"
   }
   ```

2. Add the theme — every token, light and dark — and make it your stylesheet's only line:

   ```bash
   npx shadcn@latest add @yads/theme -y
   ```

   `-y` answers the CLI's prompt, which warns that any theme may overwrite your styles and cancels
   by default. This one writes only `theme.css` and adds its two fonts to your dependencies.

   ```css
   /* src/index.css — the whole file, in place of @import "tailwindcss" */
   @import "./styles/theme.css";
   ```

   **If you ran `shadcn init`,** it also wrote shadcn's own theme into this file: Geist as
   `--font-sans`, its own radius scale (`--radius-sm` … `--radius-4xl`) and body colors. They come
   after the import, so they win, and YADS renders in the wrong font with the wrong corners. Delete
   them, so the import is all that's left.

   The theme also installs the two fonts. Import them once, in your entry file:

   ```ts
   import '@fontsource/inter/400.css'
   import '@fontsource/inter/600.css'
   import '@fontsource/inter/700.css'
   import '@fontsource-variable/geist-mono'
   ```

   Re-run with `-y --overwrite` to pick up token changes.

3. Add components. Each lands in its own folder and brings the YADS parts it uses:

   ```bash
   npx shadcn@latest add @yads/button @yads/radial
   ```

   ```tsx
   import { Button } from "@/components/Button"
   ```

   Radial brings the shared chart parts in `components/Chart/`; Button brings `Icon`,
   `lib/cn.ts` and `lib/focus.ts`. Item names are the folder names in kebab case:
   `@yads/alert-dialog`, `@yads/otp-input`.

4. If a coding agent designs your screens, add the design skill. It covers how to put the
   components together when there is no mockup, and lands in `.claude/skills/yads-design`:

   ```bash
   npx shadcn@latest add @yads/design-skill
   ```

**How the registry is made.** `registry.json` is generated, never hand-edited:
`scripts/build-registry.ts` follows every component's imports from its `index.ts`, so a file only
a story uses never ships, and each item's YADS and npm dependencies are read off the code. Its
description, which `npx shadcn search @yads` matches, is its row in `src/components/CLAUDE.md`.
`src/registry.test.ts` fails when the committed file falls behind the source — run
`npm run registry` and commit the result. Files are copied byte for byte and keep their relative
imports (`../Icon`, `../../lib/cn`), which is why `components/` and `lib/` have to be siblings, as
they are in every layout `shadcn init` makes.

## How it works

Three layers, each generated from the one above it, starting from the
[working Figma file](https://www.figma.com/design/8bRBn0lf6TfPyFWR2XttDP/Yet-Another-Design-System) — which
is the source of truth for everything below it. The
[Community file](https://www.figma.com/community/file/1677462869180640981/yet-another-design-system) is
published from it regularly, so it stays close behind.

```
Figma variables  →  tokens/*.json  →  generate.py  →  src/styles/theme.css  →  components
```

| Figma collection | Becomes | Gives you |
|---|---|---|
| **Colors** (primitives) | `@theme { --color-blue-500 … }` | `bg-blue-500` |
| — (a code-side tier) | `:root { --neutral-800 … }` | the ramp `data-neutral` chooses |
| **Semantic Theme** (Light/Dark) | `:root { … }` + `.dark { … }` | `bg-surface-canvas`, `text-content-primary` |
| **Primary Theme** | `:root { --primary-background-light … }` + one `[data-primary-theme]` block per mode | the color behind `bg-action-primary-background` and `bg-input-selected` |
| **Design Tokens** (spacing, type, radius, shadows) | `@theme { --radius-md … }` | `rounded-md`, `text-base`, `shadow-low` |
| **Motion** (durations, easing) | `@theme { --transition-duration-fast … }` | `duration-fast`, `ease-standard` |

`src/styles/theme.css` is **generated — never edit it by hand.** When Figma changes, re-export the
JSON files into `tokens/` and run `python3 generate.py`.

### The rule for components

Style with **semantic** tokens, never primitives or raw color:

```tsx
// yes
<div className="bg-surface-background-primary text-content-primary border-surface-border" />

// no — primitives are for defining semantics, not for using in components
<div className="bg-stone-100 text-stone-800" />
```

### Dark mode

Add `class="dark"` to `<html>`. That's the whole mechanism. Because color lives in the semantic
layer, components **never** need a `dark:` variant — the token swaps itself.

### Neutral scales

The neutral is swappable. Nine ramps ship — **Stone** (the default), Taupe, Mauve, Mist, Olive,
Slate, Gray, Zinc and Neutral — and picking one is a single attribute:

```html
<html data-neutral="taupe">
```

That changes every surface, border, text color, button, input, focus ring, shadow and neutral badge
at once, in both light and dark. Nothing else has to know.

It works because the semantic layer never names a ramp. It goes through an eleven-step alias tier:

```
--color-stone-800   primitive     nine ramps, unchanged
      ↓
--neutral-800       the tier      re-pointed by [data-neutral]
      ↓
--surface-background-emphasized: var(--neutral-800)
      ↓
bg-surface-background-emphasized
```

Two things worth knowing:

- `--neutral-800` (the tier) and `--color-neutral-800` (Tailwind's Neutral ramp) are different
  things. The `--color-` prefix is what marks a primitive throughout this system. The tier is
  deliberately **not** in `@theme`, so it generates no `bg-neutral-*` utilities and cannot shadow
  the real Neutral scale.
- It composes with dark mode rather than multiplying against it. The ramp is theme-independent; the
  semantic layer decides which of its steps each theme uses.

Contrast is not automatic. The ramps differ slightly in lightness at the same step, so a pair that
clears 4.5:1 on Stone is not guaranteed to on Olive. Check before shipping a non-default ramp.

### Primary theme

The primary Button and every selected control — Checkbox, Radio, Switch, Slider, ProgressBar — take
one color, and it is swappable the same way:

```html
<html data-primary-theme="blue">                <!-- the whole app -->
<section data-primary-theme="neutral-inverse">  <!-- or just one section -->
```

There are 36 modes: `neutral` (the default) and all seventeen Tailwind color ramps, each with an
`-inverse`. Use an inverse on an emphasized surface, where the default would disappear. All of them
follow dark mode, and the neutral pair follows `data-neutral`.

Every mode is measured for contrast in `src/styles/primary-contrast.test.ts`.

### Color is OKLCH

Every color ships as `oklch()`. Figma can only store hex, so the exported values are 8-bit
roundings of colors that are really defined in OKLCH. Nearly every primitive here is a Tailwind
palette color, so `generate.py` reads the installed Tailwind and uses its canonical value:

```css
--color-red-500: oklch(63.7% 0.237 25.331);
```

**Tailwind is the source of truth for color primitives.** A primitive changed in Figma is ignored
in favor of Tailwind's value — `generate.py` reports any such disagreement rather than discarding
it silently. Colors that aren't Tailwind values belong in the semantic layer, which is entirely
Figma-driven.

All nine neutral ramps, Taupe, Mauve, Mist and Olive included, are Tailwind's (the last four arrived
in Tailwind 4.2). So `generate.py` listing a name under "scale-shaped names with no Tailwind
counterpart" means a misspelling in Figma.

## Components

| Component | Variants |
|---|---|
| **Accordion** | A stack of sections, single- or multi-open (`multiple`); card or flush (`container`); optional leading icon, heading level 2–6 |
| **AlertDialog** | The same surface asking you to confirm something you cannot undo — `role="alertdialog"`, a required description saying what will happen, and no close button. Base UI hands over every part but the Root, so these are literally Dialog's |
| **AspectRatio** | A box that holds a shape while it resizes: `1/1`, `5/4`, `4/5`, `16/9`, `9/16`, or any number as Figma's `Custom`; `fit` cover/contain/center sizes the child, `shape` clips it to a rectangle or a true ellipse. Paints nothing itself |
| **Autocomplete** | Free text with suggestions that do not constrain it; 3 sizes (24/32/40) × default/hover/focus/invalid/disabled, a magnifier in the start slot, and rows that can carry an avatar or a sub-label. Looks like a Combobox and differs on the one rule: an off-list value stands |
| **Avatar** | Photo, initials or `+N` at 5 sizes (20/24/36/40/128); online/offline/unavailable status, each with its own shape; `surface` names the fill behind it (the four `--surface-*` plus `nav`) so both rings read as gaps rather than halos |
| **AvatarGroup** | Overlapping row at one shared size, with an overflow circle |
| **Badge** | 18 Decorative hues, one size (20px), with icon slots — static, no states |
| **Banner** | 4 feedback types (info, success, warning, danger) × inline/floating, with title, description, action and dismiss slots |
| **BentoGrid** | The mosaic a set of `ContentBlock`s sits in; 2/3/4 columns × default/loose gutter, with a `BentoGrid.Cell` spanning 1–4 columns and 1–3 rows — one breakpoint collapses the grid to a single column and drops every span with it |
| **Breadcrumbs** | Composed trail; 4 separators (slash, chevron, arrow, dot); link/current-page items × default/hover/focus/disabled, with icon slots |
| **Button** | 5 appearances (primary, secondary, destructive, ghost, overlay) × 3 sizes × default/hover/focus/disabled, with icon slots, plus an icon-only form |
| **Card** | The plain container; 3 emphases (default, subtle, accent) × flat/floating, padding named as a spacing token — `rounded-md` on 12px where a `ContentBlock` is `rounded-lg` on 16, so the two are drawn to nest |
| **ClickableCard** | The same card as a hit target; 2 emphases (default, ghost) × default/hover/focus/disabled, plus `selected`. Passing `href` picks the element — an `<a>` with one, a `<button>` without — and `selected` lands on `aria-current` |
| **Carousel** | A browsable set of items; dots and prev/next below the track, optional snap and wrap-around. `layout` picks the shape — `fill` for one item per view, `hug` for a strip of cards. Native overflow scrolling and `scroll-behavior: smooth` do the animating, so it needs no motion library |
| **Checkbox** | Unticked, ticked or indeterminate × bare/in-container × default/hover/focus/invalid/disabled, with label and sub-label |
| **Checkbox.Group** | Vertical or horizontal set sharing one value, with an optional "select all" that computes its own half-selected state |
| **Combobox** | A list too long to scroll, filtered by typing; 3 sizes (24/32/40) × default/hover/focus/invalid/disabled — a trigger with a searchable popup, or a tokenizer whose chosen values sit in front of the caret as `Token`s |
| **ContentBlock** | A card owning one titled region of a page; composed header (title, icon, title slot, actions) + body, 3 emphases (default, subtle, accent) × flat/floating, heading level 2–6 |
| **ContextMenu** | The same popup as Menu, opened by right-click or long press at the pointer — action, submenu, checkbox and radio items, destructive items and labeled groups. Base UI hands over Menu's own parts, so these are literally the same rows |
| **Dialog** | A modal surface that blocks the page until you answer it; a title, a body and a row of actions, at 600px or any width you pass. `Dialog.Body` is the part that scrolls, so a long dialog keeps its title and close button in place while the middle moves |
| **Divider** | Horizontal/vertical × solid/dashed × default/emphasized — 1px in all eight |
| **Field** | The label, sub-label and validation message around any control — Input, InputGroup, Select, Checkbox, Radio |
| **Form** | The `<form>` a set of Fields sits in, on Base UI's Form: checks every field on submit, focuses the first invalid one, hands `onFormSubmit` the values by Field `name` and takes server `errors` by the same names. `Form.Row` pairs fields in equal columns; `Form.Actions` is the button row |
| **Icon** | Any [Lucide](https://lucide.dev) glyph at 4 sizes (12/16/20/24), stroke 1.5 |
| **Input** | A single line of free text; 3 sizes (24/32/40) × default/hover/focus/invalid/disabled, in a default or ghost appearance |
| **InputGroup** | The same field with addons attached — an icon, a button, a `https://` prefix — each choosing its own side: beside the text or on a row of its own |
| **Kbd** | A keyboard shortcut, one 20px key per keystroke, from a single `keys` string split on `+`. Prefer `mod`: it draws ⌘ on Apple platforms and ⌃ everywhere else, so one call site is right on both |
| **Link** | A styled anchor at any of the 13 type steps — or at none, inheriting the sentence it sits in; external links get an arrow, a new tab and safe `rel`; `render` swaps in a router link |
| **Menu** | Composed popup; action, submenu, checkbox and radio items × default/highlighted/disabled, plus destructive items and labeled groups |
| **MobileNav** | The phone bar and the sheet its trigger opens; a 56px strip with a logo, a section-trigger pill naming where you are, and icon utilities. `placement` pins it to the bottom (default) or top edge, and the sheet slides up from the bottom either way. Takes the same `SideNav.Section` tree the rail does, so a responsive app writes its navigation once |
| **NavItem** | One row of a navigation bar; 2 sizes (Figma's Primary/Secondary, 14/24 and 12/20) × default/hover/selected/focus, with a 24px icon-or-avatar start slot, badge end slot, an 8px new indicator pinned to its corner, a 24px indent that aligns a child's label with its parent's, and an expand chevron in `nav-content-subtle`. `href` makes an `<a>`, otherwise a `<button>`, and `render` takes a router link |
| **Popover** | A click-triggered panel anchored to a button or a link; a title, a body and whatever the panel is for, at 324px or any width you pass. The library's first `role="dialog"` — so it wants a `Popover.Title`, which is what names it |
| **Radio** | Unselected/selected × bare/in-container × default/hover/focus/invalid/disabled, with label and sub-label |
| **Radio.Group** | Vertical or horizontal set owning the value, the roving tabindex and the arrow keys |
| **ResizeHandle** | The strip you drag to change a size — a focusable `separator` with `aria-valuenow`/`min`/`max`, vertical or horizontal, reporting a value in the caller's unit (spans on the dashboard, pixels on the rail). It is the gap it sits in, at the gap's width; the pill follows the pointer; arrows step, Shift steps further, Home and End go to the ends; `onResizeStart`/`onResizeEnd` bracket a pointer drag |
| **SegmentedControl** | Composed group; 2 appearances (secondary, ghost) × 3 sizes × hug/fill, with icon slots — the same 24/32/40 heights as Button |
| **Skeleton** | Default/subtle × upright/inverse, any size or shape via `className`; `Skeleton.Text` at sm/base/lg/xl takes exactly the space of a line — pulses at shadcn's speed on the motion tokens |
| **ChatMessage** | One turn of a conversation: an avatar slot, stacked bubbles (default/emphasized/ghost × default/small, the tail on the sender's side) and a metadata row — delivery status and time for a sent message, an actions row and time for a received one, plus display-only reaction pills. `direction` is set once on the message and every part follows |
| **ThoughtProcess** | An assistant's reasoning folded under a quiet row — the app's mark and a rotating line in the system's own voice ("Measuring, not assuming", "Yet another pass") while it runs, "Thought summary" once it is done — opening onto a Card of tool calls. Built on Base UI's Collapsible |
| **ToolCall** | One thing the assistant did: a status glyph (pending/running/done/error) and a label; give it a `detail` and it becomes a disclosure |
| **ChatComposer** | The message field with its action row and send button; grows from one line to eight, Enter sends and Shift+Enter breaks the line, and `streaming` swaps send for stop. Default/small at 96/72 |
| **AppShell** | The frame an application sits in: canvas, 8px `frame`, a nav beside (`side`) or above (`top`) an `AppShell.Page` holding a `TopBar` and the scrolling `AppShell.Content`. `contained`, the default, puts the blocks in a bordered `surface-background-primary` panel with the nav flush; `floating` sits them on the canvas with the nav lifted — the nav takes its shadow default from the shell |
| **Outline** | A table of contents for the page: same-page links indented by heading level (`level` 1–6; `size` `default` 32px rows or `small` 24px, Tabs' two sizes), Tabs' 1px rule as a track and its 2px indicator that slides to the active heading. Scroll-spy built in, off when `activeId` is controlled; `offset` for a fixed header, `scrollContainerRef` for a panel; `useOutlineFromDOM` reads the items off a container's headings |
| **Panel** | A region beside the page that pushes it over: an in-flow `<aside>` written after (or before) `AppShell.Page`, 384 wide, with `Panel.Header` (ContentBlock's header plus a ×) and a scrolling `Panel.Body`. Non-modal — focus moves in on open and back out on close, Escape closes from inside. `resizable` puts a ResizeHandle on the seam (320–640); `floating` adds the low shadow, defaulted from the shell. Below 768 it stacks under the page at `defaultHeight` and the handle turns horizontal |
| **Drawer** | A surface that slides over the page from `side` right, left or bottom, on Base UI's Drawer: a scrim, a focus trap, swipe toward the edge to dismiss. `Drawer.Popup` (width 384) swallows Portal, Backdrop, Viewport and Content; `Drawer.Header` is ContentBlock's header with a `Drawer.Title` and a ×; `Drawer.Body` scrolls. `modal={false}` keeps the page live. Below 768 a side drawer becomes a bottom sheet |
| **Questionnaire** | An assistant asking before it acts, one question at a time: single-select rows, `multiple` boxes, a free-text alternative, Skip on an optional question, letter or number shortcuts on every row, Previous/Next/Submit shown as the open question changes. Built on `@shadcn/react/questionnaire`, the first form primitive here that is not Base UI's; answers come out of `FormData`, arrays for `multiple`. `Questionnaire.Recap` is the answered form — a Card of question / answer pairs that takes the questionnaire's place in the same turn, a skipped question still a line |
| **Select** | Pick one value, or several, from a list; 3 sizes (24/32/40) × hug/fill × default/hover/focus/invalid/disabled, with grouped and described items — the popup opens *over* the trigger, macOS-style, with the chosen row landing on the value |
| **ResponsiveNav** | `TopNav` above 768px and `MobileNav` below it, swapped in CSS so it survives a server render and the first paint. Owns the `md:` breakpoint rather than making the caller write one. Takes `pages` and `sections` separately, because a top bar's handful of links and the sheet's full tree of headers and groups are not the same content |
| **SideNav** | The application rail; 224px expanded and 56px collapsed, with `SideNav.Section` (optional group header) and `SideNav.Group` (a disclosure built on Base UI's Collapsible). Collapsed, every label becomes both the accessible name and a tooltip, each section header becomes a 1px rule, and a group opens sideways as a 224px flyout on hover or click. `floating` toggles the drop shadow and nothing else. Logo and bottom-pinned utilities are slots. `resizable` puts a ResizeHandle on the seam — the shell's 8px gap — to set the expanded width between `minWidth` and `maxWidth` (192–400); resizing a collapsed rail opens it |
| **Slider** | One handle, or a pair for a range × default/disabled, with label, sub-label, bounds labels, marks and a value tooltip |
| **Switch** | Off/on × bare/in-container × default/hover/focus/invalid/disabled, with label and sub-label — the knob grows from 14 to 16px as it slides |
| **Table** | Structured data in rows and columns; 3 densities (32/40/56) x left/right alignment, 4 divider modes, striping and hover, with sorting, row selection, expandable rows and draggable column resizing. **Numbers set themselves in the mono face** — a cell holding a real number is a number, and a column carries `numeric` for values like `$1.2M` that are digits wearing a string. Takes `columns` + `data`, or composes from `Table.Head` / `Row` / `Cell` |
| **Tabs** | Composed strip + panels; 3 sizes × hug/fill, with icon and end slots — the underline slides between tabs in pure CSS |
| **ThemeControl** | The light/dark switch; a ghost icon-only Button whose glyph is the theme you would *get* (a moon while light). Reports the intent through `onThemeChange` and never touches the document — the theme has to survive a reload and sync with a user setting, and both are the app's call |
| **Toast** | 3 types (default, success, danger) with description, action and dismiss slots; fired from a `useToast()` hook into a stack that collapses into one card and expands on hover, in pure CSS |
| **Token** | One chosen value as a pill; view-only or interactive × 2 sizes (24/20) × default/hover/focus/disabled, with icon, avatar and remove slots |
| **TopBar** | The page header that sits above the content beside a `SideNav`; breadcrumbs, a search field and an actions slot. The search fills the center up to 600px and takes a `surface-overlay-subtle` wash when a trail is present, so its boundary is visible where it is centered. A `<header>`, so one per page — semantic tokens, not the navigation theme |
| **TopNav** | The horizontal bar, for an app or a marketing site; logo, a centered page list and end utilities, with `floating` toggling the drop shadow. No collapse — Figma draws none, and which breakpoint and what it collapses into are decisions the file does not make |
| **Tooltip** | One look, as in Figma; 4 sides × 3 alignments, with collision flipping |

```tsx
import { Badge, Banner, Breadcrumbs, Button, Icon, SegmentedControl, Toast, Tooltip } from './src'
import { House, LayoutGrid, List, Plus, Star, Trash2 } from 'lucide-react'

<Button appearance="primary" size="large" startIcon={Plus}>Create</Button>
<Icon icon={Star} size="large" />
<Badge color="green">Live</Badge>

<Banner
  type="warning"
  title="Your trial expires in 3 days"
  action={<Button appearance="overlay" size="small">Upgrade</Button>}
  onDismiss={() => setShown(false)}
>
  Upgrade now to keep access to all features.
</Banner>

<Breadcrumbs separator="chevron">
  <Breadcrumbs.Item href="/" startIcon={House}>Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
  <Breadcrumbs.Item>My Project</Breadcrumbs.Item>
</Breadcrumbs>

<SegmentedControl aria-label="View mode" value={view} onValueChange={setView}>
  <SegmentedControl.Item value="grid" startIcon={LayoutGrid}>Grid</SegmentedControl.Item>
  <SegmentedControl.Item value="list" startIcon={List}>List</SegmentedControl.Item>
</SegmentedControl>

<Tooltip label="Delete project">
  <Button appearance="destructive" startIcon={Trash2} aria-label="Delete project" />
</Tooltip>

// Toast: a provider and a viewport once at the app root…
<Toast.Provider>
  <App />
  <Toast.Viewport position="bottom-right" />
</Toast.Provider>

// …then fire one from anywhere.
const toast = Toast.useToast()
toast.add({ type: 'success', title: 'Changes saved' })
toast.add({
  title: 'Item deleted',
  description: 'Q3 report',
  action: { label: 'Undo', onClick: restore },
})
```

A banner announces itself according to its type: info and success are polite `role="status"`, warning
and danger interrupt with `role="alert"`. Passing `onDismiss` is what renders the close button — the
banner never hides itself, so whether it is on screen stays yours.

A toast is the banner's transient twin: it interrupts briefly and leaves, where a banner stays. Danger
toasts are the exception — they wait to be dismissed, because a failure that scrolls past unread is
the one thing a notification system must not do. Several at once collapse into a single stack that
expands when you hover it or move the keyboard into it, and the whole animation is a CSS transition on
the motion tokens.

A segmented control is an *input*, not navigation, so it renders as a radio group: exactly one option
is always selected, and the arrow keys move between them. Its three heights are Button's, so the two
line up in a toolbar row without anyone nudging a margin.

A tooltip wraps whatever it describes — the child becomes the trigger, so any component works. It
lands on `aria-describedby`, which means it *describes* rather than names: an icon-only button still
needs its own `aria-label`, and the types enforce that.

The last `Breadcrumbs.Item` becomes the current page on its own — plain text with
`aria-current="page"` rather than a link — so you never mark it up by hand.

Icons take the Lucide component itself (`startIcon={Plus}`, not `<Plus />`) so the design system
controls size and stroke weight rather than the call site. Lucide icons aren't re-exported from this
library — import them from `lucide-react` directly so bundlers tree-shake to only what you use.

Reach for an `Input` when the answer is not from a known set — a name, an email, a URL. If the value
has to come from a list, the control is a Select (short list), a Combobox (long list, type to filter)
or a Radio (few enough to show at once); an `Autocomplete` looks like a Combobox and differs on the
one thing that matters, which is that it suggests without constraining — type something nobody
thought of and the value stands.

The text around a control belongs to `Field`, not to the control — so a labeled input is a `Field`
wrapping an `Input`, and the same `Field` works for a Checkbox or a group of Radios. It wires itself
up: the label points at whatever is inside it, and the sub-label and validation message both land in
`aria-describedby`, so they are read out rather than just seen. Passing `error` is enough to put the
field in its invalid state — a red message beside a neutral border would be a bug.

```tsx
<Field label="Email" description="We'll only use it to sign you in" error="Email must include an @">
  <Input type="email" placeholder="ada@example.com" />
</Field>
```

A `Form` is where those fields decide when they are checked and what happens on submit. Give each
Field a `name`, make the submit button `type="submit"`, and the form does the rest: nothing is
sent until every field passes, the first one that fails takes focus, and the message under it is
the browser's own words, a `validate` rule's, or whatever the server sent back under that name.

```tsx
<Form onFormSubmit={(values) => save(values)}>
  <Field name="email" label="Email">
    <Input type="email" required />
  </Field>
  <Form.Actions>
    <Button appearance="secondary">Cancel</Button>
    <Button type="submit">Save</Button>
  </Form.Actions>
</Form>
```

A ghost input has no fill and no stroke until you go near it — a wash on hover, the full chrome on
focus — for a global search entry that should sit quieter than a form field. Give it something to be
found by, though: a leading icon, a label, or a placeholder. A borderless box with nothing in it is
invisible, and whatever sits beside it is doing the work the border used to.

An `InputGroup` is the same field with things attached, and each addon picks its own side
independently, so an icon can sit beside the text while a row of actions sits underneath. Its stacked
height is exactly three of its inline heights, which falls out of the parts rather than being set.

Groups of either share one value rather than each option holding its own. `Checkbox.Group` takes an
`allValues` list, which is what lets its optional "select all" work out on its own whether it is
checked, unchecked or half — you never compute that. `Radio.Group` owns the selected value and the
arrow keys, and all four of them move between options whichever way the row runs.

Both stay bare: the group's name, its sub-label and its validation message come from a `Field` around
it, the same way they do for an input.

A checkbox and a switch look like the same control twice, and they are not. A checkbox states an
intention that a Save button later commits; a switch *is* the commit, taking effect the moment you
let go. So a form full of settings wants checkboxes and a button, and a settings pane with no button
at the bottom wants switches. Both wrap their label in a real `<label>`, which is what makes the text
a hit target as well as the accessible name.

### Data visualization

Charts are built on [Recharts](https://recharts.org) — the library shadcn/ui uses — and file under
**Data Viz** in Storybook rather than Components. They share one container, one legend, one tooltip
and one categorical palette.

| Chart | What it shows |
|---|---|
| **Chart** | The chrome the others sit in, drawing nothing itself: `ChartContainer`, `ChartLegend` (horizontal, vertical, stepped, gradient), `ChartTooltip` and `ChartSwatch`, plus the categorical palette, the marker shapes and the axis rules |
| **LineSeries** | Change over time, for up to 12 series; curve or linear × points on/off, with gridline count, a horizontal, vertical or absent legend, and an x-axis preset inferred from the data unless you name one |
| **AreaSeries** | A magnitude over time, as a filled shape; curve or linear × solid or gradient fill — a solid area is opaque, so the surface-colored edge along its top is what separates one from the one behind it |
| **VerticalBar** | A magnitude per category; grouped or stacked × total label on/off, with an optional accessibility overlay. Figma's three bar types are the one `stacked` boolean |
| **HorizontalBar** | The same chart on its side, for categories whose names need the room: every row is labeled, the value axis carries the gridlines, and the height follows the row count unless you set it |
| **Spark** | A shape at the size of a word; line, bar or area. The one chart that is not a `ChartContainer`, and the type makes you choose: either a `label` or an explicit `decorative` |
| **Donut** | Parts of one whole, with a free-form center slot; hovering a slice raises a halo around it rather than resizing it |
| **Gauge** | The same parts-of-a-whole folded into a half circle — Donut's data shape, slice separator and halo, but the fold turns the hole into a shelf, so the radius has to be computed |
| **Radar** | Several series across the same handful of dimensions; scale labels on/off. The areas are translucent because with every series overlapping, no paint order can work |
| **HeatMap** | How much, across two dimensions at once; 3 mono scales (a, b, c) of 10 steps × a start/end legend or none, over a derived or pinned min/max. A CSS grid, not a chart |
| **TreeMap** | Parts of a whole, past the point a donut can carry them; values on/off — the only chart whose marks hold their own text |
| **Metric** | A labeled number and what it did; optional trend, and a slot for a `Spark` |
| **MetricCard** | The same metric on a `Card` |
| **MetricGrid** | The row those cards sit in; 2–6 columns from `md` up, two on a phone, × default/tight gutter |
| **TrendBadge** | The delta as a `Badge` — up, down or flat arrow, colored by whether that direction is the good one, so a fall in churn reads green |

```tsx
import { LineSeries, MetricCard, MetricGrid, Spark } from './src'

<LineSeries
  label="Followers by network, last 30 days"
  data={rows}
  xKey="date"
  series={[{ key: 'instagram', label: 'Instagram' }, { key: 'x', label: 'X' }]}
  interactiveLegend
/>

<MetricGrid columns={4}>
  <MetricCard
    label="Total followers"
    value="128,412"
    trend={6.1}
    spark={<Spark data={rows} dataKey="followers" decorative />}
  />
</MetricGrid>
```

Every chart takes a `label`, because an SVG full of shapes says nothing on its own. `Spark` is the
one that lets you out of it, and only by saying `decorative` out loud — an unlabeled `role="img"` is
the case an audit flags and a reader gets nothing from, so the types make you pick.

Three rules the charts hold to, each of which is easier to keep than to restore:

- **The categorical order is fixed, and never cycled by rank.** Past twelve series the scale returns
  the placeholder gray rather than wrapping, because two visible series sharing a color is worse
  than admitting the scale ran out. Color is assigned over the full series list rather than the
  visible one, which is what makes the interactive legend safe: switching a series off cannot
  repaint the ones left.
- **Text never wears the series color.** Identity comes from the swatch beside it. Three of the
  twelve hues are illegible as text on the light canvas, and coloring text also removes the channel
  a reader with low color vision was relying on.
- **Charts do not animate.** Recharts animates in JavaScript against its own constants — a second
  source of truth that Figma cannot reach — so `isAnimationActive={false}` throughout, and any
  motion that is wanted comes back as CSS on the motion tokens.

Color reaches a chart as `stroke="var(--data-viz-categorical-01)"` rather than as a class, because
SVG attributes take values. That is also why there is no counterpart to shadcn's `ChartStyle`, which
injects a `<style>` block per chart to map a variable onto a hex: `--data-viz-*` are semantic tokens
with a `.dark` block already, so a mark painted with one follows the theme with no injected CSS, no
second palette and no `dark:` variant.

Still to build: List Item, Indicator, Chart Legend Buttons.

## Project structure

```
├─ tokens/                  # Figma exports — the input to generate.py
│  ├─ primitives.json  semantic.json  dimensions.json
│  └─ motion.json           # hand-seeded until Figma has motion variables
├─ generate.py              # tokens/*.json -> src/styles/theme.css
├─ registry.json            # GENERATED by scripts/build-registry.ts — the shadcn registry
├─ .storybook/              # loads theme.css, adds the light/dark toolbar switch
└─ src/
   ├─ styles/theme.css      # GENERATED — do not hand-edit
   ├─ lib/cn.ts             # class-name merge helper
   ├─ components/           # one folder per component: .tsx, .stories.tsx, index.ts
   ├─ index.ts              # library barrel export
   └─ main.tsx  App.tsx     # token playground
```

## License

[MIT](LICENSE) © Nathan Sanders
