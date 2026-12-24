# Yet Another Design System

A production design system built by a **product designer who does not write code**. Treat the human
as an expert on design-system concepts (tokens, variants, semantics, a11y) but assume they will not
hand-edit code — explain choices in plain language, and keep the setup runnable with simple commands.

## Goal

Ship a themeable React component library whose look is driven entirely by design tokens exported from
Figma, so the code matches Figma and both stay in sync.

## Stack

- **React 19 + TypeScript**, built with **Vite**
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — theme lives in CSS, not `tailwind.config.js`
- **Base UI** — headless, accessible primitives. Package is **`@base-ui/react`** (v1+; it was renamed
  from `@base-ui-components/react`, so ignore older docs that use the old name). Import e.g.
  `import { Dialog } from '@base-ui/react'` or subpath `'@base-ui/react/dialog'`. Components use the
  compound pattern (a `Root` orchestrates state; child parts consume context).
- **Storybook** for previewing/testing each component in isolation
- **`tailwind-variants`** maps Figma variants → class sets; `src/lib/cn.ts` (clsx + tailwind-merge)
  lets a caller override a component's defaults
- **`lucide-react`** for icons, wrapped by the `Icon` component
- Fonts: **Inter** (sans), **Geist Mono** (mono), self-hosted via `@fontsource`
- **Recharts** for data visualization — the library shadcn/ui uses. Charts are SVG, and color
  reaches them as `stroke="var(--data-viz-categorical-01)"` rather than as a class, because SVG
  attributes take values

## Commands

```bash
npm run dev          # token playground (localhost:5173)
npm run storybook    # component library (localhost:6006)
npm run apps:dev     # mock apps built on the library (localhost:5174)
npm run site:dev     # the doc site, yet-ds.com (localhost:5175)
npm run build        # tsc -b && vite build
npm run typecheck    # tsc -b alone: the type-check without the build
npm run lint         # oxlint, then the token checks (about 3s, no browser)
npm test             # every story, in real Chromium, with axe
python3 generate.py  # rebuild src/styles/theme.css from tokens/*.json
npm run component-index  # rebuild docs/component-index.md and the story comments the Storybook MCP serves
```

**While working on one component, run only its stories**:
`npx vitest --run --project storybook src/components/<Name>` takes seconds, where `npm test` takes
minutes. `npx vitest --run --project tokens` runs the node tests (tokens, contrast, the generated
files) without a browser. Run the whole of `npm test` before the PR. In a git worktree, run `npm ci`
first: a symlinked `node_modules` breaks the browser project (see `docs/verifying.md`).

`lint`, `build` and `test` run on every pull request and on `main`
(`.github/workflows/ci.yml`). **`npm run build` is the load-bearing one**, because
it is the only step that type-checks: Vite strips types without looking at them,
so Storybook and the story suite both pass happily on code `tsc` rejects. That is
exactly how a type error reached `main` once — every story green, `npm run build`
red — and it is the reason the check exists. `npm run typecheck` runs the same `tsc -b` without the
build, for checking types mid-change.

## Skills for the work that repeats

`.claude/skills/` holds the four workflows this repo keeps doing, in order, with every place the
work has to be registered. Type the name as a slash command (`/new-component`) or just describe the
task; Claude Code picks the skill from its description.

- **`new-component`**: a component from its Figma set, through stories, record, index and registry.
- **`library-change`**: a fix or addition to an existing component, or an open FINDINGS entry.
- **`app-screen`**: a mock-app screen from its Figma frames, logging library gaps in FINDINGS.md.
- **`token-refresh`**: a Figma variable change, from `tokens/*.json` to every file that names it.

They point into the records rather than repeat them, so a rule changes in one place.

A fifth skill, **`yads-design`**, is for anyone using YADS: how to compose a screen that has no
mockup. It is published, as the registry item `@yads/design-skill` and at
`https://yet-ds.com/skills/yads-design/SKILL.md`, so it has to stand alone: no Figma ids, no paths
into this repo, only links to the live site. After adding or removing one of its files, run
`npm run registry`. In `apps/`, a Figma frame outranks it.

`.claude/settings.json` pre-approves the commands that only read or rebuild the repo: lint,
typecheck, build, the tests, the generators, prettier, and reading a PR. Anything that installs,
pushes or merges still asks. Personal additions go in `.claude/settings.local.json`, which git
ignores.

## Mock apps

`apps/` holds real, routed products built only from the library — Yet Social first — to show
its range and to stress-test it. They import from `src/` directly (as `yet-another-design-system`,
an alias for `src/index.ts`; never use that name inside `src/`), deploy beside Storybook at
`/apps/`, and log what they find about the library in each app's `FINDINGS.md`. **Read
`apps/CLAUDE.md` before working there**; the short version is that library fixes go in their own
PR, never inside an app PR.

## Doc site

`site/` is the documentation site served at https://yet-ds.com, built from the library and the
Figma page `↪ Doc site`. Storybook and the apps deploy beside it at `/storybook/` and `/apps/`.
**Read `site/CLAUDE.md` before working there.**

## Where the rest of the record lives

This file holds the rules every session needs. The rest loads only when it is relevant: Claude Code
reads a folder's `CLAUDE.md` when you work on a file inside it.

| File | What it holds | Loads when you work in |
|---|---|---|
| `src/styles/CLAUDE.md` | every token tier in full — neutral, navigation, primary, radius, OKLCH, motion — and how `generate.py` builds `theme.css` | `src/styles/`, `tokens/` |
| `src/components/CLAUDE.md` | the index of every built component, the focus ring, the patterns that recur across components, the data-viz rules | `src/components/` |
| `src/components/<X>/CLAUDE.md` | one component's decision record and its Best practices | that component's folder |
| `src/foundations/CLAUDE.md` | the Foundations pages in Storybook | `src/foundations/` |
| `apps/CLAUDE.md` | the mock apps | `apps/` |
| `site/CLAUDE.md` | the doc site at yet-ds.com | `site/` |
| `docs/component-index.md` | generated: every component, what it is for, its import path and its Don'ts | `apps/`, imported by `apps/CLAUDE.md` |
| `docs/figma.md` | the Plugin API and file traps for `use_figma` | never on its own; read it before writing a `use_figma` script |
| `docs/verifying.md` | which browser to check a change in, and how each one lies | never on its own; read it before measuring in the Browser pane or Playwright |
| `docs/build-history.md` | how the roadmap was worked through, and the lessons each build set | never on its own; read it when choosing what to build next |

**Read `src/components/CLAUDE.md` before composing library components from `apps/`.** The
component index loads there, but this file does not, and the patterns in it are about using
components as much as building them.
**Read `src/styles/CLAUDE.md` before running `generate.py`**, which sits at the repo root.

## Design tokens

`src/styles/theme.css` is **generated — never hand-edit it.** Structure:

- `@theme { --color-* … }` — the **primitive** palette → utilities like `bg-blue-500`. Also static
  dimensions: `--spacing: 0.25rem`, `--radius-*`, `--text-*` (+ `--text-*--line-height`, and `--text-*--letter-spacing` from `3xl` up), `--blur-*`,
  `--shadow-*`, `--inset-shadow-*`, `--font-sans/-mono`, `--font-weight-*`.
- `:root { --neutral-50 … --neutral-950 }` plus one `:root[data-neutral="…"], [data-neutral="…"]`
  block per ramp — the **neutral tier**, see below.
- `:root, [data-neutral] { --surface-canvas … }` and `.dark, .dark [data-neutral] { … }` — the
  **semantic** tokens (role-based, theme-aware), declared again wherever a ramp is.
- `:root { --shape-button … }` plus one `:root[data-radius="…"], [data-radius="…"]` block per
  mode — the **radius roles**, see below.
- `:root { --primary-background-light … }` plus one `[data-primary-theme="…"]` block per mode, and
  the semantic tokens that resolve through it declared again — the **primary theme**, see below.
- `@theme inline { --color-surface-canvas: var(--surface-canvas) … }` — exposes semantic tokens as
  color utilities.
- A trailing `:root` for reference-only values: `--border-width-*`, `--opacity-*`,
  `--icon-stroke-weight`.

### The golden rule for components

**Style components with semantic-token utilities, never raw primitives or hex.** Use classes like
`bg-surface-background-primary`, `text-content-primary`, `border-surface-border`,
`bg-action-primary-background`, `text-action-primary-foreground`, `hover:bg-action-primary-background-hover`,
`shadow-low`, `rounded-button`. Primitive utilities (`bg-blue-500`) exist but are for defining semantics,
not for use inside components.

**`npm run lint` enforces it** through `src/styles/golden-rule.test.ts`, across `src` and `apps`.
It fails on a primitive utility (`bg-stone-100`, `text-white`), a primitive read as a variable
(`var(--color-blue-500)`), the neutral tier read directly (`var(--neutral-800)`), a raw color
(`#1877F2`, `bg-[#…]`, `oklch(…)`), a `dark:` color variant, and a font weight the theme does not
define (`font-medium` — see Text's record). Each failure prints the file, the line and what to write
instead. It parses with the TypeScript compiler and checks only string literals, so a comment that
*names* a primitive is fine, and so is a string rendered as a JSX child (a code sample on a docs
page) or handed to `expect()` (a computed style a story asserts). **Do not work around a hit**;
an exception is an entry in its `EXEMPT` list with the reason beside it, and `src/foundations/` is
the only one so far.

### Dark mode

Toggled by `class="dark"` on `<html>`. Because color lives in the semantic layer, **do not write
`dark:` variants for color** — the token swaps itself. A theme toggle just adds/removes that class.

### The tiers, in brief

Each is a swappable collection with one attribute as its switch, and each has a full section in
`src/styles/CLAUDE.md`.

- **Neutral** — `<html data-neutral="taupe">` picks one of nine neutral ramps: **Stone** (default),
  Taupe, Mauve, Mist, Olive, Slate, Gray, Zinc, Neutral. It moves every surface, border, text color,
  action, input, focus ring, shadow and neutral badge in both themes at once, because no semantic
  token names a ramp and no component reads a primitive. **`--neutral-800` is the tier;
  `--color-neutral-800` is Tailwind's Neutral ramp.** The `--color-` prefix marks a primitive
  everywhere. Contrast is not automatic across ramps: `npm test` runs axe at the default ramp only.
  **It works on a section too**, like `data-primary-theme` and `data-radius`, as a Figma frame can
  set its own mode: the doc site's Home shows blocks in different themes side by side.
- **Navigation** — `data-nav-theme="blue-inverse"`, 37 modes, **Canvas** the default
  (`NAV_MODES[0]`, which Storybook's `initialGlobals` has to name too). Not theme-aware on purpose:
  only Canvas follows `.dark`. `nav-contrast.test.ts` holds every mode; a mode from the Figma export
  that fails is fixed in Figma, not in `generate.py`.
- **Primary** — `data-primary-theme="blue"` on `<html>` or on a section, 36 modes. It is the color
  of the primary Button and of every selected control. **Never paint with `--primary-*`.**
  `primary-contrast.test.ts` holds all 36 in both themes.
- **Radius** — `data-radius="soft"` (Default, Soft, Round, Sharp). Eight roles become utilities:
  `rounded-button`, `-input`, `-input-inner`, `-input-checkbox`, `-container-outer`,
  `-container-inner`, `-bubble`, `-bubble-tip`. **Round with a role wherever Figma binds one, and
  with a step only where Figma binds a step**: read the node's binding.
- **Primitives are Tailwind's.** Colors are emitted as `oklch()`, and a primitive changed in Figma
  is ignored. A color that isn't a Tailwind value belongs in the semantic layer.
- **Motion is tokens, not a library**: nine durations (`duration-fast`, `-medium`, `-slow`, each
  with `-min` and `-max`) and `ease-standard`. Check what the platform or the headless primitive
  already does before reaching for JavaScript; `@dnd-kit` is the one library that cleared that bar.
  Reduced motion is clamped globally, but `scroll-behavior` escapes the clamp, so anything that
  scrolls programmatically owes `motion-reduce:scroll-auto`.

### Focus

One ring for the whole library, from `src/lib/focus.ts`: `focusRing` on the focused element,
`focusRingUnhovered` in lists whose rows take focus because you pointed at them,
`focusRingWithin` on a card around a control, `focusRingFromParent` for TreeList's one case, and
`focusRingOnPlot` for a chart's Recharts `<svg>`, set from `ChartContainer`.
**Never write focus classes by hand**, and keep one ring at a time, on the thing that has focus.
The full rules are in `src/components/CLAUDE.md`.

### Refreshing tokens

Figma → `tokens/*.json` → `python3 generate.py` → `src/styles/theme.css`. Never hand-edit the
generated file. `generate.py` refuses to write an invalid custom property name, and
`tokens.test.ts` fails on a utility naming a token that does not exist. **When a token is renamed,
grep the whole of `src` for the old name, and do not pipe that grep through `head`**: `theme.css`
fills the output before a component does. The full process is in `src/styles/CLAUDE.md`.

**Not to be confused with the `Token` component.** `tokens/` is the Figma export;
`src/components/Token/` is the pill that shows one chosen value.

## Figma is the source of truth

- File key: `8bRBn0lf6TfPyFWR2XttDP` (Yet Another Design System)
- **Read `docs/figma.md` before writing a `use_figma` script.** It holds the Plugin API and file
  traps: the ones that render plausibly or fail silently.
- **Trap:** calling `get_metadata` with no `nodeId` lists only the 📓 Cover page, making the file look
  empty. It is not — components live under high-numbered node ids (`400020xx:xxxxx`). **List the
  pages yourself** rather than asking for a link: one `use_figma` call,
  `return figma.root.children.map(p => ({ id: p.id, name: p.name }))`, returns every page without
  loading them. Ask for a link only when that list is ambiguous.
- **Before "make Figma match the code", or the reverse, read both sides** and move whichever is
  behind; say so in one line if it is not the direction asked for. The same goes for a record's
  "owed to Figma" list: check each item against the file before drawing it, and re-read a node at
  build time rather than building from an earlier read or your own earlier proposal.
- `search_design_system` also surfaces look-alike components from the Sprout Social org libraries
  ("Seeds Components", "Seeds Foundations"). Those are a different, read-only source — use this file.
- Code Connect (`get_context_for_code_connect`) requires a Dev/Full seat on an Org plan and is **not**
  available here. Read variants with `get_metadata` + `get_variable_defs` instead.
- Icon instances inside components are hidden by default, and hidden nodes report unreliable
  geometry — trust `get_variable_defs` over measured sizes.
- **`get_variable_defs` on a parent silently omits the variables of hidden children.** It does not
  report them as unset; it does not mention them at all — so a hidden slot reads exactly like a slot
  with no token bound. `Menu Item`'s `Slot Items` is hidden by default, and querying the variant
  returned no surface fill whatsoever, which looked like the Kbd inside it had been left on the old
  token. It had not. **Query the hidden node by its own id** (`40004278:7482` for the Action slot's
  Kbd, `40004278:7706` for Danger) and the bindings are all there. The general rule: an absent token
  in a parent's output is not evidence of anything until you have checked whether the node that
  would carry it is visible.
- **An instance inherits its main component's bindings**, so retokenizing a component updates every
  instance without touching them. Worth remembering before raising "the instances still point at the
  old token" — check one by id first.
- Colors come back as `{r,g,b,a}` 0–1 floats — convert to hex.
- **Three authoring limits found building the Dialog page, all of which shape what a component can
  be in this file — and the first has since lifted.** There was no `figma.createSlot` — reading the
  property *threw* — so a slot could only be made by hand in the UI. As of 2026-09-17 the API has
  `ComponentNode.createSlot()` and a `SLOT` component-property type: `set.addComponentProperty(name,
  'SLOT', '', { slotSettings })` on the set, then `frame.componentPropertyReferences = { slotContentId:
  key }` on the frame in each variant turns an existing frame into a slot (App Shell's `Content` was
  made that way). The binding **renames the layer to the property's name**, so read it back by type,
  not by the old name. `detachInstance()` still turns a `SLOT` into a plain `FRAME`. `componentPropertyReferences` accepts only `characters`, `visible`
  and `mainComponent`, so a **nested instance's** property (a Button's `Label Text` inside a
  component) cannot be bound to an outer property — add one anyway and you get a control wired to
  nothing. And `page.clone()` turns the page's `COMPONENT` into an `INSTANCE` of the original, which
  is convenient for copying a Docs template and useless for copying a component.
- **`instance.componentProperties` is read-only.** The setter is `instance.setProperties({...})`.
- **The Best Practices block on a component's Docs page reads "Usage rule." on every page**,
  Popover's included. An unfilled one is the template's normal state, not evidence that a particular
  component was left behind.

## Components

Every component's full decision record lives in a `CLAUDE.md` in its own folder, and loads
automatically when you work on files there. **Read it before changing a component**: most of what
looks like a free choice in the code was settled once, against the Figma file, for a reason that is
written down. Every record ends in a `## Best practices` section mirroring the Best practices block
on that component's Figma Docs page. **The two copies are one text**: change a rule in one and
change the other in the same sitting, and check each rule against the code before mirroring it.

The index of every built component, with a line on what it is for, is the table in
`src/components/CLAUDE.md`. `docs/component-index.md` is generated from that table and each record's
Don'ts by `npm run component-index`, and `src/component-index.test.ts` fails when it is stale. **So a
new component needs a table row, and a changed Best practices section needs the index rebuilt.**

The same command writes the `/** */` block above `const meta` in every story file: the row as the
`@summary`, then where to import it from and the whole Best practices section. That block is what the
Storybook MCP (`list-all-documentation`, `get-documentation`) tells an agent about a component, and
`src/story-docs.test.ts` fails when it is stale. Never write that block by hand; a comment for people
reading the story goes above it as `/* */`.

### Which form control

The deciding question is **whether the value has to come from a known set**, not how it looks.

- **No** — free text, nothing to pick from: **Input**. A name, an email, a URL. More than one
  line of it — a description, a comment, a message: **TextArea**. A file from the person's device:
  **FileInput**.
- **No, but suggestions help** — still free text, and a value that is not on the list is still
  allowed: **Autocomplete**. A search box that remembers recent searches.
- **Yes** — then it is only a question of how many, and whether you need to type to find one:
  - few enough to show all at once: **Radio** (with room to explain each), **Radio.Card** (when
    each option is a thing to look at — a chart, a template) or **SegmentedControl** (a compact
    strip beside a Button)
  - too many to show, few enough to scroll: **Select**
  - too many to scroll: **Combobox** — typing filters, but the value must come from the list.

**Autocomplete and Combobox look identical and differ on exactly one thing:** whether off-list input
is allowed. That is the distinction to keep hold of, and Base UI puts it in the API rather than in a
prop — Autocomplete's `value` is the input *string*, and a row has no `selected` state at all. Both
are built.

Orthogonal to all of it: **Checkbox** for an intention a Save button later commits, **Switch** for a
setting that takes effect the moment you let go, **Slider** for an approximate number.

### Patterns, one line each

Each was settled in one component and then held everywhere. The full reasoning for each is in
`src/components/CLAUDE.md`.

- **A menu's rows always go in a `Menu.Group`**, even two rows with no heading. `groups.test.ts`
  enforces it across `src` and `apps`.
- **Derive a variant instead of adding a prop** where the value already says it (icon-only Button,
  Slider's `range`, the current breadcrumb). A prop that can contradict the children will.
- **Share what Base UI shares.** When a subpath re-exports the same component object, re-attach it
  rather than copy it, and ask the question per part, not per component.
- **A copy earns a shared module when the fourth one appears**, and not before.
- **When a second control writes a primitive's state, the component holds that state**, and builds
  Base UI's event details with its own `createChangeEventDetails`.
- **A portalled popup needs a `z-index`** from `src/lib/layers.ts` (`overlayLayer`, on the
  Positioner).
- **Figma's `overflow-clip` is not ported**: here the focus ring paints outside the component.
- **Controls grow as you touch them** (Switch's knob, Slider's handle).
- **Field owns the label, unless the label is a hit target** (Checkbox, Radio, Switch). Whether it
  is a real `<label>` is a separate question, answered by Field's `nativeLabel`.
- **Code may go first, but the file must catch up**, and catching up can mean the file deleting
  something.
- **A prop named after a DOM attribute has to give way**, by `Omit` or a rename. Watch `slot`,
  `title`, `style`, `color` and `content`.
- **The default size is the first option, everywhere.** Smaller or larger needs a measured reason
  from the Figma node, not a preference.
- **Derive what the element itself knows; declare what only its ancestors know.** A ring that hides
  in its background takes a `surface` prop; a wrapper that can't read its child's size takes
  `layout="fill" | "hug"`.
- **Charts** use Recharts with `isAnimationActive={false}`, paint with `var(--data-viz-*)`, keep
  the categorical order fixed, and never color text with a series color. An underscored Figma
  component on the Data Viz page is usually a drawing mechanism, not an API.

## Still to build

Foundational and static first:

1. **List Item** — variants/states; native, styled.
2. Then: Indicator, Chart Legend Buttons.

How the rest of the roadmap was worked through, and why so many components were built off this
list, is in `docs/build-history.md`.

## Working style

- Propose a short plan and get a yes before scaffolding or installing.
- Keep commits/steps small and explain them in plain language.
- Don't hardcode colors, spacing, radii, or shadows — always tokens.
- Verify by measuring (computed styles, screenshots) rather than assuming. **Read
  `docs/verifying.md` first**: the Browser pane makes correct work look broken in several ways.
- **American spelling** in code, comments and records: color, behavior, gray, center, -ize. It
  matches CSS's `color` and the rest of the record.
- **Format only the files you edited**, with `npx prettier --write <files>`; `.prettierrc` holds the
  house style (single quotes, no semicolons, width 100, trailing commas). Some files on `main` have
  drifted from it, so formatting a whole folder makes an unrelated diff.
