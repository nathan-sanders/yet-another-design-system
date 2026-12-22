# TreeMap

Parts of a whole, when there are too many parts for a donut. Figma's `Tree Map` (`40004343:24130`),
on `_Tree Map / Data Group` (`40004343:24124`). **Read [Chart/CLAUDE.md](../Chart/CLAUDE.md) first.**

It answers the same question [Donut](../Donut/CLAUDE.md) does and keeps working where a donut stops:
past about six slices a donut's small arcs are unreadable, while a treemap's small rectangles are
merely small. The cost is that readers compare **areas** here rather than arc lengths, which they do
less accurately — so it is right when the story is "these few dominate" and wrong when two similar
values have to be told apart.

## `type="flat"`, and the hour that cost

Recharts' `nest` is a **drill-down** mode: it renders one level and waits for a click. A nested
dataset came out as an empty chart with a legend above it — the SVG contained
`recharts-treemap-depth-1` layers holding empty `<g>` elements, which is what pointed at the cause.

`flat` renders the leaves, and the squarified layout still solves the top level first and recurses
into each group's rectangle — so groups stay contiguous and the colors read as regions rather than
confetti, which is the thing `nest` sounded like it was for.

**The tile renderer tests for leaves by looking for children, not by counting depth.** Recharts calls
`content` for every node including the invisible root and each group rectangle, and without the check
the groups paint solid over their own tiles. Depth was the obvious test and is the wrong one —
`depth` means different things under the two `type` modes, so a depth check would break on a prop
change elsewhere. "Has no children" is what a tile actually is.

## Color belongs to the group

Every tile in a group shares one hue, so the twelve-color scale counts **groups**, not tiles. That
is what lets a treemap show forty rectangles without needing forty colors, and it is why the legend
names three things above eleven tiles.

## The only chart whose marks carry their own text

Every other chart here keeps text outside the data, because several of the twelve categorical hues
are illegible underneath it. A treemap has nowhere else to put a label, and Figma solves it with a
**plate**: a translucent panel behind the text using `Data Viz/Utility/Accessibility Overlay` at its
own 55%.

That token's first job is outlining a mark that cannot separate from its ground. This is a second,
and it works for the same reason — it is the neutral at 55%, exactly what a legible plate needs, and
it **flips with the theme** (`neutral-900` in light, `neutral-100` in dark), so `content-inverse` is
the right text color in both. Verified in dark, where the plates invert to light with dark text.

**Figma binds `Overlay/Text` for the metric line, and that token does not exist** — no `Overlay/*`
token is in any of `tokens/*.json`. `content-inverse` stands in and is correct in both themes. The
gap is in the file, not here.

## The value goes *inside* the plate

The plate grows to hold both lines — label above, value below — and its width is the wider of the
two. The value was drawn *under* the plate at first, straight onto the tile, which put 10px text on a
saturated categorical fill: exactly what the plate exists to prevent, and it read as a caption that
had fallen off its label.

## The tooltip swatch comes from the datum, not the entry

Recharts puts a *series* color on a tooltip entry, and a treemap has no series — every tile shares
one `dataKey`. So the entry's `color` is undefined and the fallback painted every swatch in
`currentColor`, which is the text color: **every tile's key came out black.**

`ChartTooltip` now reads `payload.groupColor` (then `payload.fill`) before falling back to the
entry's color. Worth knowing generally: a chart whose *marks* carry the color rather than its
series will hit this, and a pie is the other one.

## A label that will not fit is dropped, not narrowed

The plate is sized to its text (roughly 7.2px a character at 12px mono — mono is the one face whose
width can be counted rather than measured, which is what makes this possible in an SVG with no layout
engine).

**Clamping the plate to the tile does not work**, and was the first attempt: SVG text neither wraps
nor clips to its box, so the plate shrank and the text carried on into the next tile. "Retarget" hung
off its own rectangle. A label clipped by its tile is worse than no label, and the value is still in
the tooltip and the table either way — so below the width its text needs, a tile gets no label.

Pinned by measurement rather than by eye: with the long-tail data, nine tiles render four labels and
**none** of them falls outside a tile's bounds.

## The gap comes out of the tile, and it is 2px

Recharts hands over rectangles that already tile the space exactly, so the separation is taken *out
of* each tile rather than added between them. Third instance of one idea, after the stacked bar's
segment gap and the donut's slice separator: **white does the separating**, and no ink is spent on a
border.

**The gap is 2px, the same as the heat map's — not the 8 the file reports.** Both frames say
`itemSpacing: 8`, and in neither is that the visual gap: Figma's GRID layout does not use it as one.
The heat map's real number was derived from its own geometry; this one was taken at face value, and
8px made the tiles read as separate cards rather than parts of one shape.

Same trap, caught once and missed once — so the rule is worth stating plainly: **an `itemSpacing` on
a Figma GRID frame is not a gap.** Derive it from the frame's own arithmetic, as
`_Heat Map / Heat Map` was.

## Every tile by keyboard (2026-12-21)

Recharts' `Treemap` takes no `accessibilityLayer`, so the chart was not even a tab stop and the
tooltip was pointer-only (site FINDINGS 30). `ChartContainer` now takes `keyboard="tiles"`, a third
shape for its mark walk beside Donut's `'slices'` and HorizontalBar's `'rows'`:

- the `role="img"` plot becomes the tab stop (`tabIndex={0}`, the library's `focusRing`), since
  there is no `<svg>` tab stop to lean on;
- keyboard focus shows the first tile's tooltip (`enterMarks`, `:focus-visible` only, so a click
  that focuses the plot keeps the tile it is pointing at);
- the arrows walk the tiles by synthetic pointer, exactly as slices are walked: a treemap's tooltip
  is per tile, on enter, like a pie's. Right and Down forward, Left and Up back, Home and End to the
  ends, and it wraps; blur takes the pointer back off.

The walk finds tiles by `data-chart-mark` (the tile's name) on each leaf's `<g>`, so it goes in
the order Recharts draws them: group by group, largest first. That is not a spatial order, and a
treemap has none to offer: the arrows mean next and previous, as on a donut. The `Keyboard` story
drives it and checks every tile is on the walk.

**A page scroll under a resting pointer hides the tooltip** (measured on the doc site). That is
Recharts answering a real pointer event, and Donut does the same; the next arrow brings it back.

## Best practices

The family's rules are in [Chart/CLAUDE.md](../Chart/CLAUDE.md) and on the `↪ Data Viz` Docs frame;
these are the ones that are this chart's alone.

**Do**

- Use it for parts of a whole when there are too many for a Donut and a few of them dominate.
- Group the tiles by what the color should say. A group shares one hue, and the legend names the
  groups.
- Keep tile names short. A name that doesn't fit its tile is dropped, and stays in the tooltip and
  the hidden table.

**Don't**

- Don't use it when two close values have to be told apart. Areas are harder to compare than
  lengths; use a Horizontal Bar.
- Don't turn the legend off. The tiles carry their own names, and nothing else on the chart names
  the groups.
