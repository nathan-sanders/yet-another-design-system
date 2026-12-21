# Chart

The shared chrome every chart in the library sits in: the container, the legend, the tooltip, the
swatch, the marker shapes, the palette and the axis rules. Nothing here draws a chart. It is the
`Menu`/`ContextMenu` and `Combobox`/`Autocomplete` arrangement again — the recipes live in one place
and each chart imports them rather than copying.

Figma page: **↪ Data Viz (In Progress)** (`40004316:13427`). Sections `Legend & Tooltip`
(`40004318:14467`), `Grids` (`40004318:14336`), `X-Axis` (`40004318:14868`), `Y-Axis`
(`40004318:14768`). The page's `Docs` frame (`40005299:57194`) was filled on 2026-09-18: its Preview
is the `Examples` dashboard grid (`40004343:27776`) cloned into Light and Dark, and its Best
practices block is the text at the end of this file.
`Grids` also holds `_Chart Grid / Vertical` (`40005367:19398`), the vertical-gridline grid
`HorizontalBar` draws on; its own section is `Horizontal Bar` (`40005369:19339`).

## Half the Figma page does not become code, and that is the main thing to know

Everything on that page with a **leading underscore** — `_Line Series / Segment` (16 variants),
`_Donut / Slice Sweep`, `_Radar / Areas` (20 variants), `_Line Series / Plot Point`, `_X-Axis
Presets` (26 variants) — exists because **Figma has to draw a chart by hand**, one segment at a
time, and a Figma component cannot be parameterized by a number or compute a tick from data.
Recharts does both. Those components are a *drawing mechanism*, not an API.

Reading them as a component list is the single biggest way this work could balloon: it turns roughly
15 real components into 30-plus, most of which would be re-implementations of things Recharts
already does. **Before building anything off this page, ask whether the Figma component is a
decision or a mechanism.** A segment's "Direction=Positive" is not a decision — it is what the data
did between two points.

What survives the crossing is the part that *is* a decision: the interpolation, the dash, the marker
shape, the color order, the tick rules.

## Why there is no `ChartStyle`, and no port of shadcn's container

shadcn/ui's `ChartContainer` injects a `<style>` element per chart mapping names like
`--color-desktop` onto hex values, one block per theme. It exists because its charts are handed raw
colors with nowhere theme-aware to put them.

This library has somewhere. `--data-viz-*` are **semantic tokens**: defined at `:root` in section 3
of `theme.css` and redefined in `.dark`. A mark painted `stroke="var(--data-viz-categorical-01)"`
follows the theme with no injected CSS, no second palette, no JavaScript and no `dark:` variant.
Verified by switching the Storybook theme with nothing in the component changing.

**Do not port `ChartStyle`.** It would be a second, worse copy of a tier that already exists — and it
is the exact thing the semantic layer was built to make unnecessary.

## Color rules that are not preferences

- **The categorical order is fixed and never cycled by rank.** `resolveSeries` assigns color from a
  series' index in the caller's array, not from a counter over visible ones. A palette that re-flows
  when a series is filtered out repaints the survivors and silently invalidates the legend the
  reader just learned.
- **Past twelve series, `categorical()` returns the placeholder gray rather than wrapping.** Two
  visible series sharing a color is worse than admitting the scale ran out: the reader cannot tell
  them apart and nothing signals that they should stop trying. Figma reaches the same conclusion from
  the other end — its `Chart Legend` has a `+X more` row, which `ChartLegend`'s `max` implements.
  A thirteenth series means group, facet or filter; it does not mean grow the scale.
- **Markers cycle where colors do not**, and the asymmetry is the point. A repeated *shape* is still
  separated by color, so a second channel that runs out beats no second channel.
- **A benchmark does not consume a categorical slot.** Adding a target line leaves every real series
  the color it already had.
- **Text never wears the series color** — `content-subtle` throughout, identity from the swatch
  beside it. Three of the twelve hues are illegible as text on the light canvas (yellow at 1.74:1 is
  the worst), and coloring text also removes the channel a low-color-vision reader relies on.
- **A category that is itself a scale brings its own color, and only then.** `Donut` and `Gauge`
  take `colorKey`, the property holding a slice's color (2026-10-22, from Yet Social's Brand
  sentiment, FINDINGS 51). Sentiment is the case: Positive is green because it is positive, not
  because it was first, and the app had been reassigning `--data-viz-categorical-01…03` on a wrapper
  to get there. It goes through the series' existing `color`, so the legend, the tooltip and the
  hidden table follow, and a row without one keeps its categorical color by position, so the
  fixed-order rule above still holds for the rest. `Sentiment` stories in both check the slices and
  the swatches read the three tokens. Not a way to restyle ordinary categories: two charts agree
  about "sessions" because neither overrides it.
- **The three short-contrast hues are known and parked.** The root `CLAUDE.md` records them as
  accepted. Do not "fix" them here; `accessibilityOverlay` and the outline marker shapes are the
  sanctioned mitigations.

## Stroke weights are read, never derived

The series line is **1.5px**. A marker's ring is **2px in a swatch and 1.5px on a plot point** — not
`2 × 8/12 = 1.33`, which is what scaling would predict. Every one of those numbers was read off the
Figma node. A stroke weight is not geometry and cannot be recovered from a shape's size; this file
has been caught by that before.

Shape *sizes* do scale, because Figma drew them to scale: the set is defined in a nominal-12 space
(the square's width in a 24px swatch) and multiplied by `size / 12`. The check that this is faithful
rather than approximate is Figma's own second size — the plot point's square is 8, and 13 × 8/12 =
8.67 against Figma's circle of 9. Measured back out of the DOM, all seven shapes land on the file's
numbers exactly.

**The ring is inside the shape, and the corners are round — both caught against the file on
2026-09-18.** A hollow marker is the same size as its solid twin: Figma's ring is an *inside* stroke,
and SVG's default is a stroke down the middle, so the first version drew every outline shape a
stroke-width too big. The path is now inset by half the ring before it is stroked. Corners: 2px on
the square, triangle and hexagon at swatch size and 1.75 on the diamond, read off the shape paths;
at plot-point size the triangle and hexagon keep 2 and the square and diamond are sharp. Read per
shape per size like a stroke, never scaled. And Figma rounds a polygon *inside its bounds* — the arcs
still touch the node's edges — where a plain fillet pulls a 60° apex in by the whole radius, so
`fitPolygon` grows the sharp triangle until its rounded outline fills the box the file states. The
X was the same lesson from the other side: the file's 11.4 includes the stroke's square ends, so the
arms are drawn 10 wide. The color swatch is 14 with a 3.5 radius (it was 16 / 4).

**The hexagon is written from half-extents, not an angle sweep.** Six vertices at 60° off one radius
gives a *regular* hexagon, 11.6 across for 13.4 tall. Figma's is 12 across. Stating both extents hits
the number and is easier to check against the file than trigonometry is.

## An outline shape means two different things at two sizes

At **swatch** size an outline marker is a true ring with no fill, so the rule behind it is drawn as
two pieces with a gap — a continuous rule would show through the middle and turn a hollow marker into
a struck-through one. The gap widths are per-shape and read off the file (8 for square, triangle and
hexagon; 7 for circle and diamond); deriving them from the shape's width gets the round ones wrong.

At **plot-point** size the same marker is filled with the *surface* color, because there it sits on
its own line and has to hide it.

One function serves both: `markerShape` takes `surface` as a color, so `'none'` yields the ring and
the real token yields the filled marker. That is why it is a color and not a boolean.

## A marker key can drop its line, and only one chart does

`_Swatch`'s eleven marker styles draw the shape on a rule, and `ChartSwatch` follows: the key for a
chart whose points sit on a line says both things at once. `Scatter`'s points sit on nothing, so on
2026-09-18 Figma's `_Swatch` gained a `Line` boolean wired to every marker variant's line layer, and
the code took the same word — `line` on the swatch, `swatchLine` on `ChartContainer`, carried by
context so the legend row and the tooltip row agree. Default on; `Scatter` is the caller that turns
it off. It is a chart-level statement, not a per-series one, because "my marks are points on a line"
is a fact about the chart.

## Every chart story sits on the primary surface

A chart is almost never on the canvas: in an application it is inside a `ContentBlock` or a `Card`,
and its own rules assume that surface — outline plot points, the quadrant plates and the hover halo
are all filled with `surface-background-primary` to hide what is under them. Shown straight on the
canvas a chart reads a step lighter than it will in the product and every surface-filled mark is a
white blob on gray. So `story-surface.tsx`'s `onSurface` decorator (the panel `Metric`'s stories
already used: `ContentBlock`'s radius and padding, no header) is on every Data Viz meta, and a story
that wants a narrower block says so with `parameters.surfaceWidth` rather than wrapping itself —
Storybook nests a story's decorators *inside* the meta's, so a wrapper would leave a full-width panel
around a narrow chart. Nathan's call, 2026-09-18. `Dashboard` and `Metric` already put their charts
in blocks and need nothing.

## The accessible alternative is a table, and its position is load-bearing

`ChartContainer` renders the plot inside `role="img"` with an `aria-label`, **and** a visually hidden
`<table>` of every value. An `aria-label` alone passes an automated check and leaves a screen reader
user with one sentence where everyone else has thirty-one days of data.

**The table is a sibling of the labeled plot, never a child.** `role="img"` makes its whole subtree
opaque to assistive technology, so a table inside it would be announced to nobody. Easy to get
backwards, and nothing would flag it.

**`sr-only` is on a wrapper `div`, not on the table — and that was a bug, not a style.** The utility
is `position: absolute; height: 1px; overflow: hidden`, and a `<table>` treats `height` as a
*minimum*, so a table wearing it stays as tall as its rows: invisible, but an 800px absolutely
positioned box hanging below the chart. Nothing between it and the document was positioned, so it
became document overflow — the first full-height `AppShell` grew a page scrollbar, and the page
scrolled with the pointer over the rail (Nathan, 2026-09-17). Measured: `documentElement.scrollHeight`
1161 in a 1000px viewport with the table's bottom at exactly 1161; 1000 once wrapped. The container
wraps whatever it renders, so the six charts that pass their own `table` hand in a bare `<table>`,
and the `Floating` shell story asserts the document does not scroll. The same family as
`Table.Cell`'s min-height note: a table element ignores half of what CSS says about height.

Recharts' `accessibilityLayer` is set on each chart for keyboard traversal of the points — except where
its arrows do nothing, a pie and a horizontal bar, which the container walks itself (see "A chart can
take a click on one mark" below).

## Motion

Every series sets `isAnimationActive={false}`, and so does `Tooltip`. Recharts animates in JavaScript
with its own constants — a second source of truth Figma cannot reach, which is what the motion tokens
exist to prevent.

The tooltip is the subtle one. Recharts writes `transition: transform 400ms` **inline** on its
tooltip wrapper even when series animation is off. The global `prefers-reduced-motion` clamp does
still beat it (that rule is `!important` on `*`, which outranks an inline declaration), so it was
never an accessibility hole — but 400ms is close enough to `--transition-duration-medium` (410ms) to
look like it came from the system when it did not. So Recharts' tween is off and the movement is put
back through `wrapperStyle` referencing the tokens as custom properties.

**`ChartTooltip` has a `rows` render prop, and one caller.** Its default matcher walks the series
and finds each one's payload entry by `dataKey` — the shape of every chart with one value per series.
`Scatter` is the chart that shape does not fit: Recharts hands it two entries, `x` and `y`, for one
point, with the series on the datum. Rather than teach the matcher a second shape, the chart says what
its rows are. A row's swatch is optional, because a row describing a *value* under a heading that
already names the series has nothing to echo.

**`wrapperClassName` is a trap:** Recharts puts it on `DefaultTooltipContent`, not on `Tooltip`.
Passing it to `Tooltip` type-checks and does nothing at all. Use `wrapperStyle`.

All of that lives in **one object**, `chartTooltipWrapperStyle` in `styles.ts`, used by all six
charts — it was copied inline into each of them first, which is six places to fix the next time
Recharts changes its mind. It sits in `styles.ts` rather than beside the component because a module
exporting both a component and a constant breaks Fast Refresh.

## The tooltip stacks above the chart's own overlay

That same object carries `zIndex: 10`. A donut's total and a gauge's figure go through
`ChartContainer`'s `overlay`, which is a **sibling after** the plot — so by document order it painted
*on top of* the tooltip, and hovering a slice put the tooltip behind the number in the middle.

It is deliberately **not** `overlayLayer` from `src/lib/layers.ts`. That constant is for popups
portalled to `<body>`, which have to out-rank arbitrary page content; this tooltip is a child of the
chart and only ever competes with the chart's own overlay. Borrowing the portal layer would put a
chart tooltip above a Toast.

## Tooltip values are `text-base`, not `text-sm`

Figma binds `text-base/mono regular` for a value against `text-base/normal` for its label, and
`text-base/mono bold` for the Total. **The difference between a value and its label is the face, not
the size.**

They shipped at 12px first, from a real misreading worth recording: `text-sm/mono regular` is the
**axis tick** style, where 12px is right because a tick is chrome. A tooltip value is the number the
reader came for, and shrinking it below its own label inverts the card's hierarchy. When a mono style
turns up in `get_variable_defs` output, check *which* node it was bound to.

## `ResponsiveContainer` renders nothing at zero width

Not a small chart — an empty one, which looks exactly like a broken component. `height` is therefore
a required number rather than a percentage, and the wrapper carries `min-w-0` so a flex or grid
parent cannot collapse it. When verifying in the Browser pane, pass explicit `width`/`height` to
`resize_window` first or every chart will measure as broken.

## Dates are formatted in UTC by default

These charts plot **buckets** — a day's sessions, a month's signups — and a bucket's label has to read
the same for every reader. `new Date('2026-01-01')` is parsed as UTC midnight, so local formatting
slides the whole axis back a day for anyone west of Greenwich. This was caught in the first
screenshot: the 31-day chart opened on "Dec 31". `formatDateTick` takes a `timeZone`, defaulting to
`UTC`; pass one for wall-clock times that genuinely belong to a place.

The month is written only where it changes ("Jan 1", then 3, 5, 7) — and the field comparison is done
through the *same* zone the label is written in, so "has the month changed?" cannot disagree with
what the label says.

## The axis presets became rules

Figma's 13 x presets × wide/narrow and 8 y presets are `tickInterval` plus `formatDateTick` plus
`inferXPreset`. The check that the rules reproduce the design: 31 points in a wide chart gives
`ceil(31/16) - 1 = 1`, labeling days 1, 3, 5 … 31 — exactly the sixteen labels the file draws.

**"Where it changes" means between two labels, not two rows**, and the difference was a bug for as
long as the axis had an interval. Recharts hands `tickFormatter` the index among the ticks it
*kept*, and the three date charts read `data[index - 1]` as the label before — so with every other
day labeled, tick 14 compared row 28 with row 13. On a span that crosses a month every label after
the boundary wrote the month, and at 600px "Nov 10" and "Nov 12" overlapped (Yet Project, FINDINGS
106). Nothing in a single-month story could show it, which is every story the charts had.
`dateTickFormatter` maps the index back through `tickInterval`, which is exactly what a numeric
`interval` is in Recharts (`getEveryNth`); `axes.test.ts` pins the labels and LineSeries'
`AcrossMonths` measures them. A date chart uses it rather than calling `formatDateTick` with a row.

Wide/narrow is Figma's own `Chart Breakpoint` variable (600), measured by a `ResizeObserver` rather
than declared. A zero width is treated as "not laid out yet" rather than "narrow", and the initial
state is wide, so a chart does not visibly shed its labels and put them back.

## The legend does not scale down with the chart

It is on by default and stays on — not for two or more series, but for **every** chart. Two
exceptions look reasonable and are both wrong: a single-series chart still needs the swatch to say
which color means the thing the title names (in grayscale, or for a reader who cannot separate two
hues, that mapping is the only thing carrying identity), and a chart narrowed to one data point still
plots a series. A key that disappeared exactly when a filter narrowed the data would be missing at
the moment the chart was least familiar.

`ChartLegend` therefore reads only `series`, never `data`. `legend={false}` on a chart remains the
escape hatch for when something else already names the series.

An earlier version of this file recommended the opposite for a single series, following generic
charting guidance. Nathan reversed it on 2026-08-28.

## Y-axis tops are rounded, not left to Recharts

Recharts' automatic domain ends at the largest value present and divides it by the tick count, which
is fine when the data happens to be round and poor when it is not — one value of 1,800 produced the
ticks 0, 450, 900, 1.4k, 1.8k. `niceMax` rounds the **top** to the smallest countable number at or
above the data that divides evenly by the gridline count; rounding the top is what makes every tick
round at once, since each is then `max × n / intervals`.

It only applies where the data is entirely non-negative, which is the case a zero baseline is right
for. Anything with negatives needs a floor as well as a ceiling and a midpoint pinned at zero, so it
is left to Recharts rather than half-handled.

The check that this is a fix and not a change of taste: it reproduces every scale Recharts already
got right (1,990 → 2k, 20,000 → 20k, 456 → 600) and only moves the bad ones. `axes.test.ts` pins
that.

## The interactive legend, and the rule it depends on

Figma's `Chart Legend Buttons` — on Donut, Gauge and Radar, the charts where series overlap and
switching one off is how you read the others. `interactiveLegend` on `ChartContainer` turns it on for
any chart; it is off by default, because a legend that looks clickable and is not is worse than a
plain one.

**A row becomes a `<button>` only when `toggleSeries` is present in context.** Deriving the affordance
from the capability means the two cannot disagree — the same "derive it, do not declare it" rule as
Button's icon-only form.

**The whole feature rests on color being assigned before the filter, not after.** `resolveSeries`
numbers the full series array; `visibleSeries` is a filter over the result. So switching one series
off leaves every other one the color it already had. Assigning color to the *visible* list instead
would repaint the survivors on every click and silently invalidate the legend the reader had just
learned — which is the same failure the fixed categorical order exists to prevent, arriving through a
different door. Verified by reading the fills before and after a toggle: `01,02,03,04,05,06` becomes
`01,03,04,05,06`, not `01,02,03,04,05`.

A switched-off row keeps its place — you have to be able to click it back — and carries **two**
signals, the placeholder gray and a strikethrough, because a color change alone is a poor way to
state a binary. The state is `aria-pressed`, not `aria-hidden` or `disabled`: it is a toggle that is
still available.

Plots read `useVisibleSeries()` rather than `chart.visibleSeries` directly. The `?? []` fallback
looks harmless and is not — a fresh array every render defeats every `useMemo` downstream of it.

## `overlay`, and the `role="img"` trap for the second time

A donut's total and a gauge's figure go through `ChartContainer`'s `overlay`, rendered as a
**sibling** of the `role="img"` plot. Inside it, they would be numbers no screen reader could reach —
exactly the mistake the hidden data table is positioned to avoid, arriving in a second place. If a
third thing ever needs to sit over a plot, it goes here for the same reason.

## `plotWidth`

The container already measures its width for the breakpoint, so it publishes it. One chart needs it:
a **semicircle cannot size itself from Recharts' rules**, which derive a pie's radius from
`min(width, height) / 2`. That is right for a full circle and leaves a gauge at half the size it
should be, because a half circle needs `R` of height but `2R` of width. See the Gauge record.

## The hover cursor is the accessibility overlay, not a gridline

The crosshair on a line or area chart, and the band behind a bar chart's category, both take
`Data Viz/Utility/Accessibility Overlay` via `cursorHighlight`.

**They used to take `gridline`, and it was too light to see.** The two tokens are one line apart in
the file and a world apart in what they are for: a gridline is scenery a reader looks *past*, while a
cursor is the one element they are actively following. Reusing the quietest color in the chart for
it had it vanishing over the data.

The overlay token is the right home because a hover highlight has exactly the job it was made for —
sitting over the data and staying visible against whatever is under it, in either theme, without
being ink that competes with the marks. The band takes it at a lower opacity than the rule, because a
band is larger.

## A chart that fills its box exactly has nowhere to draw its own decorations

Donut and Gauge draw the hover halo **outside** the ring. Both originally sized themselves to fill
the plot box, so the halo was cut off top and bottom, and the gauge's apex was clipped even at rest
because the separator stroke straddles the outer edge.

Two things worth carrying forward. First, **the bug only appeared on hover**, so a screenshot at rest
proved nothing — the same reason the stacked-bar gap needed a measurement rather than a picture.
Second, the fix belongs in a pure function (`donutRadius`, `gaugeGeometry`) precisely so it *can* be
tested: `polar.test.ts` asserts the invariant — everything drawn, halo included, lands inside the box
— across a range of sizes, rather than pinning one number that happens to be right today.

Before adding anything that paints outside a mark's own bounds, check the chart has reserved room for
it.

## `plotWidth` is 0 in a hidden browser tab, and it looks like a geometry bug

The `ResizeObserver` above never fires in a tab that is not being rendered — the callback is
delivered as part of the rendering steps, which a hidden tab does not run. So `plotWidth` stays 0 and
every chart that derives geometry from it takes its percentage fallback instead: Donut measured a
121.5 outer radius (`90%` of Recharts' own max) against the 132 its code computes, and Radial's rings
landed on Recharts' defaults.

**Nothing is broken in those charts; the measurement is.** `document.hidden` is the tell, along with
`requestAnimationFrame` never running. When the Browser pane is hidden, measure in a real browser —
a short Playwright script against the Storybook iframe — rather than trusting what the pane reports.
Same family as the animation clock never advancing there.

## A chart can take a click on one mark

Added 2026-10-19 for Yet Social, where a number on a report opens the messages behind it
(`apps/social/FINDINGS.md` 76). `Donut` and `Gauge` take `onSliceClick`, `LineSeries` and
`AreaSeries` `onPointClick`, `HorizontalBar` `onBarClick`. The mechanism is in `clicks.ts`, its two
components in `ChartClickParts.tsx` (apart only for Fast Refresh), and `ChartContainer`'s
`onRowActivate`; each chart wires only its own marks.

**Three ways in, because each serves someone the others do not.**

- **The pointer, on the mark.** A slice and a bar take Recharts' own `onClick`. A line or an area is
  too thin to aim at, so the click goes on the chart and lands on whichever day the tooltip is
  showing — hover anywhere in a column and the tooltip is about that day, so a click there is too.
  A click on a mark (a line's dot, an area's fill, a bar) also says which series.
- **The keyboard, on the plot.** Tab to the chart, arrow to a mark, **Enter or Space** opens it.
  `ChartActiveRow`, rendered inside the Recharts chart, keeps the row the tooltip is on where the
  container's key handler can read it. The container takes the key in the **capture** phase: Recharts'
  own Enter only toggles the tooltip off, and Space would scroll the page.
- **A screen reader, in the hidden table.** The plot is inside `role="img"` and invisible to
  assistive technology, so the keyboard path does nothing there. Each row header in the hidden table
  becomes a `<button>` named after the row (`ChartRowHeader`). They are `tabIndex={-1}`: the table is
  visually hidden, and a tab stop nobody can see is a focus ring lost off screen. Browse mode reaches
  them without the tab order, and a sighted keyboard user has the plot.

**`index` is into the caller's `data`, never Recharts'.** A donut drops the slices its legend has
switched off before Recharts sees them, so Recharts' index is the wrong row as soon as one is
hidden. `indexOfRow` maps back by identity, then by the name or x key. `Donut`'s `SliceClick` story
switches Chrome off first to prove it.

**`series` is set only when something said which.** A pointer click on a mark carries it. The
keyboard, the hidden table and a click on empty space in a column cannot tell three lines apart, so
a chart given several series leaves it unset and the row stands for all of them; a chart given one
always sets it. It is the caller's own series object.

**Recharts' arrows do nothing on two shapes, and the container walks those itself.** On a pie the
key handler steps through the tooltip axis's domain and a pie has none; on a `layout="vertical"`
bar chart it stays on the first row. Its keyboard state cannot be set from outside — but Recharts
ranks a pointer above its keyboard, and a pointer can be simulated. So `keyboard="slices"` (Donut,
Gauge) and `keyboard="rows"` (HorizontalBar) make each arrow move a synthetic pointer to the next
mark: a `mouseout` with the next sector as `relatedTarget` for a slice, a `mousemove` at the middle of
the row's band for a bar. The tooltip, the halo and the hover band then follow the keyboard exactly
as they follow the mouse, and Enter opens through the same path. This fixed arrow keys on all three
charts whether or not they take a click — before it, a donut's arrows silently did nothing. Home and
End go to the ends, and it wraps. `'rows'` finds the rows by their y-axis labels, which are one per
row only because `categoryYAxisProps` sets `interval: 0`.

**A third shape has no keyboard at all: a treemap (`keyboard="tiles"`, 2026-12-21).** Recharts'
`Treemap` has no `accessibilityLayer`, so the container makes its own `role="img"` plot the tab
stop (with `focusRing`, since there is no `<svg>` tab stop to ring), shows the first tile on
keyboard focus (`enterMarks`), and walks the tiles as it walks slices. HeatMap, which draws no
Recharts at all, does its own roving tabindex instead; see its record.

**And two have a tab stop whose arrows go nowhere (`keyboard="marks"`, 2026-12-21).** On a
sankey, Recharts' arrows step an axis it does not have: the tab stop showed the first flow and
stopped. On a scatter they stepped the first series' points and went blank past its last, so every
other series was out of reach. Both keep Recharts' tab stop; the container shows the first mark on
keyboard focus itself (Recharts' own focus tooltip did not show under a scripted Tab) and walks the
marks as it walks slices. `'tiles'` and `'marks'` find their marks by **`data-chart-mark`** (the
name the tooltip shows), which each chart puts on its own shapes, sorted by
`data-chart-mark-order`. **Not DOM order**: Recharts moves a hovered scatter point into the
active-dot layer, so the DOM reorders under the walk.

**Testing it.** `userEvent.click` on a Recharts group dispatches on the `<g>`, and Recharts' handler
is often on the shape inside it (`.recharts-active-dot`'s circle). Hover and wait for the tooltip
before clicking a line or an area: the chart's `onClick` reads the hovered index, and a press with
no hover first has none. The `*Click` stories on all five charts do all three ways in.

**A click that arrives with its own move is lost on a slice, and it looks like a bug.** Recharts
throttles pointer moves to the next frame, so a tool that moves and presses in one instant (the
Browser pane's `left_click`) gets the hover's re-render *between* mousedown and mouseup: the slice
is redrawn as its active shape under the pointer, the two events land on different elements, and
the browser fires no click — the halo appears and nothing opens. A person's pointer arrives first.
Hover, wait a frame, then click; measured in Yet Social, that opened the slice every time. The
first reading blamed focus moving onto the sector; a fix for that changed nothing and was taken
back out.

**The focused plot wears `focusRing` (2026-12-21).** It showed Chrome's default focus outline,
because the surface is Recharts' `<svg>` and carries no class of ours. `focusRingOnPlot` in
`src/lib/focus.ts` is the same ring reached by a descendant selector, set on the container's
`role="img"` box, so every chart in a `ChartContainer` gets it; TreeMap, whose plot is the box
itself, wears `focusRing` directly. A box-shadow paints on an outer `<svg>` (measured), and a real
pointer click shows no ring. LineSeries' `FocusRing` story stands for every chart. A scripted
`userEvent.click` cannot test the no-ring-on-click half: Chrome reads a scripted focus as keyboard
(see `focusRingUnhovered`), so that half was checked with a real pointer.

## Left for later, deliberately

- Figma's `Chart Key / Metric` and `_Swatch Label` are absorbed into `ChartLegend`'s row and
  `ChartTooltip`'s row rather than being separate components. Split them out if a third caller
  appears.

## The dashboard can be the user's, and the charts follow the row

`Data Viz/Dashboard` has three stories. `Reference` and `Everything` are the family's integration
test — every chart, one `BentoGrid`, one set of rules — for a dashboard whose layout is the
*designer's*. **`Composable` is for a dashboard whose layout is the user's**: the same charts on
`DragAndDrop`'s rows, carried between rows by the grip, resized by the column with the strip between
two blocks and by height with the strip under a row. Mixpanel Boards, in this library's parts. It
owns nothing: the board's state and every change to it come from `DragAndDrop`'s `board.ts`, so it
is a `useState<Board>` and a few handlers around parts that already exist.

**The row owns the chart's height.** A chart's `height` is a number (see "A chart that fills its
box exactly…" above — it was never a percentage), which is exactly what makes this work: the block
passes `rowHeight - CHART_CHROME` down, where the chrome is the 48px header, the 16px under the
content and a legend row with its 16px gap, and the plot re-measures its width on its own. A chart
without a legend sits 40px short of the row, which is slack, not overflow; charts that size
themselves some other way (`HeatMap`'s `cellHeight`) are not on this board for that reason.

**A legend is a list.** `getAllByRole('listitem')` inside a row finds the legend entries as well as
the blocks — the `ComposableKeyboard` story scopes to `:scope > [role="listitem"]` for that reason,
and any test that counts a row's blocks has to.

## Best practices

The same text as the Best practices block on the `↪ Data Viz` Docs frame (`40005299:57201`). Change
a rule here and change it there in the same sitting. These are the family's rules — the ones that hold
across every chart — and each chart's own record adds the ones that are its alone.

**Do**

- Pick the chart by the question. Change over time is a line or an area, amounts per category a
  bar — on its side when the category names need the room — parts of one whole a donut, two
  measures against each other a scatter.
- Keep the legend on, even for one series. The swatch is what says which color and shape mean the
  thing the title names.
- Keep every series in the order the data was given. Color and marker come from position, which is
  what lets two charts on one dashboard agree.
- Put a chart inside a Content Block. The block owns the title and the overflow menu; the chart owns
  the plot.
- Give every chart a label that says what it shows, as a sentence. It is the accessible name and the
  hidden table's caption.

**Don't**

- Don't put more than twelve series on one chart. Past twelve the scale returns gray on purpose;
  group, facet or filter instead.
- Don't color text in the series color. Identity comes from the swatch beside it, and three of the
  twelve hues are illegible as text.
- Don't add a target as a series. A benchmark takes the neutral gray and a dashed line, and no
  categorical slot.
- Don't dash a gridline. A dashed line means a projection or a benchmark, and it has to stay the only
  dashed thing on the plot.
- Don't animate a chart. Motion comes from the tokens, not from the chart library.
