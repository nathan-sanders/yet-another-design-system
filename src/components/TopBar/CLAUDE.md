# TopBar

The page header that sits above the content, beside a `SideNav`.

## Figma

| Thing | Node |
|---|---|
| Top Bar (Start / Middle / End slots, each with a `Show …` boolean) | `40005672:9442` |
| ↪ Top Bar page | `40004591:41531` |

## Decisions

**It belongs with `SideNav`, not with `TopNav`.** Nathan's rule, and the layout agrees: this and
`TopNav` are both full-width strips at the top of the page, and stacking them buys a second row of
chrome and no information. `TopNav` already has a `utilities` slot for the things that would
otherwise come here. Nothing in the code enforces it — a `<header>` above a `<nav>` is legal, and
occasionally what you want — but the doc block says so at the top, because the pairing is the kind
of thing that is obvious while drawing it and invisible six months later.

**Different tier from the navigation components.** `SideNav` and `TopNav` paint from `--nav-*`,
which does not follow `.dark` on any mode but `canvas`, the default. This one is ordinary semantic tokens: it is
part of the page rather than part of the navigation surface, so it follows the theme like everything
else and the Storybook **Nav** toolbar does nothing to it. The `WithSideNav` story exists mostly to
show those two tiers side by side and independent, so it pins `neutral-inverse`: on `canvas` the
rail and the page move together and there is nothing to see.

**Three slots named for where they sit, since 2026-09-25.** Nathan replaced the `Type` =
Default | Breadcrumbs set (`40004511:34845`, now deleted) with one component whose slots are
`Start Slot`, `Middle Slot` and `End Slot`, each paired with a `Show …` boolean. The props followed:
`breadcrumbs` / `search` / `actions` became `start` / `middle` / `end`. A slot is shown when you
pass it — the booleans are Figma's way of saying what an absent prop already says. Every Figma
instance (25 direct, 4 nested in the App Shell previews) was swapped with its slot contents cloned
across unchanged; the old `Type=Default` bars became `Show Start Slot` off.

**The wash belongs to the search, not to the bar.** In the new component the
`Surface/Overlay Subtle` fill and radius 8 sit on the `Search` frame *inside* the Middle slot, so
they are content now: `TopBar.Search`. The bar stays generic — it does not know a trail from a
title — and the file's no-trail bars carry an unwashed `Search` frame, so those callers pass the
field bare.

**The end container renders even when empty.** It is one of the two `flex-1` ends
whose equality centres the middle when `start` is present, which is Figma's FILL / FIXED / FILL.
Dropping it when there is no `end` would quietly slide the middle left and change the layout.
Same arrangement `TopNav` uses.

**The bottom rule is `border-b`, not a `Divider`.** Figma draws it as a Divider instance spanning
the full width, and the root *additionally* carries a `strokeBottomWeight` binding with no stroke
paint behind it — a dead binding, and evidence a border is what was meant. A real `Divider` renders
`role="separator"`, which under a toolbar announces chrome as structure; `Tabs` and `Accordion` both
made this call already.

**Unlike `NavItem`, this border is a real CSS border.** That looks inconsistent next to the
`inset-ring` two components over, and it is not: `NavItem`'s stroke is `align: INSIDE`, which adds
nothing to the Figma frame, so a border there measured 2px too tall. Here the Divider is a *separate
child at y=56*, outside the 56px frame — so the rule genuinely is a 57th row and `border-b` adding
1px is the faithful translation. Measured 57 with the rule, 56 without. Read `strokeAlign` before
assuming which case you are in.

**A `<header>`, so it is the page's banner landmark.** With `SideNav`'s `<nav>` beside it a screen
reader gets two named regions and a sensible skip target.

**That has a real constraint, and axe found it.** A document gets exactly one banner, so the `Slots`
story — four bars on one page — failed `landmark-no-duplicate-banner` the first time it ran. Nesting
each one in a labelled `<section>` takes the banner role away and leaves an ordinary header, which is
both the fix for the story and the escape hatch for a page that genuinely needs two of these. The
same story also had to give its two trails distinct names: two `<nav>`s both called "Breadcrumb" are
one landmark twice over as far as `landmark-unique` is concerned.

**Every slot fills its equal share; the 600px cap is on the content (2026-09-25).** Figma's three
slots are all FILL, the Middle slot is CENTER-aligned, and the 600 max lives on the `Search` frame
inside it. So each slot is `flex-1`, and the middle stretches its child with `*:flex-1` and caps it
with `*:max-w-150` — on the child, so a field passed bare gets the cap too, and `TopBar.Search` adds
only the wash and the radius. An earlier version capped the *slot*, which let the two ends grow past
it on a wide bar; Nathan asked for all three to fill.

`max-w-150`, not `max-w-[600px]`: Tailwind v4 reads a bare number as that many `--spacing` steps, so
150 × 0.25rem is exactly 600px, and it matches the `max-w-100` and `max-w-200` already in the
library. It also scales with the root font size, which an arbitrary pixel value would not.

**The cap rarely bites with a trail.** Three equal thirds of a 1504px bar are 488 each, so the
search fills its slot; the 600 only applies past roughly 1850, and then the search sits centered in
the middle third while all three slots keep filling.

**Without a trail the search takes the start slot (2026-09-25).** Nathan's call, and every
no-breadcrumb bar in the file now has the search in `Start Slot` with `Show Middle Slot` off. A
middle with nothing either side of it has nothing to be centered between; in the start it sits at
the left edge and fills its half of the bar up to 600. The start slot stretches and caps its content
with the same `*:flex-1 *:max-w-150` rule as the middle, so a trail there is simply laid out wider
than it draws — the breadcrumb items still sit where they did.

**The search is `appearance="ghost"`, in the stories at least.** Figma instantiates
`Input Group / Appearance=Ghost`, which draws no border until focus — the bar reads as a magnifier
and a placeholder rather than a boxed field, and the default appearance puts a second rectangle
inside the one the bar already has. The slot takes whatever you give it; the stories give it what the
file draws.

**16rem for the search, where Figma says 259px.** That is 3px off `width/w-64` and reads as
hand-sizing rather than a decision, so it went to the token.

## Measured

At the default theme, against the Figma frames (re-measured 2026-09-25 after the slot change):

| | Figma | Measured |
|---|---|---|
| Height / padding / gap | 56 / 12 / 8 | 56 min (57 with the rule) / 12 / 8 |
| Bottom rule | 1px `Surface/Border` | 1px solid, `Surface/Border` |
| Background | none | transparent |
| Slots, 1504 / 2352px bar | equal FILL | 488 ×3 / 771 ×3 |
| Search cap | 600px (on `Search`) | `*:max-w-150` → 600 on a 2352px bar, 876 either side |
| Search width, 1504px bar | fills its third | 488, 508 either side |
| Search fill, `TopBar.Search` / bare | wash / none | `surface-overlay-subtle` at 10% / transparent |
| Search radius | 8 (`rounded-md`) | 8 |
| No trail (search in start), 1504 / 2352px bar | two halves, search left, max 600 | 736 ×2 / 1160 ×2; search 600 at 12px, the padding |
| Start on: middle | centered | equal either side at both widths |

## Figma defects

**Superseded on 2026-09-25:** the `Type` set these notes were written against is gone (see the
slots decision above). The two below are kept because the traps outlive the set.

**Fixed on 2026-09-01, from this side:** the root of both variants bound `strokeBottomWeight` to
`border-width/border` while its `strokes` array was empty. It painted nothing — the visible rule is
the Divider child — so it cost only confusion, and it was the kind of thing a future reader takes as
evidence the border belongs on the root.

**It was invisible in the Figma UI, which is why it needed a script to find and to remove.** A
stroke-weight binding has nowhere to show itself when there are no stroke paints: the panel renders
the stroke section empty, and the binding sits underneath it. `setBoundVariable('strokeBottomWeight',
null)` on the two variant roots. The unbind was guarded on `strokes.length === 0` so it could only
touch a binding that was genuinely dead — if a paint had appeared in the meantime the binding would
have been doing real work, and the script would have skipped it and said so.

The Divider child is untouched and still draws the rule, so nothing about the component's appearance
changed. The plain `strokeBottomWeight: 1` value remains, which is inert: it is the weight of a
stroke that does not exist.

## Best practices

Mirrored from the **Best practices** block on `↪ Top Bar` (`40004591:41539`) in Figma.
The two are one text in two places — change one and change the other.

**Do**

- Pair it with a Side Navigation. It is the page header that sits above the content, beside the rail rather than under another bar.
- Pass breadcrumbs when the page sits somewhere in a hierarchy. The trail is also what gives the search a centre to sit in, so the arrangement follows from passing it.
- Keep it to one per page. It is the page's banner, and a page that genuinely needs a second wants each one inside its own labelled section.

**Don't**

- Do not put it under a Top Navigation. Top Navigation already has a utilities slot for the things that would otherwise come here.
- Do not treat it as the navigation. It is a header — the links in it are page chrome, and the rail beside it is what a screen reader should find as the nav.
- Do not put a bordered field in the search slot. Ghost is what the file draws: the default appearance puts a second rectangle inside the one the bar already has.
