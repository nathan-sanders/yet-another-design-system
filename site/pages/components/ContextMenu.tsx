import { useState, type ReactNode } from 'react'
import { ClipboardPaste, Copy, Ellipsis, FolderInput, Pencil, Scissors, Trash } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { ContextMenu } from '../../../src/components/ContextMenu'
import { Menu } from '../../../src/components/Menu'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ContextMenuPlayground } from './ContextMenuPlayground'
import { AREA_CLASSES, CONTEXT_MENU_DEFAULTS, contextMenuCode } from './contextMenuCode'

const heroCode = contextMenuCode(CONTEXT_MENU_DEFAULTS)

const groupsCode = `const [sort, setSort] = useState("name")
const [shown, setShown] = useState({ grid: true, rulers: false })

<ContextMenu>
  <ContextMenu.Trigger className="…">Right-click for view options</ContextMenu.Trigger>
  <ContextMenu.Popup label="View options">
    <ContextMenu.Group label="Sort by">
      <ContextMenu.RadioGroup value={sort} onValueChange={setSort}>
        <ContextMenu.RadioItem value="name">Name</ContextMenu.RadioItem>
        <ContextMenu.RadioItem value="date">Date modified</ContextMenu.RadioItem>
        <ContextMenu.RadioItem value="size">Size</ContextMenu.RadioItem>
      </ContextMenu.RadioGroup>
    </ContextMenu.Group>
    <ContextMenu.Group label="Show">
      <ContextMenu.CheckboxItem
        checked={shown.grid}
        onCheckedChange={(v) => setShown({ ...shown, grid: v })}
      >
        Grid
      </ContextMenu.CheckboxItem>
      <ContextMenu.CheckboxItem
        checked={shown.rulers}
        onCheckedChange={(v) => setShown({ ...shown, rulers: v })}
      >
        Rulers
      </ContextMenu.CheckboxItem>
    </ContextMenu.Group>
  </ContextMenu.Popup>
</ContextMenu>`

const inContextCode = `// The same rows, for either menu.
const items = (Namespace: typeof ContextMenu | typeof Menu) => (
  <>
    <Namespace.Group>
      <Namespace.Item startIcon={Pencil}>Rename</Namespace.Item>
      <Namespace.Item startIcon={Copy}>Duplicate</Namespace.Item>
      <Namespace.Submenu label="Move to" startIcon={FolderInput}>
        <Namespace.Group>
          <Namespace.Item>Drafts</Namespace.Item>
          <Namespace.Item>Archive</Namespace.Item>
        </Namespace.Group>
      </Namespace.Submenu>
    </Namespace.Group>
    <Namespace.Group>
      <Namespace.Item startIcon={Trash} destructive>Delete</Namespace.Item>
    </Namespace.Group>
  </>
)

<ContextMenu>
  <ContextMenu.Trigger
    render={
      <div className="flex items-center justify-between …">
        <Text weight="semibold" color="emphasized">Q3 roadmap</Text>
        <Menu>
          <Menu.Trigger
            render={<Button appearance="ghost" startIcon={Ellipsis} aria-label="Document actions" />}
          />
          <Menu.Popup align="end">{items(Menu)}</Menu.Popup>
        </Menu>
      </div>
    }
  />
  <ContextMenu.Popup label="Q3 roadmap actions">{items(ContextMenu)}</ContextMenu.Popup>
</ContextMenu>`

const disabledCode = `<ContextMenu disabled>
  <ContextMenu.Trigger className="…">Right-click gets the browser menu</ContextMenu.Trigger>
  <ContextMenu.Popup>
    <ContextMenu.Group>
      <ContextMenu.Item startIcon={Copy}>Copy</ContextMenu.Item>
    </ContextMenu.Group>
  </ContextMenu.Popup>
</ContextMenu>`

/** The rows the In context example shares between its two menus, as the story does. */
function documentRows(Namespace: typeof ContextMenu | typeof Menu): ReactNode {
  return (
    <>
      <Namespace.Group>
        <Namespace.Item startIcon={Pencil}>Rename</Namespace.Item>
        <Namespace.Item startIcon={Copy}>Duplicate</Namespace.Item>
        <Namespace.Submenu label="Move to" startIcon={FolderInput}>
          <Namespace.Group>
            <Namespace.Item>Drafts</Namespace.Item>
            <Namespace.Item>Archive</Namespace.Item>
          </Namespace.Group>
        </Namespace.Submenu>
      </Namespace.Group>
      <Namespace.Group>
        <Namespace.Item startIcon={Trash} destructive>
          Delete
        </Namespace.Item>
      </Namespace.Group>
    </>
  )
}

/** The Groups story's view options, with its own state. */
function ViewOptions() {
  const [sort, setSort] = useState('name')
  const [shown, setShown] = useState({ grid: true, rulers: false })

  return (
    <ContextMenu>
      <ContextMenu.Trigger className={AREA_CLASSES}>
        Right-click for view options
      </ContextMenu.Trigger>
      <ContextMenu.Popup label="View options">
        <ContextMenu.Group label="Sort by">
          <ContextMenu.RadioGroup value={sort} onValueChange={setSort}>
            <ContextMenu.RadioItem value="name">Name</ContextMenu.RadioItem>
            <ContextMenu.RadioItem value="date">Date modified</ContextMenu.RadioItem>
            <ContextMenu.RadioItem value="size">Size</ContextMenu.RadioItem>
          </ContextMenu.RadioGroup>
        </ContextMenu.Group>
        <ContextMenu.Group label="Show">
          <ContextMenu.CheckboxItem
            checked={shown.grid}
            onCheckedChange={(grid) => setShown({ ...shown, grid })}
          >
            Grid
          </ContextMenu.CheckboxItem>
          <ContextMenu.CheckboxItem
            checked={shown.rulers}
            onCheckedChange={(rulers) => setShown({ ...shown, rulers })}
          >
            Rulers
          </ContextMenu.CheckboxItem>
        </ContextMenu.Group>
      </ContextMenu.Popup>
    </ContextMenu>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-context-menu--playground"
          code={heroCode}
          description="Right-click the area, or long-press it on a touch screen. The menu opens at the pointer, with Menu’s own rows."
          preview={
            <ContextMenu>
              <ContextMenu.Trigger className={AREA_CLASSES}>
                Right-click this area
              </ContextMenu.Trigger>
              <ContextMenu.Popup>
                <ContextMenu.Group>
                  <ContextMenu.Item startIcon={Scissors}>Cut</ContextMenu.Item>
                  <ContextMenu.Item startIcon={Copy}>Copy</ContextMenu.Item>
                  <ContextMenu.Item startIcon={ClipboardPaste}>Paste</ContextMenu.Item>
                </ContextMenu.Group>
                <ContextMenu.Group>
                  <ContextMenu.Item startIcon={Trash} destructive>
                    Delete
                  </ContextMenu.Item>
                </ContextMenu.Group>
              </ContextMenu.Popup>
            </ContextMenu>
          }
        />,
        <ComponentUsage key="usage" name="ContextMenu" registry="context-menu">
          ContextMenu is a Menu opened by right-click or long press, at the pointer. Use it as a
          shortcut to the actions on a row or on the canvas, and keep those actions reachable
          somewhere else too, usually a Menu on an icon button beside the row: there is no keyboard
          way into a context menu. For actions opened from a button, use Menu on its own.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-in-context"
              title="ContextMenu — In context"
              subtitle="Paired with a Menu on the same row"
            >
              <ExampleCard
                storybook="components-context-menu--in-context"
                code={inContextCode}
                description={
                  <>
                    The same rows sit on an ellipsis Menu beside the row, so nothing is reachable by
                    right-click alone. The trigger <Code>render</Code>s the row itself, and the
                    popup’s <Code>label</Code> names it.
                  </>
                }
                preview={
                  <ContextMenu>
                    <ContextMenu.Trigger
                      render={
                        <div className="flex w-96 items-center justify-between rounded-container-outer border border-surface-border bg-surface-background-primary p-4">
                          <div className="flex flex-col">
                            <Text render={<span />} weight="semibold" color="emphasized">
                              Q3 roadmap
                            </Text>
                            <Text render={<span />} size="sm" color="subtle">
                              Edited 2 days ago
                            </Text>
                          </div>
                          <Menu>
                            <Menu.Trigger
                              render={
                                <Button
                                  appearance="ghost"
                                  startIcon={Ellipsis}
                                  aria-label="Document actions"
                                />
                              }
                            />
                            <Menu.Popup align="end">{documentRows(Menu)}</Menu.Popup>
                          </Menu>
                        </div>
                      }
                    />
                    <ContextMenu.Popup label="Q3 roadmap actions">
                      {documentRows(ContextMenu)}
                    </ContextMenu.Popup>
                  </ContextMenu>
                }
              />
            </Example>
            <Example
              id="example-groups"
              title="ContextMenu — Groups"
              subtitle="Headers, checkbox rows and radio rows"
            >
              <ExampleCard
                storybook="components-context-menu--groups"
                code={groupsCode}
                description="View options on a canvas. Checkbox and radio rows stay open when chosen, as they do in Menu."
                preview={<ViewOptions />}
              />
            </Example>
            <Example
              id="example-disabled"
              title="ContextMenu — Disabled"
              subtitle="The browser’s menu comes back"
            >
              <ExampleCard
                storybook="components-context-menu--disabled"
                code={disabledCode}
                description={
                  <>
                    With <Code>disabled</Code> on the root, the gesture is handed back rather than
                    swallowed: right-click gets the browser’s own menu.
                  </>
                }
                preview={
                  <ContextMenu disabled>
                    <ContextMenu.Trigger className={AREA_CLASSES}>
                      Right-click gets the browser menu
                    </ContextMenu.Trigger>
                    <ContextMenu.Popup>
                      <ContextMenu.Group>
                        <ContextMenu.Item startIcon={Copy}>Copy</ContextMenu.Item>
                      </ContextMenu.Group>
                    </ContextMenu.Popup>
                  </ContextMenu>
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
                  The area you right-click: a <Code>{'<div>'}</Code>, or your own content through{' '}
                  <Code>render</Code>. Nothing on it is styled.
                </>,
              ],
              [
                'Popup',
                'Menu’s popup, opened at the pointer rather than under a button, and named by its label.',
              ],
              [
                'Group and rows',
                <>
                  Menu’s own: <Code>ContextMenu.Group</Code>, <Code>Item</Code>,{' '}
                  <Code>Submenu</Code>, <Code>CheckboxItem</Code>, <Code>RadioGroup</Code> and{' '}
                  <Code>RadioItem</Code> are the same components as Menu’s, with the same props.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            The Properties tab drives <Code>ContextMenu</Code> and <Code>ContextMenu.Popup</Code>.
            The rows are Menu’s, re-attached rather than copied, so a change to a Menu row changes
            both menus.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'Props']}
            first={200}
            rows={[
              [
                'ContextMenu.Group',
                <>
                  <Code>label</Code>: the header, and the group’s accessible name. Every popup’s
                  rows go in one.
                </>,
              ],
              [
                'ContextMenu.Item',
                <>
                  <Code>startIcon</Code>, <Code>description</Code>, <Code>endSlot</Code>,{' '}
                  <Code>destructive</Code>, <Code>disabled</Code> and <Code>onClick</Code>.
                </>,
              ],
              [
                'ContextMenu.Submenu',
                <>
                  <Code>label</Code> (required), <Code>startIcon</Code>, <Code>disabled</Code>, and
                  its own groups as children.
                </>,
              ],
              [
                'ContextMenu.CheckboxItem',
                <>
                  <Code>checked</Code> or <Code>defaultChecked</Code>, <Code>onCheckedChange</Code>,{' '}
                  <Code>description</Code> and <Code>disabled</Code>.
                </>,
              ],
              [
                'ContextMenu.RadioGroup',
                <>
                  <Code>value</Code> or <Code>defaultValue</Code>, and <Code>onValueChange</Code>,
                  inside a Group.
                </>,
              ],
              [
                'ContextMenu.RadioItem',
                <>
                  <Code>value</Code>, <Code>description</Code> and <Code>disabled</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/ContextMenu/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it as a shortcut to actions that are already reachable somewhere else on the row or the canvas.',
            },
            {
              kind: 'do',
              text: 'Give the popup a label. A context menu has no trigger to take its name from, so without one it announces as a menu with no name at all.',
            },
            {
              kind: 'do',
              text: 'Keep the items to what applies to the thing you right-clicked, and put a destructive row last.',
            },
            {
              kind: 'dont',
              text: 'Do not make right-click the only route to an action. There is no keyboard way into a context menu, and there should not be one.',
            },
            {
              kind: 'dont',
              text: 'Do not use a context menu for navigation. A list of links announces as the wrong thing.',
            },
            {
              kind: 'dont',
              text: 'Do not swallow the browser’s own menu when the trigger is disabled. Handing the gesture back is the right behavior.',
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
            The trigger is a plain <Code>{'<div>'}</Code> that never takes focus, so there is no key
            of its own to open the menu. When the trigger renders something already focusable, the
            Menu key or Shift+F10 on it fires the same event a right-click does. Once open, it is a
            Menu.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Down and up arrows', 'Move between rows.'],
              [
                'Home and End',
                <>
                  Move to the first and last row. The arrows wrap unless <Code>loopFocus</Code> is
                  false.
                </>,
              ],
              ['A letter', 'Moves to the next row whose label starts with it.'],
              ['Enter or Space', 'Chooses the row.'],
              ['Right arrow', 'On a submenu row, opens the submenu and moves into it.'],
              ['Left arrow', 'In a submenu, closes it and returns to its row.'],
              ['Escape', 'Closes the menu, or only the submenu you are in.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The roles are Base UI’s, as in Menu. The name is the one piece ContextMenu adds itself.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Popup',
                <>
                  <Code>role="menu"</Code>, named by <Code>aria-label</Code> from the{' '}
                  <Code>label</Code> prop. A Menu takes its name from its trigger; a context menu
                  has none to take it from, so the label defaults to Context menu.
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
              ['Submenu', 'Named by the row that opens it, as in Menu.'],
              [
                'Disabled rows',
                'Stay in the list and can be reached, and are announced as unavailable.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. The rows are Menu’s, so these are Menu’s pairs. Text needs 4.5:1 (WCAG 2.2 AA,
            1.4.3); the box, the check and the focus ring 3:1 (1.4.11). Disabled rows are exempt.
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

/** ContextMenu's page, written in code from the component page template. */
export function ContextMenuPage() {
  return (
    <ComponentPage
      title="ContextMenu"
      source="src/components/ContextMenu"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ContextMenuPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
