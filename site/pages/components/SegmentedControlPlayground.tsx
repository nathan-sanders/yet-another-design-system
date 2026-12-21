import { useState } from 'react'
import { LayoutGrid, List, Table, type LucideIcon } from 'lucide-react'

import { Code } from '../../../src/components/Code'
import { SegmentedControl } from '../../../src/components/SegmentedControl'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  APPEARANCES,
  CONTENTS,
  LAYOUTS,
  SEGMENTED_CONTROL_DEFAULTS,
  SEGMENTS,
  SEGMENT_VALUES,
  SIZES,
  segmentedControlCode,
  type SegmentedControlValues,
} from './segmentedControlCode'

const ICONS: Record<string, LucideIcon> = { LayoutGrid, List, Table }

/** The Properties tab: a live SegmentedControl, the code for it, and a control per prop. */
export function SegmentedControlPlayground() {
  const [values, setValues] = useState(SEGMENTED_CONTROL_DEFAULTS)
  const set =
    <K extends keyof SegmentedControlValues>(key: K) =>
    (value: SegmentedControlValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Names the group, announced as “View mode, radio group”. Only a surrounding Field or Fieldset names it otherwise.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'defaultValue',
      type: 'string',
      description: (
        <>
          The segment selected at first. For a controlled one, pass <Code>value</Code> and{' '}
          <Code>onValueChange</Code> instead.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultValue"
          value={values.defaultValue}
          options={SEGMENT_VALUES}
          onChange={set('defaultValue')}
        />
      ),
    },
    {
      name: 'appearance',
      type: union(APPEARANCES),
      description: 'The track. Defaults to secondary. The same token pairs as Button’s two.',
      control: (
        <ChoiceControl
          label="appearance"
          value={values.appearance}
          options={APPEARANCES}
          onChange={set('appearance')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Defaults to default. 24, 32 and 40px tall, Button’s heights, so the two pair.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'layout',
      type: union(LAYOUTS),
      description:
        'Defaults to hug, sizing each segment to its label. Fill stretches them to equal widths across the container.',
      control: (
        <ChoiceControl
          label="layout"
          value={values.layout}
          options={LAYOUTS}
          onChange={set('layout')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Disables every segment and fades them to 40%.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: (
        <>
          Two to five <Code>SegmentedControl.Item</Code>s. Here, what each one shows: an icon-only
          item needs its own <Code>aria-label</Code>.
        </>
      ),
      control: (
        <ChoiceControl
          label="children"
          value={values.content}
          options={CONTENTS}
          onChange={set('content')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'Item.disabled',
      type: 'boolean',
      description:
        'SegmentedControl.Item’s own disabled, set here on Table. The arrow keys skip it.',
      control: (
        <ToggleControl
          label="Item.disabled"
          checked={values.itemDisabled}
          onChange={set('itemDisabled')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div
          className={values.layout === 'fill' ? 'w-full max-w-80' : 'flex w-full justify-center'}
        >
          <SegmentedControl
            // `defaultValue` is read once, so a change remounts the control.
            key={values.defaultValue}
            aria-label={values.ariaLabel || undefined}
            defaultValue={values.defaultValue}
            appearance={values.appearance}
            size={values.size}
            layout={values.layout}
            disabled={values.disabled}
          >
            {SEGMENTS.map((segment) =>
              values.content === 'icon only' ? (
                <SegmentedControl.Item
                  key={segment.value}
                  value={segment.value}
                  startIcon={ICONS[segment.icon]}
                  aria-label={segment.label}
                  disabled={values.itemDisabled && segment.value === 'table'}
                />
              ) : (
                <SegmentedControl.Item
                  key={segment.value}
                  value={segment.value}
                  startIcon={values.content === 'label' ? undefined : ICONS[segment.icon]}
                  disabled={values.itemDisabled && segment.value === 'table'}
                >
                  {segment.label}
                </SegmentedControl.Item>
              ),
            )}
          </SegmentedControl>
        </div>
      }
      code={segmentedControlCode(values)}
      rows={rows}
      nameWidth={144}
      note={
        <>
          The control drives <Code>SegmentedControl</Code>; each <Code>SegmentedControl.Item</Code>{' '}
          takes <Code>value</Code>, <Code>startIcon</Code>, <Code>aria-label</Code> and{' '}
          <Code>disabled</Code>. Base UI’s RadioGroup props pass through, including{' '}
          <Code>value</Code>, <Code>onValueChange</Code>, <Code>name</Code>, <Code>className</Code>{' '}
          and <Code>ref</Code>.
        </>
      }
    />
  )
}
