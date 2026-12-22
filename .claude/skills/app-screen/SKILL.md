---
name: app-screen
description: Build a screen or slice of a YADS mock app (Yet Social, Yet Project, Yet Order) from its Figma frames, using only library components, logging what it finds about the library in FINDINGS.md. Use when asked to build, match or extend a page under apps/.
---

# Build an app screen

The mock apps exist to show the library's range and to stress-test it, so a screen has two
outputs: the screen, and what building it found out about the library.

## 1. Read before you build

- `apps/CLAUDE.md` loads when you open a file under `apps/`. It carries the rules, the traps, and
  the generated component index (every component, what it is for, its Don'ts).
- **Before using a component you haven't used this session, open a file in its folder**
  (`src/components/<X>/`). That loads its full record.
- `src/components/CLAUDE.md` doesn't load here on its own; read it when you compose anything
  non-trivial.
- The app's `FINDINGS.md`: what is still open, and what the app already works around.

## 2. Read each Figma block, not a screenshot

Re-read the frame at build time, even one read earlier in the session: the file moves between
turns. For each block, dump with `use_figma` (`docs/figma.md` first):
- every instance's component and variant props (`Size`, `Appearance`, `State`);
- every text's `textStyleId` name;
- auto-layout padding and gap;
- the full list of children, counted.

Code from that table, not from the app's defaults.

## 3. Build it

- Screens go in `apps/<app>/screens/<area>/`, pieces drawn as Figma `_` local components in
  `apps/<app>/components/`, typed fixtures in `apps/<app>/data/`.
- **Import the library, never copy it**: `from 'yet-another-design-system'`, the alias for
  `src/index.ts` that the Storybook MCP's examples use.
- **Hash routes, with view state in the URL** (tab, open panel, selected item), so every state worth
  showing has a link. Every nav item goes somewhere; an unbuilt screen says so and links its frame.
- **Dates are relative to today.** In Yet Project, write the file's dates and let `day()` slide
  them; dates in prose are `{2026-11-18}` placeholders through `datedText`; a picked date is saved
  through `fileIso()`. In Yet Social, the schedule slides through `postDate`.
- Every scroll region takes `floatingYakClearance`. Every `Menu.Popup` opens with a `Menu.Group`.
  Yak replies follow the shape in `apps/CLAUDE.md`.
- Pure logic (filters, grouping, date math) goes in a `model.ts` with a `model.test.ts` beside it.
  The node test project picks up `apps/**/*.test.ts`.
- **An app component moves into the library only when a second screen or app needs it.**

## 4. When the library falls short

Don't fix `src/` in this PR. Instead:
1. Add a numbered entry under the slice's "Open: library changes worth making" in the app's
   `FINDINGS.md`: what happened, where, and what the library would need.
2. Work around it in the app, with a comment pointing at the entry.
3. Fix it in its own library PR (the `library-change` skill), before or after this one.

Things that are right as a local answer go under "Kept in the app, worth knowing". Things the file
draws wrong go under "Figma owes".

## 5. Verify

- `npm run apps:dev`, then the app at `localhost:5174/<slug>/`. Read the same numbers back from the
  DOM that you read from Figma (heights, gaps, class names) and compare.
- Run axe on the composed screen, as `apps/CLAUDE.md` describes. The stories' axe run never sees
  app screens.
- Prove menus and drags in Playwright, not the Browser pane. Read `docs/verifying.md` before trusting
  any measurement from the pane.
- `npm run lint` (the golden rule covers `apps/`), `npm run build` (type-checks and builds the apps),
  and the node tests for any `model.ts`.

## 6. Open the PR

- `npx prettier --write` on the files you touched only.
- Title: `<App>: <what the screen does>` (`Yet Project: Requests`).
- For Yet Social, add a release to `apps/social/data/changelog.ts`: one per day something shipped,
  in the words a person using the app would want, with the PR number. Its dates are real, not
  relative.
- In the description, list the FINDINGS entries opened or closed and what the Figma file owes.
