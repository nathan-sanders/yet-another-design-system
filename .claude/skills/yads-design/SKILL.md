---
name: yads-design
description: Design and build product screens with Yet Another Design System (YADS) so they look and read like the apps its author made with it. Covers page structure, hierarchy, density, choosing between patterns, and wording. Use when asked to design, build, lay out, restyle or review a screen, page, flow, dashboard, form or empty state in a project that uses YADS, especially when there is no mockup to follow.
---

# Design a screen with YADS

The component pages say how each part works. This says how to put them together. It comes from
three products built only from YADS, which you can open and copy from:

- [Yet Social](https://yet-ds.com/apps/social/) and [Yet Project](https://yet-ds.com/apps/project/):
  dense web apps, used all day.
- [Yet Order](https://yet-ds.com/apps/order/): a phone app, used for two minutes.

If there is a mockup, follow it. This is for the decisions a mockup doesn't make.

## The idea in one paragraph

**The content is the loudest thing on the page.** Chrome is small, neutral and quiet: a 14px page
title, ghost buttons, hairline borders, almost no shadow. Color is saved for meaning (a status, a
category, a chart) and for photos. A screen feels designed because it is aligned, dense and
specific, not because it is decorated.

## Work in this order

1. **Say what the screen is for** in one sentence, and what the person does next. That next step is
   the primary button. Some screens have none.
2. **Pick web or phone.** They are different styles, not one style at two widths.
3. **Pick a recipe** from [references/recipes.md](references/recipes.md) and start from its outline.
4. **Write the real content first**: names, numbers, dates, the longest title. Lay out around it.
5. **Read each component's page** before using it for the first time:
   `https://yet-ds.com/docs/components/<name>.md`.
6. **Build it, look at it, then run the check at the end of this file.**

## Hierarchy

- **At most one primary button in the page**, for the step that finishes the job: Accept, Schedule,
  Place order. The nav's "New" and a message box's Send don't count. Browsing screens usually have
  none.
- **Everything else is ghost or secondary.** Ghost for tools in a bar (Filter, Sort, More).
  Secondary for an action on the thing in front of you (Edit, Review, Ask for info).
- **When actions sit together, they run quiet to loud**, left to right: Decline (ghost), Ask for
  info (secondary), Accept (primary). Stacked on a phone, the primary is on top.
- **Rank text with weight and color before size.** Titles are emphasized or semibold, details are
  `color="subtle"`. In a message list or on a card, the detail is a `size="sm"` line under the title.
  In a table it is a column of its own, not a second line.
- **One big heading at most**, and only for a greeting or the item being read. Section titles on the
  web are `base` semibold.
- **Never use** uppercase labels, gradients, colored section backgrounds, or an icon in a tinted
  circle above every heading.

## Give everything a face

A quiet page needs something to recognize. Without it, a screen is tidy and lifeless: all text and
status pills. So before you lay anything out, decide what each kind of thing looks like, and draw it
that way everywhere it appears.

- **A person** is an Avatar beside their name, in tables too (`x-small`). Use a photo, or initials
  when there is none.
- **A category or a project** is a 16px dot in its own hue beside its name:
  `size-4 rounded-full inset-ring bg-decorative-purple-background inset-ring-decorative-purple-highlight`.
- **A physical thing, a place or a picture** is a photo. If you have no photos, use its category's
  icon in its category's hue, and say in your reply that real photos should go there.
- **A day somebody has to show up** (a lesson, a visit, a delivery) is a date tile, when the row has
  no photo or person to know it by: the short month over the day, in its category's hue.
  `size-12 rounded-container-inner bg-decorative-purple-background text-decorative-purple-foreground`.
- **A channel, a company or a file type** is its mark.
- **A number that moves** can carry a small trend: a Spark, a Progress Bar.

Most rows show one or two of these. This is where a page's color comes from. **If status badges are
the only color on the page, it isn't finished.**

## Density and space

- Gaps, smallest to largest: 8 inside a group, 12 between related blocks, 16 between groups,
  24 around a reading pane.
- Use default sizes. `small` is for a control inside a row or a card. `large` is for a phone's main
  action and top bar, not for every button on it.
- **A table row is one line, 40 tall.** Go taller only when a cell holds something that needs it, like
  a stack of avatars or a chart. When text doesn't fit, choose what to leave out ("Sony FX6 and 4
  more") and let the open item show the rest.
- **Separate with a line or with space before you add a box.** Rows in a list are divided by a
  border, not put in a card each.
- Page regions are Content Blocks. Discrete things you could reorder are Cards. A subtle Card is for
  an aside: a summary, a notice, a suggestion.
- Shadows are for things that float over the page or are being dragged, and for the box a message is
  written in. Cards and Content Blocks have none.
- Tables and boards use the full width. Something read top to bottom, like a home page, is a
  centered column 700 wide.

## Choosing a pattern

| The question                               | Use                                                      |
| ------------------------------------------ | -------------------------------------------------------- |
| Many items, compared on the same fields    | Table. Group its rows when a group says what to do first |
| Many items, each read as a message         | A list column with the open item beside it               |
| Many items that are pictures               | A grid of Cards                                          |
| Items moving through stages                | A board of columns                                       |
| Look closer without losing your place      | Panel beside the page                                    |
| A short form that must be finished or left | Dialog, 600 wide                                         |
| Making or editing something substantial    | A full page, with its actions in the top bar             |
| Undoing it is impossible                   | Alert Dialog. Focus starts on the safe choice            |
| It worked                                  | Toast, with Undo when you can offer it                   |
| Something is wrong and stays wrong         | Banner                                                   |
| Different views or slices of one list      | Segmented Control beside the page title                  |
| The parts of one item                      | Tabs under the item's header                             |
| A status somebody reads                    | Badge                                                    |
| A value somebody can change in place       | Token that opens a menu                                  |

Undo beats asking first. Save the Alert Dialog for what can't be undone.

**Say each thing once.** The nav holds places to go. If the page already groups its rows by Late, Going
out and Coming back, the nav doesn't list them again. If every row in a group has the same status,
the group's title says it and the rows don't need a badge. Leave that cell blank; "—" is for a value
that is missing.

## Color

- Green is good or done, amber needs attention, red is wrong or late, blue is in progress, neutral is
  not started or no longer active. Same hue, same meaning, on every screen. The one exception: where
  "On track" is already green in the same list, Done is blue.
- The word carries the meaning; the color repeats it.
- A category (a project, a campaign) gets one color, shown as a small dot beside its name
  everywhere it appears. Don't color the row or the text. Any hue will do, even one a status uses: a
  category is a dot or a tile, a status is a pill with a word in it.
- Pick the theme once, for the whole product, with the attributes on `<html>`. Yet Order is slate,
  green and round; Yet Project is dark. Neither changes a component.

## Words

- Sentence case everywhere. Buttons start with a verb and are one to three words. When the result
  reaches somebody, say so: "Accept and notify Priya".
- **Say what it means, not only what it is.** "Four things need you today; everything else is on
  track" beats "4 notifications".
- Put details on one line with middle dots: `Submitted by Maya Okafor · due today, 11:00 am`.
- Put counts after the name, the same way: `Needs you · 4`.
- A toast's title is what happened, in a few words: "Moved to Waiting". Its description is what
  happens next: "Yak will nudge Priya on Monday."
- An error says how to fix it: "Give the task a name."
- Times are written `11:00 am`.
- An Alert Dialog's title is the question, and its buttons answer it: "Cancel Summer Menu?" with
  "Keep campaign" and "Cancel campaign". Never "Yes", "No" or "OK".
- No exclamation marks, no "please", no "successfully".

## Content

- Invent one believable place and stay in it. The same people, projects and numbers turn up on
  every screen, and they add up: a count in the nav equals the rows on the page.
- Make up your own people and places. The names in the example apps belong to those apps.
- Use specific names. "Final electrical inspection" and "$312K of $480K", never "Task 1" or lorem
  ipsum.
- Show the uneven cases: a long title, a missing photo, something late, an empty value as "—".
- Dates are relative to today, so the demo never goes stale.

## If the product has an assistant

- It sits where the work is: a bar floating at the bottom of the page, whose placeholder names this
  page's job ("Ask Yak to find or build a report…").
- It speaks first in one or two sentences, in a subtle Card at the top: what changed, what it means,
  what to watch.
- It proposes and the person decides. A draft comes with its own actions, and nothing is sent
  without a press.

## Check before you call it done

Take a screenshot in light and in dark, on the web at 1440 and at 390 wide, and answer each one:

1. Squint. Is the first thing you see the content, or the chrome?
2. Cover the status badges. Is there still something to recognize each row by?
3. Is anything said twice, in the nav and the page, or in a group and its rows?
4. Is there more than one primary button in the page? Which one goes?
5. Can any box be replaced by a line or by space?
6. Does every color mean something?
7. Do the numbers agree with each other and with the nav?
8. Is anything there only to fill space? Remove it.
9. What does it look like empty, with one item, and with a title twice as long?
10. Are there any raw colors, `dark:` colors, or `font-medium`? Replace them with tokens.
