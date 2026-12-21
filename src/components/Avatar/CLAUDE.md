# Avatar / AvatarGroup

A person as a photo, initials, or a `+N` count. Mirrors Figma nodes
`40004102:5483` (Avatar), `40004102:5619` (Avatar Status) and `40004297:11406` (Avatar Group,
which gained its Size axis after this component was first built — see the ring/overlap note below).
Second Base UI component: wraps `Avatar` (Root / Image / Fallback) from `@base-ui/react/avatar`
for image-loading state and the delayed fallback; all styling is ours, in `styles.ts` because
the group's overflow circle draws the same shape.
`size`: x-small 20 | small 24 | base 36 | large 40 | x-large 128 — Icon's names, Figma's
XS/S/M/L/XL. Initials scale 10 / 10 / 12 / 14 / 48px.
**`size` also takes a number of pixels**, as an escape hatch for a component that has to draw
an avatar at a size the scale does not have. Token is the first and so far only caller: Figma
puts a 16px avatar in its default token and a 12px one in its small token, and *neither is a
variant here or in the Figma Avatar set* — they are resized instances on the canvas. The box
takes the number through an inline `width`/`height`, which beats the `size-*` class on
specificity. Everything **derived** from the size — the initials type scale, the fallback glyph,
the status dot, the group ring — snaps to the nearest named step via `nearestAvatarSize`, because
those scales are tokenized and there is nothing continuous between their steps to interpolate to.
So a 16px avatar draws 10px initials, `x-small`'s. `AvatarGroup`'s `size` stays named-only: the
overlap is keyed to the ring width at each step, and a custom size is for one avatar whose box
something else owns, not for a row of them.
**Content is derived, not a prop.** Figma's `Content` (Image | Initials | Overflow) follows from
what you pass: `src` → photo, `name` → initials, `count` → `+N`, none → a `User` glyph. Same
move as Button deriving icon-only from having no label.
`badge`: a mark on the corner instead of a status — see below.
`status`: online | offline | unavailable — each has a *shape* as well as a color (filled disc,
ring, disc with a bar), so they survive red/green color blindness. The dot's size is chosen by
the avatar (8 / 8 / 12 / 12 / 20), not exposed as a second knob.
Group: `<AvatarGroup size>` + `<AvatarGroup.Overflow count>`. It does **not** count for you —
you slice the list, as Astryx does.
**The trap: Figma's strokes here are *outside* strokes.** The Status "S" symbol is an 8px frame
that renders 12×12, and the group's five 36px avatars measure 164px. So the
rings are `outline` (group) and `ring` (dot), never `border` — a border would eat into
the circle and shrink the photo. **164px at `base` is the number to check** when this changes.

**Focus:** the shared ring, which is `box-shadow` — this is the component that decides that for
the whole library. `outline` is already carrying the group ring here, and `border` would shrink
the photo, so focus had nothing else left to use.
**x-large initials track −2%** because Figma's `text-5xl` style does, and `text-5xl` brings it:
`generate.py` emits `--text-*--letter-spacing` from `3xl` up. It used to be the library's one
untokenized value, `tracking-[-0.02em]`, until the token existed.
Two things go past Figma, both gaps in the file rather than inventions: Figma gives Avatar no
Focus state, but `href`/`onClick` make one interactive; and there is no "no data" variant, so
the `User` glyph is borrowed from the end of Astryx's fallback chain. Astryx's built-in tooltip
is left out: an avatar that needs a name should be wrapped in `Tooltip`.

## `badge` — a mark on the corner, promoted from Yet Social

Yet Social hand-placed a mark over an avatar twice: the composer's channel row (the network on the
brand's avatar, `_Composer Channel` `40006005:29150`) and the notification row (what the
notification is about, `_Notification Item` `40005993:27689`). FINDINGS 115 and 147 both asked for
the slot. Read off the two symbols, they are one drawing: a **20px disc on Surface/Background
Primary**, holding a 14–16px glyph, **22px in from the avatar's left, so it hangs 6px past the
circle**. The composer's disc has a 1px INSIDE stroke bound to the fill's own token, which draws
nothing (the border tracks the fill, as on Card). The app's copy had drawn it in `Surface/Border`,
which the file does not.

- **One size, because one is drawn.** Both symbols sit on a base avatar, so the disc is 20px at
  every step rather than an invented scale. It reads at base and large, outweighs the face on
  x-small and small, and is a dot on x-large. Draw the other sizes before giving them numbers.
- **6px on both axes.** The composer's badge is 22 down and the notification's 20, which is one hand
  placement against another; the code takes the composer's, so the disc is the same 6px past the
  circle on both axes. The notification row's badge lands 2px lower than its frame when the app
  adopts this.
- **The corner holds one mark.** `badge` and `status` both live bottom-right, so the type takes one
  or the other (`AvatarCorner`). The composer's symbol does have an Online dot under its badge,
  covered and invisible, which is the drawing that made this a rule rather than a stacking order.
- **Decorative, named like a status.** The disc is `aria-hidden`; `badgeLabel` joins the avatar's
  name ("Veggie Vault, Instagram") the way `statusLabel` does.
- **It is a node, not an icon prop.** The network marks are SVGs of the app's, not Lucide glyphs,
  so `badge` takes a `ReactNode` and the caller sizes its glyph (`<Icon size="small" />`, 14px, is
  the notification's).

**Drawn into the Avatar set the same day** (2026-10-22): a BOOLEAN `Badge#40006084:0` (default off)
on the ten Image and Initials variants — Overflow has no corner mark, as it has no status — showing a
`Badge` auto-layout disc (20 × 20, radius 10, fill bound to Surface/Background Primary) at
`width − 14, height − 14`, holding an **exposed** `Icon/Size=Small` instance (`at-sign` by default), so
the glyph swap surfaces on the Avatar the way Select's leading icon does. Base Image's disc is
`40006084:522`. The set's description says to use it instead of `Show Status`; Figma cannot make two
booleans exclusive, so the file states the rule the type enforces.

Not an avatar's job: the notification row's Yak and network senders are icon tiles, not people,
and a tile is not an Avatar (Best practices: no logos). Those keep the app's own overlay.

## `surface` — the ring has to be told what is behind it

Both rings on this component are a band of the **background** showing through: the group ring
between overlapping circles, and the status dot's ring against the photo. That only works if it is
painted in the color behind the avatar, and **CSS has no way to ask what that is** — there is no
"background of whatever contains me". So it is a prop: `canvas` (default) | `card-primary` |
`card-subtle` | `card-emphasized` | `nav`. The border tokens are not offered; `surface-border` is a
line, not a fill, and nothing is drawn on top of one.

**`nav` is the odd one, added 2026-09-01 for the navigation components.** The other four name
`--surface-*`, the theme-aware semantic fills; `nav` names `--nav-background`, which belongs to the
navigation theme tier and does not follow `.dark` on six of its seven modes. It is here because
`SideNav` and `TopNav` put an avatar in a nav row and Figma binds that status ring to the nav
`Background` — without it the default `canvas` ring is a pale disc on a dark rail. It went in as an
arbitrary variant on the caller first (`[&_[data-status]]:ring-nav-background`) and that was the
tell: a prop that exists so nobody hardcodes the ring should not need hardcoding around. The rule
this list follows is not "semantic tokens only" but **"fills something can sit on top of"**, and a
nav surface is one. A second component-scoped tier would join it on the same terms.

It was a hardcoded `outline-surface-canvas` until this landed, which was right on the page and
wrong everywhere else. `--surface-canvas` is `neutral-100` against a card's white in light and
`neutral-950` against its `neutral-900` in dark, so a group inside a Card or a ContentBlock drew a
gray halo around every circle instead of a gap between them. Kanban had it, and so did this
component's own `InContext` story. `statusDot` had the same assumption three times over —
`ring-surface-canvas`, the `offline` dot's fill, and the bar across `unavailable` — so the prop is
on `Avatar` as well as on the group, and travels through the same context `size` does.

**It names the token rather than inventing size words**, which is Card's `padding={3}` precedent:
when the shared vocabulary between file and code is the token, a second set of names is only a
translation table. `canvas` being the default means every call site that predates the prop kept
exactly what it had.

The `Surfaces` story draws all four, and deliberately keeps one group with the prop left off on a
card so the failure is on the record rather than in a sentence. Check it in **dark**, where the two
tokens are two different near-blacks and the mismatch is unmistakable.

## The ring width and the overlap are two different numbers

The single most misleading thing about this component, and it cost two rounds to get right.

For as long as `Avatar Group` was one frame — five 36px avatars at 164px — ring and overlap were
both 4px, and the obvious reading was that they are the same quantity: *the overlap is the ring
width, so the two cancel and leave a clean band.* That sentence was in this file, in
`AvatarGroup.tsx` and in `styles.ts`, and it is **wrong**. It was one data point fitted with a
straight line.

The set now has a full Size axis (`40004297:11406`), read off the OUTSIDE stroke weights:

| size | avatar | ring | overlap | group width |
|---|---|---|---|---|
| x-small | 20 | 2 | 4 | 84 |
| small | 24 | 4 | 4 | 104 |
| base | 36 | 4 | 4 | 164 |
| large | 40 | 4 | 4 | 184 |
| x-large | 128 | 8 | 24 | 544 |

They coincide at three of five sizes, which is exactly why the coincidence was convincing.

**What each one actually does.** The **ring** is the band of background between two photos — it is
what you see. The **overlap** is how far the next circle sits into the previous one, so
`overlap + ring` is how much of a neighbor is covered. x-large stacks far harder (24 into 128)
because a 4px overlap on a circle that size would not read as a stack at all; its ring is 8px for
the same reason of scale. x-small goes the other way: a 4px overlap, but only a 2px ring, because
4px of ring on a 20px circle would eat the photo.

In CSS the negative margin is the **overlap** and the `outline` is the **ring**. `outline` costs no
layout, so the two compose exactly as they do on the canvas.

**Check number: `5 × size − 4 × overlap`** — 84 / 104 / 164 / 184 / 544. Note this is *not*
`5 × size − 4 × ring`; that only works where the two happen to be equal.

**The general lesson, which is the reason this section is long:** a component modeled off a single
Figma variant will encode coincidences as rules, and they are invisible until the axis is drawn.
When the file has one variant, say so in the comment — "this is the only size drawn" — rather than
writing the inferred relationship as though it were the design.

## Offline on the nav, and the overflow pill (2026-12-21)

The offline dot is a ring with the surface showing through, and its fill had a compound variant for
four surfaces but not `nav`, so on the rail the photo showed through. All five have one now
(`OfflineOnNav`).

The overflow count now does what its Best practice said it did: a circle for a short count, a pill
for a wider one (`+128`, `999+`), same height. The avatar sizes are written `h-* w-*` rather than
`size-*`, and `avatarSurface` `h-full w-full`, so the count's `w-auto` replaces the width through
tailwind-merge: `size-9` outranks `w-auto` in the stylesheet and merge keeps both, which the first
attempt measured. `overflowPill` adds a min-width on the box and padding on the fill
(`OverflowPill`). Site FINDINGS 42.

## Best practices

Mirrored from the **Best practices** block on `↪ Avatar` (`40004242:14645`) in Figma.
The two are one text in two places — change one and change the other.

**Two of these were wrong when they came across, and both sides are now fixed.** The Figma text said
to set `tooltip={false}` and to cap a group with `max`; neither prop exists here, in the source or in
either story file. Both were Astryx's API rather than this one's — its built-in tooltip was left out
deliberately (an avatar that needs a name is wrapped in `Tooltip`, as noted above), and `AvatarGroup`
deliberately does not count for you, so you slice the list and hand the remainder to
`AvatarGroup.Overflow`. The advice under both rules was right and only the mechanism was wrong, so
they were kept and reworded — on the canvas and here, on 2026-09-03, so the two copies agree again.

**Worth keeping as the reason the root record says to check each rule before mirroring it.** A rule
naming a prop, a variant or a default is a claim about this code, and a Docs page is not where that
claim was tested. These two read perfectly plausibly; nothing but opening `AvatarGroup.tsx` would
have caught them.

**Do**

- Always pass a name so the avatar can show initials if the photo fails to load, and so screen readers can announce who it represents.
- Add a status dot when knowing someone's availability matters, like in chat or team views.
- Wrap an Avatar in `Tooltip` when it needs to show its name. There is no built-in tooltip to turn off — Astryx's was left out deliberately, and composing one is the whole answer.
- Keep a group to three to five visible avatars when the list is long. There is no `max` prop — slice the list yourself and pass the remainder to `AvatarGroup.Overflow`.
- Pass the real hidden count to count so the accessible label matches the visible indicator.
- Use short custom text such as +12 or 99+. The indicator is circular for short counts and grows into a pill for wider counts so the number always fits.
- Provide onClick when the overflow opens a member list, popover, or detail view.

**Don't**

- Use Avatar for logos, product images, or anything that isn't a person or team. Use an image or icon instead.
- Force a square or custom shape. Avatars are always circular to stay consistent across the system.
- Don't nest AvatarGroups; use a single group with all avatars.
- Do not use long labels inside the indicator; place longer participant details next to the group instead.
