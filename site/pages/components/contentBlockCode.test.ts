import { describe, expect, it } from 'vitest'

import { CONTENT_BLOCK_DEFAULTS, contentBlockCode } from './contentBlockCode'

describe('contentBlockCode', () => {
  it('leaves every default out', () => {
    expect(contentBlockCode(CONTENT_BLOCK_DEFAULTS)).toBe(`<ContentBlock>
  <ContentBlock.Header>Engagement rate</ContentBlock.Header>
  <ContentBlock.Content>
    <Text size="2xl" weight="semibold" color="inherit">3.9%</Text>
    <Text size="sm" color="subtle">Last 30 days</Text>
  </ContentBlock.Content>
</ContentBlock>`)
  })

  it('writes what changed, and quiets the second line on accent by opacity', () => {
    const code = contentBlockCode({
      ...CONTENT_BLOCK_DEFAULTS,
      emphasis: 'accent',
      floating: true,
      headingLevel: '2',
    })
    expect(code.split('\n')[0]).toBe('<ContentBlock emphasis="accent" floating headingLevel={2}>')
    expect(code).toContain('<Text size="sm" color="inherit" className="opacity-70">')
  })

  it('escapes a title JSX would misread', () => {
    expect(contentBlockCode({ ...CONTENT_BLOCK_DEFAULTS, title: 'Reach <7d>' })).toContain(
      '<ContentBlock.Header>{"Reach <7d>"}</ContentBlock.Header>',
    )
  })
})
