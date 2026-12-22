# Doc site findings

What building the doc site found about the library, numbered like the apps' FINDINGS. Library
fixes go in their own PR.

1. **Button has no link form.** Theming's "Open Customize" is a primary Button in Figma, but it
   navigates, and Button renders only a `<button>` (no `href`, no `render`). It is wired with
   `navigate()` for now, which gives up middle-click and "open in new tab". _Fixed 2026-12-21
   (#502)_: `href` renders an `<a>` and `render` takes a router link, and the site's buttons use them.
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
   `navigate()` / `location.assign`, so they can't be middle-clicked. _Fixed 2026-12-21 (#502)_.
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
    rebuilt), or the frame takes the family's. Nathan's call.
    _Fixed 2026-12-21 (#494)_: the four are in the record, and its story docs show them and the
    family's.

## Component pages (2026-12-21)

Found writing the 74 component and chart pages from each record, source and story. Every item
was read from the code; none was checked against Figma. Accessibility and contrast first, then
the records and comments that have drifted from the code. All open.

### Accessibility

26. **Slider's track is under 3:1 against the page.** The unfilled track and ticks are
    `surface-border` on `surface-canvas`: 1.1:1 light, 1.9:1 dark. _Decided 2026-12-21, not a
    failure:_ a track dark enough for 3:1 (`Input/Border`) is the tone of most primary fills, and
    `primary-contrast.test.ts` failed 27 of 36 themes on the fill-against-track edge. The handle and
    fill clear 3:1 on canvas, card and track in every theme, which is what 1.4.11 holds here. The
    page now measures those and explains the track; the reason is in Slider's record. Still open:
    `thumbLabels` replaces a labeled slider's handle name outright (Base UI's thumb `aria-label`
    beats `aria-labelledby`), so a handle reads "Minimum", not "Volume, Minimum".
27. **Stepper's upcoming number failed 1.4.3 in dark**: `content-subtle` on `surface-border`,
    3.9:1 (6.0:1 light). Fixed 2026-12-21: the number is `content-primary` now, in code and in
    Figma's `_Step Indicator`, and `src/components/Stepper/contrast.test.ts` holds it.
    Still open: `status` draws nothing when `indicator="none"`; the record is silent.
28. **SegmentedControl's selected segment** (`surface-background-primary` on
    `action-secondary-background`) is far under 3:1 against the track; weight and text color carry
    the selection. The track border (`action-secondary-border` on canvas) is likely under 3:1 too.
    The record calls the group's `aria-label` required, but the props type it optional.
29. **OTPInput's `invalid`**: it sets only `aria-invalid`, while the slots style on `data-invalid`,
    which only a Field supplies, so `<OTPInput invalid>` alone never turns red (the AllVariants
    story's Invalid column does exactly that). And every slot gets
    `aria-invalid={invalid || undefined}`, which Base UI's merge copies, erasing Field's own: inside
    an invalid Field the slots look red but aren't announced invalid. _Fixed in the library in
    #470:_ the slots style on `aria-invalid` too, and the key is spread only when set; the page's
    playground note now says `invalid` turns the boxes red. Still open: `Root` / `Slot` /
    `Separator` ship unstyled, and no story shows a split code.
30. **Charts without a keyboard route to a value.** HeatMap's cells took no focus and TreeMap had
    no keyboard layer; both tooltips were mouse-only. _Fixed 2026-12-21_: HeatMap's grid is a
    roving tab stop, and TreeMap walks its tiles (`keyboard="tiles"`). Sankey's tab stop showed one
    flow and its arrows did nothing; Scatter's arrows walked only the first series. _Fixed
    2026-12-21_: both walk every mark (`keyboard="marks"`). A focused Recharts plot showed the
    browser's outline, not `focusRing`. _Fixed 2026-12-21_: `focusRingOnPlot`, set by
    `ChartContainer`. Nothing in this entry is open.
31. **TrendBadge announces no direction.** The arrow is `aria-hidden` and the default format is
    `${Math.abs(trend)}%`, so +8 and −8 both read "8%". The Metric page recommends `formatTrend`.
    _Fixed 2026-12-21 (#485)_: a visually hidden "Up", "Down" or "No change" leads the number.
32. **Calendar doesn't mark today for a screen reader**: no `aria-current="date"` on the day cell.
    _Fixed 2026-12-21 (#485)_: today's day button has it.
33. **Badge icon-only has no name**: the icon is `aria-hidden` and an `aria-label` on a role-less
    `<span>` isn't reliably read. The AllColors and WithIcons stories show one.
    _Fixed 2026-12-21 (#485)_: an icon-only badge is `role="img"`, named by its `aria-label`.
34. **NavItem's `newIndicator` dot is `aria-hidden`**, so "new" never reaches a screen reader.
    _Fixed 2026-12-21 (#485)_: the name gains it, "Inbox, new", expanded or collapsed.
35. **Token: a disabled token with `href` still renders a working `<a>`.** `pointer-events-none`
    stops the mouse; Tab and Enter still follow it. _Fixed 2026-12-21 (#485)_: the link goes when disabled.
36. **FileInput's remove and clear buttons ignore a disabled Field**: they read `disabled` from the
    prop only, so they stay enabled and tabbable while the box blocks clicks. _Fixed 2026-12-21 (#485)_: they read
    the Field's state too.
37. **Form.Actions `align="stretch"`** draws the primary button on top while Tab reaches Cancel
    first: drawn order and focus order differ (2.4.3). The Form record also leaves out that Base UI
    refocuses (and selects) the first invalid field when server `errors` arrive. _Fixed 2026-12-21 (#485)_: the
    children are reversed in the DOM, and the record has the refocus.
38. **Landmarks inside previews.** `AppShell.Content` is always `<main>` and Panel always `<aside>`,
    with no `render`, so a shell or panel shown inside a page nests landmarks (axe flags
    `landmark-complementary-is-top-level`). AppShell's previews are drawn `inert` for this.
    _Fixed 2026-12-21 (#501)_, in the site and not the library: axe allows an `<aside>` in a `<main>`, and
    what it flagged was the site's own named `<section>`s around each example. They are unnamed now,
    and demos that shared a landmark name (Nav, Panel, Toast, Accordion) have their own. AppShell's
    previews stay `inert`: a page has one `<main>`.
39. **Carousel smooth-scrolls under reduced motion**: `scrollTo` passes `behavior: 'smooth'`, which
    overrides the track's `motion-reduce:scroll-auto` (CSSOM). Not measured. _Fixed 2026-12-21 (#485)_: no
    `behavior` is passed, so the track's own applies.
40. **Toast: `timeout: undefined` defeats danger's `timeout: 0`.** `useToast` spreads the caller's
    options after it, so an explicit `undefined` makes a danger toast leave after 5s. _Fixed 2026-12-21 (#485)_: only
    a number overrides danger's `0`.
41. **Kbd can't draw a plus key**: `parseKeys` splits on `+`, so `ctrl++` drops to Control alone.
    _Fixed 2026-12-21 (#488)_: a `+` where a key should be is the Plus key.
42. **Avatar: an offline dot on `surface="nav"` has no fill**, so the photo shows through the
    ring. Its Best practice says the overflow indicator "grows into a pill for wider counts"; the
    Overflow is a fixed `size-9` circle. _Fixed 2026-12-21 (#488)_: the nav fill is there, and the count grows
    into a pill.
43. **ThemeControl sets `aria-label` before `{...props}`**, so a caller's label silently replaces
    "Switch to … theme". Possibly intended; not written down. _Fixed 2026-12-21 (#485)_: intended, for a
    translation, and now written down in the code and the record.
44. **Icon takes no `ref`**: `IconProps` omits it and the function doesn't forward one, unlike every
    other primitive. _Fixed 2026-12-21 (#488)_: the type allows it, and it reaches the `<svg>`.
45. **ResizeHandle passes through only `className`** (no `id`, `data-*`, `aria-describedby`).
    _Fixed 2026-12-21 (#488)_: the rest of a `<span>`'s props pass through; what it owns stays fixed.
46. **Select's `collectItems` finds only `Select.Item`s written directly in the children**; rows
    rendered by a wrapper component are missed, so the trigger shows the raw value (`gala +2 more`).
    _Fixed 2026-12-21 (#488)_: each `Select.Item` registers its label as it renders. A value selected before the
    list first opens, in a wrapper, still needs `items`.

### Layout traps the previews hit

47. **AppShell's `has-*` selectors match at any depth.** `max-md:has-data-panel:flex-col` turns the
    outer shell into a column when a Panel sits anywhere in the page, and
    `max-md:has-data-mobile-nav:[&_[data-wide-nav]]:hidden` hides wide navs inside a preview. The
    site already has a MobileNav, which is the only reason it doesn't show.
    _Fixed 2026-12-21 (#492)_: the rules read only what sits beside `AppShell.Page`.
48. **A Nav bar previewed inside another AppShell reads that shell's context**, and there is no
    public way out: the Nav and TopBar pages import the unexported `AppShellContext` to reset it.
    _Fixed 2026-12-21 (#492)_: a nav under `AppShell.Page` reads no shell; `NavDemo` resets nothing.
49. **The color probe can't read `--nav-*` tokens**: `:root[data-nav-theme]` doesn't match inside
    the shadow root, so Light and Dark read the same. Nav measures the semantic tokens `canvas`
    aliases instead.
50. **`ContrastTable` lays a translucent color over the canvas only.** A wash that sits on another
    surface (Table and TreeList's selected and hover rows, Banner and Toast's overlay button,
    CodeBlock's highlighted rows) would read wrong, so those pages leave the pair out and say so.
    A per-pair `base` token would let them in.

### Records, comments and stories behind the code

51. **Best practices missing from records**: ProgressBar, and every chart but HorizontalBar and
    Radial (Donut, Gauge, HeatMap, Metric, Radar, Sankey, Spark, TreeMap, LineSeries, AreaSeries,
    VerticalBar, StackedBar, Scatter). Their pages leave the section out; the Chart page carries the
    family's rules. Same question as 25.
    _Fixed 2026-12-21 (#494)_: all fourteen records have them, and each page shows its record's.
    ProgressBar's were in its Figma block all along; one said to pass no value for an indeterminate
    bar, where the code wants `null`, and is corrected in both.
52. **Best practices that no longer hold or break the spelling rule**: Chat's "Do not natively
    `disable` a button inside the composer" (Input/styles.ts now fades only on a disabled `input` or
    `textarea`; Figma `40004252:16306` too); Calendar's last Don't says "grey"; TopBar's say "centre"
    and "labelled". Each page copies them word for word, so fix record, Figma and
    `npm run component-index` together. Pagination keeps two rules as a paragraph after the list.
    _Fixed 2026-12-21 (#490)_: record, page, index and Figma changed together; Pagination's two
    rules are Dos now, in Figma too.
53. **NumberInput** record and docblock say Base UI exposes the formatted value via
    `aria-valuetext` and shows the raw number on focus. Neither holds: the input is `type="text"`
    with `aria-roledescription="Number field"`, and `onFocus` only moves the caret. The stepper
    comment says `rounded-md`; the classes are `rounded-l-input` / `rounded-r-input`.
    _Fixed 2026-12-21 (#490)_: both corrected.
54. **Stale size and radius comments**: Input `ICON_SIZE` and Tabs `ICON_SIZE` say small is 12px,
    Badge's record says its icons are 12px (Icon's small is 14); ProgressBar's record and Marks
    story say the tick pokes 2px out (it's 4px, a 16px tick on an 8px track); Card's record and
    comments say `rounded-md` (it's `rounded-container-inner`); Questionnaire's row says
    `rounded-md` (it's `rounded-input`); ContentBlock's header padding is given as 8/8/8/16 (it's
    `px-4`); Resize's record and the components index say 16px handles (they're 12); ResizeHandle's
    docblock says 400ms (the record says 410); TreeMap and Sankey say the overlay is 56% (theme.css
    mixes 55%); Calendar's `monthBlock` says 5 or 6 rows (`GRID_ROWS` is always 6) and
    `weekdayLabels` says `<th abbr>` (it's `aria-label` on a `role="columnheader"` span).
    _Fixed 2026-12-21 (#490)_: each comment now says what the code does.
55. **Stale "not in Figma yet" lines**: AlertDialog (`40004406:491`), Drawer (`40005378:46033`) and
    AppShell docblocks say there's no Figma node; Panel cites `↪ Panel (In Progress)`; ToolCall and
    Chat's `TOOL_CALL_ICON` say three statuses are owed (Figma's Toolcall has a Status axis);
    Popover's gap comment says it's owed to the file (Figma binds `spacing/2`); Divider's
    `lineStyle` maps to Figma `Style` (now `Line Style`); Combobox still lists `hasCreate` as left
    out (built as `onCreate`); Popover's record says a Dialog doesn't exist; ContentBlock's
    Emphasis story says Figma draws only the default row (it draws three); Accordion's panel comment
    describes a ring clip fixed on 2026-09-14.
    _Fixed 2026-12-21 (#490)_: each now names what Figma has.
56. **Other docblock drift**: AlertDialog's says the phone footer is `max-sm:` (it's
    `flex-col-reverse … sm:flex-row`); its record says `modal={false}` is ignored (TypeScript
    refuses it); Dialog's says everything outside goes inert (it's `aria-hidden` plus a scroll lock);
    Menu's Submenu story says the flyout overlaps by `p-2` (it anchors with `alignOffset={-9}`).
    _Fixed 2026-12-21 (#490)_: all four corrected.
57. **Stories against their own rules**: Menu and ContextMenu Submenu stories nest two levels
    ("Do not go past one level of submenu"); ContextMenu's Groups and Submenu popups have no
    `label`; TopBar's search has no `aria-label`; Icon's InheritsColor and FileInput's AnyRegion
    hand-style text where Text's Best practice says to use `Text`; Dialog's Scrollable story spells
    "licence" and "anonymised"; Resize's record says "centres"; DateInput and DatePicker stories
    repeat Calendar's Best practices about props DateInput doesn't take.
    _Fixed 2026-12-21 (#490)_: all but DatePicker, which does take every prop those rules name, so
    it keeps them.
58. **Naming and exports**: Radio.Card's stories are titled `Components/RadioCard`
    (`components-radiocard--*`), and Combobox's `countries.ts` is story data the package doesn't
    export, which the Combobox page imports by path.
    _Fixed 2026-12-21 (#490)_: titled `Components/Radio.Card`; the data is `story-countries.ts`, the `story-*` name the site
    already imports Chart's and Nav's story data by.
