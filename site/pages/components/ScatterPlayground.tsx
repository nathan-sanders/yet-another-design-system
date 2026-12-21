import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Scatter } from '../../../src/components/Scatter'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { legendLabel, previewHeight } from './lineSeriesCode'
import {
  LEGENDS,
  NONE,
  QUADRANTS,
  QUADRANT_OPTIONS,
  SCATTER_DEFAULTS,
  SERIES_SETS,
  Y_LINES,
  scatterCode,
  type ScatterValues,
} from './scatterCode'

/**
 * The Properties tab: a live Scatter, the code for it, and a table of every
 * prop a reader sets with a control for each.
 */
export function ScatterPlayground() {
  const [values, setValues] = useState(SCATTER_DEFAULTS)
  const set =
    <K extends keyof ScatterValues>(key: K) =>
    (value: ScatterValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'series',
      type: 'ScatterSeries[]',
      description: 'The series, each with its own points. Color and marker come from position.',
      control: (
        <ChoiceControl
          label="series"
          value={values.series}
          options={Object.keys(SERIES_SETS) as (keyof typeof SERIES_SETS)[]}
          onChange={set('series')}
        />
      ),
    },
    {
      name: 'label',
      type: 'string',
      description: 'What the chart shows, as a sentence. Becomes its accessible name.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'xLabel',
      type: 'string',
      description: 'What the x axis measures. A tooltip row and a table column.',
      control: <TextControl label="xLabel" value={values.xLabel} onChange={set('xLabel')} />,
    },
    {
      name: 'yLabel',
      type: 'string',
      description: 'What the y axis measures.',
      control: <TextControl label="yLabel" value={values.yLabel} onChange={set('yLabel')} />,
    },
    {
      name: 'height',
      type: 'number',
      description: 'Plot height in pixels. Defaults to 280.',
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
      name: 'yLines',
      type: 'number',
      description: 'Gridlines, 2 to 8. Defaults to 5. The quadrant form draws none.',
      control: (
        <ChoiceControl
          label="yLines"
          value={values.yLines}
          options={Y_LINES}
          onChange={set('yLines')}
        />
      ),
    },
    {
      name: 'legend',
      type: union(LEGENDS),
      description: 'Defaults to horizontal. False only when something else names the series.',
      control: (
        <ChoiceControl
          label="legend"
          value={values.legend}
          options={LEGENDS}
          onChange={set('legend')}
          labelOf={legendLabel}
        />
      ),
    },
    {
      name: 'interactiveLegend',
      type: 'boolean',
      description: 'Lets the reader switch series off from the legend.',
      control: (
        <ToggleControl
          label="interactiveLegend"
          checked={values.interactiveLegend}
          onChange={set('interactiveLegend')}
        />
      ),
    },
    {
      name: 'quadrant',
      type: 'QuadrantOptions',
      description: (
        <>
          A crosshair at <Code>x</Code> and <Code>y</Code>, each the middle of its axis unless set,
          with <Code>labels</Code> at its four ends, and no grid or tick labels.
        </>
      ),
      control: (
        <ChoiceControl
          label="quadrant"
          value={values.quadrant}
          options={QUADRANTS}
          onChange={set('quadrant')}
          labelOf={(quadrant) => (quadrant === NONE ? NONE : capitalize(quadrant))}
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
        <Scatter
          series={SERIES_SETS[values.series]}
          label={values.label}
          xLabel={values.xLabel}
          yLabel={values.yLabel}
          height={previewHeight(values.height)}
          yLines={Number(values.yLines)}
          legend={values.legend === 'false' ? false : values.legend}
          interactiveLegend={values.interactiveLegend}
          quadrant={values.quadrant === NONE ? undefined : QUADRANT_OPTIONS[values.quadrant]}
        />
      }
      code={scatterCode(values)}
      rows={rows}
      note={
        <>
          <Code>className</Code> goes on the wrapper. A series can also set its own{' '}
          <Code>marker</Code> and <Code>color</Code>; point colors otherwise come from the Data Viz
          categorical tokens in order, and markers from the same position.
        </>
      }
    />
  )
}
