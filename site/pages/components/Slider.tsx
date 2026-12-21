import type { ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { Slider } from '../../../src/components/Slider'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { SliderPlayground } from './SliderPlayground'

const heroCode = `<Slider label="Volume" defaultValue={40} />`

const rangeCode = `<Slider label="Default" defaultValue={40} />
<Slider
  label="Range"
  defaultValue={[20, 80]}
  thumbLabels={["Minimum", "Maximum"]}
/>`

const descriptionCode = `<Slider
  label="Compression"
  description="Higher values make quiet passages louder."
  defaultValue={40}
/>
<Slider
  label="Playback range"
  description="Trims the clip to the part you want to keep."
  defaultValue={[20, 80]}
  thumbLabels={["Start", "End"]}
/>`

const marksCode = `<Slider
  label="Figma's five"
  defaultValue={40}
  bounds={false}
  marks={[0, 25, 50, 75, 100]}
  step={25}
/>
<Slider
  label="Ticks with no labels"
  defaultValue={40}
  bounds={false}
  marks={[{ value: 0 }, { value: 25 }, { value: 50 }, { value: 75 }, { value: 100 }]}
/>`

const formattedCode = `<Slider
  label="Opacity"
  defaultValue={0.6}
  min={0}
  max={1}
  step={0.01}
  format={{ style: "percent" }}
/>
<Slider
  label="Budget"
  defaultValue={[250, 750]}
  min={0}
  max={1000}
  step={50}
  format={{ style: "currency", currency: "GBP", maximumFractionDigits: 0 }}
  thumbLabels={["Lowest price", "Highest price"]}
/>`

/** A column the width of the stories' decorator, so a slider lays out as it does there. */
function Column({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-96 flex-col gap-8">{children}</div>
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-slider--playground"
          code={heroCode}
          description="One handle, the bounds either side of the track, and a number field at the end that shows the value and takes a typed one."
          preview={
            <Column>
              <Slider label="Volume" defaultValue={40} />
            </Column>
          }
        />,
        <ComponentUsage key="usage" name="Slider" registry="slider">
          Slider picks an approximate number, or a range of them, by dragging a handle along a
          track: a volume, an opacity, a price filter. When the number has to be exact, use an
          input. For a handful of steps, use SegmentedControl or Radio.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-range" title="Slider — Range" subtitle="Two handles from an array">
              <ExampleCard
                storybook="components-slider--types"
                code={rangeCode}
                description="An array value gives one handle per number, so a range follows from the value rather than from a prop. A range gets a number field at each end."
                preview={
                  <Column>
                    <Slider label="Default" defaultValue={40} />
                    <Slider
                      label="Range"
                      defaultValue={[20, 80]}
                      thumbLabels={['Minimum', 'Maximum']}
                    />
                  </Column>
                }
              />
            </Example>
            <Example
              id="example-description"
              title="Slider — Description"
              subtitle="A second line under the label"
            >
              <ExampleCard
                storybook="components-slider--label"
                code={descriptionCode}
                description="The description sits inside the label, so it is read as part of the slider’s name. Keep it short."
                preview={
                  <Column>
                    <Slider
                      label="Compression"
                      description="Higher values make quiet passages louder."
                      defaultValue={40}
                    />
                    <Slider
                      label="Playback range"
                      description="Trims the clip to the part you want to keep."
                      defaultValue={[20, 80]}
                      thumbLabels={['Start', 'End']}
                    />
                  </Column>
                }
              />
            </Example>
            <Example id="example-marks" title="Slider — Marks" subtitle="Ticks along the track">
              <ExampleCard
                storybook="components-slider--marks"
                code={marksCode}
                description="A bare number is a labeled tick; an object with no label is a tick on its own. Marks need not be evenly spaced."
                preview={
                  <Column>
                    <Slider
                      label="Figma's five"
                      defaultValue={40}
                      bounds={false}
                      marks={[0, 25, 50, 75, 100]}
                      step={25}
                    />
                    <Slider
                      label="Ticks with no labels"
                      defaultValue={40}
                      bounds={false}
                      marks={[
                        { value: 0 },
                        { value: 25 },
                        { value: 50 },
                        { value: 75 },
                        { value: 100 },
                      ]}
                    />
                  </Column>
                }
              />
            </Example>
            <Example
              id="example-formatted"
              title="Slider — Formatted"
              subtitle="Percent and currency"
            >
              <ExampleCard
                storybook="components-slider--formatted"
                code={formattedCode}
                description="format and locale reach the bounds, the marks, the number fields and what a screen reader hears, so a percent slider reads 60% everywhere."
                preview={
                  <Column>
                    <Slider
                      label="Opacity"
                      defaultValue={0.6}
                      min={0}
                      max={1}
                      step={0.01}
                      format={{ style: 'percent' }}
                    />
                    <Slider
                      label="Budget"
                      defaultValue={[250, 750]}
                      min={0}
                      max={1000}
                      step={50}
                      format={{ style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }}
                      thumbLabels={['Lowest price', 'Highest price']}
                    />
                  </Column>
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
                'Label',
                'Names the slider and every handle on it. Semibold, as every field label is.',
              ],
              ['Description', 'An optional second line inside the label.'],
              ['Bounds', 'Where the track starts and ends, in mono, formatted. Not the value.'],
              ['Track', 'The 4px line in Surface/Border, centered in a 24px hit area.'],
              ['Filled track', 'Input/Selected, from the start to the handle, or between two.'],
              ['Handle', 'A 16px disc that grows to 20px on hover, focus and drag.'],
              ['Marks', 'Optional ticks behind the track, labeled or not.'],
              [
                'Number field',
                'A NumberInput at the trailing end, and one at each end of a range. It shows the value and takes a typed one.',
              ],
              ['Value tooltip', 'The value above the handle, on when there is no number field.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Slider/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Reach for it when the number is approximate: a volume, an opacity, a price filter.',
            },
            {
              kind: 'do',
              text: 'Give it a label, or an aria-label. An unnamed slider will not compile, and a range would otherwise carry two unnamed thumbs.',
            },
            {
              kind: 'do',
              text: 'Pass an array value when two ends are being picked. The range follows from the value rather than from a prop.',
            },
            {
              kind: 'dont',
              text: 'Do not use a slider for a number somebody has to be exact about. Pair it with an input, or use the input alone.',
            },
            {
              kind: 'dont',
              text: 'Do not put the chosen value in the bounds labels. They label where the track starts and ends.',
            },
            {
              kind: 'dont',
              text: 'Do not use a slider for a handful of steps. That is a Segmented Control or a Radio Group.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/** The tokens Slider paints with, from `Slider.tsx`, each pair as it sits on the page. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'Content/Primary, semibold, on the canvas.',
  },
  {
    part: 'Description',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'Content/Subtle on the canvas.',
  },
  {
    part: 'Bounds',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'The bounds labels, Content/Primary in mono, on the canvas.',
  },
  {
    part: 'Mark labels',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'Content/Subtle at text-sm on the canvas.',
  },
  {
    part: 'Handle',
    foreground: 'input-selected',
    background: 'surface-canvas',
    against: 'The handle and the filled track, both Input/Selected, on the canvas.',
    minimum: 3,
  },
  {
    part: 'Handle on a card',
    foreground: 'input-selected',
    background: 'surface-background-primary',
    against: 'The same, on Background Primary.',
    minimum: 3,
  },
  {
    part: 'Fill on the track',
    foreground: 'input-selected',
    background: 'surface-border',
    against: 'Where the fill stops on the unfilled track: the value, read off the track.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring round the focused handle, on the canvas.',
    minimum: 3,
  },
]

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Each handle is a native range input inside Base UI’s Slider, which handles the keys. The
            number fields are NumberInputs, with their own.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves through the number fields and handles in the order they sit: a range’s leading field, each handle, then the trailing field. Disabled, all are skipped.',
              ],
              ['Right or Up arrow', 'Raises the focused handle by one step.'],
              ['Left or Down arrow', 'Lowers it by one step.'],
              [
                'Shift with an arrow',
                <>
                  Moves by the large step, <Code>largeStep</Code>, 10 unless set.
                </>,
              ],
              ['Page Up and Page Down', 'Move by the large step.'],
              [
                'Home and End',
                'Move to min and max. On a range, a handle stops at the other one instead.',
              ],
              [
                'In a number field',
                'Type a value, or step it with the arrow keys. A typed value is held between min and max, and on a range between the other handle and its end.',
              ],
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
                  Each handle is a visually hidden <Code>{'<input type="range">'}</Code>, announced
                  as a slider with its value, min and max. The whole sits in a{' '}
                  <Code>role="group"</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  The label and its description, through <Code>aria-labelledby</Code>, on the group
                  and every handle. With no label, <Code>aria-label</Code> reaches every handle.{' '}
                  <Code>thumbLabels</Code> replaces it handle by handle.
                </>,
              ],
              [
                'Value',
                <>
                  The number, formatted by <Code>format</Code>. On a range, Base UI adds which end
                  it is: “20 start range”, “80 end range”.
                </>,
              ],
              [
                'Number fields',
                <>
                  Named by <Code>thumbLabels</Code>, or by the label with “minimum” or “maximum”
                  added on a range.
                </>,
              ],
              [
                'Value tooltip',
                <>
                  Describes its handle through <Code>aria-describedby</Code>. It is not live, so a
                  drag is not read out frame by frame.
                </>,
              ],
              [
                'Disabled',
                <>
                  Each input is natively disabled, and the group carries <Code>aria-disabled</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at the neutral ramp and primary theme the
            page is in. Text needs 4.5:1, and the handle, the fill and the focus ring 3:1 (WCAG 2.2
            AA, 1.4.3 and 1.4.11). The number fields are Input’s box, and the value tooltip is
            Tooltip: each is measured on its own page. A disabled slider is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
          <Text>
            The unfilled track and the ticks are Surface/Border, light on purpose and not held to
            3:1 against the page. They show how far the slider runs; the handle and the fill are
            what identify it and its value, and they clear 3:1 on the page and on the track in all
            36 primary themes. A track dark enough to clear 3:1 against the page would be the same
            tone as most theme fills (red-600 on Input/Border is 1.0:1), and the edge where the fill
            stops would disappear. Pair the slider with its bounds labels or a number field when the
            range itself has to read.
          </Text>
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Slider`, built from the Button template: Overview, Properties, Accessibility. */
export function SliderPage() {
  return (
    <ComponentPage
      title="Slider"
      source="src/components/Slider"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <SliderPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
