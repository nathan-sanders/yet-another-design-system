import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Switch } from '../../../src/components/Switch'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { SwitchPlayground } from './SwitchPlayground'

const heroCode = `<Switch label="Aeroplane mode" />
<Switch label="Automatic updates" defaultChecked />`

const descriptionCode = `<Switch
  label="Aeroplane mode"
  description="Turns off Wi-Fi, Bluetooth and mobile data."
/>
<Switch
  label="Automatic updates"
  description="Installs overnight, while the machine is plugged in."
  defaultChecked
/>`

const containerCode = `<Switch inContainer label="Two-factor authentication" defaultChecked />
<Switch inContainer label="Public profile" description="Anyone can find you." />`

const slotCode = `const [checked, setChecked] = useState(true)

<Switch
  inContainer
  label="Out of office"
  description="Auto-reply to everyone who writes to you."
  checked={checked}
  onCheckedChange={setChecked}
>
  {checked && (
    <Text render={<span />} size="sm" color="subtle">
      Replying since 09:00. Turn this off to stop.
    </Text>
  )}
</Switch>`

const statesCode = `<Switch label="Default" />
<Switch label="Invalid" invalid />
<Switch label="Disabled" disabled />
<Switch label="Disabled and on" disabled checked />`

/** The container slot story: the detail under the row shows only while the switch is on. */
function OutOfOffice() {
  const [checked, setChecked] = useState(true)
  return (
    <Switch
      inContainer
      label="Out of office"
      description="Auto-reply to everyone who writes to you."
      checked={checked}
      onCheckedChange={setChecked}
    >
      {checked && (
        <Text render={<span />} size="sm" color="subtle">
          Replying since 09:00. Turn this off to stop.
        </Text>
      )}
    </Switch>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-switch--selected-states"
          code={heroCode}
          description="Off and on. The knob slides and grows as it flips, 14px to 16px."
          preview={
            <div className="flex flex-col gap-4">
              <Switch label="Aeroplane mode" />
              <Switch label="Automatic updates" defaultChecked />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Switch" registry="switch">
          Switch flips a setting on or off, and it takes effect the moment you let go. Use it in a
          settings panel, beside the thing it controls. Inside a form that a Save button commits,
          use Checkbox: a checkbox states an intention, a switch is the commit. To pick between two
          named options, use SegmentedControl.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-description"
              title="Switch — Description"
              subtitle="A second line under the label"
            >
              <ExampleCard
                storybook="components-switch--with-description"
                code={descriptionCode}
                description="A switch takes effect at once, so the second line usually says what just happened."
                preview={
                  <div className="flex flex-col gap-4">
                    <Switch
                      label="Aeroplane mode"
                      description="Turns off Wi-Fi, Bluetooth and mobile data."
                    />
                    <Switch
                      label="Automatic updates"
                      description="Installs overnight, while the machine is plugged in."
                      defaultChecked
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-container"
              title="Switch — In container"
              subtitle="A card for a setting that stands on its own"
            >
              <ExampleCard
                storybook="components-switch--in-container"
                code={containerCode}
                description="The card highlights on hover and takes the focus ring, and the label turns semibold to match the bigger target."
                preview={
                  <div className="flex w-full max-w-96 flex-col gap-4">
                    <Switch inContainer label="Two-factor authentication" defaultChecked />
                    <Switch inContainer label="Public profile" description="Anyone can find you." />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-slot"
              title="Switch — Container slot"
              subtitle="Detail that only matters once it is on"
            >
              <ExampleCard
                storybook="components-switch--container-slot"
                code={slotCode}
                description="Children land under the row, inside the card. Flipping a switch commits, so the consequence can be stated underneath straight away."
                preview={
                  <div className="w-full max-w-96">
                    <OutOfOffice />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-states"
              title="Switch — States"
              subtitle="Default, invalid and disabled"
            >
              <ExampleCard
                storybook="components-switch--states"
                code={statesCode}
                description="Hover and focus are the browser’s: point at a row or press Tab to see them."
                preview={
                  <div className="flex flex-col gap-4">
                    <Switch label="Default" />
                    <Switch label="Invalid" invalid />
                    <Switch label="Disabled" disabled />
                    <Switch label="Disabled and on" disabled checked />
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
              ['Track', 'The 32 × 20 pill. Input/Background when off, Input/Selected when on.'],
              [
                'Knob',
                'Slides 11px as it flips, and grows from 14px in Input/Border to 16px in Input/Selected Foreground.',
              ],
              ['Label', 'The setting being turned on. Part of the hit target.'],
              ['Description', 'An optional second line under the label.'],
              ['Container', 'The optional card around the row, drawn by inContainer.'],
              ['Slot', 'Content under the row, inside the card.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Switch/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            { kind: 'do', text: 'Use it for a setting that takes effect the moment you let go.' },
            {
              kind: 'do',
              text: 'Word the label as the thing being turned on, so on and off read correctly without checking the track.',
            },
            {
              kind: 'do',
              text: 'Keep it beside the setting it controls, in a panel rather than in a form.',
            },
            {
              kind: 'dont',
              text: 'Do not put a switch in a form that a Save button commits. That is a Checkbox: an intention, not the commit.',
            },
            {
              kind: 'dont',
              text: 'Do not use a switch to pick between two named options. Two named options are a Segmented Control.',
            },
            {
              kind: 'dont',
              text: 'Do not use one for a change that can fail or take a while. A switch says the thing is done.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/**
 * The tokens Switch paints with (`Switch.tsx`, and the row in
 * `Checkbox/styles.ts`), each pair as it sits on the page.
 */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'Content/Primary on the canvas.',
  },
  {
    part: 'Description',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'Content/Subtle on the canvas.',
  },
  {
    part: 'Card label',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'Content/Emphasized on the card’s Background Primary.',
  },
  {
    part: 'Track, off',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'Input/Border, the track’s outline, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Knob, off',
    foreground: 'input-border',
    background: 'input-background',
    against: 'The knob in Input/Border on the track’s Input/Background.',
    minimum: 3,
  },
  {
    part: 'Track, on',
    foreground: 'input-selected',
    background: 'surface-canvas',
    against: 'Input/Selected on the canvas.',
    minimum: 3,
  },
  {
    part: 'Knob, on',
    foreground: 'input-selected-foreground',
    background: 'input-selected',
    against: 'Input/Selected Foreground on the Input/Selected track.',
    minimum: 3,
  },
  {
    part: 'Invalid',
    foreground: 'feedback-danger-highlight',
    background: 'surface-canvas',
    against: 'The Feedback/Danger border on the canvas.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring on the canvas.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The track takes focus. Base UI’s Switch handles the keys, as a native checkbox would.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Tab', 'Moves focus to the switch. A disabled switch is skipped.'],
              ['Space', 'Flips the switch.'],
              ['Enter', 'Flips the switch.'],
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
                'Role',
                <>
                  <Code>role="switch"</Code> with <Code>aria-checked</Code>, from Base UI. It reads
                  as on or off, not checked.
                </>,
              ],
              [
                'Name',
                <>
                  The label, through <Code>aria-labelledby</Code>. It points at the switch’s own
                  label even inside a Field, so a group’s heading never replaces it. Without a
                  label, pass <Code>aria-label</Code>.
                </>,
              ],
              [
                'Description',
                <>
                  The description, through <Code>aria-describedby</Code>. A surrounding Field’s
                  description and error are added after it.
                </>,
              ],
              [
                'Invalid',
                <>
                  <Code>aria-invalid</Code>, set by the <Code>invalid</Code> prop or by an invalid
                  Field.
                </>,
              ],
              [
                'Disabled',
                <>
                  <Code>aria-disabled</Code>, and out of the tab order.
                </>,
              ],
              [
                'Form value',
                <>
                  A hidden checkbox input, out of the accessibility tree, submits the value when the
                  switch has a <Code>name</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1, and the track, knob and focus ring 3:1 (WCAG 2.2 AA, 1.4.3
            and 1.4.11). A disabled switch is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Switch`, built from the Button template: Overview, Properties, Accessibility. */
export function SwitchPage() {
  return (
    <ComponentPage
      title="Switch"
      source="src/components/Switch"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <SwitchPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
