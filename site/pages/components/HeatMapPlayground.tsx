import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { HeatMap } from '../../../src/components/HeatMap'
import { ChoiceControl, Playground, TextControl, union, type PropRow } from '../../docs/Playground'
import {
  DATASETS,
  DATASET_TEXT,
  HEAT_MAP_DEFAULTS,
  LEGENDS,
  SCALES,
  heatMapCode,
  type HeatMapDataset,
  type HeatMapLegend,
  type HeatMapValues,
} from './heatMapCode'
import { typedNumber } from '../../docs/jsxCode'

const LEGEND_LABELS: Record<HeatMapLegend, string> = {
  lowHigh: 'Low – High',
  fewerMore: 'Fewer – More',
  quietBusy: 'Quiet – Busy',
  false: 'false',
}

/** The Properties tab: a live HeatMap, the code for it, and a control per prop. */
export function HeatMapPlayground() {
  const [values, setValues] = useState(HEAT_MAP_DEFAULTS)
  const set =
    <K extends keyof HeatMapValues>(key: K) =>
    (value: HeatMapValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  // A dataset brings its own label and value name.
  const setData = (data: HeatMapDataset) =>
    setValues((current) => ({ ...current, data, ...DATASET_TEXT[data] }))

  const dataset = DATASETS[values.data]
  const cellHeight = typedNumber(values.cellHeight)
  const every = typedNumber(values.columnLabelEvery)
  const legend = LEGENDS[values.legend]
  const dataControl = (label: string) => (
    <ChoiceControl
      label={label}
      value={values.data}
      options={Object.keys(DATASETS) as HeatMapDataset[]}
      onChange={setData}
    />
  )

  const rows: PropRow[] = [
    {
      name: 'rows',
      type: 'string[]',
      description: 'Row labels, top to bottom.',
      control: dataControl('rows'),
    },
    {
      name: 'columns',
      type: 'string[]',
      description:
        'Column names, left to right. The tooltip and the hidden table keep every one, whichever are drawn.',
      control: dataControl('columns'),
    },
    {
      name: 'values',
      type: '(number | null)[][]',
      description: (
        <>
          Values as <Code>[row][column]</Code>. <Code>null</Code> is a cell with no measurement,
          drawn as nothing.
        </>
      ),
      control: dataControl('values'),
    },
    {
      name: 'label',
      type: 'string',
      description: 'What the chart shows, as a sentence. Becomes its accessible name.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'scale',
      type: union(SCALES),
      description: 'Which sequential ramp. Defaults to a.',
      control: (
        <ChoiceControl
          label="scale"
          value={values.scale}
          options={SCALES}
          onChange={set('scale')}
        />
      ),
    },
    {
      name: 'min',
      type: 'number',
      description: 'The low end of the scale. Defaults to the smallest value present.',
      control: (
        <TextControl
          label="min"
          value={values.min}
          onChange={set('min')}
          placeholder="None"
          numeric
        />
      ),
    },
    {
      name: 'max',
      type: 'number',
      description: 'The high end of the scale. Defaults to the largest value present.',
      control: (
        <TextControl
          label="max"
          value={values.max}
          onChange={set('max')}
          placeholder="None"
          numeric
        />
      ),
    },
    {
      name: 'cellHeight',
      type: 'number',
      description: 'Row height in pixels. Defaults to 32. The chart’s height follows the rows.',
      control: (
        <TextControl
          label="cellHeight"
          value={values.cellHeight}
          onChange={set('cellHeight')}
          placeholder="32"
          numeric
        />
      ),
    },
    {
      name: 'columnLabelEvery',
      type: 'number',
      description:
        'Draw every nth column’s label, from the first. Defaults to 1, which labels every column and cuts each label to its cell.',
      control: (
        <TextControl
          label="columnLabelEvery"
          value={values.columnLabelEvery}
          onChange={set('columnLabelEvery')}
          placeholder="1"
          numeric
        />
      ),
    },
    {
      name: 'legend',
      type: '{ start: string; end: string } | false',
      description: 'Labels for the two ends of the gradient legend. Defaults to Low and High.',
      control: (
        <ChoiceControl
          label="legend"
          value={values.legend}
          options={Object.keys(LEGENDS) as HeatMapLegend[]}
          onChange={set('legend')}
          labelOf={(option) => LEGEND_LABELS[option]}
        />
      ),
    },
    {
      name: 'valueLabel',
      type: 'string',
      description: 'Names the number in the tooltip. Defaults to Value.',
      control: (
        <TextControl
          label="valueLabel"
          value={values.valueLabel}
          onChange={set('valueLabel')}
          placeholder="Value"
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={168}
      typeWidth={200}
      preview={
        <HeatMap
          className="w-full"
          rows={dataset.rows}
          columns={dataset.columns}
          values={dataset.values}
          label={values.label}
          scale={values.scale}
          min={typedNumber(values.min)}
          max={typedNumber(values.max)}
          // A height being typed passes through 3 on its way to 32; below 8
          // a row is a hairline, so it waits.
          cellHeight={cellHeight !== undefined && cellHeight >= 8 ? cellHeight : 32}
          columnLabelEvery={every !== undefined && every >= 1 ? every : 1}
          legend={legend === false ? false : { ...legend }}
          valueLabel={values.valueLabel || undefined}
        />
      }
      code={heatMapCode(values)}
      rows={rows}
      note={
        <>
          <Code>formatValue</Code> sets how a value reads in the tooltip and the table; it defaults
          to a full number with thousands separators. <Code>className</Code> goes on the wrapper.
          Cell colors come from the Data Viz mono ramp <Code>scale</Code> picks, so there is no
          color prop.
        </>
      }
    />
  )
}
