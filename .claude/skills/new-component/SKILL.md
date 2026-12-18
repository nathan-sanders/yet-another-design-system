---
name: new-component
description: Build a new YADS component from its Figma component set, end to end — read the file, build it on Base UI and tailwind-variants, write stories that assert their claims, write its record, and wire it into the index and registry. Use when asked to build, add or port a component that has no folder in src/components yet.
---

# Build a new component

A new component is done when the code, its stories, its record and the Figma file all say the same
thing. Most of what follows is already a rule somewhere in the records; this is the order to do it
in, and the list of places a new component has to be registered.

## 0. Agree on a plan first

Propose a short plan and get a yes before scaffolding, as the root record asks: the props you will
expose, the Base UI part you will build on (or none), and anything in the file you mean to leave
out. When there is a real design question, ask that one question, with your recommendation first.

## 1. Read before you write

- **`src/components/CLAUDE.md`**: the focus ring, the patterns every component follows, and the
  Built table (so you can find siblings). It loads once you open any file under `src/components/`.
- **The record of every sibling** the new component resembles or composes. Open a file in its
  folder to load it. A sibling's record often already settled the question you are about to ask.
- **`docs/figma.md`** before your first `use_figma` script.

## 2. Read the Figma set, not a screenshot

1. Find the page: list every page with one `use_figma` call
   (`figma.root.children.map(p => ({ id: p.id, name: p.name }))`) and look for `↪ <Name>`.
2. Dump the component set: every variant axis and option, every component property, and per node
   the bound variables (`boundVariables.fills`, `.strokes`, padding, gap, radius) with their
   variable names. `get_variable_defs` alone hides which property a token is on.
3. Read the Docs frame: the header description (read `characters`; the layer is still named
   "Description goes here.") and the Best practices block.
4. If a reference system was named (Astryx, shadcn), read it as `docs/verifying.md` says under
   "Reading reference docs". Check each of its props against what YADS needs; some are deliberately
   absent here.

## 3. Read the primitive from its dist

If Base UI (or another dependency) has the part, read what it actually does from
`node_modules/@base-ui/react/` rather than its docs: which ARIA it sets, which props it computes,
what `render` merges. Write down the facts the design leans on, with the file that proves each.
Tooltip's record is the example of a docs claim that was false.

## 4. Build it

- Folder `src/components/<Name>/` with `<Name>.tsx`, `styles.ts` (a `tv()` recipe per part, Figma
  variants as `tv` variants), `index.ts`, and an export block in `src/index.ts`.
- Semantic tokens only; `npm run lint` fails on anything else. Round with the radius role where
  Figma binds a role.
- Focus from `src/lib/focus.ts`, never hand-written. A portalled popup takes `overlayLayer` from
  `src/lib/layers.ts` on its Positioner.
- The default size is the first option. A prop named after a DOM attribute gives way (`Omit` or a
  rename).
- Never forward a prop Base UI might compute as `undefined`; spread it only when set. Runtime values
  go in a custom property read by a utility, never an inline style. Both are in
  `src/components/CLAUDE.md` under "Traps that hold across components".
- Pure logic (geometry, parsing, keyboard maps) goes in its own `.ts` file with a `.test.ts` beside it.

## 5. Write the stories

- `title: 'Components/<Name>'`, a `Playground` with controls, then one story per variant axis and
  per behavior.
- **Every story named for a behavior gets a `play` that asserts it**: the mechanism, not a round
  number. Measure the variant stories too, not only the Playground.
- Never call a DOM-mutating probe inside `waitFor`. A Data Viz meta wears `onSurface`.
- Run the component's stories alone as you go (about 3 seconds):
  `npx vitest --run --project storybook src/components/<Name>`.
- **Leave the `/** */` block above `const meta` to the generator.** `npm run component-index`
  writes it from the table row and the Best practices, and it is what the Storybook MCP tells agents
  about the component. A comment for people reading the story file goes above it as `/* */`, which
  Storybook does not read. `meta` must name a `component`, or the manifest has no props for it.

## 6. Write the record

`src/components/<Name>/CLAUDE.md` is the component's decision record. It loads whenever someone
opens a file in the folder. Cover:
- the Figma nodes, by id;
- what each variant became, and anything left out or departed from, with the reason;
- the ARIA model and what Base UI does and doesn't supply;
- the traps you hit building it.

End it with `## Best practices`, mirrored word for word from the Figma Docs block. Use `**Do**` and
`**Don't**` bullet lists under a line naming the node, as Stepper's record does. The index parser
reads those bullets.

## 7. Register it

1. Add a row to the Built table in `src/components/CLAUDE.md`: name linked to `<Name>/CLAUDE.md`,
   what it is for, and the decisions worth knowing at a glance. What it is for becomes the
   component's one-line summary in the Storybook MCP's list, so write it to stand on its own
   ("a Calendar in a panel", not "that grid in a panel"). Each story file gets its own row.
2. `node scripts/build-registry.ts`. `src/registry.test.ts` fails when `registry.json` is stale.
3. `npm run component-index`, after the registry, because the story comment names the shadcn item
   it reads from `registry.json`. It rebuilds `docs/component-index.md` and the comment above each
   story's `meta`; `src/component-index.test.ts` and `src/story-docs.test.ts` fail when either is
   stale, or when a folder has no row.

## 8. Verify, then open the PR

- `npm run lint`, `npm run build` (the only type-check), and the component's stories.
- Measure it against the Figma numbers in a browser, in light and dark, as `docs/verifying.md`
  says. A screenshot is not a measurement.
- `npx prettier --write` on the files you touched only.
- In the PR description, list anything the Figma file now owes (a Docs description, a Best practices
  edit). Then check each item against the file before calling it owed.
