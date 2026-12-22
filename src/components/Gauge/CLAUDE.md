# Gauge

The same parts-of-a-whole, folded into a half circle. Figma's `Gauge` (`40004343:23422`), section
`40004343:23420`. **Read [Donut/CLAUDE.md](../Donut/CLAUDE.md) first** — this shares its data shape,
its slice separator and its hover halo.

## Why it is not a `Donut` prop

Folding a donut in half turns the hole into a **shelf**. A donut's center content is centered in a
ring; a gauge's sits under an arch, because the arc's own center is at the bottom edge of the box.
Those are different layouts, and a `semicircle` boolean on `Donut` would be a prop that changes where
another prop renders — which is how one component quietly becomes two.

## Two numbers that are not the donut's

**Inner radius 80%**, against the donut's 72% — Figma's `_Gauge / Slice Sweep`. The same band
stretched over half the sweep reads much heavier, so a gauge at the donut's ratio looks like an arch
rather than a gauge, and it crowds the figure underneath.

**The radius is computed, not a percentage.** Recharts sizes a pie from `min(width, height) / 2`,
which is right for a full circle and leaves a gauge at roughly half the size it should be: a
semicircle needs `R` of height but `2R` of width, so the radius it can actually afford is
`min(width / 2, height)`. Recharts has no way to know that, so the gauge reads `plotWidth` off the
chart context — the container is already measuring for the breakpoint, so the number is free.

Before this, the gauge rendered at half size with its metric overlapping the ring. It looked like a
styling problem and was an arithmetic one.

**And the arc is kept clear of the box edges**, which is a second, separate correction. Sized to fill
exactly, a gauge's apex is clipped flat at rest — the separator stroke straddles the outer edge, so
half of it falls outside — and the hover halo has nowhere to go at all. `gaugeGeometry` subtracts
`POLAR_MARGIN` and puts the center just above the bottom edge rather than on it, so the flat radial
ends keep their stroke too. Pinned in `Chart/polar.test.ts`.

## `onSliceClick`

A click on a slice, Enter or Space on the focused chart, or the slice's button in the hidden table
opens it, with the row, its index into `data` and its name. The index stays right after the legend
has switched slices off, because it is mapped back from the row rather than taken from Recharts. The
arrow keys walk the slices (`keyboard="slices"`), which Recharts' own layer cannot do on a pie. All
of it is shared, and written up in the Chart record, and identical to `Donut`'s. Story: `SliceClick`.

## What a gauge is for

Progress toward one thing: a budget spent, a quota filled, a score out of a maximum. It is the
weakest of the three polar charts at comparison — half a circle gives every slice half the arc a
donut would — so reach for it when the story is "how far along", and for `Donut` when it is "of
what".

## Best practices

The family's rules are in [Chart/CLAUDE.md](../Chart/CLAUDE.md) and on the `↪ Data Viz` Docs frame;
these are the ones that are this chart's alone.

**Do**

- Use it for how far along one thing is: a budget spent, a quota filled, a score out of a maximum.
- Give what is left a row of its own. The slices always fill the arch, so without it any amount
  draws as full.
- Put the figure in `center`. It sits under the arch, where the eye lands first.

**Don't**

- Don't use it to compare parts. Half a circle gives every slice half the arc a Donut would.
- Don't use it for a task that is still running. A Progress Bar announces its value and can say that
  the end isn't known.
