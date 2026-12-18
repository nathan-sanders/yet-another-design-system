# Input / InputGroup

A single line of free text, and the same field with things attached to
it. Mirrors Figma nodes `40004050:14183` (Input, `Size` × `State`) and `40004051:14425`
(Input Group, which adds a Start Slot, an End Slot and a `Display` property). The component
Slider was waiting on — its number inputs are `NumberInput` with `steppers={false}`, which is this
box at its default 32px, so the debt was paid without either component gaining a recipe.
**Thirteenth Base UI component**, first on `Input`; Link was the twelfth.
**Base UI has no Input Group** — unlike almost everything else here, it is not in their list and
`/components/input-group` is a 404. That pattern is shadcn's; the `<input>` is still Base UI's.
**Neither of these owns its label.** Figma's Field set supplies it, and the Input and Input
Group sets have since had their own `Label` / `Sub Label` properties **removed** — along with
Select's, Autocomplete's and Combobox's, which carried the same vestigial pair. The label now
exists in exactly one component in the file, which is what makes the weight conflict noted under
**Field** unrepeatable rather than merely fixed. These two are the control and nothing else.
Standalone, an Input still needs a name — a Field around it, or an `aria-label`, which is the
toolbar-search shape.
**One folder, two components, sharing `styles.ts`** — Avatar's arrangement, not Checkbox's
duplication, because these two draw the same box at the same three sizes and Figma keeps them as
a pair rather than as sets that drift independently.
**`align` is per addon, and Figma's `Display` is not.** Figma switches both slots together, so an
icon beside the text *and* a row of actions underneath is not a variant it can draw. Unrolled
into `inline-start` / `inline-end` / `block-start` / `block-end`, as shadcn has it.
**The box is `flex-wrap`, not `flex-col`, and that is the whole trick.** Which layout the box
needs depends on props of its children, and a parent cannot read those. So a block addon is
`w-full` and takes a line to itself; inline addons share a line with the text; and an explicit
`order` scale (1 / 2 / 3 / 4 / 5) makes `align` authoritative no matter what order the children
are written in. `min-h-*` rather than `h-*` so the box can grow.
**The stacked heights are exactly three inline ones, and that falls out of the parts.** An addon
row is one box-height (its icon plus symmetrical padding); the text row is a box-height *minus
its two borders*, because the borders are on the box. **24 / 32 / 40 inline and 72 / 96 / 120
stacked are the numbers to check**, and the rows measure 24/22/24, 32/30/32 and 40/38/40, which
is Figma's own distribution. All measured.
`px-3` at **every** size, which is Figma — unlike Button's 8 / 12 / 16, and like
SegmentedControl's and Tabs' 12 / 12 / 12. Padding is on the control rather than on the box so
the whole field is a hit target: click anywhere in an empty one and the caret lands.
**Three things the box reads off its own descendants with `has-`, rather than taking as props.**
Focus is `focusRingWithin`, the Slider situation again — it lands on a descendant `<input>`, so
the ring goes on the box and the input draws none of its own. Validity is
`has-[[data-invalid]]:`, because inside a Field that state arrives on the control rather than
here (the `invalid` prop is the standalone path, and the two compose). Disabled is
`has-[input:disabled]:` and `has-[textarea:disabled]:`, and **keeping the fade on the box rather
than on `Field.Root` is what stops the two compounding to 16%** when a disabled Field wraps a
disabled control — measured at a clean 0.4, not 0.16. Field.Root disables the control it wraps,
so that path still matches; `States` measures it.
**The fade keys off the field's own control, not any descendant.** It was `has-[:disabled]`, and
Yet Social's reply box found the cost (FINDINGS slice 2, 14): a Reply button disabled while the
field is empty, as Figma draws it, faded and froze the whole box — the field you would type into to
enable it included. ChatComposer had already dodged the same thing with an `aria-disabled` Send.
`DisabledButtonInAddon` measures the box at 1 with its button disabled. **Two things moved with
it:** Slider cancels this fade inside a disabled Slider by repeating the *exact* prefix
(`has-[input:disabled]:opacity-100`), because tailwind-merge only collapses same-prefix utilities —
a stale prefix leaves both live and the box's wins on specificity, so Slider's `States` now measures
its fields. And the residue: a disabled Select or Checkbox in an addon renders a disabled hidden
`<input>`, so it would still fade the box. Nothing has wanted one; tighten the selector if it does.
Focus is `ring-offset-2` + `ring-2` — a gap and a stroke, both painted outside the box —
rather than a real border change; the box measures pixel-identical focused and unfocused. And
unlike a `<button>`, an `<input>` matches `:focus-visible` on a **mouse click** too — verified
with a real click, because `element.focus()` does not trigger it at all and will tell you the
ring is broken when it is fine.
**The placeholder is italic.** Figma binds `text-base/italic regular`, not the regular face; it is
invisible in a screenshot and only shows up in the variable defs. Italic is this system's mark
for text the person did not enter — the validation message is italic for the same reason.
`InputGroup.Addon` takes `icon` as well as children, which is Button's `startIcon` idiom rather
than shadcn's: an addon holding arbitrary children cannot size an `<Icon>` for you, and Figma
wants 14px at small and 16px above it. Pass `icon={Search}` for the common case and children for
a Button or a chip. **No `InputGroup.Button`**, which shadcn has — it only presets two props, and
`<Button appearance="ghost" size="small">` already is the right thing. Switch's rule: a later
case is the point to extract it. **A Button in an addon is not disabled by a disabled Field** —
nothing reaches into arbitrary children, so the box fades and stops taking pointers but the
button keeps its place in the tab order unless you disable it too.
**No new tokens, and no `generate.py` run** — the `input-*` ramp already existed for Checkbox and
Radio. Also **no untokenized values**: the text row's 22 / 30 / 38 are `min-h-5.5` / `-7.5` /
`-9.5`, real half-steps of the 4px spacing scale rather than arbitrary pixels, so Link's
`rounded-[0.4em]` is still the only one in the library (Avatar's `tracking-[-0.02em]` became a
token).
**`Display` stays one property in Figma, settled deliberately.** The code can mix the two — an
icon inline while a row of actions sits underneath — and Figma's single property cannot express
that. The call was to leave the file documenting the two common cases rather than drawing four
`align` values it has no design for. Note this is the *reverse* of Badge's four hues, Divider's
`emphasis` and SegmentedControl's `layout`, where the code went past Figma and the file caught
up: here it deliberately does not, and the day a mixed layout is actually designed is the day
the property splits.
**`appearance="ghost"` goes past Figma**, the way Divider's `emphasis` and SegmentedControl's
`layout` did, and wants an `Appearance` axis adding to both sets. It is a field with no fill and no
stroke at rest, for a **global search entry** that should sit quieter than a form field: hovering
paints the same 10% wash Button's ghost uses, and focus brings the whole chrome back, so from the
moment you are typing it is indistinguishable from a default field. The border stays 1px and merely
turns transparent — Button's trick — so nothing resizes. Measured at 24 / 32 / 40 in both
appearances, with hover landing exactly on `action-ghost-background-hover`.
**The reason it is safe here and not everywhere.** A borderless box has no 3:1 boundary identifying
it as a control, which is WCAG 1.4.11's concern, so a ghost field leans on what sits beside it: a
leading icon in an `InputGroup`, a `Field` label, or the placeholder. That is Astryx's own condition
for hiding a search field's label, and it is why the search case is the safe case. The hover wash is
the third leg — it answers "is this interactive?" before you commit.
**Invalid stays visible at rest on a ghost field**, which is the one state that must not wait for a
hover. It works because `appearance` is declared *before* `invalid` in the recipe: tailwind-variants
applies variants in key order and tailwind-merge keeps the last of two conflicting border colors.
Verified in the browser, because that is a silent failure if the order ever flips.
Deliberately **not** enforced with a props union, unlike Button's icon-only `aria-label`: those
unions enforce an accessible *name*, and a placeholder is a visual affordance — requiring one would
nudge towards placeholder-as-label, which Astryx warns against in the same breath.
**`--surface-border-ghost` is still unused, and is not this.** It is `white` in light and `stone-700`
in dark, so it means "a border that disappears into a card", not "no border" — on the stone-100
canvas it would paint a visible white outline. Ghost uses a transparent border instead. That token is
still looking for its consumer, as `feedback-*` was before Banner.
**Select (19) does not get this for free.** It carries its own copy of the input chrome rather than
importing this folder's `box`, so a ghost Select means adding the variant there too — worth deciding
before a third copy appears.
**`box` has a `ring` variant now, added by `NumberInput`.** It picks what fires the box's focus
ring: `within` (the default, `focusRingWithin`, and what Input, InputGroup and Autocomplete all
still get) or `input`, which scopes it to `has-[input:focus-visible]`. `within` only says what it
means while the box has exactly one focusable descendant, and a NumberInput has three. **It could
not be an extra class the caller appends** — the two spellings sit under different variant prefixes,
so tailwind-merge reads them as different keys and leaves both live, which rings the box anyway.
Only replacing works, which is why it is a variant. **`textarea` is the third value**, added by
`ChatComposer`: the same scoping at `has-[textarea:focus-visible]`, for a box whose caret is a
`<textarea>` and which also holds buttons. One selector per control rather than
`:is(input,textarea)`, so each stays readable.
**`InputGroup` takes `ring` as a prop** (FINDINGS slice 2, 15). It had the variant underneath and
no way to choose it, so a reply box holding a Select and seven buttons drew two rings on every one
of them, and the app overrode the classes. **The default stays `within`**: most groups are an icon,
a unit or `https://` beside the text, where the `<input>` is the one focusable thing and `within`
is exactly right — changing it would silently re-scope every existing group. **Pass `ring="input"`
the moment an addon holds something focusable.** The library's own stories with buttons in them
(`InlineAddons`' copy button, `MixedAlignment`, `States`, `InContext`) were all drawing two rings
and now pass it; `OneRing` measures it with real Tab presses. It is a prop rather than a derived
value for the reason Carousel's `layout` is: a parent cannot see whether its children are
focusable.

**Story trap, Banner's:** the variant matrix is a grid, not a `<table>` — both of these are
`w-full` and would collapse to their longest word in an auto-layout cell.
Left out: `Textarea` (**built since, as `TextArea`** — Base UI's `Input` is `Field.Control` and takes a `<textarea>` through `render`; it imports this folder's `box` rather than copying it, and its Figma set is this set cloned and reshaped),
`type="number"` spinners (**built since, as `NumberInput`** — its own component, and it imports this folder's `box` rather than copying it), and Astryx's `loading`, `clearable`
and `statusVariant` — none are in the file.
Figma has since caught up: the Input and Input Group sets' `Label` and `Sub Label` properties
are gone, so their frames are the box alone at 24 / 32 / 40 rather than 76 / 84 / 92, and match
what the code renders.

## Best practices

Mirrored from the **Best practices** block on `↪ Input` (`40004242:14930`) and `↪ Input Group` (`40004242:14949`) in Figma.
The two are one text in two places — change one and change the other.

### Input

**Do**

- Use it for free text with nothing to pick from: a name, an email, a URL.
- Give it a name. A Field around it, or an aria-label for the toolbar search shape.
- Keep Ghost for a search entry that has something beside it doing the identifying, like a magnifier or a label.

**Don't**

- Do not use an input where the value has to come from a known set. Select, Combobox and Radio all exist for that.
- Do not explain the field in the placeholder. It disappears exactly when somebody needs to check what was asked.
- Do not disable a field to make it read-only. A disabled field drops out of reach and reads at 40% opacity.

### Input Group

**Do**

- Use it when something has to travel with the field: a leading icon, a unit, a button that acts on what was typed.
- Put a single glyph inline and a row of actions on its own line. The two are separate decisions per addon, not one switch.
- Disable a button inside an addon yourself. The group's fade stops pointers on the box but does not reach arbitrary children.

**Don't**

- Do not fill both ends with controls. A field with something attached at every edge stops reading as a field.
- Do not put the label in an addon. Field owns the label, and these two are the control and nothing else.
- Do not let an icon be the only thing naming the field. An icon is an affordance, not an accessible name.
