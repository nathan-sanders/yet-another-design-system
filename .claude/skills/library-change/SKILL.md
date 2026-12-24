---
name: library-change
description: Change an existing YADS component — a new prop or part, a bug fix, or an open entry from an app's FINDINGS.md — and keep its stories, record, Best practices and the generated index in step. Use when asked to fix, extend or restyle something under src/components or src/lib that already exists.
---

# Change an existing component

Most of what looks like a free choice in a component was settled once, against the Figma file, for
a reason that is written down. So a change starts by reading that reason, and ends by writing the
new one.

## 1. Read the record first

Open a file in the component's folder. That loads its `CLAUDE.md`: the Figma nodes, the decisions,
what was left out on purpose, and its Best practices. If the change contradicts a decision there,
say so before writing code; the decision may be the thing to change, or the request may be.

If the change came from an app, read its entry in that app's `FINDINGS.md` too, and the workaround
the app put in place (the entry points at it).

## 2. Check which side moved

Before "make the code match Figma", or the reverse, read both. Dump the node with `use_figma`
(`docs/figma.md` first), read the code, and move whichever is behind. If it's not the direction you
were asked for, say so in one line.

## 3. Reproduce it in a story first

For a bug, write the story (or a `play` step) that fails on `main`, then fix it. A repro that passes
unfixed proves nothing: Panel's record has one that needed a block wrapper before it failed. For a
new prop or part, write the story named for the behavior, with a `play` that asserts the mechanism.

Run the component's stories alone as you go:
`npx vitest --run --project storybook src/components/<Name>`.

## 4. Make the change

- **Library changes go in their own PR, never inside an app PR.** If an app needs the change, the
  app PR that adopts it comes after and marks the FINDINGS entry fixed.
- The library's rules still hold: semantic tokens, the focus ring from `src/lib/focus.ts`, default
  size first, no `undefined` forwarded to Base UI, runtime values in custom properties. All are in
  `src/components/CLAUDE.md`.
- A new custom theme name (shadow, duration, radius role) also goes in the merge lists in
  `src/lib/cn.ts`; `tokens.test.ts` fails if you forget.

## 5. Chase the ripples

- **Siblings that quote this component's numbers.** Records write values out ("the same 12px"), and
  story constants mirror them (`GRID_GAP` lives in two story files). Grep sibling records, stories
  and play assertions for the old figure.
- **Other components and apps that use it.** Grep `src` and `apps` for the component's name and for
  any prop you renamed or removed.
- **Exports.** A new part or type goes in the component's `index.ts` and in `src/index.ts`.

## 6. Write the new decision down

- Update the record: what changed, why, and the trap if there was one. Fix any sentence the change
  made false; a stale record is worse than a short one.
- If a Best practices rule changed, change it in both copies (record and Figma Docs block), then
  `npm run component-index`, which also rewrites the comment the Storybook MCP serves for it.
- If the component's files, imports or row in the `src/components/CLAUDE.md` table changed, run
  `node scripts/build-registry.ts`. The row is the component's description in the registry.

## 7. Verify, then open the PR

- `npm run lint`, `npm run build`, and the stories of every component you touched.
- Measure state styles on an element otherwise at rest, before and after, as `docs/verifying.md`
  says.
- `npx prettier --write` on the files you touched only.
- PR title: `<Component>: <what it does now>`, as the history does (`Table: cells that fill, and
  group rows`). Say which FINDINGS entry it closes, if any, and what the Figma file now owes.

## 8. Afterwards, in the app

Once it lands, the app PR removes the workaround and moves the FINDINGS entry from "Open" to
"Fixed in the library", with *Fixed in #N.* and what the app now does.
