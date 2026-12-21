import { describe, expect, it } from 'vitest'

import { ROWS_CODE, SPARK_DEFAULTS, sparkCode } from './sparkCode'

describe('sparkCode', () => {
  it('writes the Playground story’s labeled line', () => {
    expect(sparkCode(SPARK_DEFAULTS)).toBe(
      '<Spark data={last14} dataKey="sessions" label="Sessions over 14 days" />',
    )
  })

  it('writes decorative in place of the label', () => {
    const code = sparkCode({ ...SPARK_DEFAULTS, decorative: true })
    expect(code).toBe('<Spark data={last14} dataKey="sessions" decorative />')
  })

  it('writes the type, a sentiment color and a height', () => {
    const code = sparkCode({
      ...SPARK_DEFAULTS,
      dataKey: 'signups',
      type: 'area',
      color: 'negative',
      height: '40',
      decorative: true,
    })
    expect(code).toBe(`<Spark
  data={last14}
  dataKey="signups"
  type="area"
  color={sentiment.negative}
  height={40}
  decorative
/>`)
    expect(sparkCode({ ...SPARK_DEFAULTS, height: '96' })).not.toContain('height=')
  })

  it('shows the rows’ shape with real dates', () => {
    expect(ROWS_CODE).toContain('  { date: "2026-01-01", sessions: ')
  })
})
