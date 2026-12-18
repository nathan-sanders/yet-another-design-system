# The token layer

The full record of `theme.css`, how `generate.py` builds it from `tokens/*.json`, and why each
swappable tier is shaped the way it is. The root `CLAUDE.md` has the rules every change needs (the
golden rule, dark mode, the structure of the file); this is the history and the reasoning behind
them, loaded when you work in `src/styles/` or `tokens/`. **Read it before running `generate.py`,
editing `tokens/*.json`, or touching a tier.**

## The neutral is swappable

Nine ramps are neutrals — **Stone** (default), Taupe, Mauve, Mist, Olive, Slate, Gray, Zinc,
Neutral. Choosing one is `<html data-neutral="taupe">`, and it moves every surface, border, text
color, action, input, focus ring, shadow and neutral badge in both themes at once.

The seam is an eleven-step alias tier between primitives and semantics. **No semantic token names a
ramp** — `--surface-background-emphasized: var(--neutral-800)`, never `var(--color-stone-800)`. Because no
component reads a primitive either, the semantic layer is a complete choke point and the swap is
total with zero per-component work. That property is worth protecting: a component that reaches for
`bg-stone-200` would be the one thing on the page that does not follow.

Three things that are easy to get wrong:

- **`--neutral-800` ≠ `--color-neutral-800`.** The first is the tier, the second is Tailwind's
  Neutral ramp. `--color-` marks a primitive everywhere in this system, and that prefix is the whole
  distinction. The tier is deliberately **not** in `@theme`: there it would generate `bg-neutral-*`
  and shadow the real scale's utilities.
- **`:root[data-neutral=…]` is (0,2,0)**, so it beats bare `:root` (0,1,0) regardless of source
  order. Both selectors land on the same `<html>` element, so specificity is doing real work here.
- **A ramp on a section needs section 2 again.** `[data-neutral=…]` also matches any element, but
  moving `--neutral-*` there would not move a `--surface-*` already computed on `<html>`, so the
  semantic blocks are `:root, [data-neutral]` and `.dark, .dark[data-neutral], .dark [data-neutral]`.
  `.dark [data-neutral]` is (0,2,0), so a ramp inside a dark page stays dark. Tests that find those
  blocks by regex (`primary-contrast`, `ProgressBar/contrast`) match the lists, and
  `src/foundations/tokens.ts` keys a selector list on its first entry.
- **The ramp is orthogonal to the theme.** It composes with `.dark` instead of multiplying against
  it — the semantic layer already decides which step each theme uses.

**A semantic alias to `@Stone/N` means the tier, not the ramp.** `generate.py` reinterprets it and
emits `var(--neutral-N)`. The rule exists because the tier used to have no counterpart in Figma —
a semantic token could only alias the *primitive* Stone scale.

**Figma grew the collection on 2026-08-31, and the rule still has not retired.** The file now has a
real `Neutral Palette` collection: eleven variables named `50`…`950`, and nine modes — Stone, Taupe,
Mauve, Mist, Olive, Slate, Gray, Zinc, Neutral — in that order, each mode aliasing the matching
Tailwind ramp. That is `NEUTRAL_SCALES` × `NEUTRAL_STEPS` exactly, mirrored at source, and every
neutral in the semantic layer now aliases it instead of Stone.

What blocks the retirement is not the collection, it is the **export encoding**, which nobody has
seen yet. The exporter writes an alias as `@<variable name>`, and these variables are named bare
numbers, so `@Neutral Palette::800` has no obvious spelling: `@800` carries no ramp at all, and
`@Neutral/800` collides head-on with Tailwind's Neutral ramp, which `Data Viz` really does use.
**One real re-export settles it** — until then `NEUTRAL_ROLE = "Stone"` is still the correct reading
of the JSON on disk, and that was measured, not assumed (see below).

There was a second rule beside it renaming `Decorative/Stone` to `Decorative/Neutral`, written into
the generator rather than the JSON so a re-export could not undo it. Figma has since renamed it at
source and the rule is gone — the regenerated `theme.css` came out byte-identical, which is what a
clean retirement looks like.

The generator also re-points the **alpha variants**. Ten of the raw hex values in the semantic layer
are the neutral at some alpha — ghost backgrounds, both overlays, both shadows. Left as `oklch()`
literals they freeze at Stone and stay stone-tinted on every other ramp, which is exactly what makes
a swap look half-applied. They are matched by RGB against the default ramp and emitted as
`color-mix(in oklab, var(--neutral-800) 10%, transparent)`; the run prints every one it re-points.
`#ffffff99` and `#00000080` do not match and stay literal, which is right — white and black are not
neutrals in the swappable sense. The Data Viz accessibility border used to sit in that list too; on
2026-08-27 Figma moved it from `#162020`/`#f3f4f4` to `#1b1816`/`#f5f5f5`, which *are* the neutral at
some alpha, so it now re-points onto `--neutral-900`/`--neutral-100` and follows the ramp like the
rest. The old value carried a faint teal cast (`oklch(23.4% 0.0143 196.218)`) that froze on every ramp.

**That RGB matching is now a confirmed guess rather than a live one.** The same 2026-08-31 change
also declares the alpha in Figma: those twelve values are no longer flat hex but a
`VARIABLE_EXPRESSION` with `expressionFunction: "COMPOSE_COLOR"` and two arguments — a color alias
and an opacity alias, the second pointing at the `opacity/opacity-N` FLOAT variables in the `Design
Tokens` collection. So Figma now states the pair the generator was inferring, and states it the same
way: `Surface/Inner Shadow` light is `Neutral Palette::800 × opacity-10`, which is precisely the
`color-mix(… var(--neutral-800) 10% …)` already being emitted. White and black stay white and black
there too (`Surface/Drop Shadow` dark is `Black × opacity-50`), so the "do not match, stay literal"
branch is right for the same reason it always was.

**The whole thing was checked by diff, not by eye.** Reading all 181 Semantic Theme variables with
both modes resolved and comparing against `tokens/semantic.json` gave 180 names identical, no
additions, no removals, and only **two** value differences — both applied here:

- `Data Viz/Utility/Accessibility Overlay` went from 56% to 55% in both themes — the 8-bit `8f`
  became a round `opacity-55`, which is the same value written honestly.
- `Action/Ghost/Border Hover` **dark** went from 10% to 0%. That one was a slip while rebuilding the
  token, not a decision: Nathan confirmed the value is **10%, in both modes**. So light moved 0% →
  10% as well, and the ghost button now gains a faint hover border in light mode that it never had.
  It sits 10%-over-10% on `Action/Ghost/Background Hover`, so it reads as a denser edge rather than a
  distinct ring, which is the intent.

  Figma has caught up — the token reads `opacity/opacity-10` in both modes. It had to be fixed by
  hand: **the Plugin API cannot write the new composed values.** `setValueForMode` answers
  `Composed color variable values are not supported`, so `use_figma` can read a `COMPOSE_COLOR`
  expression but never author one, and any change to one of these twelve tokens is a manual edit in
  the Figma UI. Do not route around that by writing a flat `#rrggbbaa` back: it would regress the
  token from a ramp-following alias to a hex frozen at Stone, which is the exact bug the collection
  was created to fix.

Both sides agree as of 2026-08-31, and that is a measurement too: FNV-1a fingerprints of
`name|light|dark`, folded per top-level group in the export's own encoding, match across all eight
groups and over all 180 tokens (`020c3225`). That is the cheap form of the diff — two short outputs
instead of two full dumps — and it is the one to reach for when checking whether Figma and
`tokens/*.json` have drifted. Give the value encoder a **loud failure** for an unrecognized shape
(return null and collect the nulls), or a `COMPOSE_COLOR` stringifies to `"[object Object]"` and the
dump looks clean while hiding twelve tokens.

The 181st variable was **`Status`, a BOOLEAN sitting in a color collection** with the value `false`
in both modes — it would have made `generate.py` emit a broken `--status: False;` line. It was
**deleted on 2026-08-31 at Nathan's instruction**, which left `Semantic Theme` at 180 variables, all
`COLOR`. It is 199 now: CodeBlock added the nineteen `Syntax/*` tokens.

**It was not a stray, and it is worth knowing why the first read said it was.** `Status` was doing
real work: bound to `visible` on a `Status` instance inside the `Start Slot Items` slot of all six
`Nav Item` variants (`Type=Primary|Secondary` × `State=Default|Hover|Selected`), so one switch
flipped the status indicator across the whole set. A BOOLEAN in a color collection *looks* like a
mis-click, and it was not — **check the bindings before calling a variable unused.** The six
instances were unbound first and pinned to their resolved value (`visible: false`), so nothing was
left dangling and no other binding on them was touched.

To restore the switch: create a BOOLEAN variable in a single-mode collection (not `Semantic Theme`,
which would put the export problem straight back) and rebind `visible` on

```
40004485:27348  Type=Secondary, State=Default    40004485:27351  Type=Primary,   State=Hover
40004485:27349  Type=Primary,   State=Selected   40004485:27352  Type=Secondary, State=Hover
40004485:27350  Type=Secondary, State=Selected   40004485:27353  Type=Primary,   State=Default
```

**A removed variable still resolves by id.** `getVariableByIdAsync` kept returning
`{id, name: "Status"}` after `remove()`, in a later script run, with the variable gone from the
collection. So "does the id still resolve" is not a deletion test — check
`collection.variableIds.indexOf(id)`, or look the name up through the collection.

## The navigation theme tier

A second swappable collection alongside the neutral one: **`Navigation Theme`**, seven variables
(`Background`, `Nav Content/Primary`, `Nav Content/Subtle`, `Nav Item/Background Hover`,
`Nav Item/Border Hover`, `Nav Item/Background Selected`, `Nav Item/Border Selected`) across
**thirty-seven modes** — Canvas, Neutral and Neutral Inverse, and a light/inverse pair for each of
the seventeen chromatic Tailwind ramps. **Canvas is the default**, in Figma and here, as of
2026-11-24; it was Neutral Inverse before that, so an app that wrote no attribute and wants the dark
bar back now writes `data-nav-theme="neutral-inverse"`. The default is `NAV_MODES[0]`, which is
Figma's first mode, and Storybook's `initialGlobals` has to name the same one.

It is in code as of 2026-09-01: `tokens/navigation.json`, section 1c of `generate.py`, section 2b of
`theme.css`, and `NavItem` / `SideNav` / `TopNav` consuming it. The switch is one attribute,
`<html data-nav-theme="blue-inverse">`, exactly like the neutral tier's.

**Nine of those modes are Figma's and twenty-eight are not, and the split is a hard limit rather
than a preference.** A Figma variable collection holds a bounded number of modes and this one is
full. **The bound is the account, not Figma itself**: the file is on the Professional plan, which
caps the modes per collection (Primary Theme sits at its ten). A plan with a higher cap could hold
every ramp in Figma, and the derived ones could move into the export. So Blue, Purple, Pink, the two neutrals and Canvas come from the export, and the other
fourteen ramps are derived in `generate.py` from Blue's own steps. `tokens/navigation.json` stays
what it says it is — the export, and nothing else — because a re-export overwrites that file
wholesale and anything hand-added to it would go with it. **Adding a ramp is one word in
`NAV_CODE_RAMPS`**, and retuning Blue in Figma retunes all twenty-eight on the next run.

Three things about it are worth knowing before building anything else on it:

- **It is not theme-aware, on purpose.** All but one mode is absolute — `Neutral` is a white
  nav in dark mode too. Only `Canvas` aliases back into `Semantic Theme`, so only that one follows
  `.dark`. That is the opposite of how the neutral tier composes, and it is the design. Measured both
  ways once the tier existed: `--nav-content-primary` moves between light and dark on `Canvas` and
  holds everywhere else.
- **Blue's recipe does not generalize, and that was measured the hard way.** Every derived mode is
  Blue's steps with the ramp name swapped — except `Nav Content/Subtle` in the light variant, which
  is step **700** rather than Blue's 600. Those are the 12px `SideNav` group headers on a step-50
  background, so they owe 4.5:1, and blue clears it at 600 only because blue is unusually dark
  there (4.82:1). Thirteen of the seventeen ramps do not: yellow is 2.83:1, amber 3.08, teal 3.51.
  **The generalization was checked by measurement and it failed** — the recipe is a starting point,
  not a law, and `src/styles/nav-contrast.test.ts` now holds every mode to the threshold rather
  than trusting a sweep.
- **`Canvas` was `Transparent` until 2026-09-02**, and its `Background` was `Surface/Canvas` at alpha
  0. The look did not change and the mechanism did: matching the canvas exactly is indistinguishable
  from being see-through while nothing is behind it, but `MobileNav`'s sheet paints the same token and
  opens *over* the page, where alpha 0 would have shown the content straight through its rows. A solid
  color equal to the canvas keeps the transparent appearance and gives the sheet something to sit on;
  the name followed, saying what the value is rather than what it looks like. **Treat it as a
  constraint** — an alpha-0 background here breaks the sheet. The `data-nav-theme` attribute value
  changed with it, so an app pinning `transparent` needs the new spelling.
- **The neutral modes go through `Neutral Palette`**, so a nav on `Neutral`/`Neutral Inverse` still
  follows `data-neutral`, while every chromatic mode is pinned to a Tailwind ramp. That falls
  out for free: `Neutral Palette` is the same eleven steps as `--neutral-*`, so an alias into it
  lands on the tier the semantic layer already uses. It is also why the neutral family needs no
  nav themes of its own — those two modes already cover all nine neutral ramps.

**A Figma mode failed contrast once, and the fix went to Figma.** `Pink` shipped on 2026-09-02 with
`Nav Content/Subtle` at `Pink/600` on `Pink/50` — 4.16:1, Blue's shape on a ramp not dark enough at
600 to carry it. It was **fixed at source**: the variable now aliases `Pink/700` (5.39:1), and the
export followed. An override in `generate.py` would have been quicker and would have been the exact
drift this tier exists to prevent; a lowered threshold would have weakened all thirty-seven modes to
excuse one. **That is the shape of the fix when `nav-contrast.test.ts` goes red on a mode from the
export** — the derived ramps are the only ones `NAV_RECIPE_OVERRIDES` gets to speak for.

**The export needs a value encoder that fails loudly, and this is where that was proved.** The first
read of the collection came back with all forty-nine values `null` — not because Figma refused, but
because the script had mapped `modeId` to `id` and then asked for `m.modeId`. A two-branch reader
would have written a file full of `undefined` and looked clean doing it. Two shapes to know:
`valuesByMode` is keyed by the collection's own mode ids, and a composed value's `type` is
`VARIABLE_EXPRESSION`, not `EXPRESSION`.

**The composed-value handler stays, though nothing uses it now.** `Background` in the old
`Transparent` mode was `COMPOSE_COLOR(@Surface/Canvas, 0)`, and `generate.py` grew a general parser
for it that emits `color-mix(in oklab, var(--x) N%, transparent)`. The 2026-09-02 rename to `Canvas`
made that the collection's last composed value and removed it, so the parser is currently unexercised
— and it is kept deliberately rather than pruned as dead code. `COMPOSE_COLOR` is a shape any Figma
export can grow again at any time, and without the handler a future one would silently emit
`/* unresolved */`. A parser for a value shape the source can produce is not dead; it is a guard.

**Contrast is not automatic.** The ramps differ in lightness at the same step, so a pair that clears
4.5:1 on Stone is not guaranteed to on Olive. `npm test` runs axe on every story but only at the
default ramp, so a non-default ramp wants a manual sweep of `content-subtle` on `surface-canvas`
and the secondary action pair.

**What stays pinned, on purpose.** The four `Data Viz` `@Neutral/*` tokens do not follow the ramp:
a chart benchmark wants a chromaless gray whatever the UI neutral is. They are now the *only*
`@Neutral/*` references left in the semantic layer, which is the invariant to keep — a fifth one
appearing is a Figma slip, not a decision. `Action/Overlay/Foreground` was exactly that: `@Neutral/950`
in dark among an otherwise all-Stone family, caught when the tier was built and fixed in Figma to
`@Black`, which is the symmetric partner of the `@White` it already had in light.

**The categorical series is twelve categories, and per-mode again.** It changed twice in two days,
and the second change reversed the first — worth reading as one story, because the reversal is the
useful part.

On **2026-08-27** all fourteen categories were made *mode-independent*: one alias serving both Light
and Dark. Nathan confirmed that was deliberate. But one value has to sit on both canvases, and that
is a hard ceiling: clearing 3:1 against both `Stone/100` and `Stone/950` confines a color to
relative luminance **0.108–0.271** — in practice only steps 500/600/700 of any hue — and **the best
any single color can manage against both at once is 4.28:1** (at L≈0.175). Nine of the fourteen
cleared 3:1 on only one canvas. A second problem sat underneath: the fourteen used just **ten**
distinct hues, four pairs separated by lightness alone, and inside that narrow band lightness is
gone as a separator (`Pink/500` vs `Pink/700` is 1.64:1).

On **2026-08-28** Nathan resolved both by splitting the modes again and dropping to **twelve**
categories. `Categorical/13` and `/14` were **deleted** — not renamed. All twelve now use a distinct
hue, so nothing depends on lightness to tell two categories apart, and ten of the twelve carry a
different step per mode (`09` Purple/500 and `10` Green/600 happen to land on the same step in both,
which is a coincidence of the ramp, not a return to the old rule).

**The reversal is the thing to remember: per-mode values exist to buy contrast headroom.** Splitting
the modes lifts the 4.28:1 ceiling entirely — `01` is now 6.69:1 on light and 10.77:1 on dark, which
no single-value token could have reached. So if a future change proposes collapsing the series back
to one value per category, that is the cost it is paying, and it has now been tried and reversed
once.

**Three still fall short on the light canvas** and are known: `04` `Yellow/500` at 1.74:1, `03`
`Emerald/500` at 2.25:1, and `10` `Green/600` at 2.95:1 — the last effectively on the line. Yellow
is the structural one; it needs roughly `Yellow/700` to clear 3:1 on `Stone/100`, which is a visibly
different yellow. Nathan is aware and has parked it, so **do not quietly "fix" these** — they are a
known, accepted state, and `Data Viz/Utility/Accessibility Overlay` is the mitigation for a mark that
needs separating from its ground.

The benchmark, alt and placeholder entries are the exception to all of it and still differ per mode
on their own logic, because they are ground, not series.

## The primary theme

A swappable collection like the navigation theme, but it sits **under** the semantic layer rather
than beside it: **`Primary Theme`** (`VariableCollectionId:40006648:117108`), ten variables, and seven
semantic tokens alias it — `Action/Primary/*` (five), `Input/Selected` and `Input/Selected
Foreground`. So it is the color of the primary Button and of every selected control, and no component
had to change to get it. `tokens/primary.json` (the export) → sections 1c and 2a of `theme.css`. The
switch is `data-primary-theme="blue"`; the Storybook toolbar has a **Primary** menu, and **Foundations
→ Semantic Color → Primary Theme** shows every mode at once.

**Thirty-six modes: neutral and the seventeen color ramps, each with an inverse.** Ten are Figma's
(Neutral, Red, Green, Blue, Purple, and their inverses), which is all a collection holds on the Pro
plan — the account type sets that number, not the design. The other thirteen ramps are derived in
`generate.py`, and would move into Figma on a plan with a higher mode cap.

- **Light and dark are in the variable names, not in modes.** `Background - Light`, `Background -
  Dark`: the collection has one mode axis and spends it on the color, and the semantic token's own
  Light/Dark picks the half. So the tier has no `.dark` block and follows the theme anyway.
- **It works on a section, and the inverses are why it has to.** Neutral Inverse is step 100 in light
  — the canvas color — so it only means something on an emphasized surface, beside a page that is on
  the default. A custom property is resolved on the element that *declares* it, so putting
  `--primary-*` on a section would not move an `--action-primary-background` already computed on
  `<html>`; section 2a declares those seven again under `[data-primary-theme]`. The list is found by
  following the aliases, so a token Figma re-points at Primary Theme joins it by itself, and
  `generate.py` refuses a token that reaches it through *another* semantic token.
- **A popup wears the page's theme.** It is portalled to `<body>`, out of the section. That is
  usually right, because the popup paints its own surface.
- **There are two recipes, and the split is contrast.** White on step 600 clears 4.5:1 on eight
  ramps (worst rose, 4.51) and fails on nine (worst yellow, 2.93). Nathan settled it on 2026-11-24:
  the nine take **700 with an 800 hover** (worst yellow, 4.92). Green was the one of the nine in
  Figma, at 3.22:1, and moved at source. So Red is the recipe for the ramps that hold at 600 and
  Green for the ones that do not, both read out of the export: retune either and its family follows.
  Adding a ramp is one word in `PRIMARY_RECIPES` and one in `PRIMARY_CODE_RAMPS`.
- **`primary-contrast.test.ts` holds all thirty-six**, in both themes: the label on its fill at rest
  and hovered, a default's fill on the canvas, a card and a Slider's track, an inverse's fill on
  `surface-background-emphasized`. A Figma mode that goes red is fixed in Figma.
- **Never paint with `--primary-*`.** It is not in `@theme`, so there is no `bg-primary-*`, for the
  neutral tier's reason.
- **Two alias spellings resolve**: `@Primary Theme/Background - Light`, which is what the JSON says,
  and the bare `@Background - Light` a re-export may write.
- **`Input/Selected` moved from step 600 to 800 in light** when Figma aliased it, so a selected
  control and the primary Button are now one color in both themes. Not a slip to restore.
- Figma's 🎨 Token Reference page documents it as `06 · Primary Theme` (`40006653:631`). Its hex and
  step captions are typed text, so a retuned step means retyping them.
- The red themes are close to Destructive, which the primary theme does not move. A red app should
  know its Delete button is the paler of the two.

## The radius roles

A third swappable collection, and the first that is not color: **`Border Radius`**, eight roles
across four modes — **Default**, Soft, Round, Sharp. Each value aliases a step of the
`border-radius/*` scale, which gained **`rounded-2xs`** (2px) for Sharp at the same time.

| Role | Default | Soft | Round | Sharp | What rounds with it |
|---|---|---|---|---|---|
| `button` | md | lg | 2xl | xs | Button, tab, accordion trigger, outline item, calendar day, carousel dot, the Link/Breadcrumbs ring |
| `input` | md | lg | 2xl | xs | every field box, menu/select/combobox rows, tree rows, the labelled control row, Token, OTP slot, SegmentedControl, ProgressBar |
| `input-inner` | sm | md | xl | 2xs | a part inside a field: segments, a Token nested in a Combobox, the resize grip |
| `input-checkbox` | sm | sm | sm | 2xs | the checkbox box, and the check boxes in Menu, Select and Combobox |
| `container-outer` | lg | xl | 2xl | xs | Dialog, Popover, Toast, Banner, ContentBlock, Panel, Drawer, every popup, the nav bars and Nav items |
| `container-inner` | md | lg | xl | 2xs | Card, clickable Card, Radio.Card, sortable item, Tooltip |
| `bubble` | xl | 2xl | 2xl | xs | the chat bubble |
| `bubble-tip` | xs | sm | sm | none | the bubble's tail corner |

`tokens/radius.json` (the export, same shape as `navigation.json`) → section 2c of `generate.py` →
section 2c of `theme.css` → `@theme inline { --radius-button: var(--shape-button) }`, which is what
makes `rounded-button`, `rounded-l-input`, `rounded-br-bubble-tip` and the rest exist. The switch is
`<html data-radius="soft">` (or any element: the roles are declared in the mode's own block and the
utilities read them inline, so a section re-rounds with no section-2-style repeat), and the Storybook toolbar has a **Radius** menu for it. **Foundations →
Shape → Radius Roles** is its page, the radius counterpart of Color → The neutral ramp: a live sample,
the same sample pinned to each of the four modes, and the role-by-mode table. The pinned columns
re-declare the `--shape-*` properties on a wrapper, which works because the roles are custom
properties and inherit — the trick to reach for whenever one page has to show several modes at once.

- **A component rounds with a role wherever Figma binds one, and with a step only where Figma
  does.** Pills (`rounded-full` on Switch, Radio's dial, Avatar, Badge), Kbd, Skeleton, Table, the
  charts and Top Bar's search wash are bound to the scale directly, so they keep a step and do not
  move with the mode. Read the node's binding before choosing; it is the whole decision.
- **Default changes nothing on screen.** Every Default value is the step the code used before the
  roles existed — that was checked per component against the file when the tier landed — so the
  modes are the only thing that can move a corner.
- **tailwind-merge has to be told the names.** It only knows Tailwind's own scale, so
  `rounded-input` and a caller's `rounded-none` were two unrelated classes, both kept, with the
  stylesheet order picking a winner. `src/lib/cn.ts` extends the merge with `RADIUS_ROLES`, and sets
  the same extension on tailwind-variants' shared `defaultConfig`, because `tv()` carries its own
  merger. `tokens.test.ts` holds that list to the generated file and checks both merges, so adding a
  role in Figma fails the suite until the list follows.
- **Two corners take a different role from the one Figma draws, on purpose.** NumberInput's steppers
  sit flush inside the box with only their outer side rounded, where Figma's `_Number Stepper` is an
  inset square on `Input Inner`. Flush, the corner has to match the box's, so they are
  `rounded-l-input` / `rounded-r-input`. And Link keeps its `rounded-[0.4em]`, the proportional ring
  its record explains, rather than a px role.
- Figma's variable was spelled `Container Outter` and was renamed at source to `Container Outer` on
  2026-11-12. A rename keeps every binding.

## Color is OKLCH, and Tailwind owns the primitives

Every color is emitted as `oklch()`. Figma cannot store OKLCH, so its hex values are 8-bit
roundings; nearly all 288 primitives are Tailwind palette colors, so `generate.py` reads
`node_modules/tailwindcss/theme.css` and uses Tailwind's canonical value, falling back to converting
the Figma hex only when there is no counterpart.

**All nine neutral ramps are Tailwind's.** Taupe, Mauve, Mist and Olive used to be custom ramps
converted from the Figma hex, and `generate.py` listed their 44 values under "scale-shaped names
with no Tailwind counterpart" on every run. Tailwind 4.2 added all four, so they now resolve to
Tailwind's own values like every other ramp and the run prints no such list. **That warning is now
a real signal**: a scale-shaped name with no Tailwind counterpart is a misspelling in Figma.

**Consequence:** a primitive changed in Figma is ignored. `generate.py` reports any primitive that
differs from Tailwind by more than hex rounding (>0.05 in OKLab) so the override is visible. A color
that isn't a Tailwind value belongs in the **semantic** layer, which is fully Figma-driven.

## Motion

Motion is a token tier like color or radius, not a library. The scale is **Astryx's**, taken
verbatim: nine durations — `fast`/`medium`/`slow`, each with a `-min` and `-max` — and one easing
curve, `standard` (`cubic-bezier(0.24, 1, 0.4, 1)`).

Tailwind v4 has `--transition-duration-*` and `--ease-*` as theme namespaces, so the tokens arrive as
utilities on their own: **`duration-fast`**, **`ease-standard`**. The names are Astryx's; the prefixes
are Tailwind's. That translation is the same one `generate.py` already does turning Figma's
`border-radius/rounded-md` into `--radius-md`.

`tokens/motion.json` is **hand-seeded** — Figma does not have these variables yet. It uses the same
`[{n, t, v}]` shape as a real export, so once they exist in Figma they arrive through
`dimensions.json` and deleting `motion.json` is the whole migration. In Figma, durations are ordinary
FLOAT variables; the curve is a **STRING** variable, because Figma has no bezier type.

`prefers-reduced-motion: reduce` is honored globally in section 5 of `theme.css`, so no component has
to remember to. It clamps to **1ms rather than 0** on purpose: Base UI decides when a popup may
unmount by asking `element.getAnimations()`, and a zero-length transition can mean no animation is
ever observed — which would leave the popup mounted forever.

**Why no JS animation library.** We looked at `motion` (`motion/react`, formerly Framer Motion) and
turned it down twice over. Base UI's supported path is CSS transitions — `data-starting-style` /
`data-ending-style`, and it holds the element in the DOM until the transition ends; driving a popup
with Motion instead means making *every* overlay controlled, adding `keepMounted`, wrapping in
`AnimatePresence` and calling `actionsRef.current.unmount()` from `onAnimationComplete`. And its
durations and easings would live in JS objects — a second source of truth that Figma cannot reach,
which is the one thing this system exists to avoid.

**When a library would earn its place:** layout animation (FLIP), drag, and spring-based gestures —
none of which CSS does. **Two candidates were checked and fell; the third, drag, cleared the bar on
2026-09-17 and is `@dnd-kit`.** See `DragAndDrop/CLAUDE.md` for the full record; the short version
is that a drag is a *gesture*, not an animation. The platform check was done first: HTML5 drag and
drop exists, and has no keyboard path, no touch on half the devices that matter, and a drag image
the token layer cannot style — which is also why the Figma Make prototype the request came with,
built on react-dnd's HTML5 backend, was read for its interaction model and not ported. `@dnd-kit`
is headless in the strict sense (it renders nothing but two hidden accessibility nodes), ships the
keyboard sensor and the live region, and expresses every transition as a plain CSS string on
`style` — so the durations and the easing are still `--transition-duration-fast` and
`--ease-standard`, and the reduced-motion clamp still wins. The one exception is the opt-in
`DragAndDrop.Overlay`'s drop animation, which is a Web Animations call and reads the tokens off the
stylesheet as numbers at the moment it fires. The rule this leaves is the one the two failures had
already written: **check what the platform or the headless primitive already does before assuming
the motion needs JavaScript**, and when a library does earn its place, its numbers still come from
the tokens.

A sliding Tabs indicator was the first, and turned out not to need anything: Base UI's
`Tabs.Indicator` publishes the active tab's geometry as `--active-tab-left` / `--active-tab-width`,
so the slide is a CSS transition on `translate` and `width`.

**Carousel was the last one standing, and it fell the same way.** Astryx's own carousel was read at
the DOM rather than from its docs, and its track is `overflow-x: auto` with `scroll-behavior:
smooth` — the browser owns the easing, the momentum and the snap, and a design system gets all three
for the price of two utility classes. So the general shape of the answer holds twice over: **check
whether the platform or the headless primitive already does the thing before assuming the animation
needs JavaScript.** A third candidate has to clear that bar before it is a candidate.

`Carousel` also found the one hole in the reduced-motion rule. Section 5 clamps
`animation-duration` and `transition-duration`, and `scroll-behavior` is neither, so a smooth scroll
sails straight through a `prefers-reduced-motion: reduce` that stops everything else. Anything that
scrolls programmatically owes a `motion-reduce:scroll-auto` of its own.

## Letter spacing

Figma keeps letter spacing on its **text styles**, not on variables, so the export never carries
it and `tokens/*.json` has no key for it. `generate.py` holds it instead (`TRACKED_FROM`): every
sans style from `text-3xl` up (3xl–6xl, the largest Figma has) sets −2%, and `text-2xl` and below
set 0. Figma's percent is of the font size, which is what `em` means, so the generator emits
`--text-3xl--letter-spacing: -0.02em` and the same through `9xl`; 7xl–9xl have no Figma style and
continue the run so the biggest headings never set looser than 6xl. Tailwind v4 applies the
property with the `text-*` utility, so a component never writes `tracking-*` to match Figma, and
an explicit `tracking-*` class still wins. Check it against Figma with `getLocalTextStylesAsync()`
in `use_figma`: `get_variable_defs` cannot see it. Four mono styles break the run
(`text-3xl/mono regular` and `/mono bold`, `text-4xl/mono bold`, `text-5xl/mono bold` carry 0),
which is Figma's to settle (site FINDINGS 21); in code a mono `text-3xl` tracks −2%.

## Font smoothing

Section 6 of `theme.css` sets `-webkit-font-smoothing: antialiased` +
`-moz-osx-font-smoothing: grayscale` on `html` — exactly Tailwind's `antialiased` utility, applied
once at the root rather than as a class on `<body>`. Figma draws text with grayscale antialiasing;
a browser on macOS defaults to a smoothing pass that thickens every stroke, so without this the same
Inter 400 reads heavier in the app than on the canvas. It lives in the stylesheet, not in
`index.html`, because that is the one file the playground, Storybook and consumers all import — a
body class would only fix the playground. Windows and Linux ignore both properties and need no
match; they never applied the extra pass.

## Color scheme

Section 7 of `theme.css` sets `color-scheme: light` on `:root` and `dark` on `.dark`. That is how
the browser learns the page's theme, so the things it draws itself follow the tokens: scrollbars
first, plus native pickers and autofill. Before it, a dark page got light-mode scrollbars. On the
Combobox panel that was a dark-gray overlay thumb you could barely see, and on a system that
always shows scrollbars it was a light track. It is `.dark` rather than `html.dark` to match the
semantic block, and like section 6 it lives in the generated stylesheet so that every consumer
gets it.

**Not to be confused with the `Token` component.** `tokens/` here is the Figma export;
`src/components/Token/` is the pill that shows one chosen value. Same word, unrelated things.

## Refreshing tokens

Figma → `tokens/*.json` → `generate.py` → `src/styles/theme.css`. When Figma changes, re-export the
JSON files (`primitives`, `semantic`, `dimensions`, `navigation`, `primary`, `radius`) and run `python3 generate.py`. Never hand-edit the generated `theme.css`.

`generate.py` refuses to write if it would emit an invalid CSS custom property name. This matters:
an invalid name is dropped **silently** by the browser, which is how eight diverging colors once
went missing. Figma's `+`/`-` sign prefixes become `pos-`/`neg-` (`--data-viz-diverging-neg-08`).

**`src/styles/tokens.test.ts` is the same guard one layer up**, and it runs in CI. Tailwind builds
utilities from what it finds in `@theme`, so a class naming a token that does not exist generates
*nothing* — the element simply paints unstyled. Nothing else catches it: `tsc` sees a string, the
stories still render, and axe passes because transparent-on-canvas has fine contrast. That is
exactly how renaming `decorative-stone` reached `main` with Avatar's initials fallback and Toast's
default variant silently unpainted. **When a token is renamed, grep the whole of `src` for the old
name — and do not pipe that grep through `head`, because `theme.css` will fill the output before a
component does.** That is precisely how those two were missed.

## Traps in the token pipeline

- **tailwind-merge only knows the names it is told.** A custom theme name (a radius role, a
  shadow, a duration, an easing) and a caller's override of it are two unrelated classes to
  tailwind-merge, so both survive and stylesheet order picks the winner. Nothing errors. Every
  custom name is registered in `src/lib/cn.ts` (`RADIUS_ROLES`, `SHADOWS`, `INSET_SHADOWS`,
  `DURATIONS`, `EASES`), on both `cn` and tailwind-variants' shared `defaultConfig`, and
  `tokens.test.ts` holds each list to `theme.css` and checks both mergers. **A new custom
  namespace gets a list there too.** Duration is not a theme key in tailwind-merge, so it extends
  the `duration` class group instead.
- **OKLCH to a WCAG ratio takes no gamma decode.** The OKLab → sRGB matrix already produces
  *linear* sRGB, which is what relative luminance wants. Running it through the usual
  `c <= 0.04045 ? c / 12.92 : …` decode inflates every ratio: teal-600 on teal-50 reads 8.87:1
  instead of 3.59:1, so every ramp looks like it passes. The decode belongs only on a hex channel.
  `nav-contrast.test.ts` does it right; before trusting a new contrast helper, check one pair
  against the same colors' published hex.
- **A composed color's opacity arrives as a percent.** In both shapes Figma uses for an
  alias-times-opacity (`VARIABLE_EXPRESSION`/`COMPOSE_COLOR`, and the newer bare
  `{ color, opacity }` CodeBlock's record describes), the opacity FLOAT is `10` or `25`, not `0.1`.
  `generate.py`'s `COMPOSE_RE` expects `0..1`, so whatever writes the JSON divides by 100. Give the
  encoder a loud fallback (return null and collect the nulls) for any shape it does not recognize.
- **Check a Figma variable change without waiting for a re-export.** `get_variable_defs` resolves
  one mode only, so it can never show a dark value. Instead, read the collections in `use_figma`
  (`figma.variables.getLocalVariableCollectionsAsync()`, then `getVariableByIdAsync` per id) with
  both modes resolved, in the export's `{n, light, dark}` shape. Encode an alias as
  `<collection>::<name>`, because `Neutral Palette`'s variables are bare numbers that would collapse
  onto each other. Then compare by the per-group fingerprint described under the neutral tier above.
  Apply the pending edit to the local JSON **in memory** and re-hash: if the hashes now match, that
  edit is the whole delta and nothing else drifted.
- **Token Reference captions are typed text.** The 🎨 Token Reference page binds each swatch's fill,
  so a swatch follows its variable. The caption beside it (`Yellow/600`, `#292423`) does not, so
  retuning a token leaves the label wrong on the page everyone reads. Find them by the exact old and
  new primitive names, not by `#`. Tell a row's Light from Dark by its `explicitVariableModes`, not by
  position. `Feedback/*` rows caption their alias target and stay right; `Decorative/*` rows name a
  primitive and go stale.
- **`Feedback/*/Foreground` is text for use *on* the feedback tint.** It renders near-black. A status
  glyph or a mark sitting on a surface wants `Feedback/*/Highlight`, which is what ProgressBar's fills
  and Stepper's status glyphs use.
