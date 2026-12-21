import { describe, expect, it } from 'vitest'

import {
  DAILY_CODE,
  LINE_SERIES_DEFAULTS,
  lineSeriesCode,
  previewHeight,
  previewTimeZone,
} from './lineSeriesCode'

describe('lineSeriesCode', () => {
  it('writes only the required props and the label for the defaults', () => {
    expect(lineSeriesCode(LINE_SERIES_DEFAULTS)).toBe(`<LineSeries
  data={daily}
  xKey="date"
  series={series}
  label="Sessions, signups and conversions over 31 days"
/>`)
  })

  it('writes every changed prop, in the table’s order', () => {
    const code = lineSeriesCode({
      ...LINE_SERIES_DEFAULTS,
      height: '320',
      interpolation: 'linear',
      showPoints: false,
      yLines: '4',
      legend: 'false',
      interactiveLegend: true,
      xPreset: 'days',
      timeZone: 'America/Chicago',
    })
    expect(code).toContain(
      '  height={320}\n  interpolation="linear"\n  showPoints={false}\n  yLines={4}\n  legend={false}\n  interactiveLegend\n  xPreset="days"\n  timeZone="America/Chicago"\n/>',
    )
  })

  it('leaves out a height that is empty or the default, and UTC', () => {
    const code = lineSeriesCode({ ...LINE_SERIES_DEFAULTS, height: '', timeZone: 'UTC' })
    expect(code).not.toContain('height=')
    expect(code).not.toContain('timeZone=')
  })

  it('declares the data as the stories draw it, three rows and a count of the rest', () => {
    expect(DAILY_CODE.split('\n')[1]).toMatch(
      /^ {2}\{ date: "2026-01-01T00:00:00\.000Z", sessions: \d+, signups: \d+, conversions: \d+ \},$/,
    )
    expect(DAILY_CODE).toContain('// … 28 more rows, one a day')
  })

  it('keeps the preview at a drawable height and a real time zone while typing', () => {
    expect(previewHeight('28')).toBe(280)
    expect(previewHeight('320')).toBe(320)
    expect(previewTimeZone('America/Chi')).toBeUndefined()
    expect(previewTimeZone('America/Chicago')).toBe('America/Chicago')
  })
})
