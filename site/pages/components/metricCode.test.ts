import { describe, expect, it } from 'vitest'

import { METRIC_DEFAULTS, metricCode } from './metricCode'

describe('metricCode', () => {
  it('writes the Playground story’s metric on one line', () => {
    expect(metricCode(METRIC_DEFAULTS)).toBe(
      '<Metric label="Total sessions" value="1,234" trend={8} />',
    )
  })

  it('leaves out an empty trend and the default direction', () => {
    const code = metricCode({ ...METRIC_DEFAULTS, trend: '' })
    expect(code).toBe('<Metric label="Total sessions" value="1,234" />')
  })

  it('writes a down-is-good metric and its spark', () => {
    const code = metricCode({
      ...METRIC_DEFAULTS,
      label: 'Churn',
      value: '1.8%',
      trend: '-6',
      goodDirection: 'down',
      spark: true,
    })
    expect(code).toBe(`<Metric
  label="Churn"
  value="1.8%"
  trend={-6}
  goodDirection="down"
  spark={
    <Spark data={last14} dataKey="sessions" type="line" height={36} decorative />
  }
/>`)
  })

  it('names another element when asked', () => {
    expect(metricCode(METRIC_DEFAULTS, 'MetricCard')).toMatch(/^<MetricCard /)
  })
})
