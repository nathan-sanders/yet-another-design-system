# Token

One discrete piece of data as a small pill — a tag, an active filter, a chosen recipient.
Mirrors Figma node `40004003:3431` (Token, `Usage` View Only | Interactive × `State` Default |
Hover | Focus | Disabled × `Size` Default | Small, 12 variants).
API: `<Token>` + `Token.Remove` + `Token.Avatar` + `Token.Action`.
**Not a Base UI component — the first built for one that does not exist yet.** Base UI ships no
Token; what it ships is `Combobox.Chips` / `Chip` / `ChipRemove`, which are behavior with no
look. So this is the look, shaped to be driven by them later:
`<Combobox.Chip render={<Token />}>` merges onto the root, and `Token.Remove` is exported
separately so `<Combobox.ChipRemove render={<Token.Remove />} />` can take it over.
**Not a Badge.** The two draw a similar pill and the line is what the thing *is*: a Badge is a
status you read, one of 18 Decorative hues, no states at all; a Token is a value someone chose,
in the card color, that they can usually take back. Colored and static → Badge. That is why
Astryx's 11 colors are **not** ported: they would make the two indistinguishable.
**20 and 24 are the numbers to check.** Measured, both sizes, view-only and removable. Same
12/20 type at both — Figma's `Size` changes the height and nothing else.
**Small is where Figma's stroke lies.** Figma's small variant is exactly one 20px line box with
a stroke that adds nothing to the frame; a CSS border adds, so `min-h-5` + `border` +
line-height 20 renders **22**. Select's padding-block trap arriving from the opposite direction.
The line box gives up the 2px: `small` sets `leading-4.5` (18px), keeps the 12px type, 18 + 2 = 20.
The default size already has 2px of block padding to absorb it and needs nothing.
**Why 20 and 24 are load-bearing beyond this component.** A Combobox shows tokens inside the same
bordered box Input, InputGroup and Select draw, and adding one must not change the field's height:
it may only grow when tokens wrap. The field's *inner* height is its box minus two borders:
**22 / 30 / 38**, against **20 / 24 / 24** — and all six measured true when Combobox landed.
A 22px small token would fill a small field edge to edge, which is what the `leading-4.5` fix buys. Input's `box` is already `flex-wrap` with
`min-h-*`, so the wrap case needs nothing from it.
**The end slot is the one thing that can break that**, because it is caller content. A small
token has 18px of content box and a Badge is 20px tall by its own spec, so a Badge in a small
token makes it 22. Figma agrees — the small variant's End Slot Items holds a 14px icon, not a
Badge. Recorded in the `Slots` story rather than enforced: capping it would break Badge's own
contract.
**Figma's `Usage` axis is not a prop.** A token is interactive because it has `onRemove`,
`onClick` or `href`, the way Avatar derives `Content` and Button derives icon-only. Hover is the
whole of what `Interactive` buys: Figma's Hover state adds `Elevation/Drop Shadow/Low` and
changes nothing else. `State` is not a prop either — except `disabled`, because a `<span>` has no
attribute to read it off, unlike Input's box.
**Except that `interactive` now *is* a prop, as an escape hatch.** Combobox's chips are
`<Combobox.Chip render={<Token />}>` with `<Combobox.ChipRemove render={<Token.Remove />} />` handed
in through `endSlot` — so the button is real, but the *handler* is Base UI's and lives a level out
of sight, the derivation could not see it, and the pill lost its hover. The rule the library keeps
is "derive where the value already says it"; here the value does not say it. The prop can only turn
the hover on, never off: a token with a real handler is interactive whatever it says.
**A clickable token is a span with an invisible button stretched across it**, never a `<button>`:
a removable one would nest a button in a button. Astryx hits the same wall and answers it the
same way; done for *every* clickable token, not only removable ones, so there is one code path
and one focus idiom. The overlay takes its name from the label by `aria-labelledby`, so the label
stays a `ReactNode` instead of becoming a required string prop.
**Two radii, and the second is a nesting rule.** `md` (8px) is a token standing on its own — the
radius every card and field in the library uses. `sm` (6px) is a token **inside** a field, which is
what `Combobox` passes for its chips: two curves of the same radius on different centers never read
as parallel, and subtracting the gap between them (8 − 3) lands almost exactly on the 6 the scale
already has. A prop, not a derivation, because a token cannot see what it is sitting in — and one
nothing but Combobox should ever pass.
**Both are radius roles since 2026-11-12**: `md` is `rounded-input` and `sm` is `rounded-input-inner`,
8 and 6 at Default. The prop names stay, because callers already pass them, but the pair now stays a
step apart in every `data-radius` mode.
**`Token.Remove` and the click overlay follow it, and `Token.Remove` reads it off context**, because
it is rendered by `Combobox.ChipRemove` as often as by Token itself. Both reach over the pill's
border, so their outer corners land exactly on its; a mismatch shows as a sliver of hover wash
outside the curve.
**Code first here — Figma binds `border-radius/rounded-md` on the Token instances inside its Multi
Select Combobox Value**, so the file wants the 6px drawing in. Divider's `emphasis` and Badge's four
extra hues went the same way round.
**Two stacking bugs, both found by measuring.** `inset-0` positions against the *padding* box, so
the overlay stopped 1px short all round and the border was not clickable — `-inset-px` puts it on
the border box. And a positioned element only paints over *static* siblings: `Avatar`'s root is
`relative`, so clicking a token's avatar did nothing while clicking its label worked. The overlay
is `z-1`, `Token.Remove` is `z-10`, above both.
**And `z-10` reaches further than it looks.** A positive z-index beats every positioned element left
on `auto`, wherever it sits in the document — so the crosses on a row of tokens punched straight
through an open Combobox menu portalled to `<body>`. The token is not wrong; the popups were, and
they now take `overlayLayer` from `src/lib/layers.ts`. Worth knowing before this number changes.
**Focus: the shared ring on the root, via `focusRingWithin`.** Figma draws it around the whole
token and both focusable things live inside, so neither draws one of its own — the
two-rings-on-one-control case, answered as Input and Checkbox `inContainer` answer it. The
consequence to know: a token that is both clickable *and* removable has two tab stops lighting
the same ring, so `Token.Remove` gets its own `action-ghost-background-hover` wash to tell them
apart — at `rounded-md`, the token's own radius, since the button reaches over the border and its
outer corners sit exactly on the pill's. Goes past the file, which draws no state on the `x`; wants adding there, like
Divider's `emphasis`.
**The remove target is 28×24 (28×20 at small), and the drawn geometry did not move.** Figma
draws a bare 12×12 `x` — a 12px target, well under WCAG 2.5.8's 24×24. Fixed the way Input fixed
its own: padding on the control, not the box. `-mx-2` cancels the token's trailing padding and
the flex gap, `px-2` re-spends both, and `-my-px` with `self-stretch` reaches over the 1px
borders. Measured: icon still 12×12, still 8px from the label and 9px from the outer edge.
**Avatar gained a numeric `size` for this.** Figma puts a 16px avatar in the default token and a
12px one in the small token; neither is a size Avatar has, and neither is in the Figma Avatar set
— they are resized instances on the canvas. `Token.Avatar` reads the token's size from context
and applies 16 or 12, so a call site never writes the number. See Avatar's own `CLAUDE.md` for
why the derived scales snap to the nearest named step.
**No new tokens and no `generate.py` run** — `surface-background-primary`, `surface-border`,
`content-primary`, `shadow-low` and the motion pair already existed. Every Figma value maps.
Left out: Astryx's `color` (Badge's job) and `description` / `aria-description` (no Figma
counterpart, thin support).
**`labelHidden` came in later, after first being left out** (Astryx's `isLabelHidden`, which it
argues against in the same breath). Yet Social's message list needed it: a card carries a ticket's
status, assignee, priority and sentiment, and four labelled tokens wrapped to two lines where four
glyphs fit on one. The label stays as the name, `sr-only`, and that is the whole change: sr-only is
absolute, so the label leaves the flow and the gap with it, and the pill keeps its 8px either side
of the glyph (34 wide round a 16px avatar). It first shipped square (24×24, `px-0`); Nathan wanted
the 8px kept. Named after ProgressBar's `labelHidden`. Code first; Figma's Token set has no
icon-only variant yet.
**Naming:** `src/components/Token/` is this component; `tokens/` at the repo root is the design
token export from Figma. Unrelated, and the collision is worth a second's care when reading a path.

## `startIcon` takes an element (2026-10-22)

A Lucide component or an element, through `LeadingIcon` at `size="small"`: the same 14px box at both
sizes, `aria-hidden`. Yet Social's channel tokens had been putting a network's logo in `avatar`
(FINDINGS 156), which is a 16px ringed circle sized for a face; a logo is an icon, and now goes where
icons go. Figma already allows it, since the Icon slot is an instance swap. `ElementIcon` measures it.

## A token that opens a menu: `action` and `Token.Action` (2026-11-09)

A value is often changed where it is shown — a task's status in a table cell, a ticket's priority —
so the token has to be the menu's trigger. Rendering the trigger *onto* a Token
(`<Menu.Trigger render={<Token />} />`) half works and is wrong: Token's `onClick` makes the
full-pill button itself, so Base UI's props landed on the span, Enter did nothing, the token had two
tab stops and no ring showed. Yet Social (its FINDINGS 24) and Yet Project (its FINDINGS 2) each
wrote the same answer, a real `<button>` from the trigger wearing a view-only `Token interactive` —
two apps, which is the bar for the library.

**The button is exported, the way `Token.Remove` is for `Combobox.ChipRemove`.** `Token.Action` is
the overlay as a part, and `action` is where it goes:

    <Menu>
      <Token startIcon={CircleSlash} action={<Menu.Trigger render={<Token.Action />} />}>
        Blocked
      </Token>
      <Menu.Popup>…</Menu.Popup>
    </Menu>

Base UI merges its handlers, ARIA (`aria-haspopup`, `aria-expanded`) and ref onto the one button that
is there. What the token already knows comes off context, because the token never renders the
part itself: the name (`aria-labelledby` the label), the radius, and `disabled`, which wins over a
`false` from the trigger. `action` counts toward Figma's `Usage=Interactive`, so the hover shadow
comes with it. Nothing else changed: the button is the same `tokenOverlay` box, so it covers the
pill border included, and the ring is still `focusRingWithin` on the root.

**`action` is a plain optional prop, not a branch of the `href` / `onClick` union.** Making it
exclusive in the type broke every story that spreads `args` into a token with an `onClick`. An
`onClick` or `href` makes the button itself and wins; the record and the JSDoc say so.

**No open state.** Base UI marks the button `data-popup-open`, and nothing paints it: `Button` shows
no open state when its menu is open either, and Figma's Token set draws none.

**Not Base UI-specific.** Any trigger that can `render` a `<button>` drives it — Popover's, Dialog's.
`MenuTrigger` is the story and the test: one focusable element in the pill, its box the pill's,
named "Blocked", `aria-haspopup="menu"`, Tab then Enter opens the menu, a pick renames it "Done",
focus comes back, and the disabled one is `disabled`. No Figma change: the file's Interactive token
is the drawing.

## A disabled link is not a link (2026-12-21)

A disabled token with an `href` drops its overlay `<a>`, and is a dimmed label: `pointer-events-none`
stopped the mouse, but Tab and Enter still followed the link. This is NavItem's, ClickableCard's and
Link's rule. A disabled `onClick` token keeps its `<button disabled>`, which already leaves the tab
order. The `DisabledLink` story asserts it. Site FINDINGS 35.

## Best practices

Mirrored from the **Best practices** block on `↪ Token` (`40004242:15158`) in Figma.
The two are one text in two places — change one and change the other.

**Do**

- Use it for one piece of data somebody chose: a tag, an active filter, a recipient.
- Give it a remove button when the choice can be taken back. That is what most tokens are for.
- Keep the label short. The pill is 20 or 24px tall and it does not grow to hold a sentence.

**Don't**

- Do not use a Token for status. Something colored that you read is a Badge; a value you chose and can take back is this.
- Do not color tokens individually to mean something. They are all the card color on purpose.
- Do not put a Badge in a small token's end slot. It is taller than the pill, and it makes the field around it grow.
