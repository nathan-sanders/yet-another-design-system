---
name: token-refresh
description: Bring a Figma variable change into YADS — add, rename or retune a token — from tokens/*.json through generate.py to theme.css, then chase every place that names it. Use when Figma's variables changed, when asked to add or rename a token, or before hand-editing anything in tokens/.
---

# Refresh tokens from Figma

The pipeline is Figma → `tokens/*.json` → `python3 generate.py` → `src/styles/theme.css`.
`theme.css` is generated: never hand-edit it. `src/styles/CLAUDE.md` holds every tier in full and
loads when you open a file in `src/styles/` or `tokens/`. Read it before running `generate.py`.

## 1. Measure the whole delta before editing anything

A hand-edit to the JSON is a guess about what else changed in Figma since the last export. Make it
a measurement instead:
1. Read the collections in `use_figma` with both modes resolved, as "Check a Figma variable change
   without waiting for a re-export" in `src/styles/CLAUDE.md` describes. `get_variable_defs`
   resolves one mode only and can't do this.
2. Fingerprint per group and compare with the same fingerprint over `tokens/*.json`.
3. Apply the pending edit to the local side in memory and re-hash. If everything matches, the edit
   is the whole delta.

If the hashes show drift you weren't told about, stop and say what drifted. A full re-export from
Figma (the person's action) is the clean fix.

Composed colors (alias × opacity) come in two shapes, and their opacity arrives as a percent. The
Plugin API can read them but not write them, so a change to one is a manual Figma edit.

## 2. Edit the JSON, run the generator, read what it says

- Edit only the files the delta touches: `primitives`, `semantic`, `dimensions`, `navigation`,
  `primary`, `radius`.
- `python3 generate.py`. It refuses to write an invalid custom property name.
- Read its warnings:
  - A primitive that differs from Tailwind is ignored in favor of Tailwind's value. A color that
    isn't Tailwind's belongs in the semantic layer.
  - A scale-shaped name with no Tailwind counterpart is a misspelling in Figma.

## 3. Chase every place that names it

- **Renamed or removed token:** grep the whole of `src` and `apps` for the old name, and do not pipe
  the grep through `head`, because `theme.css` fills the output first. `tokens.test.ts` fails on a
  utility naming a token that doesn't exist, but a `var(--…)` string in a component isn't a utility.
- **Shadow, inset shadow, duration, ease or radius role added or renamed:** update the matching list
  in `src/lib/cn.ts`. `tokens.test.ts` holds each list to `theme.css`.
- **Foundations pages** in `src/foundations/` show the tokens. Update any that list or describe the
  one you changed. `src/foundations/CLAUDE.md` loads when you open one.
- **Records that quote it:** grep `*.md` for the token name and for any value you retuned.
- **Figma's Token Reference page:** its captions are typed text over bound swatches, so a retuned
  token leaves a stale label. Say which captions need retyping.

## 4. Verify

- `npm run lint` runs the golden rule and the token checks.
- `npx vitest --run --project tokens` runs the contrast suites (`nav-contrast`,
  `primary-contrast`) and the rest of the node tests. A navigation or primary mode that fails
  contrast is fixed in Figma, not in `generate.py`.
- `npm run build`, then `npm test` for the stories: a token change can move any component.
- Prove a color landed with `getComputedStyle` on the token, not a screenshot (`docs/verifying.md`).

## 5. Open the PR

Say what moved in Figma, what the generator printed, every file that named the token, and what the
Figma file still owes (captions, a composed color to edit by hand).
