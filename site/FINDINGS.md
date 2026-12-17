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
   `Token` landed on the outer `<span>`, where no screen reader reads it. `action={<Token.Action
   aria-pressed … />}` is the way to reach the button; worth a line in Token's record. Open.
4. **The Doc site frames draw a Segment Control for light/dark, not ThemeControl.** The shell
   follows the frames (`SegmentedControl`, sun and moon). Either the frames move to the library's
   one-icon ThemeControl, or ThemeControl grows a segmented form. Nathan's call. Open.
5. **The frames' inline code is plain mono text; the site uses `Code`.** `Code` is the library's
   component for a reference inside a sentence, so the site uses it, which adds its subtle fill.
   The frames predate or skip it. Open.
6. **The frames' registry URL is the old github.io one.** Getting started's `components.json`
   names `nathan-sanders.github.io/yet-another-design-system/r/{name}.json`; the site says
   `yet-ds.com/r/{name}.json`, where #430 publishes it. The frame is behind. Open.
