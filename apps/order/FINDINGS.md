# Yet Order — findings

What building this app found out about the library. Each entry says what happened, where, and
what was done about it: **fixed** in the library, **kept** in the app as a local answer, or
**open** — a library or file change worth making, waiting for its own PR.

Library fixes land as their own small PRs to `src/`, never mixed into an app PR.

## Slice 1 — the order itself (2026-12-22)

From the Figma page **↪ Yet Order** (`40006451:113441`): Home (`40006472:1716`), Store
(`40006472:2009`) with its fees sheet and toast, Item (`40006473:2002`), Cart (`40006473:2364`) and
Cart / Empty (`40006607:3439`), Checkout (`40006474:2313`), and Order tracking in its four stages
(`40006474:2611`, `40006625:6278`, `40006625:6448`, `40006625:6618`). Every other destination is a
"designed, but it isn't built yet" page that links its frame (`shell/designed.ts`).

### Open: library or file changes worth making

1. **No semantic token for colored offer text.** The frames set "See all", "20% off, up to $5" and
   "3 items" in `Fuchsia/700`, a primitive, so the file itself has no dark value for it. The app
   names it `--order-offer` (`order.css`): fuchsia 700 light, 400 dark. `Decorative/Fuchsia/*` are a
   fill, a graphic and the text on that fill, and none is meant to be read on the canvas.
2. **The file and the code disagree on two selected states.** Figma draws the active Tab's line and
   a selected in-container Radio's border in the primary color; the code draws the line in the
   content color and leaves the border alone. With the default neutral primary they are easy to
   miss; a colored `data-primary-theme` shows them. The app uses the components as they are. One of
   the two sides should move.
3. **`Carousel` cannot bleed.** Home and Cart draw rows that run off the edge of the screen and
   start on the page's margin. Carousel clips at its own box and takes no inner padding, so
   `components/Scroller.tsx` is a plain scrolling list.
4. **`OTPInput` is the only way to show a code.** Tracking shows the hand-off code to read, not to
   type, and the file draws it with OTP Input. `readOnly` works, but it is still a set of fields to
   the keyboard and a screen reader. A static form would suit any "show this at the door" code.

### Kept in the app

5. **An order on its way has a card on Home.** Not in the frame. Closing Order tracking leads Home,
   and with Orders not built the order would be unreachable. It goes when Orders lands.
6. **The status bar shows only in the drawn phone** (7). A real phone brings its own.
7. **On a wide screen the app runs inside a phone you can pick** (`shell/DeviceStage.tsx`), which the
   file does not draw. The phone's screen is an `<iframe>` of this same page (`?framed`): a drawer, a
   toast and `dvh` all go by the window, so a phone-sized box in the page would let them escape it.
8. **Item's options are Radio and Checkbox, not Questionnaire Items.** The file draws them with
   Questionnaire Item, which in code belongs to a one-question-at-a-time flow. The parts match; the
   selected border does not (2).
9. **The progress row is the app's own.** It is 36px icon circles with no labels, where a Stepper
   step always shows one. It is an `<ol>` with `aria-current="step"` and the labels as hidden text,
   as Stepper does it.
10. **`Divider` cannot sit in a `<dl>`.** The figures cards are description lists, and a `<dl>`
    allows only `<div>`, `<dt>` and `<dd>`, so the dashed rules are borders with Divider's color.
11. **An order takes under a minute.** Each stage lasts 12 seconds (`state/tracking.ts`), so a
    visitor sees all four. The clock times on screen are the real half hour, so "Delivered at" is
    ahead of the clock.
12. **The cart starts empty.** The frames show it with three items already in it.
