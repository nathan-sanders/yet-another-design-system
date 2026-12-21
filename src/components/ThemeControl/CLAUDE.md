# ThemeControl

The button that switches between the light and dark themes.

## Figma

| Thing | Node |
|---|---|
| Theme Control (`Theme` = Light \| Dark) | `40004486:27878` |

It is a ghost, icon-only `Button` at the default size — 32px tall, `rounded-md`, no label. That is
all the file draws, so there is no `size` and no `appearance` prop here: a toolbar that needs a
different one should reach for `Button` directly rather than have this grow options nothing asked
for.

## Decisions

**The variant names the theme you are in; the icon shows the one you would get.** `Theme=Light`
draws a moon. That reads backwards for about a second and it is right — the icon is the
*destination*, the way a play button shows a triangle while paused. The accessible name says it out
loud, "Switch to dark theme", so nobody has to infer the direction from a glyph.

**It does not touch the document, and that is the whole design.** No `classList.toggle('dark')`, no
`localStorage`, no `prefers-color-scheme` listener. A component that reaches for
`document.documentElement` has taken ownership of something the application already owns: the theme
usually has to survive a reload, sync with a stored user setting, and render on a server, and every
one of those is the app's call. This reports intent and stops. Wiring it is three lines and they
belong where the rest of the app's state lives — the `Wired` story shows them.

The honest cost: out of the box the button changes its own icon and nothing else. That looked like a
bug for a moment while building it, which is why the story says so in as many words.

**Not a `Switch`, and no `aria-pressed`.** Both would announce a control with an on state, and
neither theme is "on" — there is no off. It is a button whose action changes name, which is what a
screen reader reads either way.

**Left out: a `system` value.** Three states are a `SegmentedControl` or a `Select`, not one button.
Figma draws two variants and guessing the third would put a control in the library that no design
agreed to. If it lands, it should probably land as a different component rather than as a third
value here.

## Measured

32px tall, `rounded-md` (8), transparent (ghost), `type="button"`, no `aria-pressed`. Moon at
`theme="light"` and sun at `theme="dark"`; the uncontrolled button flips its own label from
"Switch to dark theme" to "Switch to light theme" on click.

## Figma caught up, 2026-09-01

Both defects recorded here are fixed at source, and one of them was the file being wrong rather than
the button.

**The 2px "overhang" was the component frame, not the Button.** The instance was 42 wide inside a
40px component; Figma is now 42×32 throughout, and **42 is the correct number** — `border-box` on a
ghost icon Button gives `12 + 1 + 16 + 1 + 12`, padding and border either side of a 16px glyph. This
component already measured 42×32, so nothing changed here. Worth keeping because the arithmetic is
not obvious: a 40px-looking button is 42 the moment it has a 1px border.

**The leftover `Label Text` of `"Add Policy"` is gone**, and what replaced it is a useful
corroboration rather than just tidier: `Theme=Light` now reads `"Dark"` and `Theme=Dark` reads
`"Light"`. The hidden label names the **destination**, which is exactly the direction this component
takes for its icon and its accessible name. Two sides agreeing on the confusing half of the design is
worth more than either saying it alone.

## A label you pass replaces "Switch to … theme" (2026-12-21)

`aria-label` is set before `{...props}`, on purpose: a caller can replace it, for a translation.
The replacement should name the destination and change with the theme, as the built-in one does.
A fixed "Theme" would hide which way the button goes. Site FINDINGS 43.

## Best practices

**No Figma counterpart.** The `Theme Control` set (`40004486:27878`) sits on the `↪ Navigation`
page, which has one Best practices block covering the navigation family, so this component has
nowhere of its own on the canvas to carry these. Recorded as a gap in the file, like `Combobox.Empty`
and Select's scroll arrows — if Theme Control ever gets its own page, this is the text to put on it.

**Do**

- Wire it up. Out of the box it changes its own icon and nothing else, and the three lines that add the class and remember the choice belong where the rest of the app's state lives.
- Put it where the app-level controls already are — a side rail's utilities, or a top bar's actions.
- Trust the direction. The icon is the theme you would get rather than the one you are in, and the accessible name says so out loud so nobody has to infer it from a glyph.

**Don't**

- Do not expect it to change the theme by itself. It never touches the document — no class toggle, no storage, no media listener — because the application owns all three.
- Do not add a system option here. Three states are a Segmented Control or a Select, not one button.
- Do not reach for a Switch, and do not add aria-pressed. Neither theme is on, so both would announce an off state that does not exist.
