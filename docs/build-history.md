# Build history

How the roadmap got worked through: which components were built off the list and why, which entries
were closed by absorbing them into another component, and what each build taught. Moved out of the
root `CLAUDE.md`, where it loaded into every session. Several general lessons were first written
here (a roadmap entry can be closed by absorbing it; a rule from a single-theme system has to be
re-measured in both themes; a Figma render is evidence about the render, not the node), so read it
when deciding what to build next, or to see how a precedent was set.

The bar for a roadmap item: **the file draws it, and something has already been reinvented in its
absence.** It governs what to build next when nobody is asking, not what somebody asks for.

**`Table Cell` came off this list the same way**, absorbed into `Table` rather than shipped on its
own. A table cell outside a table has nothing to be — no width, no density, no row to take its rule
from — so exporting it would have been exporting a `<td>`. It is still there as `Table.Cell` for the
composable API, which is the difference between absorbing a roadmap item and dropping it.

**`Carousel Pagination Button` came off this list by being built into `Carousel`** rather than
shipped on its own. Figma models it as a component because a canvas has to draw a dot somewhere;
nothing outside a carousel has a use for a 24px dot that grows into a 36px pill, so exporting it
would have widened the public API to no end. Worth remembering as a shape: **a roadmap entry can be
closed by absorbing it, and the test is whether anything else would ever import it.**

**`Calendar` and `DatePicker` were built without ever being on this list**, and
that is worth noting rather than quietly tidying away. The bar above is that a
roadmap item earns its build when the file draws it *and* something has been
reinvented in its absence; this one was asked for directly, with the Figma node
in hand. The bar governs what to build **next** when nobody is asking — it is not
a gate on what somebody asks for.

**`ProgressBar` is the Calendar case a fourth time, and the first with *nothing* to read.**
`Calendar`, `Pagination`, `NumberInput` and `OTPInput` were all built off-list; the first two had
a drawn Figma node, the second two had none. This one had a page — `↪ Progress Bar`
(`40004748:43527`) — that was a **scaffold**: a Docs frame reading "Description goes here.", two
blank Preview frames, one "Usage rule." card per column, and an empty Components section. So there
was no variant list to model and the usual order ran backwards: props were settled from Base UI's
`Progress` and Astryx's `ProgressBar`, then the file was drawn from the built component in the same
sitting. Worth naming because **a scaffolded page reads exactly like a drawn one in a page list** —
ten more of them are sitting there — and the difference decides whether a build starts by reading
or by deciding.

The file is not left behind: the page now has a 12-variant `Progress Bar` set (`40005130:525`), a
filled Preview in both themes, and nine guidance cards. **Three of the build's findings are about
the canvas lying rather than about the component** — `resize()` silently pinning a height so an
in-flow row rendered nothing, a shared TEXT property overriding every variant's drawn value, and a
set-level screenshot showing a node whose `absoluteRenderBounds` is `null`. All three are written up
in the component's record; the general form is that **a Figma render is evidence about the render,
and `absoluteRenderBounds` is evidence about the node.**

Its sibling primitive is left alone deliberately. Base UI ships `meter` with the identical five
parts and `role="meter"`, and a bar that reports a *level* rather than a *task* is a different
component under the same drawing. Not built, and the record says so rather than leaving the next
person to wonder whether it was missed.

**Two of Astryx's rules were dropped, both for the same reason, and both found by measuring rather
than by reading.** Its marks take their color from whatever they sit on, and its `neutral` variant is
a quieter gray than its accent. Neither survives a two-theme token layer: no token clears 3:1 on
`Feedback/Warning/Highlight` in *both* themes (Yellow/600 is light in each), and every gray in the
semantic layer collides with `Input/Selected` in one theme or the other. **The dark preview in Figma
is where the second one showed** — two rows of the variant grid drew the identical bar. Worth
generalizing: **a rule imported from a single-theme system has to be re-measured in both, and a
variant that vanishes into its neighbour in half the themes is worse than a variant that is not
there.**

**It also turned up a real gap in the `Feedback` ramp, and that gap is now closed at source.**
`Highlight` was the same step in both themes, which is fine behind a 1px invalid border and not fine
as a large fill on a track: `Decorative/Yellow/Highlight` measured 2.33:1 on the light track and
`Decorative/Red/Highlight` 2.16:1 on the dark one. Both are now theme-aware — Yellow/700 light with
Yellow/600 dark, Red/600 light with Red/400 dark — changed in Figma, mirrored into
`tokens/semantic.json`, and regenerated, for a two-line diff in `theme.css`.

**This is the `Pink` precedent run end to end, and it is the pattern to copy.** A component asks a
token for something; a test written *in that component* records the measurement rather than the
opinion; the token moves at source; the exception is deleted. What made it cheap was checking the
blast radius before touching anything — `Badge` binds `Background` and `Foreground` and never
`Highlight`, so its eighteen hues did not move, and the only other consumer is the invalid border on
`Checkbox`, `Radio` and `Input`, which improved in dark (6.05:1, from 3.67). **`Decorative/Green/Highlight`
was already Green/700 / Green/600 for exactly the reason Yellow now is**, so the ramp was never
uniform and the change joined an existing shape rather than inventing one. Check for that before
arguing a token is untouchable.

**`Pagination` is the Calendar case again, and worth naming as such.** It was never on this list.
Figma drew it (`40004379:65925`) but nothing had been reinvented in its absence — `Table` had gone
out of its way *not* to invent it, parking the entry with "do not invent the component here" and
shipping `rowCount`/`rowIndexStart` as the hook instead. So only half the bar was met, and it was
built anyway because it was asked for with the node in hand. The half that was met turned out to be
the useful half: `Table`'s record had already decided the shape, so the build was a sibling
component and a two-prop join rather than a negotiation about where pagination belongs.

**`TreeList` is the Calendar case once more, and the first roadmap-free build whose Figma page was
drawn *and* had to be corrected.** Asked for with the node in hand and Astryx's `TreeList` as the
reference; nothing had been reinvented in its absence (`SideNav.Group` is one level of the same
drawing, and knows it). The file's `Tree List Item` set was complete — twelve variants, three slots
— but two of its bindings could not ship: the Selected and Focus fills were `Surface/Background
Subtle`, which is the canvas in both themes, and the Selected label was `Content/Subtle`. Both were
settled with Nathan before the build and fixed at source the same day, so the file and the code
agree; the record has the measurements. It is also the case that made **`focusRingFromParent`**
necessary — see Focus above — and the second hand-rolled roving tabindex, because Base UI's
`internals/composite` is a flat-list engine that knows nothing of expand and collapse.

**Dialog is built, and the entry it closes is the cleanest run of Card's rule so far.** The bar is
that a roadmap item earns its build when the file draws it *and* something has already been
reinvented in its absence — and both halves arrived together. Figma drew `Dialog` (`40004383:17046`),
and Popover's `max-h-(--available-height) overflow-y-auto` had been standing in for the scrolling
case with its own record calling it "a floor, not a home". `Dialog.Body` is the home, and both of
Astryx's "don't" rules for a popover now have somewhere to send people.

**AlertDialog came with it, and is worth reading for the sharing rule rather than for itself.**
Base UI's `alert-dialog` subpath re-exports every part but `Root` out of `dialog/` — and `Trigger`
is not even re-exported, it is `export const AlertDialogTrigger = DialogTrigger`. So it re-attaches
the library's *own* Dialog wrappers rather than the raw parts, which is a step past ContextMenu
(rows shared, Popup written) and past Autocomplete (parts shared from two components). It is also
the first component since BentoGrid to ship with **no Figma node at all** — a debt since closed by
an `↪ Alert Dialog` page. Figma models it as a *sibling* of Dialog rather than a reuse, because the
canvas cannot express "the same parts under a different root"; what keeps that honest is the two
things it removes, the close button and the content slot. See its record.

**Card is built, and the entry it closes is worth keeping.** It asked whether a card was anything
more than a `ContentBlock` with no `ContentBlock.Header`, and said to close the entry rather than
build if nobody asked. The file answered in geometry: a card is `rounded-md` (8px) on 12px of
padding where a block is `rounded-lg` (12px) on 16, and the compositions nest one inside the other.
So they are different objects that compose, not one component and its degenerate case. The
corroboration was already in the repo — sixteen story files had hand-rolled the div, at three
different paddings, one of them as a literal `function Card()`. **That is the shape of evidence to
look for on the entries above**: a roadmap item earns its build when the file draws it *and*
something has already been reinvented in its absence.

`ContentBlock` and `BentoGrid` landed together, because a block on its own does not show what it is
for. **BentoGrid is the first component in the library with no Figma node behind it at all** — not a
variant added ahead of the file, but a whole component. It owes the file a drawing.

**Content Block's debts are both closed, and the pair is the clearest illustration of the two
routes.** `Emphasis` went code → file: `subtle` and `accent` shipped ahead of any drawing, and the
file later added all three variants at exactly the token pairs the code already had —
Surface/Background Primary, Subtle and Emphasized, the last on Surface/Border Emphasized — so
nothing changed in code when it landed. That is the Accordion route again, after `Clickable Card`'s
`State=Selected` below, and the first time it has carried a whole variant axis rather than one
state. The header's right padding went the other way, file → code correcting file: `_Content Block
Header` drew `pl-4 pr-2`, which only reads as 16 both sides when the actions slot is filled, because
a 32px ghost Button's own 12px covers the missing 8. Empty, the header sat 8px short. Code went to
`px-4`, and Figma rebound the right padding to `spacing/4` to match.

**The check that made the second one trustworthy is worth repeating.** Reading the component alone
would not have settled it — a variant instance can pin an old padding as a local override and look
correct in the component while every real use is stale. Walk the set's instances and assert both the
number *and* the bound variable name: all twelve came back 16 bound to `spacing/4` with no override.
Same instinct as diffing a token export rather than trusting one node.

**Card's two debts are both settled, and only one of them by drawing.** `Clickable Card` gained a
`State=Selected` for both emphases the day after it shipped — Surface/Background Subtle on Surface/Border
Emphasized, exactly what the code had, so nothing changed here. That is the Accordion route working.

The `Padding` one closed the other way, and it is the more useful precedent: **not every code axis
can become a Figma property, and the answer is sometimes an instance override rather than a
variant.** Figma's four property kinds are VARIANT, BOOLEAN, TEXT and INSTANCE_SWAP — *none of them
is a number* — so padding could only ever have been a string axis, taking Card from 6 variants to 24
and Clickable Card from 10 to 40. Sixty-four frames for one value. Instead the override lives on the
instance, where it is verified to work, and **it must always be a token rebind** — repoint the
instance's padding at a different `spacing/N` variable, never type a raw number, or the value leaves
the system and has no counterpart in code.

That is also why the code prop is `padding={3}` and not `padding="default"`. When the shared
vocabulary is the token, a second set of size words is a translation table between a designer saying
`spacing/4` and a caller writing the prop. **The general rule: before adding a variant axis to the
file, check whether the property is one Figma can actually express — and if the value is a token,
let the prop say the token.**

The form family is complete against the file bar one: **Checkbox Group** and **Radio Group** are
built as `Checkbox.Group` and `Radio.Group`, Checkbox, Radio and Switch take their validity from a
Field as well as from their own prop, and Slider is closed as a deliberate non-change (see its
entry). Combobox landed and took Token with it — `Combobox.Chips` / `Chip` / `ChipRemove` supply
the behavior, Token supplies the look, and the 20 / 24 against a field's inner 22 / 30 / 38 held
when measured. **Autocomplete has since landed and closed the family** — Combobox with one rule
removed, and the clearest case yet of the sharing rule doing real work: Base UI's `autocomplete`
subpath re-exports Combobox's `Popup`, `List`, `Group`, `Collection` and `Empty` as the *same
component objects*, so those recipes moved to `Combobox/styles.ts` rather than being written twice.
Its field is `Input`'s box for the same reason from the other direction — the file draws an Input
Group, and `focusRingWithin` is correct there because `Autocomplete.InputGroup` has exactly one
focusable descendant. Nothing in the form family is left unbuilt against the file.

**`Form` closed the one thing the family had no counterpart for at all.** Field's own JSDoc had
said "a Form component that does not exist yet" since the day it shipped, and `Field.Error` had
only ever been rendered for a string `error` — both the same debt. Base UI's `Form` is the
`<form>`: `noValidate`, every Field checked on submit, the first invalid control focused, server
errors by Field `name`. Two rules came out of its source and are in its record: **`name` goes on
the Field**, because a Checkbox Group is only reachable that way, and inside a named Field a
grouped Checkbox carries `value`. It also found that a control inside a Field was being *named*
by the Field — both boxes in a group announced by the Field's label — which Checkbox, Radio and
Switch now say explicitly is not so.

**`TextArea` is the ProgressBar case again** — an `(In Progress)` scaffold with nothing to read, so props were settled from Base UI's `Input` (which is `Field.Control`, and expects a `<textarea>` through `render`) and Astryx's `TextArea`, and the file was drawn from the built component in the same sitting: the Input set cloned and reshaped, `Type=Text Area` added to the Field set. Its record has the one trap that came out of it — cloning a Field variant drops every property reference and looks finished.

**`NumberInput` and `OTPInput` have since been added, and both went code-first.** Neither was on the roadmap and neither had a Figma node — `Input`'s record had parked `type="number"` spinners as "`NumberField` is its own component" — so they are the Calendar case again: asked for directly, built, and drawn into the file in the same sitting. Two pages that had been sitting as `(In Progress)` stubs are now filled and renamed. `NumberInput` is also the first thing to touch `Input/styles.ts`'s shared `box` since Autocomplete, adding a `ring` variant because `focusRingWithin` cannot say *which* descendant should fire the ring and this box has three.

**`Questionnaire` is the first form component whose primitive is not Base UI's.** Asked for with the
Figma section in hand and shadcn's questionnaire as the reference, and shadcn's own headless
`@shadcn/react/questionnaire` (MIT, React its only peer, no runtime dependencies) is the engine:
Base UI has the radio and the checkbox but not the step machine round them, and the `@dnd-kit` bar
— check what the primitive already does before writing it — was met the same way. Every pixel is
the library's through `render`. Its record has the two things the build turned on: the title is a
`<p>` named to the fieldset because a `<legend>` cannot be a flex item, and the row is Radio's and
Checkbox's card painted off the `<label>` — **the fourth copy Radio's record said would be the point
to extract, and it was**: Nathan called it, and the row, card, label column, box and dial now live
in `Checkbox/styles.ts`, imported by Radio, Switch and Questionnaire, with the three real
differences as variants and the two selector spellings side by side. The file drew it first; what it
did not draw (invalid, the message, Previous/Skip/Submit, a Docs page) was drawn the next day, and
nothing in the code moved when it landed. Its one token question — the description shipped on
`Content/Primary` because the file bound it there — was settled the same day at source: the node
moved to `Content/Subtle`, the code followed. Its record has the API finding: **a variant's
`clone()` lands on the page, not in its set**, and cannot take property references until it is
appended.
