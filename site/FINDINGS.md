# Doc site findings

What building the doc site found about the library, numbered like the apps' FINDINGS. Library
fixes go in their own PR.

1. **Button has no link form.** Theming's "Open Customize" is a primary Button in Figma, but it
   navigates, and Button renders only a `<button>` (no `href`, no `render`). It is wired with
   `navigate()` for now, which gives up middle-click and "open in new tab". Open.
2. **Token has no pressed look.** Theming's ramp, color and radius tokens are toggles, and the
   pressed one carries `aria-pressed` on its `Token.Action` button, but nothing shows it: the
   only sign of the pick is the code sample under the row and the page itself. Figma draws no
   selected Token either. Open.
3. **A clickable Token puts extra props on the pill, not the button.** `aria-pressed` passed to
   `Token` landed on the outer `<span>`, where no screen reader reads it.
   `action={<Token.Action aria-pressed … />}` is the way to reach the button; worth a line in
   Token's record. Open.
4. **The Doc site frames draw a Segment Control for light/dark, not ThemeControl.** The shell
   follows the frames (`SegmentedControl`, sun and moon). Either the frames move to the library's
   one-icon ThemeControl, or ThemeControl grows a segmented form. Nathan's call. Open.
5. **The frames' inline code is plain mono text; the site uses `Code`.** `Code` is the library's
   component for a reference inside a sentence, so the site uses it, which adds its subtle fill.
   The frames predate or skip it. Open.
6. **The frames' registry URL is the old github.io one.** Getting started's `components.json`
   names `nathan-sanders.github.io/yet-another-design-system/r/{name}.json`; the site says
   `yet-ds.com/r/{name}.json`, where #430 publishes it. The frame is behind. Open.
7. **Home counts three demo apps; /apps/ has two.** The Home frame says "Three demo apps" and
   counts 3, and its contact sheet shows Yet Order beside Social and Project. Yet Order is
   designed, not built. Home follows the frame. Either build Yet Order or make the copy say two.
   Nathan's call. Open.
8. **Slider shows its number box by default.** `numberInput` defaults to true, so a Slider that
   only wants a track draws a value box too; the Delivery settings block turns it off and puts the
   value in its own row, as the showcase does. Fine as a default, but worth knowing. Open.
9. **Button still has no link form** (see 1): the bento's three Explore buttons navigate with
   `navigate()` / `location.assign`, so they can't be middle-clicked. Open.
10. **Button's `startIcon` takes Lucide icons only.** The hero's "Open the Figma file" and "Browse
    the Storybook" carry brand glyphs (Figma, Storybook), which aren't Lucide, so they go in the
    children instead. They render the same, since Button's gap spaces children, but the icon-only
    form and the icon sizing don't apply to them. Same gap as NavItem's (the rail's `start` slot).
    Open.
11. **HeatMap labels every column, and can't skip any.** _Fixed in #439._ Best time to post has
    24 hour columns; Figma labels every fourth (12AM, 4, 8, 12PM…) under a baseline rule. Each
    label sat in its own cell and truncated, so at the 340–408px showcase width they read
    "1,1,1,2…". HeatMap now takes `columnLabelEvery` and draws the baseline; the card passes 4,
    and every cell's tooltip still names its own hour.
12. **A Menu or Combobox can't be drawn open in place.** Figma's Export report and Assign
    reviewers cards show their menus open; the library opens them only as portalled popups that
    take focus (and Menu locks scroll), so on a page they render closed and open on click. The
    cards are shorter than Figma's as a result. Fine for a product; a showcase gap only. Open.
13. **Combobox chips have no avatar.** Assign reviewers' chips carry a 16px avatar in Figma; the
    chip takes text only. Open.
14. **Pagination's range always says "items".** Recent orders reads "1 – 10 of 48 orders" in
    Figma; the card says "items". Wants a noun prop. Open.
15. **Select's trailing icon is always the chevron.** Publish date's field shows a calendar glyph
    in Figma. Open.
16. **Field's label only stacks above.** Edit product's "Units in stock" is a subtle label to the
    left of its NumberInput; Field draws a semibold label on top, so the card writes the label
    itself and names the input with `aria-labelledby`. Open.
17. **The `days` axis preset crowds on a phone.** Site traffic's x-axis reads "Oct 27Nov 1" at
    375px, where the month label meets the next tick. Figma ticks weekly. Open.
18. **Ask Yak imports the Yak mark from a story helper.** `src/components/Chat/story-mark.tsx` is
    the only copy in `src` and isn't exported; `apps/` has two `YakMark` copies of its own. With
    the site's that is the fourth use, so it has earned a shared, exported mark. Open.
19. **The theme has no light scope.** `.dark` on `<html>` makes `.dark [data-neutral]` win on
    every descendant, and nothing opts a section back into light, so a page cannot show a light
    sample inside a dark page. Color's token tables need both columns in either mode, so
    `docs/tokenValues.ts` resolves them in a shadow root that carries its own copy of `theme.css`.
    A `.light` (or `data-theme="light"`) block in `generate.py` would let the site, and the
    Customize blocks, drop that. Open.
20. **The Color frame's ramp patterns don't name the real tokens.** Diverging reads
    `--color-data-viz-diverging-{-08…+08}`; the tokens are `…-neg-08` to `…-pos-08`, which is
    what the page prints. The frame also prints `#F5F5F500` for `--color-surface-canvas-transparent`
    where the browser computes a 0% `color-mix` as transparent black (`#00000000`); the page shows
    the browser's value. _Fixed in Figma 2026-12-18:_ the Diverging pattern now reads `{neg-08…pos-08}`. The `#F5F5F500` stays: it is Figma's real value, and `site/docs/hex.ts` explains why the browser prints `#00000000`.
21. **theme.css has no letter spacing.** _Fixed in #456._ Figma's text styles from `text-3xl` up carry −2%
    tracking (`text-2xl` and below carry none), but `generate.py` emitted no
    `--text-*--letter-spacing`, so a `text-3xl` heading in code set looser than its Figma node.
    `generate.py` now emits `--text-3xl--letter-spacing: -0.02em` through `9xl` (7xl–9xl have no
    Figma style and continue the run), and the `text-*` class applies it. The patches on the
    Typography specimens, Avatar's x-large and the Home hero are gone. Four mono styles broke the
    run (`text-3xl/mono regular`, `text-3xl/mono bold`, `text-4xl/mono bold` and
    `text-5xl/mono bold` carried 0); they were set to −2% in Figma on 2026-12-18, so every style
    from 3xl up now tracks −2%, mono included, and the Families specimen's `tracking-normal` is
    gone.
22. **The Radius frame says `data-radius` works at the root only.** Its Using radius tokens line
    ends "The radius attribute is read at the root only", and Shape modes says each frame sets its
    mode "the way `data-radius` does for the whole page". Both predate #432: `theme.css` declares
    every mode as `:root[data-radius="…"], [data-radius="…"]`, so any element can set one. The
    page says a section can set its own, and its Shape modes frames each do, live. _Fixed in Figma 2026-12-18:_ both lines now say a section can set its own, in the page's words.
23. **No component paints the inset shadows.** The Elevation frame calls `inset-shadow-top`,
    `-bottom`, `-left` and `-right` "the scroll-edge fades that tell you a list continues past the
    fold", and they are in `theme.css` with their own color (`--surface-inner-shadow`). But
    nothing in `src/` uses them: no list, Menu, Select or Table fades at its scroll edge. The page
    shows them as tokens, as the frame does. Either a scroll-fade pattern adopts them, or the copy
    should call them available rather than in use. _Copy fixed 2026-12-18:_ page and frame now say no component uses them yet. A scroll-fade pattern adopting them is still open.

24. **The All tokens frame says only `.dark` and `data-primary-theme` work on a section.** Its
    Theme switches line reads "Every one works on `<html>`; `.dark` and `data-primary-theme` also
    work on any section of the page." `theme.css` also declares `data-neutral` and `data-radius`
    as `:root[…], […]`, so any element can set them too; only `data-nav-theme` is `:root` only.
    The page says "all but `data-nav-theme`", and `tokenCollections.test.ts` checks each switch's scope.
    _Fixed in Figma 2026-12-18._

25. **Radial's record has no Best practices of its own, but its doc page does.** The Figma page
    `Data Viz / Radial` (`40006700:17763`) ends in four: keep the full-sweep track, write `label` as
    a sentence, don't use it for parts of a whole, don't leave `max` out when there is a target.
    `src/components/Radial/CLAUDE.md` has no `## Best practices` section, so its story's docs block
    (and the Storybook MCP) carries the data-viz family's rules from Chart instead. The doc site
    shows the frame's four. Either those four go into the record (and the component index is
    rebuilt), or the frame takes the family's. Nathan's call. Open.
