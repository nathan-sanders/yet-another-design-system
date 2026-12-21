import { useState } from 'react'
import { Circle, CircleCheckBig, CircleDot, CircleSlash, Tag, type LucideIcon } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import { Icon } from '../../../src/components/Icon'
import { Menu } from '../../../src/components/Menu'
import { Token } from '../../../src/components/Token'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { TokenPlayground } from './TokenPlayground'

const FILTERS = ['Status: Open', 'Priority: High', 'Team: Design', 'Updated: This week']

const heroCode = `const [filters, setFilters] = useState([
  "Status: Open",
  "Priority: High",
  "Team: Design",
  "Updated: This week",
])

{filters.map((filter) => (
  <Token
    key={filter}
    onRemove={() => setFilters((all) => all.filter((f) => f !== filter))}
  >
    {filter}
  </Token>
))}`

/** The InContext story's active filters, removable for real. */
function Filters() {
  const [filters, setFilters] = useState(FILTERS)
  return (
    <div className="flex max-w-96 flex-wrap justify-center gap-2">
      {filters.map((filter) => (
        <Token key={filter} onRemove={() => setFilters((all) => all.filter((f) => f !== filter))}>
          {filter}
        </Token>
      ))}
      {filters.length === 0 && (
        <Token onClick={() => setFilters(FILTERS)} startIcon={Tag}>
          Reset filters
        </Token>
      )}
    </div>
  )
}

const slotsCode = `<Token startIcon={Tag}>Design</Token>
<Token avatar={<Token.Avatar name="Sarah Chen" />} onRemove={remove}>
  Sarah Chen
</Token>
<Token endSlot={<Badge color="blue">12</Badge>}>Inbox</Token>
<Token size="small" startIcon={Tag} onRemove={remove}>Reviews</Token>`

const clickableCode = `<Token onClick={openFilter}>Bug</Token>
<Token href="https://example.com" target="_blank" rel="noreferrer">
  Documentation
</Token>
<Token onClick={openFilter} onRemove={remove}>Enhancement</Token>`

const menuCode = `<Menu>
  <Token
    startIcon={status.icon}
    action={<Menu.Trigger render={<Token.Action />} />}
  >
    {status.label}
  </Token>
  <Menu.Popup aria-label="Status">
    <Menu.Group>
      <Menu.RadioGroup value={value} onValueChange={setValue}>
        {statuses.map((option) => (
          <Menu.RadioItem key={option.value} value={option.value} closeOnClick>
            {option.label}
          </Menu.RadioItem>
        ))}
      </Menu.RadioGroup>
    </Menu.Group>
  </Menu.Popup>
</Menu>`

const STATUSES: { value: string; label: string; icon: LucideIcon }[] = [
  { value: 'todo', label: 'To do', icon: Circle },
  { value: 'in-progress', label: 'In progress', icon: CircleDot },
  { value: 'blocked', label: 'Blocked', icon: CircleSlash },
  { value: 'done', label: 'Done', icon: CircleCheckBig },
]

/** The MenuTrigger story's status picker. */
function StatusPicker() {
  const [value, setValue] = useState('blocked')
  const status = STATUSES.find((s) => s.value === value)!
  return (
    <Menu>
      <Token startIcon={status.icon} action={<Menu.Trigger render={<Token.Action />} />}>
        {status.label}
      </Token>
      <Menu.Popup aria-label="Status">
        <Menu.Group>
          <Menu.RadioGroup value={value} onValueChange={(next) => setValue(next as string)}>
            {STATUSES.map((option) => (
              <Menu.RadioItem key={option.value} value={option.value} closeOnClick>
                <span className="flex items-center gap-2">
                  <Icon icon={option.icon} size="small" />
                  {option.label}
                </span>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Group>
      </Menu.Popup>
    </Menu>
  )
}

const noop = () => {}

const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'Label on the pill.',
  },
  {
    part: 'Remove glyph',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'The 12px cross on the pill.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'focus-focus-inner-border',
    against: 'Outer ring on the 2px gap inside it, round the whole pill.',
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
          storybook="components-token--in-context"
          code={heroCode}
          description="Active filters, each one a value somebody chose and can take back. Remove them all to bring them back."
          preview={<Filters />}
        />,
        <ComponentUsage key="usage" name="Token" registry="token">
          Token shows one piece of data somebody chose: a tag, an active filter, a recipient,
          usually with a way to take it back. Every token is the card color. For a colored status
          somebody reads, use Badge.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-slots" title="Token — Slots" subtitle="Icon, avatar and end slot">
              <ExampleCard
                storybook="components-token--slots"
                code={slotsCode}
                description={
                  <>
                    <Code>startIcon</Code> and <Code>avatar</Code> go before the label,{' '}
                    <Code>endSlot</Code> after it. A Badge is taller than a small token, so keep it
                    to the default size.
                  </>
                }
                preview={
                  <>
                    <Token startIcon={Tag}>Design</Token>
                    <Token avatar={<Token.Avatar name="Sarah Chen" />} onRemove={noop}>
                      Sarah Chen
                    </Token>
                    <Token endSlot={<Badge color="blue">12</Badge>}>Inbox</Token>
                    <Token size="small" startIcon={Tag} onRemove={noop}>
                      Reviews
                    </Token>
                  </>
                }
              />
            </Example>
            <Example
              id="example-clickable"
              title="Token — Clickable"
              subtitle="The whole pill as a button or a link"
            >
              <ExampleCard
                storybook="components-token--clickable"
                code={clickableCode}
                description={
                  <>
                    <Code>onClick</Code> or <Code>href</Code> stretches an invisible button or link
                    across the pill, named by the label, so a removable token never nests a button
                    in a button.
                  </>
                }
                preview={
                  <>
                    <Token onClick={noop}>Bug</Token>
                    <Token href="https://example.com" target="_blank" rel="noreferrer">
                      Documentation
                    </Token>
                    <Token onClick={noop} onRemove={noop}>
                      Enhancement
                    </Token>
                  </>
                }
              />
            </Example>
            <Example
              id="example-menu"
              title="Token — Menu trigger"
              subtitle="Change the value where it is shown"
            >
              <ExampleCard
                storybook="components-token--menu-trigger"
                code={menuCode}
                description={
                  <>
                    <Code>action</Code> takes a trigger rendering <Code>Token.Action</Code>, so the
                    menu’s handlers land on the token’s own button: one tab stop, the token’s ring.
                  </>
                }
                preview={<StatusPicker />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <TwoColumns
            label="Parts"
            head={['Part', 'What it does']}
            first={140}
            rows={[
              [
                'Token.Avatar',
                <>
                  An Avatar sized from the token, 16px or 12px. Takes Avatar’s props but{' '}
                  <Code>size</Code>.
                </>,
              ],
              [
                'Token.Remove',
                <>
                  The remove button on its own, for <Code>Combobox.ChipRemove</Code> to render.
                  Token draws it for you from <Code>onRemove</Code>.
                </>,
              ],
              [
                'Token.Action',
                <>
                  The full-pill button, for a trigger to render through <Code>action</Code>. It
                  takes its name, radius and disabled state from the token.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              ['Avatar', 'An optional person, before everything else.'],
              ['Icon', 'An optional 14px glyph before the label.'],
              ['Label', '12px text that truncates with an ellipsis.'],
              ['End slot', 'Any node after the label, such as a count.'],
              [
                'Remove',
                'A 12px cross with a 28 × 24 hit area (28 × 20 small), drawn when onRemove is passed.',
              ],
              [
                'Pill',
                '24px or 20px tall, Surface/Background Primary with a Surface/Border edge. Interactive tokens raise a low shadow on hover.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Token/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for one piece of data somebody chose: a tag, an active filter, a recipient.',
            },
            {
              kind: 'do',
              text: 'Give it a remove button when the choice can be taken back. That is what most tokens are for.',
            },
            {
              kind: 'do',
              text: 'Keep the label short. The pill is 20 or 24px tall and it does not grow to hold a sentence.',
            },
            {
              kind: 'dont',
              text: 'Do not use a Token for status. Something colored that you read is a Badge; a value you chose and can take back is this.',
            },
            {
              kind: 'dont',
              text: 'Do not color tokens individually to mean something. They are all the card color on purpose.',
            },
            {
              kind: 'dont',
              text: 'Do not put a Badge in a small token’s end slot. It is taller than the pill, and it makes the field around it grow.',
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
            A view-only token takes no focus. Every control inside one is a native button or link,
            and the ring is drawn round the whole pill whichever of them has focus.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              [
                'Tab',
                'Moves to the pill’s button or link, then to its remove button. A clickable, removable token is two stops. A disabled token’s buttons are skipped, and a disabled link token has no link at all.',
              ],
              ['Enter', 'Follows the link, presses the button, or removes the token.'],
              ['Space', 'Presses the button or the remove button.'],
              [
                'Enter or Space',
                <>
                  With <Code>action</Code>, opens the menu or popover the token triggers.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>The label is the name of everything in the token.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              ['View only', 'Plain text, read inline. The icon is hidden.'],
              [
                'Clickable',
                <>
                  A button or a link stretched over the pill, named by the label through{' '}
                  <Code>aria-labelledby</Code>.
                </>,
              ],
              [
                'Remove',
                <>
                  A button named “Remove Design”, or by <Code>removeLabel</Code>. When the label is
                  not plain text it is only “Remove”, so pass one.
                </>,
              ],
              [
                'Action',
                <>
                  The trigger’s ARIA, such as <Code>aria-haspopup</Code> and{' '}
                  <Code>aria-expanded</Code>, lands on the token’s one button.
                </>,
              ],
              [
                'Label hidden',
                'The label stays in the markup as visually hidden text, so it is still read.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes. Text needs 4.5:1; the remove glyph and
            the focus ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). A disabled token is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Token's Overview, Properties and Accessibility, on the Button and Radial template. */
export function TokenPage() {
  return (
    <ComponentPage
      title="Token"
      source="src/components/Token"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TokenPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
