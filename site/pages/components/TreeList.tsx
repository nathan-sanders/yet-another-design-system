import { ExternalLink, File, FileCode, Folder, FolderOpen, Inbox, Settings } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
import { Icon } from '../../../src/components/Icon'
import { Text } from '../../../src/components/Text'
import { TreeList, type TreeListItem } from '../../../src/components/TreeList'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { TreeListPlayground } from './TreeListPlayground'
import { FILES } from './treeListCode'

/** The Explorer from the `InContext` story: icons, a modified badge, a selected file. */
const EXPLORER: TreeListItem[] = [
  {
    id: 'src',
    label: 'src',
    startContent: <Icon icon={FolderOpen} />,
    children: [
      {
        id: 'components',
        label: 'components',
        startContent: <Icon icon={FolderOpen} />,
        children: [
          { id: 'button', label: 'Button.tsx', startContent: <Icon icon={FileCode} /> },
          { id: 'card', label: 'Card.tsx', startContent: <Icon icon={FileCode} /> },
        ],
      },
      {
        id: 'lib',
        label: 'lib',
        startContent: <Icon icon={Folder} />,
        children: [{ id: 'cn', label: 'cn.ts', startContent: <Icon icon={FileCode} /> }],
      },
      { id: 'app', label: 'App.tsx', startContent: <Icon icon={FileCode} /> },
    ],
  },
  { id: 'readme', label: 'README.md', startContent: <Icon icon={File} /> },
  {
    id: 'pkg',
    label: 'package.json',
    startContent: <Icon icon={Settings} />,
    endContent: <Badge color="amber">M</Badge>,
  },
]

const heroCode = `<Card className="w-70">
  <TreeList
    header="Explorer"
    defaultExpandedIds={['src', 'components']}
    defaultSelectedId="app"
    items={[
      {
        id: "src",
        label: "src",
        startContent: <Icon icon={FolderOpen} />,
        children: [
          {
            id: "components",
            label: "components",
            startContent: <Icon icon={FolderOpen} />,
            children: [
              { id: "button", label: "Button.tsx", startContent: <Icon icon={FileCode} /> },
              { id: "card", label: "Card.tsx", startContent: <Icon icon={FileCode} /> },
            ],
          },
          {
            id: "lib",
            label: "lib",
            startContent: <Icon icon={Folder} />,
            children: [{ id: "cn", label: "cn.ts", startContent: <Icon icon={FileCode} /> }],
          },
          { id: "app", label: "App.tsx", startContent: <Icon icon={FileCode} /> },
        ],
      },
      { id: "readme", label: "README.md", startContent: <Icon icon={File} /> },
      {
        id: "pkg",
        label: "package.json",
        startContent: <Icon icon={Settings} />,
        endContent: <Badge color="amber">M</Badge>,
      },
    ]}
  />
</Card>`

const guidesCode = `<TreeList aria-label="With guides" items={files} defaultExpandedIds={['src', 'components']} />
<TreeList
  aria-label="Without guides"
  items={files}
  guides={false}
  defaultExpandedIds={['src', 'components']}
/>`

const SETTINGS: TreeListItem[] = [
  {
    id: 'settings',
    label: 'Settings',
    description: 'Everything about this workspace',
    children: [
      { id: 'general', label: 'General', description: 'Name, icon and time zone' },
      { id: 'members', label: 'Members', description: '12 people' },
      { id: 'billing', label: 'Billing' },
    ],
  },
]

const descriptionsCode = `<TreeList
  aria-label="Settings"
  defaultExpandedIds={['settings']}
  items={[
    {
      id: "settings",
      label: "Settings",
      description: "Everything about this workspace",
      children: [
        { id: "general", label: "General", description: "Name, icon and time zone" },
        { id: "members", label: "Members", description: "12 people" },
        { id: "billing", label: "Billing" },
      ],
    },
  ]}
/>`

const MAILBOXES: TreeListItem[] = [
  {
    id: 'inbox',
    label: 'Inbox',
    startContent: <Icon icon={Inbox} />,
    endContent: <Badge>3</Badge>,
    children: [
      { id: 'unread', label: 'Unread', endContent: <Badge>3</Badge> },
      { id: 'starred', label: 'Starred' },
    ],
  },
  { id: 'sent', label: 'Sent' },
  { id: 'drafts', label: 'Drafts', endContent: <Badge>1</Badge> },
]

const endContentCode = `<TreeList
  aria-label="Mailboxes"
  defaultExpandedIds={['inbox']}
  items={[
    {
      id: "inbox",
      label: "Inbox",
      startContent: <Icon icon={Inbox} />,
      endContent: <Badge>3</Badge>,
      children: [
        { id: "unread", label: "Unread", endContent: <Badge>3</Badge> },
        { id: "starred", label: "Starred" },
      ],
    },
    { id: "sent", label: "Sent" },
    { id: "drafts", label: "Drafts", endContent: <Badge>1</Badge> },
  ]}
/>`

const DOCS: TreeListItem[] = [
  {
    id: 'guides',
    label: 'Guides',
    children: [
      { id: 'start', label: 'Getting started', href: '#start' },
      { id: 'theming', label: 'Theming', href: '#theming' },
    ],
  },
  {
    id: 'api',
    label: 'API reference',
    href: '#api',
    endContent: <Icon icon={ExternalLink} className="text-content-subtle" />,
  },
  { id: 'legacy', label: 'Legacy docs', href: '#legacy', disabled: true },
]

const linksCode = `<TreeList
  aria-label="Documentation"
  defaultExpandedIds={['guides']}
  items={[
    {
      id: "guides",
      label: "Guides",
      children: [
        { id: "start", label: "Getting started", href: "#start" },
        { id: "theming", label: "Theming", href: "#theming" },
      ],
    },
    {
      id: "api",
      label: "API reference",
      href: "#api",
      endContent: <Icon icon={ExternalLink} className="text-content-subtle" />,
    },
    { id: "legacy", label: "Legacy docs", href: "#legacy", disabled: true },
  ]}
/>`

/** The tokens a row paints with (`TreeList/styles.ts` and the row's label spans). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Content/Primary on Background Primary, the card a tree usually sits in.',
  },
  {
    part: 'Description',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'Content/Subtle, the second line, on Background Primary.',
  },
  {
    part: 'Header',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against: 'The visible header above the rows.',
  },
  {
    part: 'Label on canvas',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'A tree straight on the page.',
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'The outer ring, drawn on the row, against Background Primary.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-treelist--in-context"
          code={heroCode}
          description="A file explorer in a Card: a visible header names the tree, two parents start open, and App.tsx is selected. Click a row to select it, or use the arrow keys."
          preview={
            <Card className="w-70">
              <TreeList
                header="Explorer"
                defaultExpandedIds={['src', 'components']}
                defaultSelectedId="app"
                items={EXPLORER}
              />
            </Card>
          }
        />,
        <ComponentUsage key="usage" name="TreeList" registry="tree-list">
          TreeList shows a hierarchy people fold open and walk with the keyboard: files and folders,
          nested settings, a document outline. Pass the tree as data. For a flat list with no
          children anywhere, use a plain list; for site navigation, use SideNav, which is a landmark
          with the current page marked rather than a widget with a selection.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-guides"
              title="TreeList — Guides"
              subtitle="With and without the vertical lines"
            >
              <ExampleCard
                surface="primary"
                storybook="components-treelist--guides"
                code={guidesCode}
                description="A guide runs under each open parent’s chevron. With guides off the rails keep their 16px per level, so the indent is the same either way."
                preview={
                  <div className="flex flex-wrap gap-10 text-base">
                    <div className="w-60">
                      <TreeList
                        aria-label="With guides"
                        items={FILES}
                        defaultExpandedIds={['src', 'components']}
                      />
                    </div>
                    <div className="w-60">
                      <TreeList
                        aria-label="Without guides"
                        items={FILES}
                        guides={false}
                        defaultExpandedIds={['src', 'components']}
                      />
                    </div>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-descriptions"
              title="TreeList — Descriptions"
              subtitle="A quieter second line under a label"
            >
              <ExampleCard
                surface="primary"
                storybook="components-treelist--with-descriptions"
                code={descriptionsCode}
                description="A row with a description grows to 52px and the rail runs its full height. The description is read as the row’s description, not as part of its name."
                preview={
                  <div className="w-70 text-base">
                    <TreeList
                      aria-label="Settings"
                      items={SETTINGS}
                      defaultExpandedIds={['settings']}
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-end-content"
              title="TreeList — Start and end content"
              subtitle="An icon before the label, a count after it"
            >
              <ExampleCard
                surface="primary"
                storybook="components-treelist--with-end-content"
                code={endContentCode}
                description="startContent takes a 16px icon and endContent a Badge, pushed to the row’s right edge. Neither is part of the row’s name: the first row reads Inbox, not Inbox 3."
                preview={
                  <div className="w-70 text-base">
                    <TreeList
                      aria-label="Mailboxes"
                      items={MAILBOXES}
                      defaultExpandedIds={['inbox']}
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-links"
              title="TreeList — Links and disabled rows"
              subtitle="Rows that go somewhere"
            >
              <ExampleCard
                surface="primary"
                storybook="components-treelist--links"
                code={linksCode}
                description="A row with an href is a real link, so middle-click and copy link work, and Enter follows it. A disabled link row renders as plain text at 40%."
                preview={
                  <div className="w-70 text-base">
                    <TreeList
                      aria-label="Documentation"
                      items={DOCS}
                      defaultExpandedIds={['guides']}
                    />
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              ['Header', 'An optional visible title above the rows, which names the tree.'],
              [
                'Rails',
                'One 16px column per ancestor, with the guide line on its right edge, under the parent’s chevron.',
              ],
              [
                'Chevron',
                'On a parent, turns 90° as it opens. A leaf keeps the 16px column empty, so labels line up.',
              ],
              ['Start content', 'An optional icon before the label.'],
              [
                'Label',
                'The row’s name, with an optional description under it. A row is 32px, or 52px with a description.',
              ],
              ['End content', 'An optional Badge or icon at the row’s right edge.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/TreeList/CLAUDE.md.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Name the tree: a header people can see, or an aria-label when the name is already on the page.',
            },
            {
              kind: 'do',
              text: 'Give every row an id that survives re-renders. Expansion, selection and focus are all keyed on it.',
            },
            {
              kind: 'do',
              text: 'Put an href on a row that goes somewhere and an onClick on one that does something. A link row is a real link, and Enter follows it.',
            },
            {
              kind: 'do',
              text: 'Start with the branches people need already open. A tree that opens fully closed is a list of folders.',
            },
            {
              kind: 'do',
              text: 'Keep the start slot to a 16px icon and the end slot to a Badge, so labels line up down the column.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for a flat list. With no children anywhere it is a list with a chevron column; use a plain list.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for site navigation. That is Side Navigation — a landmark with aria-current, not a widget with aria-selected.',
            },
            {
              kind: 'dont',
              text: 'Do not nest past four levels. Each one costs 16px, and at 280 wide the labels run out of room.',
            },
            {
              kind: 'dont',
              text: 'Do not put a button in a row’s end slot. The row is already a control, and a second one inside it can only be reached with the pointer.',
            },
            {
              kind: 'dont',
              text: 'Do not hide the guides to save space. The rails stay either way, so nothing gets narrower.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The WAI-ARIA tree view pattern. The whole tree is one tab stop: the focused row if it is
            still visible, otherwise the selected row, otherwise the first enabled one. The arrow
            keys move inside it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['↓ / ↑', 'Next or previous visible row. Stops at the ends.'],
              ['→', 'Opens a closed parent. On an open one, moves to its first child.'],
              ['←', 'Closes an open parent. On anything else, moves to its parent.'],
              ['Home / End', 'The first row, or the last visible row.'],
              [
                'Enter / Space',
                'Activates the row: selects it if selection is on, runs its onClick, follows its href, and opens or closes a parent.',
              ],
              [
                '*',
                'Opens every closed, enabled parent at the focused row’s level, this one included.',
              ],
              ['A letter', 'Jumps to the next row whose label starts with it.'],
              ['Tab', 'Leaves the tree.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Tree',
                <>
                  A <Code>role="tree"</Code> list, named by <Code>header</Code> when there is one
                  (it wins over <Code>aria-label</Code>), else by <Code>aria-label</Code> or{' '}
                  <Code>aria-labelledby</Code>.
                </>,
              ],
              [
                'Row',
                <>
                  A <Code>treeitem</Code> with <Code>aria-level</Code>, <Code>aria-posinset</Code>{' '}
                  and <Code>aria-setsize</Code>, named by its label alone. The description is its{' '}
                  <Code>aria-describedby</Code>.
                </>,
              ],
              [
                'Parent',
                <>
                  <Code>aria-expanded</Code> says whether it is open. A closed parent’s children are
                  not in the page, so they are not read.
                </>,
              ],
              [
                'Selected',
                <>
                  <Code>aria-selected="true"</Code> on the selected row only; the others carry no
                  attribute.
                </>,
              ],
              [
                'Disabled',
                <>
                  <Code>aria-disabled="true"</Code> on the row.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1 and the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). A
            disabled row is exempt. Hover and selection are Surface/Overlay Subtle, a translucent
            wash that darkens a light surface and lightens a dark one; the label keeps its own color
            on it.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / TreeList`, built from the Button template: Overview, Properties, Accessibility. */
export function TreeListPage() {
  return (
    <ComponentPage
      title="TreeList"
      source="src/components/TreeList"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TreeListPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
