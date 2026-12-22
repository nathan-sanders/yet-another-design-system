# Metric

The labeled-number family: `Metric`, `MetricCard`, `MetricGrid`, `TrendBadge`. Figma's `Metric Grid`
section (`40004341:12479`). **No Recharts anywhere in this folder** — it is layout, and it is what
the top row of a dashboard is made of.

## Two of the four are wrappers, and that is the point

Figma builds its own components out of components this library already ships, and every token lines
up. Reading that off the file is what made this the smallest batch of the four:

| Figma contains | We reuse | The match |
|---|---|---|
| a `Badge` instance | `Badge` | `color="green" \| "neutral" \| "red"` already emit `bg-decorative-{hue}-background text-decorative-{hue}-foreground`, exactly what Figma binds. `min-h-5` is its 20px; `startIcon` renders at 14px, its size. |
| a `Card` instance | `Card` | `emphasis="subtle"` is already `bg-surface-background-subtle border-surface-background-subtle` — Figma fills *and* strokes with that token. `padding={3}` is its 12px; `rounded-md` is its radius 8. |

So `TrendBadge` contributes one thing — a number mapped to a direction — and `MetricCard` contributes
one thing: the pairing. Neither should grow padding, a radius or a color of its own; the moment
either does, it is a second badge or a second card.

## `TrendBadge` keeps direction and sentiment apart

**Direction comes from the sign.** `trend={8}` is up, `trend={-3}` down, `trend={0}` neutral. Taking
a number *and* a direction would let the two contradict each other — the same reasoning that removed
Button's `iconOnly` and Slider's `range`.

**Sentiment is a separate question, because "up is good" is not universal.** Sessions rising is good;
churn, load time, cost and error rate rising are not. `goodDirection="down"` flips the **color** and
leaves the **arrow** alone: the arrow reports what the number did, the color says how to feel about
it. A component that fused them would be wrong on roughly half of every dashboard, and the failure
would look like a design choice rather than a bug.

## The value is mono and tabular; a hero number would not be

`text-xl` mono bold against a `text-base` sans label, straight from Figma. Mono and `tabular-nums`
because a row of four of these has to align down a dashboard.

That is the **opposite** of the rule for a hero figure, where proportional digits look better —
`tabular-nums` gives every digit the width of a `0`, and at display sizes a number like `121` reads
loose. At 18px in a row, alignment wins; at 48px alone, fit does.

## The spark sits on the value's baseline, and carries no fill

The spark spans the whole block's height beside the label and the number — but its **bottom sits on
the value's baseline**, about 10px above the bottom of the value's line box. That difference is
invisible on a line spark, whose path rarely reaches the bottom of its box, and obvious on a **bar**
spark, whose bars always do.

**How, and why not the two simpler answers:**

- Aligning the row to `items-end` puts the spark on the line box's *bottom*, which is the descender
  gap too low. That is what shipped first.
- Moving the spark into the value's row with `items-baseline` gets the baseline right and wrecks the
  card: a 36px spark inside a 24px line grows the row to 46, pushes the card from 86 to 100, jams the
  spark under the label and leaves dead space beneath the number. **Correct alignment, worse
  component** — worth remembering as the shape of that mistake.
- What works is the row staying `items-end` with the spark wrapped beside a **zero-width strut**
  carrying the value's own typography. The strut has a real text baseline; the spark is a box with no
  text, so flexbox synthesizes one from its bottom edge, and `items-baseline` between the two lands
  that edge on the strut's baseline. The wrapper's own bottom is still the line box bottom, so it
  aligns with the block as before.

The strut earns its slight cleverness by deriving the descender gap from the font's real metrics at
`text-xl`. A hardcoded `mb-2.5` is the same 10px today and silently wrong the day the type scale is
regenerated from Figma — which is a thing that happens here.

Measured: card height back to Figma's 86, the value's baseline and the spark's bottom both at the
same pixel, and the bar spark's lowest mark on that line.

And it is `type="line"`, not `area`. Beside a number the fill is the loudest thing in the card while
carrying nothing the line does not — the shape is the whole point, and a wash under it competes with
the value for the eye. `area` earns its fill where a spark stands alone.

## `Metric` has no card, and that is what makes the donut work

A `Metric` is content: no background, no border, no padding. `MetricCard` is the version with a
surface — and `Donut` and `Gauge` put the *same* component in the middle of a ring, where a card
would be wrong. That split is why the metric in a donut's hole needed no new component.

**The trap that comes with it:** `--surface-background-subtle` and `--surface-canvas` are the same
stone in both themes, so a `MetricCard` sitting straight on the canvas is **invisible**. `Card`'s own
record warns about this and a metric row was the first thing to walk into it. These belong on a
primary surface — inside a `ContentBlock`, which is where Figma draws them too, and what every story
here does.

## Why `MetricGrid` exists next to `BentoGrid`

It very nearly does not, and the question was asked before building it: `BentoGrid` already does
columns and a gutter.

**The difference is what happens on a phone.** `BentoGrid` collapses to one column, which is right
for content blocks — a chart at half a phone's width is unreadable. Four *numbers* are not: they stay
legible two-up, and stacking them turns a glance into four screens of scrolling. So `MetricGrid`
collapses to **two** columns and stops.

That is the whole of its reason to exist. **If it stops being true, delete this component and use
`BentoGrid`** — from the outside the two look like duplicates, and without this note someone would be
right to remove it.

## TrendBadge says its direction (2026-12-21)

The arrow is an `aria-hidden` Icon, and the default format is the bare magnitude (`8%`), so +8 and
−8 read the same. The badge now leads with visually hidden "Up", "Down" or "No change", so it reads
"Up 8%". A custom `formatTrend` that writes its own sign reads "Up +8%", redundant but never wrong.
The `TrendDirection` story asserts the text. Site FINDINGS 31.

## Best practices

The family's rules are in [Chart/CLAUDE.md](../Chart/CLAUDE.md), and they are about plots. These are this
family's own.

**Do**

- Format the value before you pass it. The component prints what it is given.
- Set `goodDirection="down"` when a rise is bad news: churn, cost, load time. The color changes
  sides, and the arrow still says what the number did.
- Put metric cards on a primary surface, such as inside a Content Block. A card is the same color as
  the canvas, so there it disappears.
- Lay a row of cards out in a `MetricGrid`. On a phone it keeps two across, where a Bento Grid would
  stack them.

**Don't**

- Don't put a `MetricCard` in the middle of a Donut or a Gauge. Use `Metric`, which has no surface
  of its own.
- Don't put an `area` spark beside the number. The fill is louder than the value; use a line.
