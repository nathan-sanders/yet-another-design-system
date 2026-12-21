import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Radial } from '../../../src/components/Radial'
import { Text } from '../../../src/components/Text'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { DATASETS, LEGENDS, RADIAL_DEFAULTS, radialCode, type RadialValues } from './radialCode'
import { typedNumber } from '../../docs/jsxCode'

/** The hole's figure the examples use, as `CENTER_CODE` writes it. */
export function AverageFigure() {
  return (
    <>
      <Text render={<span />} size="sm" color="subtle">
        Average
      </Text>
      <Text render={<span />} size="3xl" weight="semibold" color="emphasized">
        64%
      </Text>
    </>
  )
}

/**
 * The Properties tab: a live Radial, the code for it, and a table of every
 * prop with a control that sets it (`Data Viz / Radial · Properties`,
 * `40006732:14525`).
 */
export function RadialPlayground() {
  const [values, setValues] = useState(RADIAL_DEFAULTS)
  const set =
    <K extends keyof RadialValues>(key: K) =>
    (value: RadialValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const height = typedNumber(values.height)

  const rows: PropRow[] = [
    {
      name: 'data',
      type: 'Record<string, unknown>[]',
      description: 'One row per ring.',
      control: (
        <ChoiceControl
          label="data"
          value={values.data}
          options={Object.keys(DATASETS) as (keyof typeof DATASETS)[]}
          onChange={set('data')}
        />
      ),
    },
    {
      name: 'nameKey',
      type: 'string',
      description: 'The property holding each ring’s name.',
      control: <TextControl label="nameKey" value={values.nameKey} onChange={set('nameKey')} />,
    },
    {
      name: 'valueKey',
      type: 'string',
      description: 'The property holding each ring’s value.',
      control: <TextControl label="valueKey" value={values.valueKey} onChange={set('valueKey')} />,
    },
    {
      name: 'label',
      type: 'string',
      description: 'What the chart shows, as a sentence. Becomes its accessible name.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'max',
      type: 'number',
      description: 'The full sweep. Defaults to the largest value present.',
      control: <TextControl label="max" value={values.max} onChange={set('max')} numeric />,
    },
    {
      name: 'center',
      type: 'ReactNode',
      description: 'Content for the hole, usually a total or a headline figure.',
      control: <ToggleControl label="center" checked={values.center} onChange={set('center')} />,
    },
    {
      name: 'height',
      type: 'number',
      description: 'Height in pixels. Defaults to 280.',
      control: (
        <TextControl
          label="height"
          value={values.height}
          onChange={set('height')}
          placeholder="280"
          numeric
        />
      ),
    },
    {
      name: 'legend',
      type: union(LEGENDS),
      description: 'Defaults to horizontal. Vertical suits a long list.',
      control: (
        <ChoiceControl
          label="legend"
          value={values.legend}
          options={LEGENDS}
          onChange={set('legend')}
          labelOf={(legend) => (legend === 'false' ? 'false' : capitalize(legend))}
        />
      ),
    },
    {
      name: 'interactiveLegend',
      type: 'boolean',
      description: 'Lets the reader switch rings off from the legend.',
      control: (
        <ToggleControl
          label="interactiveLegend"
          checked={values.interactiveLegend}
          onChange={set('interactiveLegend')}
        />
      ),
    },
    {
      name: 'valueLabel',
      type: 'string',
      description: 'Names the number in the tooltip. Defaults to valueKey.',
      control: (
        <TextControl
          label="valueLabel"
          value={values.valueLabel}
          onChange={set('valueLabel')}
          placeholder={values.valueKey}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={168}
      typeWidth={160}
      preview={
        <Radial
          className="w-full"
          data={DATASETS[values.data]}
          nameKey={values.nameKey}
          valueKey={values.valueKey}
          label={values.label}
          max={typedNumber(values.max)}
          center={values.center ? <AverageFigure /> : undefined}
          // A height being typed passes through 2 and 28 on its way to 280;
          // below 120 the chart has no room for its rings, so it waits.
          height={height !== undefined && height >= 120 ? height : 280}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
          valueLabel={values.valueLabel || undefined}
        />
      }
      code={radialCode(values)}
      rows={rows}
      note={
        <>
          <Code>className</Code> goes on the wrapper. Ring colors come from the Data Viz categorical
          tokens in order, so there is no color prop.
        </>
      }
    />
  )
}
