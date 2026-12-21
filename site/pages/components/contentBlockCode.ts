import { jsxBlock } from '../../docs/jsxCode'
/**
 * The ContentBlock playground's state and the code it writes, as plain data so
 * `contentBlockCode.test.ts` can check it without a browser.
 */
export const EMPHASES = ['default', 'subtle', 'accent'] as const
export const HEADING_LEVELS = ['2', '3', '4', '5', '6'] as const

export interface ContentBlockValues {
  title: string
  emphasis: (typeof EMPHASES)[number]
  floating: boolean
  headingLevel: (typeof HEADING_LEVELS)[number]
}

export const CONTENT_BLOCK_DEFAULTS: ContentBlockValues = {
  title: 'Engagement rate',
  emphasis: 'default',
  floating: false,
  headingLevel: '3',
}

/** A title written as JSX text: braces and angle brackets would end it early. */
const text = (value: string) => (/[{}<>]/.test(value) ? `{${JSON.stringify(value)}}` : value)

/** The header and body the preview draws, colored for the block's emphasis. */
export function contentBlockChildren({ title, emphasis }: ContentBlockValues) {
  const subtle = emphasis === 'accent' ? 'color="inherit" className="opacity-70"' : 'color="subtle"'
  return `<ContentBlock.Header>${text(title)}</ContentBlock.Header>
<ContentBlock.Content>
  <Text size="2xl" weight="semibold" color="inherit">3.9%</Text>
  <Text size="sm" ${subtle}>Last 30 days</Text>
</ContentBlock.Content>`
}

/** The code for what the preview shows, with the defaults left out. */
export function contentBlockCode(values: ContentBlockValues) {
  const d = CONTENT_BLOCK_DEFAULTS
  return jsxBlock(
    'ContentBlock',
    [
      values.emphasis !== d.emphasis && `emphasis="${values.emphasis}"`,
      values.floating && 'floating',
      values.headingLevel !== d.headingLevel && `headingLevel={${values.headingLevel}}`,
    ],
    contentBlockChildren(values),
  )
}
