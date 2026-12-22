# HeatMap

How much, across two dimensions at once. Figma's `Heat Map` (`40004343:21701`), on
`_Heat Map / Cell` (`40004343:21697`). **Read [Chart/CLAUDE.md](../Chart/CLAUDE.md) first.**

## It is a CSS grid, not a chart

The only component in the data viz set that draws no SVG. Recharts has nothing to offer a grid of
rounded squares — no axis to scale, no path to compute, no layout to solve. The usual trick is a
`ScatterChart` with a custom shape, which buys a harder version of `grid-template-columns`.

It still goes through `ChartContainer` with **`responsive={false}`**, a prop added for it, because
`ResponsiveContainer` requires a Recharts child while everything _else_ the container does is wanted
here: the `role="img"` labeling, the hidden data table, the legend header.

`Spark` is the opposite call — it uses no container at all, because it wants none of those things.
The two are different answers to different questions, not one question at two settings.

## The numbers, and where they came from

Cell radius **4** and a **2px** gap. The gap is _derived_ rather than read: Figma's frame reports
`itemSpacing: 8`, which its GRID layout does not use as the visual gap. The real number falls out of
its own geometry — 24 columns of 39.3px in a 992px frame leaves 2.1px per gap, and 7 rows of 32.3px
in 240px leaves 2.0. Measured back out of the DOM at 4px and 2px.

`TreeMap` reports the same `itemSpacing: 8` and has the same real gap of 2 — it was taken at face
value there first and had to be corrected. **An `itemSpacing` on a Figma GRID frame is not a gap.**

**Height is computed from the row count**, not taken as a prop: a heat map's height is its data.

## Color is sequential, never categorical

Cells encode **magnitude**, so they take one hue getting darker — one of `monoScales`. The twelve
categorical colors would say that Tuesday 9am is a different _kind_ of thing from Tuesday 10am,
rather than more of the same.

**The domain is computed once over the whole grid.** Per-row scaling would make every row's darkest
cell equally dark and destroy the comparison the chart exists for — the most common way a heat map is
made meaningless. `min`/`max` override it, which is what holds a scale still across two charts that
must be compared.

All of that lives in `scale.ts` and is unit-tested, because **none of its failures is visible**: a
cell one step too dark looks exactly like a cell with a slightly higher value.

## An empty cell is drawn as nothing

`null` in, nothing out. Figma leaves gaps where there is no data and that is right — painting a
missing value with the lightest step claims a measurement of "almost none" where there was no
measurement. The sample data is deliberately sparse so the stories exercise it; it was not at first,
and the path went untested.

## Both axes are keyed by position, not by label

An axis label is display text and nothing obliges it to be unique. The sample data is the proof:
24 hours read `12AM, 1, 2 … 11, 12PM, 1, 2 … 11`, so every hour but noon and midnight appears
twice, and keying a cell `${row}-${column}` gave two children the same key eleven times over. React
logged it on every render — 176 lines out of `Chart`'s stories and 704 out of this component's,
without failing a single test, which is exactly how it sat there unnoticed.

Position is the right identity here: a heat map's rows and columns are an axis, nothing ever
reorders, and the label is the thing being _drawn_ rather than the thing being identified. So the
index is the key in all five places — the hidden table's header, its rows and cells, the two label
strips and the grid itself. `columnLabelEvery` keys by the same index, so a skipped column is an
empty cell in the strip, not a missing one.

**Duplicate keys are silent.** Nothing in `npm test` fails on them, `tsc` sees a valid `ReactNode`
and axe has no opinion, so the only signal is console noise on a run nobody reads to the bottom.
Same shape of failure as a Tailwind class naming a token that does not exist — see the root
`CLAUDE.md` on `tokens.test.ts`.

## Column labels: every column, or every *n*th

`columnLabelEvery` draws the label of column 0, _n_, 2*n*… and nothing under the rest. It exists
because 24 hours in a 340–408px card (the doc site's Best time to post) left each column about
12px, and a label cut to its own cell read "1, 1, 1, 2…". Figma's narrow card labels every fourth
hour — 12AM, 4, 8, 12PM, 4, 8 — and `4` reproduces it.

**A drawn label is centered on its column and spills past it.** That is how Figma builds it: each
`.X-Label` is a zero-width frame on the column's center with the text centered on it. In code the
cell is a `justify-center` flex box and the text `whitespace-nowrap`, so a label wider than its
column overflows both ways equally. At the default, `1`, every column is labeled and each label
still truncates to its cell, because there a spill would run into the next label.

**A number, not a formatter.** A formatter returning `''` for skipped columns looks more general,
but `columns` is also the name the tooltip and the hidden table read, so blanking it there blanks
"Tue · " in the tooltip — which is what the site card ran into and why it kept all 24 instead.
The interval leaves `columns` whole and decides only which of them are _drawn_. Nothing so far
wants a label the column name does not already say; if something does, that is a separate
`formatColumnLabel`, and it should leave the tooltip alone too.

It is not computed from the width, as the line charts' `tickInterval` is. That rule exists because
Figma has 13 date presets to reproduce; here the caller knows its own columns (hours, weekdays,
months) and the step that reads naturally for them, which no width can guess.

## The baseline

A 1px rule under the cells, 1px clear of the last row. Figma draws it as a bottom-only inside
stroke on `_Heat Map / Heat Map`, a frame 2px taller than its rows, so the code is `border-b pb-px`
and the height adds `BASELINE` (2). It was in the file from the start and the first build missed
it.

Figma binds it to `Surface/Background Emphasized`; the code uses `Surface/Border Emphasized`. They
are the same value in both themes (see Calendar's record), the border role is the one a line
takes, and it is the x baseline every other chart draws (`axisLine` in `Chart/palette.ts`). The
classes are `border-b` and `border-surface-border-emphasized` apart, not `border-b-surface-…`,
which `tokens.test.ts` cannot see.

## The tooltip is an addition to the file

Figma draws no hover state. A cell shows a color and nothing else, so without one the only way to
read an exact value is the hidden table, which sighted readers never see.

It is `ChartTooltip` positioned from local state rather than Recharts' — there is no Recharts here to
provide one — and it is **one tooltip for the whole grid**, not one per cell. A 7 × 24 grid is 168
cells, and 168 mounted popups is a real cost for something only ever visible once.

It passes `swatch="colorSwatch"`: a cell is an area, so a rule-and-marker key would draw a line that
is not there. That prop was added to `ChartTooltip` for this, mirroring `ChartContainer`'s.

## Every value by keyboard (2026-12-21)

The cells were not focusable and the tooltip was pointer-only, so a sighted keyboard user could not
read a value at all; the hidden table serves only a screen reader (site FINDINGS 30).

Now the grid is **one tab stop with a roving tabindex**, as Calendar's is: Tab lands on one cell,
the arrows move a cell at a time and stop at the edges, Home and End go to the ends of the row, and
Ctrl (or ⌘) with Home or End to the grid's corners. Tab back in returns to the cell you left. Those
are the ARIA grid pattern's keys, and nothing wraps, because a wrap in two dimensions lands
somewhere nobody predicted.

**Real focus on the cell, not a marker drawn on a focused grid.** That keeps the library's one rule:
one ring, on the thing that has focus. It is `focusRing` itself, with `focus-visible:z-10` so the
cells after it in the DOM do not paint over the ring's 4px. The tooltip is the pointer's, positioned
by the same `showAt`, and goes when focus leaves the grid. **An empty cell takes focus too**: its
ring around nothing says "no data" the way the gap does to a pointer, and it shows no tooltip, as a
pointer gets none.

The cells sit inside `ChartContainer`'s `role="img"`, as Recharts' focusable `<svg>` does on every
other chart, so the keyboard path is for sighted users and the hidden table stays the screen
reader's. axe does not treat `img` as a control, so this is not a nested-interactive violation. The
`Keyboard` story drives every key.

## Dark mode inverts the ramp, on purpose

`--data-viz-mono-a01` is the _lightest_ purple in light mode and the _darkest_ in dark. So in both
themes a higher value is the more prominent mark, and the gradient legend inverts with it. That is
the semantic layer working, not a bug to fix.

## Best practices

The family's rules are in [Chart/CLAUDE.md](../Chart/CLAUDE.md) and on the `↪ Data Viz` Docs frame;
these are the ones that are this chart's alone.

**Do**

- Use it for how much across two dimensions at once, such as day by hour.
- Pass `null` for a cell with no measurement. It is drawn as a gap, where a zero would claim that
  something was measured.
- Set the same `min` and `max` on two heat maps that will be compared. Each one otherwise scales its
  color to its own data.
- Use `columnLabelEvery` when the columns are narrow. The tooltip and the hidden table keep every
  name.

**Don't**

- Don't use it for kinds of thing. Color here is one hue getting stronger, which says more or less
  and never which.
- Don't use it when exact values are the point. Color gives the pattern, and the number is only in
  the tooltip and the hidden table.
