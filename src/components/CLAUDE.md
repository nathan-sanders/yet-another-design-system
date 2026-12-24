# The component library

The library-wide record for `src/components/`: the index of every built component, the focus ring,
the patterns that recur across components, and the data-viz rules. It loads whenever you work on a
file under `src/components/`, so each component's own record can build on it. Where a component
record says "the root record", it means this file or the root `CLAUDE.md`; both load together here.

Each component gets its own folder with the component, its story, and a barrel `index.ts`.

## Building a component

For each: read its Figma variants → model them as typed props → implement with `tailwind-variants` →
cover all states → write a story showing every variant in light and dark. Then write the component's
`CLAUDE.md` alongside it, add a row to the table below, and run `npm run component-index`. The
generated `docs/component-index.md` is how apps sessions learn the component exists; its test fails
on a folder with no row, and on an index that no longer matches the records. The same command writes
the `/** */` block above each story's `const meta`, which is what the Storybook MCP serves for the
component; `src/story-docs.test.ts` holds it. **A row's "what it is for" is read on its own** there,
as the component's summary, so write it to stand alone rather than lean on the row above. It is also
the component's description in the shadcn registry, which is what `npx shadcn search` matches, so
use the word somebody would search for, and run `node scripts/build-registry.ts` when a row changes.

## Focus

Every focusable thing in the library uses one ring, exported from `src/lib/focus.ts` as `focusRing`
(on the element itself) and `focusRingWithin` (on a card that should light up when a control inside
it takes focus). Import it; do not write focus classes by hand.

It draws two strokes, **both outside the component**: a 2px gap in `focus/focus-inner-border` — the
canvas color, white in light mode and stone-900 in dark, so it reads as a gap — then a 2px ring in
`focus/focus-outer-border`. Nothing is painted on or inside the component, so a focused component is
pixel-identical to an unfocused one.

**Why it is not `border-2`.** It was, and a 1px border going to 2px grew every hug-width component by
2px the moment it took focus: the Button grid visibly re-flowed as you tabbed across it. Each
component then worked round that in its own way — an `inset-ring`, an inset `outline`, a transparent
1px border at rest — which is how the library ended up with five focus idioms and a white line
painted *inside* a ticked checkbox. A ring and its offset are both `box-shadow`, so they cost no
layout anywhere and cannot create a scrollbar either; the problem cannot come back.

`outline` is deliberately left free: Avatar uses it for the canvas ring between overlapping avatars.

A fourth export, `focusRingFromParent`, paints the ring on a **direct child** of the focused element
(`[:focus-visible>&]`). It exists for one shape: an ARIA `treeitem` holds the tab stop but its box
contains the whole open subtree, so a ring on it would ring the parent and every child. `TreeList`
is the only user, and the bar for a second one is the same — an element that must be focused for
ARIA's sake while the thing that should *look* focused is inside it.

A fifth, `focusRingOnPlot` (2026-12-21), is `focusRing` reached by a descendant selector
(`[&_.recharts-surface:focus-visible]`), for the one focused element the library does not render:
Recharts' `<svg>`, a tab stop through its `accessibilityLayer` with no class of ours on it.
`ChartContainer` sets it on its `role="img"` box, so every chart's plot wears the ring, not Chrome's
outline. The ring is still on the thing that has focus; only the selector is indirect. A
box-shadow paints on an outer `<svg>` like any box, which was measured before relying on it.

Two rings on one control is the thing to watch for. A Checkbox or Radio `inContainer` hands the ring
to the card and draws none on the box — the box is inside the card, so both would fire at once.

## Built

Every component's full decision record — its Figma nodes, its variants, what was left out and why —
lives in a `CLAUDE.md` in its own folder, and is loaded automatically when you work on files there.
**Read that file before changing a component.** Most of what looks like a free choice in the code was
settled once, against the Figma file, for a reason that is written down.

**Every record ends in a `## Best practices` section**, which is the same text as the Best
practices block on that component's Figma Docs page, node id cited. It answers *when to reach for
this component and when not to*, where the rest of the record answers *how it is built* — so it is
the half to read when you are choosing between two components rather than changing one. **The two
copies are one text in two places**: change a rule here and change it in Figma in the same breath,
or the file and the repo start disagreeing about what the component is for, which is the one kind of
drift nothing in CI can catch. **All seventy-six carry it.** The data-viz family shares one: the `↪ Data Viz`
page has a single Docs frame for all fifteen charts, so `Chart`'s record holds the family's rules —
which chart answers which question, and the rules that hold across all of them — and each chart's
own record adds only what is its alone, with no block of its own on that page.

**Three records have no Figma block to mirror, and say so where the source line goes.**
`ThemeControl`'s set is drawn on the `↪ Navigation` page, which has a single block covering the
navigation family, so it has nowhere of its own on the canvas; `BentoGrid` still has no node at all.
`Text` (with `Heading`) has no page because its Figma side is the text styles rather than a component. All three were written here rather than copied, and all three owe the file a block — the same standing debt
`Combobox.Empty` and Select's scroll arrows carry. `AppShell` was a third for a few hours: built
code-first against a page of frames, and drawn into the file as an eight-variant set with a Docs
block the same day. **Do not read a missing block as a component
nobody has thought about**; read the source line, which says which of the two situations it is.

**Carousel is the first record whose block went code → file, and it exposes a second way the two
copies can drift.** Its page shipped with the template's "Usage rule." on both sides, so the rules
were written in the record and pushed to Figma afterwards rather than copied down. Three of them —
`layout`, `hasLoop` and the accessible name — name things the **code** has and the Figma component
does not, which is Avatar's problem seen from the other end: a designer reading the canvas would
hunt the variant panel for a `layout` switch and find nothing. So the canvas text is phrased around
the *design decision* and the record adds the prop that spells it. **When a rule names something
only one side has, say the thing both sides share, and let each copy add its own spelling.**

**Transcribing that block is not typing, and Avatar is the case that proves it.** Two of its seven
Do's named props that do not exist here — `tooltip={false}` and a group `max` — because the rules
came across from Astryx with Astryx's API still in them, and this library left both out on purpose.
Copied down unread they would have put two uncompilable props into a file every agent loads. So
**check each rule against the component before mirroring it**: a rule naming a prop, a variant or a
default is a claim about this code, and the Figma page is not where that claim was tested. Where one
is wrong, keep the advice and reword it round the real API — **in both places, in the same sitting**,
which is what happened to Avatar's two. A record that merely notes the file is behind leaves the
wrong instruction sitting on the canvas where the next person reads it.

| Component | | |
|---|---|---|
| [Accordion](Accordion/CLAUDE.md) | a stack of sections, one open at a time | height animated off a measurement Base UI publishes |
| [Button](Button/CLAUDE.md) | the action control | five appearances, three sizes, icon-only derived from the absence of a label |
| [Text](Text/CLAUDE.md) | body copy on a Figma text style | `size` and `weight` are the two halves of the style's name; only the three real weights; `render` for the element; no Figma component owed, because the text styles are the file's side |
| [Heading](Text/CLAUDE.md) | `<h1>`–`<h6>` on a Figma text style | `level` is the outline and is required, `size` is the look and defaults per level for a 14px body |
| [Icon](Icon/CLAUDE.md) | any Lucide glyph | four sizes, color inherited via `currentColor` |
| [Badge](Badge/CLAUDE.md) | a status label | all 18 hues of the Decorative ramp, one size; `neutral` follows the swappable ramp |
| [Breadcrumbs](Breadcrumbs/CLAUDE.md) | a trail to the current page | four separators, last child is current automatically |
| [Divider](Divider/CLAUDE.md) | a line separating content | orientation × emphasis, optional label |
| [Avatar](Avatar/CLAUDE.md) | a person | photo, initials or `+N`; `surface` says what the ring hides in; a `badge` or a `status` on the corner, never both |
| [AvatarGroup](Avatar/CLAUDE.md) | a stack of people, overlapped | no `max`: slice the list and end it with `AvatarGroup.Overflow`; the same `surface` rule as one Avatar |
| [Tooltip](Tooltip/CLAUDE.md) | a label for what you point at | first component on the motion tokens |
| [SegmentedControl](SegmentedControl/CLAUDE.md) | one of a few, all visible | a compact strip sized beside a Button |
| [NavItem](Nav/CLAUDE.md) | one row of a navigation bar | Figma's `Type` axis is a size; the 1px inside stroke is an `inset-ring`, not a border |
| [SideNav](Nav/CLAUDE.md) | the application rail | 224 expanded, 56 collapsed; collapsed labels become tooltips and headers become a rule; groups are Base UI's `Collapsible` |
| [TopNav](Nav/CLAUDE.md) | the horizontal bar | app or site; the page list centres because both ends are `flex-1`; `floating` is only the shadow |
| [ResponsiveNav](Nav/CLAUDE.md) | TopNav above 768, MobileNav below | a CSS swap at `md:`, which the component owns rather than the caller |
| [MobileNav](Nav/CLAUDE.md) | the phone bar and its bottom sheet | pins itself to an edge; the sheet is Drawer's raw parts on the nav tier, so it slides and swipes like a Drawer |
| [TopBar](TopBar/CLAUDE.md) | the page header beside a SideNav | breadcrumbs, search and actions; a `<header>`, so exactly one per page |
| [ThemeControl](ThemeControl/CLAUDE.md) | the light/dark switch | reports the intent and never touches the document |
| [Tabs](Tabs/CLAUDE.md) | switch between panels | sliding indicator, in pure CSS |
| [Banner](Banner/CLAUDE.md) | a persistent page message | four severities, optional actions |
| [Toast](Toast/CLAUDE.md) | a notification that leaves | a stack that collapses |
| [Checkbox](Checkbox/CLAUDE.md) | tick one thing on or off | plus `Checkbox.Group`, and `inContainer` |
| [Radio](Radio/CLAUDE.md) | exactly one of a visible list | plus `Radio.Group` |
| [Radio.Card](Radio/CLAUDE.md) | exactly one of a visible set, each option a card | Clickable Card's `State=Selected` driven by the radio, no dial, drawn as Figma's `Radio Card` set; a part of Radio rather than a `SelectableCard`, because the group is where all the behavior lives; named by its own content against a Field's label |
| [Menu](Menu/CLAUDE.md) | actions in a popup | items, separators, submenus |
| [ContextMenu](ContextMenu/CLAUDE.md) | a Menu's actions, opened by right-click | Menu's rows re-attached, not copied; opens at the pointer |
| [Popover](Popover/CLAUDE.md) | a panel of content, on click | the library's first `role="dialog"`; Figma's own drawing has no accessible name, which is why `label` exists |
| [Dialog](Dialog/CLAUDE.md) | a modal surface that blocks the page | the first genuinely modal component; `Body` is the scroll container Popover was standing in for, and the one part Figma cannot draw |
| [AlertDialog](AlertDialog/CLAUDE.md) | confirm something you cannot undo | the sharing rule at its limit — Base UI hands over every part but the Root |
| [Switch](Switch/CLAUDE.md) | a toggle for a setting that applies at once | knob grows 14 → 16 as it slides |
| [Slider](Slider/CLAUDE.md) | an approximate number | `range` derived from an array value; the number fields are `NumberInput` with the steppers off, and they made it controlled from the inside |
| [Link](Link/CLAUDE.md) | inline and standalone navigation | what Button's removed `link` appearance became |
| [Input](Input/CLAUDE.md) | a line of free text | the field alone |
| [InputGroup](Input/CLAUDE.md) | a line of free text with attachments | `InputGroup.Addon` takes `icon` for a glyph, or children for a Button or a chip |
| [TextArea](TextArea/CLAUDE.md) | more than one line of free text | Input's box made multi-line on Base UI's `Input` with `render={<textarea />}`; height is `rows`, the counter reports and never truncates |
| [Field](Field/CLAUDE.md) | label, sub-label, validation | wraps a control; owns the label |
| [FileInput](FileInput/CLAUDE.md) | choose a file to upload, by browsing or dropping | a real `<input type="file">` under Base UI's `Input`, kept in the accessibility tree where Astryx hides it; `input` is Input's box, `dropzone` the same box dashed; rejections come back through `onFileReject` and the message goes in the Field; its drag half is `useFileDrop`, for a region that is not a control |
| [Form](Form/CLAUDE.md) | the form around a set of fields, and when they are checked | Base UI's Form: `noValidate`, checked on submit, first invalid focused, server errors by name; `Row` is Astryx's equal columns at 16, `Actions` is the button row twelve stories had hand-rolled; `name` goes on the Field, and it found the Field's label swallowing every control's own |
| [Select](Select/CLAUDE.md) | a dropdown for picking one value from a long list | needs `items` on Root to render a label |
| [NumberInput](NumberInput/CLAUDE.md) | an exact number, nudged by one | Input's box borrowed; the ring is scoped to the caret because the steppers are inside it |
| [OTPInput](OTPInput/CLAUDE.md) | a code somebody was just sent | square slots at the field's own height; Base UI throws away `aria-label` on the first one |
| [Token](Token/CLAUDE.md) | one chosen value as a pill | 20 / 24 tall, so a field full of them never grows; `Token.Action` lets a menu's trigger be the pill itself |
| [Combobox](Combobox/CLAUDE.md) | a long list, filtered by typing | a trigger with a searchable popup, or a tokenizer; `onCreate` lets the list grow, which keeps it a Combobox rather than an Autocomplete |
| [ContentBlock](ContentBlock/CLAUDE.md) | a card that owns one region of a page | header slots, three emphases, the part a bento view is made of |
| [BentoGrid](BentoGrid/CLAUDE.md) | the mosaic of Content Blocks a dashboard sits in | columns, spans, and one breakpoint doing all the collapsing |
| [Kbd](Kbd/CLAUDE.md) | a keyboard shortcut | Figma draws the key and the group, Astryx's `keys` string API; `mod` resolves per platform |
| [Code](Code/CLAUDE.md) | a short technical reference inside a sentence | one type step below the prose; `inline-block` so the fill is the file's full line, where Astryx's inline chip is 17px on a 20px line |
| [CodeBlock](CodeBlock/CLAUDE.md) | read-only code that stands on its own, diffs included | `prism-react-renderer` tokenizes and one table maps it onto the `Syntax/*` tokens, none of its themes used; `Header` and `_Code Line`'s `Type` are derived, not props; bash added; Copy copies the source exactly; `split` shows a diff before | after, code-first |
| [Card](Card/CLAUDE.md) | the plain container | `rounded-md` inside ContentBlock's `rounded-lg`; the border tracks the fill unless the file says otherwise; `selected` for a card that holds its own controls, `ClickableCard`'s surface |
| [ClickableCard](Card/CLAUDE.md) | a Card that is one hit target | `href` picks the element; `ghost` is the list row, `selected` is `aria-current` |
| [Carousel](Carousel/CLAUDE.md) | a browsable set, one screen at a time | the last motion-library candidate, answered by `overflow-x: auto` and two utility classes; Figma owns the layout, Astryx the engine |
| [Autocomplete](Autocomplete/CLAUDE.md) | free text that suggests without constraining | Combobox with one rule removed; `Input`'s box, Combobox's popup, shared not copied; `bare` for a line of text in a doc, with a menu at the file's 296 |
| [Chart](Chart/CLAUDE.md) | the chrome every chart sits in | container, legend, tooltip, swatch, palette, axis rules; half the Figma page is a drawing mechanism, not an API |
| [LineSeries](LineSeries/CLAUDE.md) | change over time | the chart that proved the chrome; 30-odd Figma components become three props |
| [AreaSeries](AreaSeries/CLAUDE.md) | how much, over time | two fills that are different drawings; opaque areas make paint order part of the API |
| [VerticalBar](VerticalBar/CLAUDE.md) | how much, per category | Figma's three bar types are one boolean; rounded stacked segments Recharts cannot draw |
| [HorizontalBar](HorizontalBar/CLAUDE.md) | how much, per named category, when the label needs the room | VerticalBar on its side; the gap moves to the right edge, every row is labeled, and the height follows the rows |
| [Spark](Spark/CLAUDE.md) | a shape the size of a word | the one chart that is not a `ChartContainer`; labeled or decorative, enforced by the type |
| [StackedBar](StackedBar/CLAUDE.md) | the parts of one whole, in a row or a table cell | a flex row, not a chart: no axes, no Recharts, no hidden table; labeled or decorative like Spark; a value of zero repaints nothing |
| [Donut](Donut/CLAUDE.md) | parts of one whole | a slice is a series with one value; hover is a halo that does not resize the slice |
| [Gauge](Gauge/CLAUDE.md) | how far along | a donut folded in half, which turns the hole into a shelf; the radius has to be computed |
| [Radar](Radar/CLAUDE.md) | several series across a few dimensions | translucent because no paint order can work; the grid's outer ring is a second element |
| [Metric](Metric/CLAUDE.md) | a labeled number and what it did | no Recharts at all; two of its four components are wrappers over `Badge` and `Card` |
| [HeatMap](HeatMap/CLAUDE.md) | how much, across two dimensions | a CSS grid, not a chart; the one caller of `ChartContainer`'s `responsive={false}` |
| [TreeMap](TreeMap/CLAUDE.md) | parts of a whole, past a donut's limit | the only chart whose marks carry their own text |
| [Radial](Radial/CLAUDE.md) | how much, per category, on a common scale | one Figma drawing hiding two rules; the track is what makes it honest |
| [Sankey](Sankey/CLAUDE.md) | where a quantity went, stage to stage | the file draws nothing at all; a ribbon takes the color it left with |
| [Scatter](Scatter/CLAUDE.md) | two measures against each other, one mark per observation | the file's plot point with the line taken away; `quadrant` swaps the axes for `_Quadrant Grid`'s crosshair, and the hidden table says which box each point is in |
| [AspectRatio](AspectRatio/CLAUDE.md) | a box that keeps its shape | five named ratios plus a number for Figma's `Custom`; the only component that paints nothing, and the first whose Figma set was widened to meet the code |
| [Calendar](Calendar/CLAUDE.md) | pick a date, or a range, from a month grid | the first component with no Base UI primitive underneath it; range mode is derived from the value's shape |
| [DatePicker](Calendar/CLAUDE.md) | a Calendar in a panel, with presets and a footer | two of Figma's three variants are `numberOfMonths` and the value's shape; the file's own variant names caught a bug no screenshot would have |
| [DateInput](Calendar/CLAUDE.md) | one date, typed or picked from a month under the field | the file's plain Input opening `Date Picker` `Type=Single`, so no Figma component of its own; anchored rather than a `Popover.Trigger`, because a textbox may not carry `aria-expanded`; promoted from Yet Social after three fields had written it |
| [Table](Table/CLAUDE.md) | structured data in rows and columns | numbers are mono because the value says so, not because a prop does; the rules are pseudo-elements, so the file's 32/40/56 can be asserted; groups are a `<tbody>` each under a `rowgroup` heading |
| [Pagination](Pagination/CLAUDE.md) | move through a data set a page at a time | counts, not rows, so it is not a table component; the arithmetic is a pure module because every way it can be wrong renders perfectly |
| [ProgressBar](ProgressBar/CLAUDE.md) | how far along a task is | the first component with no Figma variants to read, so the file was drawn from it; `indeterminate` is `value={null}`, and two of Astryx's rules are dropped because the token layer cannot hold them in both themes |
| [TreeList](TreeList/CLAUDE.md) | a hierarchy you can fold and walk | Astryx's data API on an APG tree; the second roving tabindex after Calendar, and the first ring painted off a parent's focus rather than the focused element's |
| [Outline](Outline/CLAUDE.md) | the headings on this page, with the one in view marked | Tabs' scale, Tabs' 1px rule under its 2px indicator turned vertical, and Tabs' one-Tab-stop-then-arrows — the one exception to the Nav rule, decided twice; arrows move focus and never activate, because activating scrolls; a scroll listener, not an observer, because `offset` is a line; the last heading wins at the end of the scroll, and the clicked one wins while it is on screen |
| [Skeleton](Skeleton/CLAUDE.md) | the shape of content still loading | shadcn's pulse at `duration-slow` each way, so the 2s is a token; `Skeleton.Text` is a bar the font-size tall in a box the line-height tall |
| [Stepper](Stepper/CLAUDE.md) | where someone is in a sequence of steps | progress, clickability and the content slot are all derived — from `activeStep`, `onStepClick` and `children`; the narrow Compact form is a container query whose per-count thresholds are a literal table; the Complete check is a bare 10px Lucide glyph, deliberately not `Icon`; file went first, from Astryx |
| [ChatMessage](Chat/CLAUDE.md) | one turn of a conversation | `direction` set once and read by context; the tail is one corner; the log is the caller's `role="log"`, and the default bubble only reads on `surface-background-primary` |
| [ThoughtProcess](Chat/CLAUDE.md) | what an assistant did before it answered, folded away | a single disclosure on `Collapsible`, not an Accordion; Figma's Thinking row is `thinking` plus an `icon` slot the application fills, and while it thinks the label rotates through the system's own lines under a shimmer, the fifth keyframe |
| [ToolCall](Chat/CLAUDE.md) | one thing an assistant did on the way | collapsible derived from `detail`; four statuses where the file draws one, and the spinner rests under reduced motion on its own |
| [AppShell](AppShell/CLAUDE.md) | the frame an app sits in | `contained`, the default, puts the blocks in a panel, `floating` puts them on the canvas; the nav reads its shadow off the shell through context, and `Content` is the one `<main>` that scrolls; give it a `MobileNav` and it swaps to it below 768, read in CSS with `:has()` rather than declared; Figma's set has the phone variants |
| [ChatComposer](Chat/CLAUDE.md) | where a message is written and sent | Input's box stacked, with `ring="textarea"` because it holds buttons; Enter sends, Shift+Enter breaks; `streaming` is Figma's Stop; the first field that grows |
| [DragAndDrop](DragAndDrop/CLAUDE.md) | the drag foundation: a root, sortable containers and items, a grip | `@dnd-kit`, the first library to clear the motion bar; pointer from anywhere on the item, keyboard from the grip only; `Source` for a palette tile dragged on from outside, pointer only with its click as the keyboard's way; the kanban and the dashboard are its stories, not components; drawn into the file the next day as two sets, the third having become `Resize` |
| [Resize](Resize/CLAUDE.md) | the strip you drag to change a size | a focusable `separator` that reports the caller's unit; the handle is the gap it sits in, at the gap's size — 12 on the dashboard, 8 beside the rail; left `DragAndDrop` the day it was built because a resize is not a drag, and the rail was its first caller with no drag at all |
| [Panel](Panel/CLAUDE.md) | a region beside the page that pushes it over | an in-flow `<aside>` after the Page, 384 wide, resizable from the shell's gap with `sized="after"`; the slide is a width transition on `usePresence`, not a portal, and closed it renders nothing; below 768 it goes under the page and the handle turns horizontal; ContentBlock's surface with its `floating` axis, defaulted from the shell; a Panel written inside a Panel stacks over it, 12px in per level, portalled into the root's aside |
| [Drawer](Drawer/CLAUDE.md) | a surface that slides over the page | Base UI's Drawer under Dialog's wrapper shape; right, left or bottom, swipe to dismiss with the scrim thinning; every side drawer is a bottom sheet on a phone, read with `usePhone` — the library's one `matchMedia` hook, allowed because a closed drawer paints nothing; drawn into the file the same day as a three-side set; a Drawer inside a Drawer stacks on Base UI's `--nested-drawers`, to Panel's 12px |
| [Questionnaire](Questionnaire/CLAUDE.md) | an assistant asking before it acts, one question at a time | the first form primitive that is not Base UI's — `@shadcn/react/questionnaire` is the step machine, every pixel is ours; the title is a `<p>` because a legend cannot be a flex item; the row is Radio's and Checkbox's card painted off the `<label>`, the fourth copy and the one that got them extracted; the key is a `Kbd`; answers come out of `FormData`, arrays for `multiple`; `Recap` is the answered form, a `<dl>` in a Card that takes the questionnaire's place in the same turn |

## Data visualization

Charts live on the Figma page **↪ Data Viz (In Progress)** (`40004316:13427`) and are built on
**Recharts**. Two things about that page decide how much work it is.

**Half of it does not become code.** Everything with a leading underscore — `_Line Series / Segment`
(16 variants), `_Radar / Areas` (20), `_Donut / Slice Sweep`, `_X-Axis Presets` (26) — exists because
Figma has to draw a chart by hand, one segment at a time, and cannot compute a tick from data.
Recharts does both. Those are a *drawing mechanism*, not an API: a segment's "Direction=Positive" is
not a decision, it is what the data did between two points. **Ask "decision or mechanism?" of every
underscored component before implementing it** — reading them as a component list turns ~15 real
components into 30-plus.

**shadcn's `ChartStyle` has no counterpart here, and must not gain one.** shadcn injects a `<style>`
block per chart mapping `--color-desktop` onto a hex, because its charts are handed raw colors with
nowhere theme-aware to put them. `--data-viz-*` are semantic tokens — `:root` plus `.dark` — so a
mark painted with one follows the theme with no injected CSS, no second palette and no `dark:`
variant. That is the whole point of the semantic layer, arriving somewhere new for free.

The Data Viz tokens had been in `theme.css` since the twelve-category split with **nothing reading
them**; `src/components/Chart/` is the first code that does.

Three rules worth having in mind before touching a chart:

- **The categorical order is fixed and never cycled by rank**, and past twelve series the scale
  returns the placeholder gray rather than wrapping. Two visible series sharing a color is worse
  than admitting the scale ran out. Figma agrees from the other end — its legend has a `+X more` row.
- **Text never wears the series color.** Identity comes from the swatch beside it. Three of the
  twelve hues are illegible as text on the light canvas, and coloring text also removes the channel
  a low-color-vision reader was relying on.
- **Charts do not animate.** Recharts animates in JavaScript with its own constants — a second source
  of truth Figma cannot reach — so `isAnimationActive={false}` everywhere, and any motion that is
  wanted goes back as CSS on the tokens. Its tooltip writes a `transition` *inline* even when series
  animation is off; see the Chart record.
- **Recharts' defaults are set for a different library than this one**, and two have already had to
  be turned off. `accessibilityLayer` defaults **on**, making the chart root focusable — fine inside
  `ChartContainer`, a real fault inside `Spark`'s `aria-hidden` wrapper, where axe caught it. Its
  automatic y-domain ends at the largest value present, which gives round ticks only when the data
  happens to be round. Assume a Recharts default is aimed at a chart with no design system behind it.
- **White does the separating, not a border.** The stacked bar's 1px gap, the solid area's
  surface-colored top edge, the donut's slice stroke and the tree map's tile inset are one idea in
  four places: a border would be ink that is not data. Recognize it before inventing a fifth
  mechanism.
- **Color is assigned over the full series list, never the visible one.** It is what makes the
  interactive legend safe — switching a series off cannot repaint the survivors. The fixed
  categorical order and the hidden-series filter are the same rule seen from two sides.
- **Figma's Data Viz page references one token that does not exist.** The tree map's tile metric
  binds `Overlay/Text`, and no `Overlay/*` token is in any of `tokens/*.json`. `content-inverse`
  stands in. Worth knowing that the file is not a complete description of the token layer.
- **Radial and Sankey went code-first and the file has caught up.** Both sections held nothing usable
  when the components were built — Radial only its mechanism, Sankey nothing at all — and both were
  drawn on 2026-08-30 with the same shape as `Donut`, a `Chart Legend` instance over a plot
  component. Nothing in the code changed when they landed. **Sankey is the one case where the
  drawing was *derived* from the code** rather than made independently, because there was nothing to
  derive it from otherwise; its record says so, and says the code is the older authority there.
  **`Scatter` went the same way on 2026-09-18**, and closed `_Quadrant Grid` with it: the section was
  empty, the chart was built on the plot point, the grid and the crosshair the file already had, and
  the drawing was made from the code's numbers. Its record has the two things the build had to
  change in the file — four hidden SF Mono texts nobody's machine could load, and an x axis with no
  numeric preset.
- **Figma measures `arcData` from three o'clock, clockwise**, while every polar chart here starts at
  twelve. A sweep drawn without the quarter-turn offset looks entirely plausible and is wrong.
- **A hidden browser tab makes every measured chart lie.** `ChartContainer` sizes itself with a
  `ResizeObserver`, and a tab that is never rendered does not run the rendering steps, so the
  observer never fires — `plotWidth` stays 0 and Donut, Gauge and Radial all silently fall back to
  their percentage radii. Nothing is broken; the *measurement* is. When the Browser pane is hidden,
  verify polar geometry with a real browser instead — a short Playwright script against the
  Storybook iframe does it.
- **Measure the geometry; do not read it off a screenshot.** Both chart bugs found so far were
  invisible in a picture and obvious in a number — a missing 1px gap between two stacked segments,
  and grouped bars at 7px because `barCategoryGap` is applied to each side of the band. Pull the
  rendered attributes out of the DOM, or pin the arithmetic in a node test, as `Chart/axes.test.ts`
  and `Chart/bars.test.ts` do.

## Patterns that recur across components

These were each settled inside one component and then held everywhere. They are the reason a new
component usually has fewer decisions in it than it looks.

- **A menu's rows always go in a `Menu.Group`, even a two-row menu with no heading.** The 8px
  round the rows is the Group's, not the Popup's — Figma draws it on `Menu Group` so a separator can
  run edge to edge between groups — so items written straight into `Menu.Popup` (or
  `ContextMenu.Popup`) sit flush against the edge. `Menu.RadioGroup` is Base UI's raw part with no
  padding, so it goes inside a Group too. It shipped wrong seven times while the rule lived only in
  Menu's record, so `src/components/Menu/groups.test.ts` now fails on it across `src` and `apps`.
- **Derive a variant instead of adding a prop, where the value already says it.** Figma models these
  as axes, but Avatar's `Content`, Button's icon-only form, Slider's `range` and Breadcrumbs' current
  page all follow from what you pass. A prop that can contradict the children is a prop that will.
- **Focus is `focusRing`, `focusRingUnhovered` or `focusRingWithin` from `src/lib/focus.ts`, never
  hand-written.** Reach for `focusRingUnhovered` in a list whose rows **take focus because you
  pointed at them** — anything on Base UI's `highlightItemOnHover`. There `:focus-visible` is not a
  safe proxy for "the keyboard put you here": Chrome decides it for a scripted `.focus()` by asking
  what the last interaction was, so hovering a menu row after any keypress paints a full keyboard
  ring under the cursor. Both menus had it; `ContextMenu` had it on *every* hover, because its
  trigger is a `<div>` that never takes focus, so nothing ever sets the pointer modality at all.
  The ring is scoped off the hovered row rather than removed — the hover background still marks it,
  and arrowing away from a parked mouse rings the row you moved to. Do **not** fold that scoping
  into `focusRing`: on a Button a mouse resting over something you tabbed to should not swallow the
  ring, because there the hover did not cause the focus. Use
  `focusRingWithin` when focus lands on a descendant — a card around a Checkbox, or Slider's thumb
  with its visually hidden input inside it. Watch for two rings on one control, and for the opposite
  failure: a container that rings identically wherever focus is inside it says nothing. Combobox's
  tokenizer has several focusable descendants, so its box scopes the ring to the caret and each chip
  carries its own. **One ring at a time, always on the thing that has focus** — or, in TreeList's
  case, on the row directly under it, because the focused `<li>` is also the box round every open
  child: `focusRingFromParent`, the one ring keyed off a parent's `:focus-visible`.
- **When Base UI hands over the same component object, share it rather than copy it.**
  `ContextMenu` is `Menu` opened by right-click — Base UI's `context-menu` subpath re-exports
  Menu's `Item`, `Group`, `SubmenuRoot` and `Popup` as the *same objects*, and Figma draws the two
  sets identically. So ContextMenu writes a Root, a Trigger and a Popup, and re-attaches the rest
  under its own namespace; the recipe they share sits in `Menu/styles.ts`. The test for this is
  not "do they look alike" but "is it the same primitive underneath" — Combobox looks like Select
  and is a different component, so it duplicates, correctly.
  **Autocomplete is the first case where the answer is neither, and the line runs through one
  component.** Base UI's `autocomplete` subpath re-exports Combobox's `Popup`, `Positioner`, `List`,
  `Group`, `GroupLabel`, `Collection`, `Empty` and `Input` as the same objects, while `Root`, `Item`,
  `Trigger`, `Value` and `Separator` are genuinely its own. So the popup recipes moved to
  `Combobox/styles.ts` and the field recipes stayed put — and the field itself is `Input`'s `box`
  imported outright, which is the same rule pointing at a third component. **Ask the question per
  part, not per component.**
- **A copy earns a shared module when the fourth one appears, and not before.** Checkbox drew the
  labeled-control row, card, label column and box; Radio copied them and said a third would be the
  point to extract; Switch copied them again and said a fourth would; Questionnaire's answer row was
  the fourth, and `Checkbox/styles.ts` now holds all of it, with the three differences that had
  accumulated as variants (`layout`, `fill`, `stateFrom`). The reason to wait was real — Figma keeps
  the sets separate, and a shared module bets they drift together — and the reason to stop waiting
  was that three copies had already drifted *nowhere*, which is the evidence the bet wanted.
- **When a second control writes a primitive's state, the component has to hold that state — and
  build Base UI's event object to report it.** Slider's number fields are the first case: two
  controls write one value, so `Slider.Root` is given a controlled `value` and the uncontrolled case
  is mirrored in the component (DatePicker's arrangement). A typed edit then has no Base UI event to
  forward, because a keystroke in a sibling control is not one of the primitive's own reasons — so
  it builds one with `createChangeEventDetails` from **`@base-ui/react/internals/createBaseUIEventDetails`**,
  a real entry in the package's `exports` map. That is the library's **first `internals/` import**,
  and the bar for the next one is the same: use Base UI's own factory rather than hand-copying a
  shape that will drift. Two things to expect when you do this — clamp in *your* handler rather than
  relying on the child control's `min`/`max`, which only bite on commit (Slider shipped `[90, 80]`
  to `onValueChange` for one render before this was fixed), and check the primitive's own inline
  geometry still holds at the narrower width your new control leaves behind (Slider's indicator went
  to a negative percentage and filled the whole track).
- **A portalled popup needs a `z-index`, and gets it from `src/lib/layers.ts`.** Being appended to
  `<body>` last does not settle painting order: every positioned element with a positive `z-index`
  paints above every one left on `auto`, whatever the document order. So a popup on `auto` is
  punched through by any `z-10` on the page — which is not hypothetical, since `Token.Remove` is
  `relative z-10` and its crosses floated over an open Combobox menu. `overlayLayer` goes on the
  **Positioner**, which is the element Base UI positions, and sits at 40 so `Toast`'s `z-50` stays
  the top of the library.
- **Figma's `overflow-clip` is not ported** — eleven times now, across SegmentedControl, Banner,
  Toast, Menu, Switch, Slider, Select, Combobox, ContentBlock and Autocomplete. A canvas has no other
  way to bound a frame; here the focus ring paints outside the component on purpose, and clipping
  would slice it off.
- **Controls grow as you touch them.** Switch's knob 14 → 16 as it slides, Slider's handle 16 → 20 on
  hover, focus and drag.
- **Field owns the label — unless the label is a hit target.** A control with nothing to name itself
  gets its label from Field (Input, InputGroup, TextArea, Select, Combobox and Autocomplete).
  Checkbox, Radio and Switch keep their own, because their `<label>` wraps the control and that is
  what makes the text clickable. **Whether the label is a real `<label>` is a third question**, and
  Field's `nativeLabel` is where it is answered: a `<button>` control wants it off, an `<input>` on.
  Combobox is the case that shows the two are independent — the same component, `false` in its
  single-select shape and `true` as a tokenizer. Autocomplete keeps the default `true` for the same
  reason the tokenizer does: its control is a real `<input>`, so clicking the label should land the
  caret.
- **Code sometimes goes first and Figma catches up.** Badge's four extra hues, Divider's `emphasis`,
  SegmentedControl's `large`, three of Slider's four decisions and Accordion's `container` were built
  here against a file that did not have them, then drawn into the file afterwards. The direction is
  unusual but it is allowed — what is not allowed is leaving the file behind. Accordion is the one to
  copy: its row went 32 → 40 in code and the Figma variants followed within the day, so the two never
  drifted far enough to argue about. **Menu's `destructive` is the longest-running case and it closed
  the same way**: built against a `Menu Item` whose `Type` was Action | Nested only, and drawn into
  the file as `Type=Danger` the day ContextMenu landed. Nothing in the code changed when it arrived,
  which is the test of whether a catch-up was really a catch-up.
  **Popover is the newest, and the largest**: `Title`, `Description` and `Close` were built against a
  node that drew a bare surface with one slot, and drawn into the file the same day — a whole part
  set catching up rather than a variant axis. It also shows what the catch-up is *for*. Figma's
  drawing had no title, and a `role="dialog"` with no title has no accessible name, so the file was
  not merely incomplete: as drawn it could not ship. Nothing in the code changed when the parts
  landed, and both sides were measured rather than eyeballed.
- **Catching up can mean the file deleting something, not adding it.** ContextMenu shipped sharing
  Menu's rows, on the grounds that Base UI hands over the same component objects and Figma drew the
  two identically. Figma then retired its own `Context Menu Item` and `Context Menu Group` sets so
  that `Context Menu` instances `Menu Group` and `Menu Item` directly. Both sides reached one shared
  row from opposite directions — which is a stronger signal than either one alone, and the reason to
  say out loud when a component is a *reuse* rather than a resemblance.
- **A prop named after a DOM attribute has to give way, one side or the other.** Three now, and each
  was found by the same `Omit`-or-rename type error: Divider's `style` became `lineStyle`, Banner's
  `title` kept the prop name and `Omit`ed the attribute, and ContentBlock's header slot was named
  `titleSlot` before it could collide with `slot`. The rule that decides it is whether the prop name
  is the one a caller would reach for first. `slot`, `title`, `style`, `color` and `content` are the
  ones to watch.
- **Each entry records which Base UI component it was.** Twenty-two so far, Divider first and Form the latest; Panel is the case beside it that checked two Base UI candidates and used neither, and Questionnaire the first form component whose primitive is another library's — `@shadcn/react` — because Base UI had the controls and not the step machine. Worth keeping
  up, because it is how the library tracks how much of Base UI it has actually exercised.
- **The default size is the first option, everywhere.** Reach for it in application stories — the
  `InContext` family, and anything standing in for a real screen — and in composition generally, so
  what gets built reads as the ordinary case rather than a styled one. `small` and `large` belong in
  the stories that exist to show the scale, or where something genuinely calls for them: a Button
  inside an addon is `small` because it has to fit inside a 32px field, and that is a reason. "It
  looked better" is not, and it is how a library ends up with no default anybody recognizes.
  **Check the reason before believing it.** ContentBlock's header actions were `small` on the
  assumption that a 48px row was tight; it is `min-h-12` with 8px of padding either side, so it has
  exactly the 32px a default Button is, and the constraint was imagined. A tight fit is easy to
  assume and quick to measure.
  **The rule cuts the other way too, and the kanban board is the case.** Its AvatarGroup was the
  default `base` against a composition that draws 24px avatars at 64px — so `size="small"` there is
  a measured constraint, not a preference, and it is the first place in the library where reaching
  past the default is the *correct* answer. The test is the same either way: go and measure the
  Figma node. Both failures look identical in review and only one of them is settled by opinion.
- **A ring that hides in the background has to be told what the background is.** CSS has no
  "the fill of whatever contains me", so an element that paints a band of its own backdrop —
  Avatar's group ring, its status dot's ring — cannot derive it and needs a prop. That is the
  exception to the derive-don't-declare rule above, and the boundary is worth stating: derive what
  the *element itself* already knows (its children, its `href`, whether it is inside a group);
  declare what only its **ancestors** know. `surface` names the token, so `card-primary` binds what
  `Surface/Background Primary` binds — Card's `padding={3}` rule again. Anything else that draws a
  knockout, a notch or a seam will hit this, and should copy the prop rather than invent a second
  spelling.
  **Carousel adds a third case: a wrapper cannot read its child's intent about its own size.** Its
  slides were `w-full`, which is right for Figma's one-per-view gallery and silently wrong for a
  strip of cards — five 200px cards sat in five 400px slides and only one was ever visible. Sizing
  the wrapper to its content instead *collapses* it, because the usual child is an `AspectRatio` and
  that is `w-full`. Asking the child produces a circular layout rather than an answer, so the caller
  declares it as `layout="fill" | "hug"`, reusing Tabs' and SegmentedControl's words. The general
  form: **derive from what a child *is*, never from what it wants to be given.**

## Traps that hold across components

Each was first found in one component and has the same shape everywhere. None of them errors: the
code renders, the story passes, and the number on screen is wrong.

- **Never forward a prop to a Base UI part as `undefined` if the part might compute it.** Base UI
  merges your props over its own, and a key written as `undefined` still counts as written. So
  `<Select.Trigger aria-labelledby={ariaLabelledBy} />` erases the `aria-labelledby` a Field
  computed, on every Select in a Field. `id`, `role`, `tabIndex`, every `aria-*` and `children`
  (`<Field.Error>{error}</Field.Error>` with no `error` erases Base UI's own message) are spread
  only when set: `{...(ariaLabel ? { 'aria-label': ariaLabel } : {})}`. `className` is safe to
  forward. Select's and Form's records have the cases that found it.
- **A runtime value goes in a custom property read by a utility, never in an inline style.** An
  inline `style={{ aspectRatio }}` outranks every class, so a caller's `md:aspect-square` is
  emitted, matches and silently loses. Write the value inline and the declaration as a class:
  `style={{ '--yads-ratio': ratio }}` with `aspect-(--yads-ratio)`. Tailwind emits a breakpoint
  variant after the base utility in the same layer, so the caller's override still wins. This is
  "the var-utility rule" other records cite.
- **A handler that acts on "a press anywhere in me" needs a DOM containment check.** React bubbles
  a portal's events through its React owner, not its DOM parent. So picking from a menu opened
  inside a clickable Table row, card, drop zone or sortable item also fires that ancestor's
  `onClick`, even though the menu is portalled to `<body>`. Menu rows are `div[role=menuitem]`, so
  a "skip clicks on controls" selector doesn't catch them. Guard with
  `event.currentTarget.contains(event.target as Node)`, and have the story pick from the menu and
  assert nothing else happened.
- **A story named for a behavior is a claim, so its `play` asserts that behavior.** `MultipleVisible`,
  `Looping`, `Truncated`: the failing and passing versions usually differ by a number, not a shape,
  and look identical in a screenshot. Carousel shipped `MultipleVisible` showing one item because the
  one story nobody measured was the one with the bug. Measure the variant stories, not only the
  flagship, and assert the mechanism (where the second item starts) rather than a round number.
- **`getByText` and `querySelector` see hidden elements; `getByRole` does not.** A component that
  keeps closed parts mounted (Questionnaire's hidden fieldsets, `keepMounted` Tabs panels) makes a
  page-wide `getByText` throw "multiple elements" while the screen shows one. Scope with
  `within(liveContainer)`, or query by role.
- **Never call a DOM-mutating helper inside `waitFor`.** `waitFor` reruns on every mutation, so a
  token color probe that appends and removes a node retriggers itself and loops instead of failing.
  It held a CI run until the 15-minute job timeout. Read probe values into constants first, and run a
  new play test locally under a timeout before pushing.
- **Wait for motion with `settled`, never a bare `waitFor`.** A transition runs on the renderer's
  frames and `waitFor`'s 1000ms is wall time, so on a starved CI runner a 410ms slide was still
  short of its end after a full second (Drawer's record has the numbers). `settled(() =>
  expect(…))` in `src/components/story-motion.ts` awaits each running animation's `finished`
  before every attempt. Any wait on geometry, a fade, a resize or an unmount after an exit goes
  through it — Drawer, Panel, DateInput, AppShell and MobileNav's stories do. A wait on layout
  with no transition (ChatComposer's `field-sizing` growth) or on focus stays on `waitFor`.
- **A spacing change is one class and every place the number is written down.** Records quote
  gutters in prose ("the same 12px"), and `GRID_GAP` is mirrored for span arithmetic in both
  `DragAndDrop.stories.tsx` and `Chart/Dashboard.stories.tsx`. Grep sibling records and `GRID_GAP`
  across `src`, and the play assertions. Every story grid of cards or blocks is on the gutter; a row
  of controls keeps its own `gap-4`.
- **Read a new dependency from its dist before planning around it.** `npm pack` it into a scratch
  folder, read the `.d.ts`, and grep the runtime for each behavior the plan leans on. Questionnaire's
  record lists what only the dist said, and two of those would have looked like bugs in our code.
- **Opacity in Figma can live on the node, not the paint.** A faded element may carry `opacity` on
  itself or an ancestor instance while its stroke reads 100%. In CSS, `bg-<token>/40` is right only
  when the faded node draws one thing; otherwise it is `opacity-40` on the wrapper.
- **A usage rule missed twice gets promoted.** A rule in a component's record never loads in
  `apps/` or another component's stories. When one is missed a second time, add it to the root
  `CLAUDE.md`'s pattern list (and `apps/CLAUDE.md`) and back it with a source-scanning test, the way
  `Menu/groups.test.ts` holds the Menu.Group rule.
