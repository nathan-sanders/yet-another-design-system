import { useState } from 'react'
import {
  ChevronDown,
  ClipboardPaste,
  Copy,
  Ellipsis,
  FolderInput,
  Pencil,
  Scissors,
  Share2,
  Trash,
  Undo2,
} from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Kbd } from '../../../src/components/Kbd'
import { Menu } from '../../../src/components/Menu'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { MenuPlayground } from './MenuPlayground'

const heroCode = `<Menu>
  <Menu.Trigger render={<Button endIcon={ChevronDown}>Song</Button>} />
  <Menu.Popup>
    <Menu.Group>
      <Menu.Item>Add to Library</Menu.Item>
      <Menu.Submenu label="Add to Playlist">
        <Menu.Group>
          <Menu.Item>Get Up!</Menu.Item>
          <Menu.Item>Inside Out</Menu.Item>
          <Menu.Item>Night Beats</Menu.Item>
        </Menu.Group>
        <Menu.Group>
          <Menu.Item>New playlist…</Menu.Item>
        </Menu.Group>
      </Menu.Submenu>
    </Menu.Group>
    <Menu.Group>
      <Menu.Item>Play Next</Menu.Item>
      <Menu.Item>Play Last</Menu.Item>
    </Menu.Group>
    <Menu.Group>
      <Menu.Item>Favorite</Menu.Item>
      <Menu.Item>Share</Menu.Item>
    </Menu.Group>
  </Menu.Popup>
</Menu>`

const iconTriggerCode = `<Menu>
  <Menu.Trigger
    render={<Button appearance="secondary" startIcon={Ellipsis} aria-label="More actions" />}
  />
  <Menu.Popup>
    <Menu.Group>
      <Menu.Item startIcon={Pencil}>Rename</Menu.Item>
      <Menu.Item startIcon={Copy}>Duplicate</Menu.Item>
      <Menu.Item startIcon={FolderInput}>Move to folder</Menu.Item>
    </Menu.Group>
    <Menu.Group>
      <Menu.Item startIcon={Share2}>Share</Menu.Item>
      <Menu.Item startIcon={Trash} destructive>Delete</Menu.Item>
    </Menu.Group>
  </Menu.Popup>
</Menu>`

const groupsCode = `const [sort, setSort] = useState("date")
const [panels, setPanels] = useState({ minimap: false, search: true, sidebar: true })

<Menu>
  <Menu.Trigger render={<Button appearance="secondary" endIcon={ChevronDown}>View</Button>} />
  <Menu.Popup>
    <Menu.Group label="Sort">
      <Menu.RadioGroup value={sort} onValueChange={setSort}>
        <Menu.RadioItem value="date">Date</Menu.RadioItem>
        <Menu.RadioItem value="name">Name</Menu.RadioItem>
        <Menu.RadioItem value="type">Type</Menu.RadioItem>
      </Menu.RadioGroup>
    </Menu.Group>
    <Menu.Group label="Workspace">
      <Menu.CheckboxItem
        checked={panels.minimap}
        onCheckedChange={(v) => setPanels({ ...panels, minimap: v })}
      >
        Minimap
      </Menu.CheckboxItem>
      {/* Search and Sidebar the same way */}
    </Menu.Group>
  </Menu.Popup>
</Menu>`

const shortcutsCode = `<Menu>
  <Menu.Trigger render={<Button appearance="secondary" endIcon={ChevronDown}>Edit</Button>} />
  <Menu.Popup className="min-w-56">
    <Menu.Group>
      <Menu.Item startIcon={Undo2} endSlot={<Kbd keys="mod+z" />}>Undo</Menu.Item>
    </Menu.Group>
    <Menu.Group>
      <Menu.Item startIcon={Scissors} endSlot={<Kbd keys="mod+x" />}>Cut</Menu.Item>
      <Menu.Item startIcon={Copy} endSlot={<Kbd keys="mod+c" />}>Copy</Menu.Item>
      <Menu.Item startIcon={ClipboardPaste} endSlot={<Kbd keys="mod+shift+v" />}>
        Paste and Match Style
      </Menu.Item>
    </Menu.Group>
    <Menu.Group>
      <Menu.Item startIcon={Trash} destructive endSlot={<Kbd keys="mod+backspace" />}>
        Delete
      </Menu.Item>
    </Menu.Group>
  </Menu.Popup>
</Menu>`

const descriptionsCode = `<Menu>
  <Menu.Trigger render={<Button appearance="secondary" endIcon={ChevronDown}>Export</Button>} />
  <Menu.Popup className="min-w-72">
    <Menu.Group>
      <Menu.Item description="Everything, at full resolution.">PNG</Menu.Item>
      <Menu.Item description="Vector, for print and further editing.">SVG</Menu.Item>
      <Menu.Item description="One page per artboard." disabled>PDF</Menu.Item>
    </Menu.Group>
  </Menu.Popup>
</Menu>`

/** The Groups story's View menu, with its own state, as the code above writes it. */
function ViewMenu() {
  const [sort, setSort] = useState('date')
  const [panels, setPanels] = useState({ minimap: false, search: true, sidebar: true })

  return (
    <Menu>
      <Menu.Trigger
        render={
          <Button appearance="secondary" endIcon={ChevronDown}>
            View
          </Button>
        }
      />
      <Menu.Popup>
        <Menu.Group label="Sort">
          <Menu.RadioGroup value={sort} onValueChange={setSort}>
            <Menu.RadioItem value="date">Date</Menu.RadioItem>
            <Menu.RadioItem value="name">Name</Menu.RadioItem>
            <Menu.RadioItem value="type">Type</Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Group>
        <Menu.Group label="Workspace">
          <Menu.CheckboxItem
            checked={panels.minimap}
            onCheckedChange={(minimap) => setPanels({ ...panels, minimap })}
          >
            Minimap
          </Menu.CheckboxItem>
          <Menu.CheckboxItem
            checked={panels.search}
            onCheckedChange={(search) => setPanels({ ...panels, search })}
          >
            Search
          </Menu.CheckboxItem>
          <Menu.CheckboxItem
            checked={panels.sidebar}
            onCheckedChange={(sidebar) => setPanels({ ...panels, sidebar })}
          >
            Sidebar
          </Menu.CheckboxItem>
        </Menu.Group>
      </Menu.Popup>
    </Menu>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-menu--playground"
          code={heroCode}
          description="A Button trigger and three groups of actions, one of them a submenu. Open it and use the arrow keys, or type a letter to jump to a row."
          preview={
            <Menu>
              <Menu.Trigger render={<Button endIcon={ChevronDown}>Song</Button>} />
              <Menu.Popup>
                <Menu.Group>
                  <Menu.Item>Add to Library</Menu.Item>
                  <Menu.Submenu label="Add to Playlist">
                    <Menu.Group>
                      <Menu.Item>Get Up!</Menu.Item>
                      <Menu.Item>Inside Out</Menu.Item>
                      <Menu.Item>Night Beats</Menu.Item>
                    </Menu.Group>
                    <Menu.Group>
                      <Menu.Item>New playlist…</Menu.Item>
                    </Menu.Group>
                  </Menu.Submenu>
                </Menu.Group>
                <Menu.Group>
                  <Menu.Item>Play Next</Menu.Item>
                  <Menu.Item>Play Last</Menu.Item>
                </Menu.Group>
                <Menu.Group>
                  <Menu.Item>Favorite</Menu.Item>
                  <Menu.Item>Share</Menu.Item>
                </Menu.Group>
              </Menu.Popup>
            </Menu>
          }
        />,
        <ComponentUsage key="usage" name="Menu" registry="menu">
          Menu is a list of actions in a popup, opened by a button that says what the menu is for.
          Use it for the actions on a thing: a row, a card, a file. To pick one value from a list,
          use Select; to navigate, use links or a nav, since a menu of links announces as the wrong
          thing. For the same actions on right-click, add a ContextMenu beside it.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-icon-trigger"
              title="Menu — Icon trigger"
              subtitle="An overflow menu for a row or a card"
            >
              <ExampleCard
                storybook="components-menu--icon-trigger"
                code={iconTriggerCode}
                description="An icon-only Button as the trigger, named by its aria-label, which its props require. The destructive row sits in its own group, away from the one above it."
                preview={
                  <Menu>
                    <Menu.Trigger
                      render={
                        <Button
                          appearance="secondary"
                          startIcon={Ellipsis}
                          aria-label="More actions"
                        />
                      }
                    />
                    <Menu.Popup>
                      <Menu.Group>
                        <Menu.Item startIcon={Pencil}>Rename</Menu.Item>
                        <Menu.Item startIcon={Copy}>Duplicate</Menu.Item>
                        <Menu.Item startIcon={FolderInput}>Move to folder</Menu.Item>
                      </Menu.Group>
                      <Menu.Group>
                        <Menu.Item startIcon={Share2}>Share</Menu.Item>
                        <Menu.Item startIcon={Trash} destructive>
                          Delete
                        </Menu.Item>
                      </Menu.Group>
                    </Menu.Popup>
                  </Menu>
                }
              />
            </Example>
            <Example
              id="example-groups"
              title="Menu — Groups"
              subtitle="Headers, checkbox rows and radio rows"
            >
              <ExampleCard
                storybook="components-menu--groups"
                code={groupsCode}
                description={
                  <>
                    A group’s <Code>label</Code> is its header and its accessible name. Checkbox and
                    radio rows stay open when chosen, so several settings can change in one visit.
                  </>
                }
                preview={<ViewMenu />}
              />
            </Example>
            <Example
              id="example-shortcuts"
              title="Menu — Shortcuts"
              subtitle="A Kbd in the end slot"
            >
              <ExampleCard
                storybook="components-menu--shortcuts"
                code={shortcutsCode}
                description={
                  <>
                    <Code>endSlot</Code> pins a node to the row’s trailing edge, 12px past the
                    label. A keyboard shortcut is what it is for. The Kbd on a destructive row stays
                    in the primary text color: it is the label that is dangerous.
                  </>
                }
                preview={
                  <Menu>
                    <Menu.Trigger
                      render={
                        <Button appearance="secondary" endIcon={ChevronDown}>
                          Edit
                        </Button>
                      }
                    />
                    <Menu.Popup className="min-w-56">
                      <Menu.Group>
                        <Menu.Item startIcon={Undo2} endSlot={<Kbd keys="mod+z" />}>
                          Undo
                        </Menu.Item>
                      </Menu.Group>
                      <Menu.Group>
                        <Menu.Item startIcon={Scissors} endSlot={<Kbd keys="mod+x" />}>
                          Cut
                        </Menu.Item>
                        <Menu.Item startIcon={Copy} endSlot={<Kbd keys="mod+c" />}>
                          Copy
                        </Menu.Item>
                        <Menu.Item startIcon={ClipboardPaste} endSlot={<Kbd keys="mod+shift+v" />}>
                          Paste and Match Style
                        </Menu.Item>
                      </Menu.Group>
                      <Menu.Group>
                        <Menu.Item
                          startIcon={Trash}
                          destructive
                          endSlot={<Kbd keys="mod+backspace" />}
                        >
                          Delete
                        </Menu.Item>
                      </Menu.Group>
                    </Menu.Popup>
                  </Menu>
                }
              />
            </Example>
            <Example
              id="example-descriptions"
              title="Menu — Descriptions"
              subtitle="A second line under the label"
            >
              <ExampleCard
                storybook="components-menu--with-descriptions"
                code={descriptionsCode}
                description={
                  <>
                    <Code>description</Code> adds a line for the option that needs a sentence rather
                    than a longer name. A disabled row stays in the list and is announced as
                    unavailable.
                  </>
                }
                preview={
                  <Menu>
                    <Menu.Trigger
                      render={
                        <Button appearance="secondary" endIcon={ChevronDown}>
                          Export
                        </Button>
                      }
                    />
                    <Menu.Popup className="min-w-72">
                      <Menu.Group>
                        <Menu.Item description="Everything, at full resolution.">PNG</Menu.Item>
                        <Menu.Item description="Vector, for print and further editing.">
                          SVG
                        </Menu.Item>
                        <Menu.Item description="One page per artboard." disabled>
                          PDF
                        </Menu.Item>
                      </Menu.Group>
                    </Menu.Popup>
                  </Menu>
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
              [
                'Trigger',
                <>
                  <Code>Menu.Trigger</Code> with <Code>render</Code>, so your own Button becomes the
                  trigger. Menu adds no chevron of its own.
                </>,
              ],
              [
                'Popup',
                'Background Primary, a 1px border and the medium shadow, at least 120px wide. A long menu scrolls rather than leaving the screen.',
              ],
              [
                'Group',
                'An optional header, then the rows with 8px around them. A separator runs edge to edge between two groups.',
              ],
              [
                'Item',
                'A 32px row: an optional start icon, the label, an optional description under it, and an optional end slot.',
              ],
              [
                'Submenu',
                'A row with a chevron at its end that opens a second popup beside it, level with the row.',
              ],
              [
                'Checkbox and radio rows',
                'A 20px box or dial in place of the icon, filled with the primary color when chosen.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            The Properties tab drives <Code>Menu</Code> and <Code>Menu.Popup</Code>. The rows take
            their own props.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={180}
            rows={[
              [
                'Menu.Group',
                <>
                  <Code>label</Code>: the header, and the group’s accessible name. Every menu’s rows
                  go in one, even two rows with no header: the padding is the group’s.
                </>,
              ],
              [
                'Menu.Item',
                <>
                  <Code>startIcon</Code> (a Lucide icon), <Code>description</Code>,{' '}
                  <Code>endSlot</Code>, <Code>destructive</Code>, <Code>disabled</Code> and{' '}
                  <Code>onClick</Code>. Choosing a row closes the menu.
                </>,
              ],
              [
                'Menu.Submenu',
                <>
                  <Code>label</Code> (required), <Code>startIcon</Code>, <Code>disabled</Code>, and
                  its own groups as children.
                </>,
              ],
              [
                'Menu.CheckboxItem',
                <>
                  <Code>checked</Code> or <Code>defaultChecked</Code>, <Code>onCheckedChange</Code>,{' '}
                  <Code>description</Code> and <Code>disabled</Code>. The menu stays open.
                </>,
              ],
              [
                'Menu.RadioGroup',
                <>
                  <Code>value</Code> or <Code>defaultValue</Code>, and <Code>onValueChange</Code>.
                  Base UI’s own part, so it goes inside a <Code>Menu.Group</Code>.
                </>,
              ],
              [
                'Menu.RadioItem',
                <>
                  <Code>value</Code>, <Code>description</Code> and <Code>disabled</Code>. The menu
                  stays open.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Menu/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for actions on a thing, opened from a button that says what the menu is for.',
            },
            {
              kind: 'do',
              text: 'Group related items and let the separator fall between the groups rather than inside them.',
            },
            {
              kind: 'do',
              text: 'Put a shortcut in the row’s end slot, and mark a destructive row as destructive.',
            },
            {
              kind: 'dont',
              text: 'Do not use a menu for navigation. A dropdown of links is a nav, and it announces as the wrong thing.',
            },
            {
              kind: 'dont',
              text: 'Do not go past one level of submenu. A flyout off a flyout is a menu that has outgrown the pattern.',
            },
            {
              kind: 'dont',
              text: 'Do not hide the only route to an action behind a menu somebody has to already know is there.',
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
            Base UI handles every key. Focus moves into the menu when it opens and back to the
            trigger when it closes.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Enter or Space', 'On the trigger, opens the menu. On a row, chooses it.'],
              ['Down and up arrows', 'On the trigger, open the menu. Inside, move between rows.'],
              [
                'Home and End',
                <>
                  Move to the first and last row. The arrows wrap from one end to the other unless{' '}
                  <Code>loopFocus</Code> is false.
                </>,
              ],
              ['A letter', 'Moves to the next row whose label starts with it.'],
              ['Right arrow', 'On a submenu row, opens the submenu and moves into it.'],
              ['Left arrow', 'In a submenu, closes it and returns to its row.'],
              [
                'Escape',
                'Closes the menu, or only the submenu you are in, and returns focus to what opened it.',
              ],
              ['Tab', 'Closes the menu and moves focus on.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>Every role comes from Base UI; Menu adds none of its own.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Trigger',
                <>
                  <Code>aria-haspopup="menu"</Code> and <Code>aria-expanded</Code>, so it is read as
                  a button that opens a menu, and whether it is open.
                </>,
              ],
              [
                'Popup',
                <>
                  <Code>role="menu"</Code>, named by the trigger that opened it through{' '}
                  <Code>aria-labelledby</Code>.
                </>,
              ],
              [
                'Group',
                <>
                  <Code>role="group"</Code>, named by its header when it has a <Code>label</Code>.
                </>,
              ],
              [
                'Rows',
                <>
                  <Code>menuitem</Code>, <Code>menuitemcheckbox</Code> or <Code>menuitemradio</Code>
                  , with <Code>aria-checked</Code> on the last two.
                </>,
              ],
              [
                'Disabled rows',
                'Stay in the list and can be reached, and are announced as unavailable rather than silently missing.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3); the box, the check and the focus ring 3:1
            (1.4.11). Disabled rows are exempt. The popup’s border only edges the surface.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Label',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'A row’s label on the popup.',
              },
              {
                part: 'Highlighted label',
                foreground: 'content-primary',
                background: 'surface-background-subtle',
                against: 'The label on the row under the pointer or the keyboard.',
              },
              {
                part: 'Destructive',
                foreground: 'content-danger',
                background: 'surface-background-primary',
                against: 'A destructive row’s label and icon on the popup.',
              },
              {
                part: 'Destructive, highlighted',
                foreground: 'content-danger',
                background: 'surface-background-subtle',
                against: 'The same row under the pointer or the keyboard.',
              },
              {
                part: 'Header and description',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'A group’s header and a row’s second line on the popup.',
              },
              {
                part: 'Box and dial',
                foreground: 'input-border',
                background: 'surface-background-primary',
                against: 'An unchecked box or dial’s border on the popup.',
                minimum: 3,
              },
              {
                part: 'Check and dot',
                foreground: 'input-selected-foreground',
                background: 'input-selected',
                against: 'The check or the dot on a chosen box or dial.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-background-primary',
                against: 'Outer ring on the popup, round a row the keyboard moved to.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Menu's page, written in code from the component page template. */
export function MenuPage() {
  return (
    <ComponentPage
      title="Menu"
      source="src/components/Menu"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <MenuPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
