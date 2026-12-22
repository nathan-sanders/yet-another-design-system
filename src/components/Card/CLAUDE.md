# Card / ClickableCard

The plain container, and the one that is a hit target. Mirrors two Figma sets under
`40004220:13049`: `Card` (`40004237:14594`, Emphasis default | subtle | accent × Floating false |
true) and `Clickable Card` (`40004251:16237`, Emphasis default | ghost × State default | hover |
focus | disabled). Anatomy in both is a single `Content` slot — no header, no footer, no compound
parts, because there are none in the file.

## Why this exists at all, and is not a headerless ContentBlock

The roadmap entry set the burden of proof: *"if nobody asks for it, it is a `ContentBlock` with no
`ContentBlock.Header`, and the roadmap entry should be closed rather than built."* Three things
answered it, and the first is geometry rather than opinion.

- **A card is `rounded-container-inner` (8px at the default radius) with 12px of padding; a block is `rounded-container-outer` (12px) with 16.**
  Read back from the file, not inferred. They are drawn to nest, and 8-inside-12 is the right way
  round — that is the `InsideContentBlock` story, kept so the two radii cannot quietly converge.
- **The compositions use both, differently.** `40004220:13045` is four plain Cards inside one
  ContentBlock as a KPI row, and three ContentBlock columns full of Clickable Cards as a kanban.
- **Sixteen story files had already hand-rolled it**, `Kbd.stories.tsx` with a literal
  `function Card()`, at `p-4`, `p-5` *and* `p-6`, some on `border` and some on `inset-ring`.
  `ContextMenu.tsx` documented `render={<Card />}` for a component that did not exist.

**Not a Base UI component.** There is no headless card primitive, so `Card` is a native `<div>` like
Badge, Banner and ContentBlock. `ClickableCard` is the thirteenth Base UI component and the second
that is a hook rather than a component — `useRender`, as `Link` is.

## Two components, not one with a flag

The library's rule is to derive a variant from a value that already says it, and `href`/`onClick`
does say "clickable". But the *emphasis axes do not overlap*: `accent` and `floating` exist only on
the static set, `ghost` only on the clickable one. One component would have to accept `accent`
together with `ghost`, which no variant in the file draws. So: two components in one folder sharing
`styles.ts`, which is Avatar/AvatarGroup's and Input/InputGroup's layout.

## The border tracks the fill unless the file says otherwise

The thing to notice about these variants, and the one real divergence from ContentBlock. Read back
per variant:

| Variant | fill | stroke |
|---|---|---|
| Card default | Surface/Background Primary | **Surface/Border** |
| Card subtle | Surface/Background Subtle | *Surface/Background Subtle* |
| Card accent | Surface/Background Emphasized | **Surface/Border Emphasized** |
| Clickable default rest | Surface/Background Primary | **Surface/Border** |
| Clickable ghost rest | Surface/Background Primary | *Surface/Background Primary* |
| Clickable default hover | Surface/Background Subtle | **Surface/Border** |
| Clickable ghost hover | Surface/Background Subtle | *Surface/Background Subtle* |

**Default keeps its edge on hover; ghost does not.** Default used to hover its border to the fill's
token too, so the card's outline vanished under the pointer. Figma's `Emphasis=Default, State=Hover`
had already moved to `Surface/Border`, and the code followed. A story cannot reach CSS `:hover`
(`userEvent.hover` moves no real cursor, as Table's record notes), so the `Emphasis` play function
pins the recipe: no `hover:border-*` on default, `hover:border-surface-background-subtle` on ghost.
The hovered colors were measured with a real pointer in Yet Social: border `--surface-border`,
fill `--surface-background-subtle`.

So a subtle card is a **fill**, not an outline — where `ContentBlock`'s `subtle` keeps
`border-surface-border` and *is* an outline. Same word, two components, drawn differently on
purpose: a block is a region of a page and wants an edge; a card is an object in a list and wants a
face.

**The consequence matters more than the rule.** `--surface-background-subtle` and `--surface-canvas` are
the same stone in both themes, so a subtle *card* on the canvas is invisible — where a subtle
*block* is at least an outline. It is for use inside another surface: a recessed well in a white
card, which is exactly where the KPI composition puts it. The `Emphasis` story shows it vanishing
on the canvas and `InsideContentBlock` shows it working, so the failure is on the record rather
than in a sentence.

**Ghost is the same trick doing a different job.** Its stroke is bound to `Surface/Background Primary` —
its own fill — rather than removed, so a ghost row is exactly the size of a bordered card beside it
and the hover is one color move instead of a border appearing from nowhere. Written as the token
and not as `border-transparent` for both reasons. It disappears on a `surface-background-primary` parent
and is a white block on the canvas: check what is behind it.

## Details that were settled once

- **`flex-col gap-2`, where Figma's frame is a `HORIZONTAL` auto-layout with `itemSpacing: 0`.** The
  file models the card as one `Content` slot, so the frame has nothing to space — the 8px between a
  KPI card's title and its value lives *inside* the slot. In code there is no separate Content part
  to carry it, so the root does, at `ContentBlock.Content`'s value. Override with `className`.
- **`padding` is a spacing token step, not a size word** — `padding={3}`, `padding={4}`. See "Why
  padding is not a variant" below; the short version is that the token is already the shared name
  and a second one would only be a translation table. `0` is the step with a structural job: content
  that must reach the border, which `ContentBlock` solves by letting you omit
  `ContentBlock.Content` and a single-slot card cannot. The set is four because that is what a card
  wants; a fifth is a one-line addition and not a new concept.
- **No `h-full` on the root**, unlike ContentBlock. That is a bento tile's answer to ending level
  with its row; flex and grid children already stretch by default, which is what makes the KPI row
  even without it. Measured on that story.
- **No focus ring on `Card`** — it is not focusable, and a container that rings identically wherever
  focus lands inside it says nothing. ContentBlock's ruling, and `src/lib/focus.ts`'s.
- **`ClickableCard`'s ring is the shared one, imported not re-derived.** Figma draws the focus state
  as a separate `Focus Ring` instance — a 2px OUTSIDE white stroke with a 3px-spread shadow — and
  switches `clipsContent` off on those variants so it is not sliced. That is `focusRing` drawn on a
  canvas, and it is also the file independently reaching the conclusion this library reached ten
  components ago about `overflow-clip`. Do not port the geometry.
- **`overflow-clip` is not ported** — the eleventh time, and the first where the file half agrees.
- **The element follows the value.** `href` → `<a>`, `render` → your router's link, otherwise
  `<button type="button">`. `useRender`'s `defaultTagName`, which is Link's mechanism. **`render`
  counts as a link**, so the element gets no `type` and no `disabled` attribute; until 2026-12-21
  only `href` did, and a router link came out as `<a type="button">`. `href` is set only when there is
  one, because an explicit undefined overwrites the one a router link works out for itself.
- **A disabled link is a `<span>`.** `<a>` has no `disabled` attribute and `pointer-events-none`
  alone leaves it tabbable. Link's answer, Breadcrumbs' before it. **`aria-disabled` on it is not
  decoration:** `opacity-40` puts the text below 4.5:1 and axe only exempts an inactive component by
  walking up from the text looking for a disabled control or `aria-disabled`. **`render` is dropped
  when disabled**, since a router link would still follow its own `to`, and the span keeps
  `role="link"`, because a card can be named by `aria-label` and axe rejects one on a bare span.
  `WithRender` holds all of this.
- **`disabled` is a variant, not Button's `disabled:` modifier**, because only one of the two
  element paths can carry the native attribute.
- **`selected` is `aria-current`, not `aria-pressed`.** This is "the one you are viewing" — a
  navigation state. A card you pick as one of a set is a different component:
  `Radio.Card`, built 2026-10-19 after Yet Social hand-rolled it twice by rendering `Radio.Root`
  onto this one, which said `aria-current` and `aria-checked` at once. It extends this recipe
  (`radioCard` in `styles.ts`) with the selected surface keyed on `data-checked`. Drawn as the subtle
  fill *plus* the emphasized border, repeated under `hover:` so the pointer cannot wash the outline
  off the selected row — otherwise "selected" and "the pointer is here" are the same pixel.
  **Drawn in the file now** — `State=Selected` on both emphases, Surface/Background Subtle on
  Surface/Border Emphasized, which is what the code already had. Nothing changed here when it
  landed, which is the test of whether a catch-up was really a catch-up.
- **Link's motion, not Button's.** `transition-colors duration-fast-min ease-standard`; Button's
  bare `transition-colors` predates the motion tier and is not the model.
- **`text-left` and `cursor-pointer` are both said out loud**, because a `<button>` centers its text
  and Tailwind's preflight gives it `cursor: default`.

## Why padding is not a variant

Worth writing down, because it is the first axis in this library that **could not** become a Figma
property, and the reasoning generalizes.

Figma has exactly four component-property kinds — VARIANT, BOOLEAN, TEXT, INSTANCE_SWAP — and
**none of them is a number.** Read the Card set's own `componentPropertyDefinitions` and you get
`Content` (SLOT), `Emphasis` (VARIANT), `Floating` (VARIANT); there is no numeric field to expose.
So a `Padding` property could only have been a string variant axis, which multiplies: Card 6 → 24
variants, Clickable Card 10 → 40. Sixty-four frames to draw and keep in step, for one value.

**The override lives on the instance instead, and it is always a token rebind.** Verified on a
throwaway instance: `paddingTop` is writable (12 → 24, no error), and — the part that matters —
`setBoundVariable('paddingTop', spacing/4)` also works, moving it 12 → 16 while keeping the value
bound to a variable. So a designer picks from the token picker rather than typing a number, and the
padding stays inside the system. **Typing a raw number is the thing to catch in review**: it leaves
the token layer and has no counterpart in code.

**That is why the prop is numeric.** When the shared vocabulary between file and code is the token,
naming the same value `tight` / `default` / `loose` puts a four-row lookup between a designer saying
`spacing/4` and a caller writing the prop. `padding={4}` binds what `spacing/4` binds. The four
steps that round-trip:

| Figma instance override | Code |
|---|---|
| `spacing/0` | `padding={0}` |
| `spacing/2` | `padding={2}` |
| `spacing/3` — what the set draws | `padding={3}` (default) |
| `spacing/4` | `padding={4}` |

Any other spacing token has no prop value and is a deliberate `className`. Widening the set is
cheap if a card ever wants `spacing/6`; the reason not to widen it pre-emptively is the drift this
component exists to stop.

## When to reach for which

Astryx's test is a good one and worth keeping: *could you reorder or remove this independently?* If
yes it is a card — one metric, one message, one product in a grid. If no it is a region of a page,
and that is `ContentBlock` or nothing at all. Whitespace and a heading group content perfectly well,
and a library that makes cards cheap is a library that ends up with borders around everything.
Between the two card sets: a board is objects you move, so each wants its own edge (`default`); a
mail list is one list, so the rows should not (`ghost`).

## The two composition stories

`Kanban` mirrors `40004220:13045` and `EmailList` mirrors `40004297:8827` — the inbox, which is the
larger of the two and the one that puts nine components in one screen. Both are worth reading before
changing either card, because they are where the emphases are actually justified rather than
described.

**Two things the inbox settled that are not about Card at all.** Its avatars needed
`AvatarGroup`/`Avatar`'s new `surface` prop — the ring between overlapping avatars is a band of the
*background*, and inside a card the background is the card, not the page. Separately, the kanban
group is `size="small"` because *its own* composition draws 24px avatars at 64px — a measured
constraint rather than the preference the library's default-size rule exists to catch. Both are
written up in `Avatar/CLAUDE.md`.

The inbox's actions bar is a plain `div` at ContentBlock.Header's geometry rather than a
`ContentBlock.Header`. Same 48px row, same padding — but it is not a heading, and reaching for
Header to get the spacing would put an empty `<h3>` in the document.

## Measurements to check if this changes

Radius **8px**, border **1px**, padding **12px** at `padding={3}` (0/8/12/16 across the four steps), **8px**
gap between children, 14/24 type, `overflow: visible`. `shadow-low` (0 2px 4px, 25% neutral-800)
present only when `floating`. Subtle and accent have border-color **equal to** their background;
default and ghost do not. Focused ClickableCard is pixel-identical to unfocused — measured 375×82
both ways. Disabled is opacity `0.4` with `pointer-events: none`. Hover moves fill **and** border to
`surface-background-subtle`.

Contrast, measured across Stone / Olive / Mauve / Slate in both themes: the lowest pair is
`content-subtle` on `surface-background-subtle` at **6.26:1** (Olive light). Every pair clears AA.

**Storybook trap.** A server left running from an earlier session serves a stale Tailwind scan, so
classes new to the repo — here `border-surface-background-primary`,
`hover:border-surface-background-subtle` — are simply absent and a correct component measures wrong. A
reload does not fix it. Restart before believing any measurement.

## `Card` can be `selected` too (2026-10-22)

For the card whose detail is open when the card cannot be a `ClickableCard`, because it holds its
own controls: Yet Social's mention cards have Like, Reply and a menu, so they were plain Cards
wearing `ClickableCard`'s selected classes written out by hand (FINDINGS 78). `selected` draws the
same surface, now one `selectedSurface` constant in `styles.ts` that both recipes read, and sets
`aria-current`, as `ClickableCard` does. Meant for `default` emphasis.

**Drawn into the file the same day:** the `Card` set gained `Selected=False|True`, with `True` only
on the two Default variants (`40006086:2073` Floating=False, `40006086:2077` Floating=True), bound
to Surface/Background Subtle and Surface/Border Emphasized like `Clickable Card`'s `State=Selected`.
The clones' Content slots were rewired to `Content#40004250:25` and read back. The `Selected` story
compares the fill and edge to the tokens and checks `aria-current`.

## Best practices

Mirrored from the **Best practices** block on `↪ Card` (`40004242:14759`) in Figma.
The two are one text in two places — change one and change the other.

**Do**

- Pair a Card with Content Block when you need a structured header, scrollable content, and footer with actions.
- Ask "could I reorder or remove this independently?" If yes, it's a card. If no, it's just a section of the page: use a Content Block.
- Use cards for discrete items: a single user profile, a single notification, a single metric, a product in a grid. Each card represents one "thing" with clear interaction boundaries.
- Spacing and alignment alone create visual grouping. Not everything needs a container; try removing the card and see if the grouping is still clear from whitespace and typography.
- Keep padding consistent across sibling cards so they align visually in a grid or list.

**Don't**

- If you need a more structured container element reach for Content Block.
- Wrap page sections in cards. "General Settings", "Notification Preferences", form groups: these are page regions, use Content Block.
- Create identical card grids (icon + heading + text, repeated). Vary the layout or question whether cards are needed at all.
- Nest cards inside other cards; flatten the hierarchy or use spacing and dividers instead.
