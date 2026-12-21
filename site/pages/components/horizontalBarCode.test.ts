import { describe, expect, it } from 'vitest'

import { BROWSERS_CODE, HORIZONTAL_BAR_DEFAULTS, horizontalBarCode } from './horizontalBarCode'

describe('horizontalBarCode', () => {
  it('writes the Playground story’s chart, with no height', () => {
    expect(horizontalBarCode(HORIZONTAL_BAR_DEFAULTS)).toBe(`<HorizontalBar
  data={browsers}
  yKey="browser"
  series={sessions}
  label="Sessions by browser"
/>`)
  })

  it('writes any height typed, since the default follows the rows', () => {
    expect(horizontalBarCode({ ...HORIZONTAL_BAR_DEFAULTS, height: '280' })).toContain(
      '  height={280}\n/>',
    )
  })

  it('writes a stacked chart of the channels', () => {
    const code = horizontalBarCode({
      ...HORIZONTAL_BAR_DEFAULTS,
      data: 'channels',
      yKey: 'channel',
      series: 'channelSeries',
      label: 'Sessions, signups and conversions by channel',
      stacked: true,
      xLines: '4',
    })
    expect(code).toContain('  series={channelSeries}\n')
    expect(code).toContain('  stacked\n  xLines={4}\n/>')
  })

  it('declares every row of a short list', () => {
    expect(BROWSERS_CODE).toBe(`const browsers = [
  { browser: "Chrome", sessions: 4820 },
  { browser: "Safari", sessions: 2140 },
  { browser: "Firefox", sessions: 980 },
  { browser: "Edge", sessions: 620 },
  { browser: "Opera", sessions: 310 },
  { browser: "Brave", sessions: 180 },
  { browser: "Vivaldi", sessions: 90 },
  { browser: "Arc", sessions: 40 },
]`)
  })
})
