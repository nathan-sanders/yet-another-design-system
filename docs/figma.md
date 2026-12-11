# Working in the Figma file

For any agent reading or editing the YADS Figma file through `use_figma`, `get_screenshot`,
`get_metadata` or `get_variable_defs`; read the root `CLAUDE.md`'s "Figma is the source of truth"
section first, since nothing here repeats it. Every entry below is a trap that renders plausibly or
fails silently, so a successful call and a good-looking screenshot are not evidence on their own.

## Reading the file

- **Page listing is one call, and so is scanning every page.** The root record gives the
  `figma.root.children` listing. To read inside them, loop `getNodeByIdAsync(pageId)` →
  `await page.loadAsync()` → `findAll()`: it loads a page without making it current, so the
  one-`setCurrentPageAsync`-per-script rule never applies, and `loadAllPagesAsync` stays unneeded.
  Pages are not all `↪`-prefixed (`🌀 Lucide Icons` and `⚙️ Utility Components` carry Docs headers
  too), so filtering on the arrow silently skips some.
- **Only the remote Figma MCP server works, and its auth banner lies.** The local Dev Mode
  `mcp__Figma__*` tools error; use the remote server with an explicit `fileKey`. A session-start
  "requires authentication" notice is a stale snapshot: load the tools and call one first.
- **A node id that stopped resolving was usually replaced, not deleted.** Turning a frame into a
  component, or moving slot content, gives it a new id while the name and position stay. Run
  `page.findAll(n => /name/i.test(n.name))` on its page before reporting it gone, and quote the id
  you actually built from.
- **`search_design_system` returns a `componentKey`, not a node id.** Probing ids near a child's
  works only within one `sessionId:` prefix; after two or three misses, ask for a link.
- **`importComponentByKeyAsync` on this file's own published keys makes remote copies** with new
  ids and `remote: true`. Work from local node ids.
- **A Figma Make file's source is readable only from its editor.** The MCP returns unreadable
  `resource_link`s. With the user signed in in the Browser pane, open the link without fullscreen,
  click `<>` Code, click a tree row with the `computer` tool (JS `.click()` does nothing), and read
  `document.querySelector('.cm-content').cmView.view.state.doc.toString()`.

## Variables and tokens

- **`get_variable_defs` is a flat set: it never says which property a variable is on.** A
  "borderless" surface here is a stroke bound to the same token as its fill, so it reads as a fill
  and no border. Read `node.boundVariables.fills` and `.strokes` per node in `use_figma` and resolve
  each id with `figma.variables.getVariableByIdAsync`. Expect the border to track the fill on any
  surface meant to look edgeless, and mirror it with the token, not `border-transparent`.
- **Opacity can live on the node or an ancestor instance, not the paint.** `paint.opacity` reads 1
  on a visibly faded element when the fade is `node.opacity` one or more levels up, and on an
  instance it cascades to the whole subtree. Walk `node.opacity` up through the ancestors before
  trusting a paint's strength.
- **A deleted variable can still resolve by id.** After `variable.remove()`,
  `getVariableByIdAsync(id)` kept returning it in later runs. A `null` proves a binding is
  dangling; a non-null proves nothing. Test deletion with
  `collection.variableIds.indexOf(id) === -1`.
- **Check bindings before calling a variable unused, and unbind before removing.** A BOOLEAN
  sitting in a color collection drove `visible` on every variant of a nav set. To hunt bindings,
  walk `findAll()`, collect ids from `node.boundVariables` and from each paint's `boundVariables` in
  `fills`/`strokes`/`effects`, and wrap every read in try/catch (`node.fills` throws on types that
  have none). Unbind with `setBoundVariable(prop, null)` and re-assert the literal value.
- **`setBoundVariableForPaint` returns a new paint and drops the opacity** of the one passed in.
  Set opacity on the result (`n.strokes = n.strokes.map(p => ({ ...p, opacity: 0.4 }))`), or a
  translucent mark comes out solid.
- **Overriding an instance's fill with its main component's own variable rendered black.** Bind a
  different token, or leave the fill alone.
- **Collections expose `setDefaultMode` at runtime** although the bundled typings omit it.

## Components, variants and properties

- **Component properties are VARIANT, BOOLEAN, TEXT, INSTANCE_SWAP and SLOT, never a number.** A
  numeric axis becomes a string variant axis that multiplies the set. The alternative is an
  instance override, which can stay tokenized: `inst.setBoundVariable('paddingTop', spacingVar)`
  works on an instance. An override should always be a token, never a typed number.
- **A TEXT property is one value for the whole set.** Wire `characters` to it and every variant
  prints the default, so variants drawn at different values all read the same.
- **A set's default variant is its top-left one on the canvas.** Option order in the property panel
  does not follow it; to change the default, move the variants (and the doc-frame labels with them).
- **`variant.clone()` parents the clone to the page, not the set.** Setting
  `componentPropertyReferences` on it then fails with "Could not find a component property" on a
  key the set plainly lists. Do `const c = v.clone(); set.appendChild(c); c.name = 'State=…'`;
  the rename after appending is what adds the option.
- **A cloned variant drops every reference to its own set's properties.** It renders complete and
  responds to nothing; refs into other sets survive. Read `set.componentPropertyDefinitions`, find
  each key by prefix (`keys.find(k => k.startsWith('Label Text#'))`), set `{ characters: key }` or
  `{ visible: key }` where the source wires them, and read them back. Rebind a slot's
  `slotContentId` once and verify it in a later script: setting it on a node that has already
  become a `SLOT` throws.
- **Sets cloned from one another share property key ids.**
- **Figma refuses a variant that instances its own set** ("would create a component set cycle").
- **No instance sublayer can carry `componentPropertyReferences`.** A nested Token's text, a glyph
  inside an Icon instance and a Clickable Card's slot children all throw "instance sublayer".
  Expose the nested instance instead, or make the content the component and drop it into the
  card's slot at the use site. `isExposedInstance` throws until the instance is inside a
  component: append first, then expose.
- **`setProperties` rejects a SLOT property copied from another instance** ("Required value
  missing"). Skip entries whose `type === 'SLOT'` when copying properties.
- **`setProperties` cannot pick a variant from another set.** When a slot ships holding the wrong
  set's items (Combobox Menu's Content holds Select Menu Items), `{ Type: 'Radio' }` throws "Unable
  to find a variant"; `swapComponent` to the right set first.
- **To copy a component, detach it and call `figma.createComponentFromNode()`.** A component made
  that way inside a wrap frame keeps FILL and a stale height; set `layoutSizingVertical = 'HUG'`.
- **A node hidden by a BOOLEAN reports `layoutSizingHorizontal: 'FIXED'`** even when its
  `layoutAlign` is `STRETCH`. Check it in a temporary instance with the boolean on before fixing it.
- **A `Focus Ring` instance must keep `clipsContent: true`.** Turning clipping off on a row so an
  indicator can paint outside is fine; turning it off on the ring makes it vanish from every render
  while `absoluteRenderBounds` still reports it.

## Instances and slots

- **Set `figma.skipInvisibleInstanceChildren = false` at the top of any script that walks
  instances.** It behaves as `true` in `use_figma`, so hidden layers vanish from `children`,
  `findOne` and `findAll`, and positional access lands on the wrong node.
- **An instance inside a hidden frame reports `children.length === 0`.** It is not empty. Set the
  frame `visible = true`, do the work, and set it back in the same script.
- **Nodes created in slot content change id after the call.** They report a plain id in the call
  that made them and come back as `I<instance>;<slot>;<id>` with a different local id next time, so
  a returned id reads as deleted. Re-find by name from the parent each call. A `clone()` of an
  instance sublayer behaves the same, and long nested `I…;…` ids often return `null` from
  `getNodeByIdAsync`; reach them by traversal from the root.
- **A scan that skips `I`-prefixed ids skips everything in a slot.** Walk instances' SLOT
  children too, and never call a scan clean without saying what it skipped.
- **Find nodes structurally, not with a bare name search.** `findOne` returns the first depth-first
  match, which is often a nested instance's layer: a Guidance card's Badge text before its body, a
  nested Input Group's `Value`, a tab named for its view, the header's Actions slot before
  `Content`. Walk direct children, pass the node type, or select by a property.
- **On a fresh clone, or after `setProperties`, traversal hits stale sublayer ids.** `findOne` by
  name can return `null` inside nested slots and a DFS can throw "node does not exist", as does a
  `children` array read after a `remove()`. Use a manual DFS that wraps each `children` and
  predicate read in try/catch, and re-read `children` after any change.
- **Children of an instance cannot be moved** ("Node is inside of an instance"). `clone()` them;
  overrides come along.
- **Fill slots before flipping Show booleans.** `setProperties({ 'Show X Slot': false })` makes
  references to that slot and its siblings stale, so set booleans last and re-read for any report.
- **Never reparent a node that already lives in an instance's slot.** Moving one into a new frame
  made its siblings resolve as the instance root (wrong id, empty `findAll`) in that session and
  later ones while the canvas looked right. Relocate with `clone()` + `remove()`, or build fresh.
- **Inside a slot, `clone()` + `insertChild(i)` can land at index 0, and `children.indexOf(node)`
  returns -1.** Match by `id`, and read the order back.
- **`removeOverrides()` clears every override at once**: labels, icons, swaps. There is no
  per-field reset; rebuild the instance to drop a single override.
- **A text override beats its property.** Where the text node carries its own override, changing
  the TEXT property shows nothing.
- **A write to a node three instances deep can silently do nothing.** `resize()`,
  `resizeWithoutConstraints` and rebinding a size returned cleanly and changed nothing, while
  unbinding worked; `maxWidth`/`minWidth` cannot be overridden on an instance at all. Read back
  every deep write. Padding overrides do stick: make the bar FILL and set its track's
  `paddingRight` to the track width minus the length.
- **A FILL instance in a slot can render at its main component's width while reporting FILL**, and
  inserted children can sit with no gap. Toggle FIXED → FILL, nudge `itemSpacing` by 1 and back,
  then assert each child's `y` against the previous bottom plus the gap.
- **A cloned slot row can render overlapped while its data reads correct.** When a screenshot and
  the node data disagree, trust neither: delete the clones and rebuild from
  `mainComponent.createInstance()`.
- **`createInstance()` + `appendChild` into auto layout occasionally lands at 0,0** while
  `layoutPositioning` still reads `AUTO`. Read back
  `children.map(c => [c.x, c.y, c.width, c.height])`; `remove()` and recreate rather than setting
  `x`/`y`.
- **Cloning a frame drops image fills overridden on instances inside a slot;** re-apply them.
- **A Card instance's slot ships with placeholder Title and Description;** remove them.
- **Slots cannot nest inside slots**, though a slot inside a plain frame is fine.
  `slotNode.clone()` returns a `FrameNode`, and appending into an instance's slot works.
- **A frame bound to a SLOT property measures 100 × 24** whatever it reports, and the type flips to
  `SLOT` lazily. Call `slot.resize(0.001, 24)`, then set `layoutSizingHorizontal = 'HUG'` again.
- **A FILL-height slot in a hug-height row is a stable wrong cycle.** Set the slot to HUG, let the
  row settle, then give it FILL back.

## Layout and sizing

- **`createAutoLayout()` and `createFrame()` arrive with an opaque #FFFFFF fill.** Set
  `fills = []` on every layout-only frame; white on white hides until dark mode. An empty
  `createAutoLayout()` spacer also defaults to 100 tall in its counter axis.
- **`resize()` resets auto-layout sizing modes to FIXED.** Resize first, then set
  `primaryAxisSizingMode`/`counterAxisSizingMode`. A pinned frame puts later in-flow children
  outside itself, where they paint nothing: `absoluteRenderBounds === null` on a visible node finds
  it.
- **A FILL child cannot size a parent that hugs it.** FILL-height cards in a hugging row collapse
  and clip; a block cloned out of a row brings `layoutSizingVertical: 'FILL'` and collapses to 2px
  in a vertical stack, and a child moved into a vertical HUG frame can arrive FILL the same way.
  Set such children to HUG; for equal-height cards, pin each row to its tallest card (FIXED).
- **`layoutWrap: 'WRAP'` does not make a FILL + MAX row wrap.** The FILL child absorbs the squeeze
  before a new line starts. Set `minWidth` on the FILL child, on the main component (instances
  cannot override it), computed from the children's hug width; then resize an instance and measure.
- **`resize()` on an instance is a stretch.** Swap to a size variant. When the component holds
  fixed-size children in a slot, resize those children too, or they overflow like a clipping bug.
- **After `vectorPaths` is set, the vector's `x`/`y` move to the path's bounds.** Reset both to 0
  before assigning a new path to an existing vector, or it lands offset by its old position.
- **Chart drawings do not redraw on `resize()`.** A bar's length is its Segment's `itemSpacing`,
  so rescale that to the new gridline width; a Line Series resized taller keeps drawing at its old
  height. A Progress Bar `Fill` is FIXED: resize it to the Track, then set
  `itemSpacing = width × percent`. With Label and Value off it still shows `Label Row`; hide it.

## Text

- **`setBoundVariable('fontFamily', v)` on a TEXT node appends a second binding and the old one
  keeps winning.** Use `text.setRangeBoundVariable(0, text.characters.length, 'fontFamily', v)`
  and read `fontName.family` back; a preview screenshot cannot tell Geist Mono from Inter.
- **`maxLines` is fragile: set it last.** It reads `null` and does nothing while `textAutoResize`
  is `NONE`; setting `textTruncation` resets it to 1; changing `textAutoResize` resets it too, and
  `textTruncation = 'ENDING'` right after `HEIGHT` can flip `textAutoResize` to `'TRUNCATE'`. Set
  `textAutoResize = 'HEIGHT'`, then `textTruncation`, then `maxLines`, and read all three back.
- **Setting `paragraphSpacing` on a styled text detaches its style** (`textStyleId` becomes `''`).
- **SF Pro Text and SF Mono are not installed, and any clone or instance containing them throws**
  `unloaded font`, hidden texts included, and the script rolls back. `loadFontAsync` cannot help.
  Fix at the source: recreate each text in Inter or Geist Mono (same characters, style, index and
  hidden state) and `remove()` the original, which needs no font. If the culprit is a nested
  remote-library copy, check `mainComponent.remote` and swap to the local component. Probe with a
  throwaway `createInstance()` + `remove()` first. The purple variant-grid labels are SF Pro Text:
  never clone them, build them fresh in Inter Regular 12 / 20 with fill `{ r: 0.592, g: 0.278, b: 1 }`.

## Paint, strokes and vectors

- **`JSON.parse(JSON.stringify(node.fills))` throws a SyntaxError pointing at line 1 when fills are
  `figma.mixed`.** Build paints fresh with
  `figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity: 1, visible: true, blendMode: 'NORMAL' }, 'color', v)`,
  and guard reads with `Array.isArray(node.fills)`.
- **`figma.flatten` turns every closed subpath into a fill region**, so a fill-bound icon with
  stroked outlines paints solid. Reassigning `vectorPaths` does not fix it. Read
  `vec.vectorNetwork`, keep only the regions you want filled (bbox each one through
  `loops → segments → vertices`), then `await vec.setVectorNetworkAsync({ vertices, segments,
  regions: kept })` and bind fills after. Icons with no filled part just keep `fills = []`.
- **`vectorPaths` data must be space-separated.** `M20,78` throws "Invalid command"; `M20 78` works.
- **`arcData` angles run clockwise from three o'clock, in radians.** Every polar chart here starts
  at twelve, so a sweep needs `startingAngle: -Math.PI / 2`; without it the chart looks right and
  says something else.
- **After rebinding a component's corner radius, instances in other modes can draw the old stroke
  outline.** Screenshot instances in each mode, and read `node.strokeGeometry` on any that look cut;
  the read recomputes and persists it.
- **A glyph with fill and stroke bound to separate tokens needs both overridden.** Recolor only the
  fill and the old stroke stays, invisible at scaled zoom; compare the two variable names.
- **`effectStyleId = ''` does nothing.** Clear an effect with `await node.setEffectStyleIdAsync('')`
  plus `node.effects = []`.

## Screenshots and export

- **`get_screenshot` scales down, never up.** For a 2× PNG run a read-only
  `await node.screenshot({ scale: 2, contentsOnly: true })` in `use_figma`; the full-size image is
  saved under the session's `tool-results/` and its path printed. Never `rescale(2)` a clone: the
  instances inside stretch and lose labels.
- **`get_screenshot` can lag plugin edits by a minute**, showing old text and tokens or missing
  instance text. Verify fresh edits with `node.screenshot()` inside `use_figma`.
- **A COMPONENT_SET render applies the set's default property values**, so it shows nodes a
  variant hides. Screenshot the variant by its own id, or read `visible` and `absoluteRenderBounds`.
- **A swapped state can render a stale weight.** Moving `State=Selected` between nav items left the
  old one semibold while every property read Regular. Pass through an intermediate state
  (`Selected` → `Default`, `Hover` → `Selected`). To check many frames, `exportAsync` each into one
  temporary side-by-side frame and screenshot that once; one screenshot per call is what is reliable.
- **A scaled screenshot hides white default fills and stretched instances.** Before calling new work
  done, run one read-only audit over the subtree: SOLID frame fills with no `boundVariables.color`,
  instances whose size differs from their main component (other than ones meant to FILL), TEXT with
  no `textStyleId`, and overwritten placeholders still in placeholder style. Then screenshot the
  column or panel at 1:1.
- **`use_figma` returns are capped at about 20KB**, so image bytes cannot come back. To move
  images between files, `get_screenshot` a temporary contact-sheet frame, crop, `upload_assets`.

## Script mechanics

- **A script that throws is rolled back whole.** Clones, appends and property additions before the
  throw are gone, so one read-only check is enough; re-run with the fix rather than hunting partial
  state.
- **Two handles to the same node are not `===`.** `children.find(n => n !== heading)` can return
  the heading itself. Compare `.id`, and return the target's id before writing to it.
- **Test an API question in a scratch node.** `createInstance()`, append at `(100000, 100000)`,
  experiment, `remove()`, and assert `getNodeByIdAsync` returns `null` in one script.
- **Shared helpers can live in a hidden TEXT node** to save script size:
  `const AF = Object.getPrototypeOf(async function () {}).constructor;
  const L = await new AF('figma', node.characters)(figma)`, with the code ending in `return { … }`.
  Delete the node when done.
- **Keep to one page-wide `findAll` per call.** Two in one script dropped the connection even though
  the edits landed; read state back before re-running.

## Building mocks and docs pages

- **Nothing typed into or picked from is a drawn frame.** Use `Field` (Type Input, Select, Text
  Area, Combobox), `Input Group` or `Text Area`, and before calling a mock done, scan for stroked
  frames holding text, slots included.
- **Inputs show their placeholder until told otherwise.** An Input value needs `Filled Text=True`
  plus its value property; a Select needs `Filled Text=True` plus an Applied Value, or it shows an
  italic placeholder. A date is Type=Select with the end icon swapped to `calendar`. Text Area has
  no filled state: set its placeholder text, override the value node's style and fill from a body
  text, and set `textAutoResize = 'HEIGHT'` for long copy.
- **`Input Group` `Display=Block` stacks the addon above the input;** a search field wants `Inline`.
- **`Breadcrumbs` needs an explicit `Separator` instance between items.**
- **Opening a 384 Panel shrinks the page to 800;** check the host screen survives that first.
- **An open Menu or Popover floats only as an absolute child of the top frame.** One anchored inside
  the screen sits under a Panel; reparent it as ABSOLUTE. Re-anchor absolute popovers after any
  layout change that shifts the content they point at.
- **A Docs header's description layer stays named "Description goes here." with real copy in it.**
  Read `characters`. The copy pattern: component name as subject and what it does, `Use it for/when
  …` with concrete examples, optional `For X, use Y.`; form components end with `Field handles the
  label, sub label and validation messaging.`
- **Build a Docs Preview in `Light`, then clone the row into `Dark`.** `Dark` carries an
  `explicitVariableModes` entry and `Light` none, so the clone re-resolves its tokens. The
  `sun`/`moon` icons are absolutely positioned; leave them out of the flow.

## Mirroring between code and file

- **A Figma INSIDE stroke adds nothing to the frame; a CSS `border` adds to the box.** On a
  hug-sized element, mirroring it as `border` renders 2px too big, so use `inset-ring-1
  inset-ring-<token>`. On a fixed-size element a plain border reproduces it exactly under
  `border-box` (Calendar's day cell). And a rule drawn as a separate child outside the frame, like
  TopBar's Divider, genuinely adds a row and is a real `border-b`. Read `strokeAlign` and the
  geometry, then measure the result.
- **Geometry yields spacing, never a stroke.** When a value could be either of two independent
  quantities (an overlap and a ring width), read `strokeWeight`/`strokeAlign` instead of solving
  for it. Where a set has one variant, write "the only size drawn" rather than a rule inferred
  from it.
- **FILL + MAX mirrors as `ml-auto`, not `flex-1`.** `flex-1`'s zero basis stops `flex-wrap`
  firing, the same squeeze Figma shows. Going the other way, `ml-auto` is
  `primaryAxisAlignItems: 'MAX'`.
- **A hidden Figma layer collapses; `sr-only` stays in the accessibility tree.** A "hide the label"
  boolean is not quite the same switch in the two places.
- **A TEXT component property is a drawing mechanism**, there because the canvas has no data;
  derive the string in code.
- **Node opacity and paint opacity compose differently in CSS.** `bg-<token>/40` is right only when
  the faded node draws one thing; otherwise put `opacity-40` on the wrapper.
- **Recharts measures angles counterclockwise from three o'clock, Figma clockwise.** Never carry an
  angle between them without saying which convention it is in.
