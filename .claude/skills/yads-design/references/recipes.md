# Screen recipes

Outlines to start from, each with a live example. Names in **bold** are YADS components.

## Web: the frame every page shares

- **AppShell** `page="contained"`: the nav sits on the canvas and the page is one bordered panel.
- Nav, top to bottom: the logo, a primary "New", search or the assistant, the places, then theme,
  notifications and the person at the bottom.
- **TopBar**, left: a `Heading level={1} size="base" weight="bold"`, then a **SegmentedControl** if
  the page has views or slices. Right: ghost tools, the primary if there is one, and a ghost "More" (⋯) last.
- On a page inside another, the left side is a ghost back arrow and **Breadcrumbs**.
- The top bar is the only header. Don't repeat the title in the page.

## Web: list

Example: [All campaigns](https://yet-ds.com/apps/social/#/plan/campaigns),
[My work](https://yet-ds.com/apps/project/#/my-work/list)

- One **Table** and nothing else. No row of stat cards above it.
- Rows are one line, 40 tall.
- First column: the name, with its color dot, avatar, photo or icon. It is the link that opens the
  row.
- Then status, dates, people (**Avatar** and name) and numbers. Five to seven columns.
- Group by what needs doing: Overdue, Today, This week, Later. A group header carries its count and
  can carry a short note.
- Values that can change in place are **Tokens** that open a menu.

## Web: inbox, list and detail

Example: [Requests](https://yet-ds.com/apps/project/#/requests/queue/new),
[All messages](https://yet-ds.com/apps/social/#/engage/all)

- A list column 380 to 430 wide, a vertical line, then the open item in the rest.
- A list row: avatar, name, time at the far end, one line of what it is, then **Tokens**.
- The detail: who and when in small subtle text with the actions opposite, then an `xl` title, then
  a one-line summary in a subtle **Card**, then the body.
- The first item is open when you arrive. On a phone the list and the item take turns.

## Web: one item, in depth

Example: [a project](https://yet-ds.com/apps/project/#/projects/austin/overview),
[a campaign](https://yet-ds.com/apps/social/#/plan/campaigns/summer-menu)

- Under the top bar, a row of its key facts (status, dates, owner) with one action at the far end.
- **Tabs** for its parts, with Overview first.
- Overview is two columns: the story on the left (summary, latest update, what's next) and the facts
  on the right (properties, activity). Each is a **ContentBlock**.
- Properties are rows of icon, label and value. Labels are subtle.

## Web: board

Example: [a project's board](https://yet-ds.com/apps/project/#/projects/austin/board)

- Subtle columns with a title and a ghost "+". Cards use the default surface, with a tag, a title,
  then one line of small facts: who, when, how many.

## Web: home

Example: [Home](https://yet-ds.com/apps/project/#/home)

- A centered column 700 wide. A greeting at `2xl`, then one sentence on the day.
- "Needs you · 4" comes first: an icon, a title, a detail line, and one small secondary button that
  names the step (Review, Fix, Reply).
- Then what is going on, in two or three **ContentBlocks**. Not a wall of charts.

## Web: report

Example: [Delivery](https://yet-ds.com/apps/project/#/reports/delivery)

- One sentence that says what the numbers mean, then a row of three or four **Metrics**, then charts
  two across, then the table behind them.
- A chart's title says what it compares. Add a line under it when there is something to notice.

## Web: form in a dialog

- **Dialog**, 600 wide: a title, the fields, then Cancel (ghost) and the primary at the bottom right.
- Short related fields sit two across. Fill in everything you can guess.
- Show errors after the first try to submit, not while typing.

## Web: make something

Example: [New post](https://yet-ds.com/apps/social/#/plan/compose)

- A full page. The top bar holds the finishing actions, quiet to loud: Save draft, Pick a time,
  Schedule.
- The work is on the left in **ContentBlocks** and a live preview is on the right.
- Optional parts are rows with an "Add" button, not empty fields.

## Phone: what changes

- One column with 16 at the sides. No tables, no side panels, no multi-pane.
- Everything you press is `size="large"`. The page title is `lg` bold beside the back arrow, and
  section titles are `lg` bold too. A place or a thing being sold gets a `2xl` name.
- **The main action is full width in a footer that stays put**, with its price or consequence near
  it: "Start 30-day free trial", then "Then $96 a year. Cancel anytime."
- Extra choices open in a bottom **Drawer**, not a Dialog.
- Photos lead. A store or an item is a photo, a semibold name, and one line of facts.
- Filters are a row that scrolls sideways past the edge, so it is clear there are more.
- Rows that open something end in a chevron.

Examples: [a store](https://yet-ds.com/apps/order/#/store/protein-plates),
[Orders](https://yet-ds.com/apps/order/#/orders),
[Yet Pass](https://yet-ds.com/apps/order/#/yet-pass)

## Empty and missing

- Centered: an icon, a short title saying what is absent ("No orders yet"), one subtle sentence that
  says what will appear here or what to do, and a button only if there is a real next step.
- In a small region, one subtle sentence is enough: "Nothing open is due by then."
- After a search, repeat the words back: Nothing found for "kale".
