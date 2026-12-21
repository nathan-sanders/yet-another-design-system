import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Metric } from '../../../src/components/Metric'
import { Spark } from '../../../src/components/Spark'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  GOOD_DIRECTIONS,
  LAST_14,
  METRIC_DEFAULTS,
  metricCode,
  type MetricValues,
} from './metricCode'
import { typedNumber } from '../../docs/jsxCode'

/** The Properties tab: a live Metric, the code for it, and a control per prop. */
export function MetricPlayground() {
  const [values, setValues] = useState(METRIC_DEFAULTS)
  const set =
    <K extends keyof MetricValues>(key: K) =>
    (value: MetricValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'label',
      type: 'ReactNode',
      description: 'What the number counts.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'value',
      type: 'ReactNode',
      description: 'The number, already formatted. Metric does no locale formatting of its own.',
      control: <TextControl label="value" value={values.value} onChange={set('value')} />,
    },
    {
      name: 'trend',
      type: 'number',
      description: 'The change. Its sign picks the arrow. Leave it out for no badge.',
      control: (
        <TextControl
          label="trend"
          value={values.trend}
          onChange={set('trend')}
          placeholder="None"
          numeric
        />
      ),
    },
    {
      name: 'goodDirection',
      type: union(GOOD_DIRECTIONS),
      description:
        'Which direction counts as good news. Flips the badge’s color, never its arrow. Defaults to up.',
      control: (
        <ChoiceControl
          label="goodDirection"
          value={values.goodDirection}
          options={GOOD_DIRECTIONS}
          onChange={set('goodDirection')}
        />
      ),
    },
    {
      name: 'spark',
      type: 'ReactNode',
      description: (
        <>
          A small chart to the right of the number, 24px away. Pass a decorative <Code>Spark</Code>{' '}
          with <Code>type="line"</Code>.
        </>
      ),
      control: <ToggleControl label="spark" checked={values.spark} onChange={set('spark')} />,
    },
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={136}
      typeWidth={160}
      preview={
        <div className="w-full max-w-74">
          <Metric
            label={values.label}
            value={values.value}
            trend={typedNumber(values.trend)}
            goodDirection={values.goodDirection}
            spark={
              values.spark ? (
                <Spark data={LAST_14} dataKey="sessions" type="line" height={36} decorative />
              ) : undefined
            }
          />
        </div>
      }
      code={metricCode(values)}
      rows={rows}
      note={
        <>
          <Code>formatTrend</Code> sets how the trend reads; it defaults to the bare magnitude,{' '}
          <Code>8%</Code>. Other <Code>div</Code> props pass through. <Code>MetricCard</Code> takes
          the same props and draws them on a subtle Card. <Code>MetricGrid</Code> takes{' '}
          <Code>columns</Code> (2 to 6 from <Code>md</Code> up, default 4, always two below) and{' '}
          <Code>gap</Code> (<Code>'default' | 'tight'</Code>). <Code>TrendBadge</Code> takes{' '}
          <Code>trend</Code>, <Code>goodDirection</Code> and <Code>format</Code>.
        </>
      }
    />
  )
}
