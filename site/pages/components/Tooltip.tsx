import { AlignCenter, AlignJustify, AlignLeft, AlignRight, Copy, Link, Trash2 } from 'lucide-react'

import { Avatar } from '../../../src/components/Avatar'
import { Badge } from '../../../src/components/Badge'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { SegmentedControl } from '../../../src/components/SegmentedControl'
import { Text } from '../../../src/components/Text'
import { Tooltip } from '../../../src/components/Tooltip'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { TooltipPlayground } from './TooltipPlayground'

const heroCode = `<Tooltip label="Copy link">
  <Button appearance="ghost" startIcon={Link} aria-label="Copy link" />
</Tooltip>
<Tooltip label="Duplicate">
  <Button appearance="ghost" startIcon={Copy} aria-label="Duplicate" />
</Tooltip>
<Tooltip label="Delete page">
  <Button appearance="ghost" startIcon={Trash2} aria-label="Delete page" />
</Tooltip>`

const triggersCode = `<Tooltip label="Delete project">
  <Button appearance="destructive" startIcon={Trash2} aria-label="Delete project" />
</Tooltip>
<Tooltip label="Ada Lovelace — Engineering">
  <Avatar name="Ada Lovelace" onClick={() => {}} />
</Tooltip>
<Tooltip label="Deployed 4 minutes ago">
  <Badge color="green">Live</Badge>
</Tooltip>`

const sharedDelayCode = `<Tooltip.Provider>
  <SegmentedControl aria-label="Text alignment" defaultValue="left">
    <Tooltip label="Align left">
      <SegmentedControl.Item value="left" startIcon={AlignLeft} aria-label="Align left" />
    </Tooltip>
    <Tooltip label="Align center">
      <SegmentedControl.Item value="center" startIcon={AlignCenter} aria-label="Align center" />
    </Tooltip>
    <Tooltip label="Align right">
      <SegmentedControl.Item value="right" startIcon={AlignRight} aria-label="Align right" />
    </Tooltip>
    <Tooltip label="Justify">
      <SegmentedControl.Item value="justify" startIcon={AlignJustify} aria-label="Justify" />
    </Tooltip>
  </SegmentedControl>
</Tooltip.Provider>`

const SIDES = ['top', 'right', 'bottom', 'left'] as const

const sidesCode = SIDES.map(
  (side) => `<Tooltip label="On the ${side}" side="${side}">
  <Button appearance="secondary">${side.charAt(0).toUpperCase() + side.slice(1)}</Button>
</Tooltip>`,
)
  .join('\n')
  .replace(' side="top"', '')

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-tooltip--in-context"
          code={heroCode}
          description="Three icon-only buttons, each named by its own aria-label and described by a tooltip on hover or focus."
          preview={
            <Tooltip.Provider>
              <Tooltip label="Copy link">
                <Button appearance="ghost" startIcon={Link} aria-label="Copy link" />
              </Tooltip>
              <Tooltip label="Duplicate">
                <Button appearance="ghost" startIcon={Copy} aria-label="Duplicate" />
              </Tooltip>
              <Tooltip label="Delete page">
                <Button appearance="ghost" startIcon={Trash2} aria-label="Delete page" />
              </Tooltip>
            </Tooltip.Provider>
          }
        />,
        <ComponentUsage key="usage" name="Tooltip" registry="tooltip">
          Tooltip is a short label describing the thing you are pointing at: the name behind an
          icon-only button, the exact time behind a relative one. It appears on hover or focus and
          goes away, so nothing someone needs to finish a task belongs in it. For content that stays
          open, or that holds a link or a button, use Popover.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-triggers" title="Tooltip — Triggers" subtitle="Any element">
              <ExampleCard
                storybook="components-tooltip--triggers"
                code={triggersCode}
                description="The child becomes the trigger as it is, so Button, Avatar and Badge all work unchanged. Prefer something that takes focus: a tooltip on plain text is reachable by mouse only."
                preview={
                  <>
                    <Tooltip label="Delete project">
                      <Button
                        appearance="destructive"
                        startIcon={Trash2}
                        aria-label="Delete project"
                      />
                    </Tooltip>
                    <Tooltip label="Ada Lovelace — Engineering">
                      <Avatar name="Ada Lovelace" onClick={() => {}} />
                    </Tooltip>
                    <Tooltip label="Deployed 4 minutes ago">
                      <Badge color="green">Live</Badge>
                    </Tooltip>
                  </>
                }
              />
            </Example>
            <Example
              id="example-shared-delay"
              title="Tooltip — Shared delay"
              subtitle="One wait across a toolbar"
            >
              <ExampleCard
                storybook="components-tooltip--shared-delay"
                code={sharedDelayCode}
                description={
                  <>
                    <Code>Tooltip.Provider</Code> shares one delay across a group. The first tooltip
                    waits; while the group is warm, its neighbors open at once and skip the
                    transition.
                  </>
                }
                preview={
                  <Tooltip.Provider>
                    <SegmentedControl aria-label="Text alignment" defaultValue="left">
                      <Tooltip label="Align left">
                        <SegmentedControl.Item
                          value="left"
                          startIcon={AlignLeft}
                          aria-label="Align left"
                        />
                      </Tooltip>
                      <Tooltip label="Align center">
                        <SegmentedControl.Item
                          value="center"
                          startIcon={AlignCenter}
                          aria-label="Align center"
                        />
                      </Tooltip>
                      <Tooltip label="Align right">
                        <SegmentedControl.Item
                          value="right"
                          startIcon={AlignRight}
                          aria-label="Align right"
                        />
                      </Tooltip>
                      <Tooltip label="Justify">
                        <SegmentedControl.Item
                          value="justify"
                          startIcon={AlignJustify}
                          aria-label="Justify"
                        />
                      </Tooltip>
                    </SegmentedControl>
                  </Tooltip.Provider>
                }
              />
            </Example>
            <Example id="example-sides" title="Tooltip — Sides" subtitle="A preference, not a rule">
              <ExampleCard
                storybook="components-tooltip--sides"
                code={sidesCode}
                description={
                  <>
                    <Code>side</Code> is where the popup would like to go. It flips to the opposite
                    side when that one would leave the viewport, and grows out of the edge nearest
                    its trigger.
                  </>
                }
                preview={SIDES.map((side) => (
                  <Tooltip key={side} label={`On the ${side}`} side={side}>
                    <Button appearance="secondary" className="capitalize">
                      {side}
                    </Button>
                  </Tooltip>
                ))}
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
                'The element passed as children, used as it is rather than wrapped in another button.',
              ],
              [
                'Popup',
                'Background Primary with a 1px border and a low shadow, 32px tall, at most 384px wide. Longer text wraps.',
              ],
              ['Label', 'The label prop, in the 14px body style.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Tooltip/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it to describe what somebody is pointing at, in a few words.',
            },
            {
              kind: 'do',
              text: 'Give an icon-only control its own label as well. A tooltip describes; it never names.',
            },
            {
              kind: 'do',
              text: 'Share one delay across a toolbar with a Provider, so the second tooltip in a row does not make you wait again.',
            },
            {
              kind: 'dont',
              text: 'Do not put anything somebody needs in order to finish the task in a tooltip. It cannot be reached by touch and it goes away.',
            },
            {
              kind: 'dont',
              text: 'Do not put a link, a button or anything else interactive inside one.',
            },
            {
              kind: 'dont',
              text: 'Do not repeat the label that is already on the control. A tooltip that says what you can already read is noise.',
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
            The tooltip never takes focus itself. Its trigger does, and the keys act on it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Tab', 'Focusing the trigger opens the tooltip at once, without the hover delay.'],
              ['Escape', 'Closes the tooltip. Focus stays on the trigger.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            Base UI’s tooltip adds no ARIA of its own, so the component sets it: a description, not
            a name.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  The popup is <Code>role="tooltip"</Code>.
                </>,
              ],
              [
                'Description',
                <>
                  While it is open, the trigger points at it with <Code>aria-describedby</Code>, so
                  the label is read after the trigger’s own name.
                </>,
              ],
              [
                'Name',
                <>
                  Never the tooltip. An icon-only Button keeps its own <Code>aria-label</Code>,
                  which its props require.
                </>,
              ],
              [
                'Raw parts',
                <>
                  A tooltip built from <Code>Tooltip.Root</Code> and the other parts still gets the
                  role from <Code>Tooltip.Popup</Code>, but has to point the trigger at it itself.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3). The popup’s border only edges the surface,
            and the focus ring is the trigger’s own.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Label',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Label on the popup’s Background Primary.',
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Tooltip's page, written in code from the component page template. */
export function TooltipPage() {
  return (
    <ComponentPage
      title="Tooltip"
      source="src/components/Tooltip"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TooltipPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
