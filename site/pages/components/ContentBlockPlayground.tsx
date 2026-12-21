import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { ContentBlock, type ContentBlockHeadingLevel } from '../../../src/components/ContentBlock'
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
import {
  CONTENT_BLOCK_DEFAULTS,
  EMPHASES,
  HEADING_LEVELS,
  contentBlockCode,
  type ContentBlockValues,
} from './contentBlockCode'

/**
 * The Properties tab: a live ContentBlock, the code for it, and a table of
 * the root's props with a control for each.
 */
export function ContentBlockPlayground() {
  const [values, setValues] = useState(CONTENT_BLOCK_DEFAULTS)
  const set =
    <K extends keyof ContentBlockValues>(key: K) =>
    (value: ContentBlockValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description:
        'A ContentBlock.Header and a ContentBlock.Content, or any content. The control edits the header’s title.',
      control: <TextControl label="children" value={values.title} onChange={set('title')} />,
    },
    {
      name: 'emphasis',
      type: union(EMPHASES),
      description:
        'The surface: Background Primary, Background Subtle, or Background Emphasized with inverse text for the anchor cell of a bento view. Defaults to default.',
      control: (
        <ChoiceControl
          label="emphasis"
          value={values.emphasis}
          options={EMPHASES}
          onChange={set('emphasis')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'floating',
      type: 'boolean',
      description: 'Raises the block off the canvas with the low drop shadow.',
      control: (
        <ToggleControl label="floating" checked={values.floating} onChange={set('floating')} />
      ),
    },
    {
      name: 'headingLevel',
      type: HEADING_LEVELS.join(' | '),
      description:
        'The heading the title sits in: one below whatever introduces the layout. Defaults to 3.',
      control: (
        <ChoiceControl
          label="headingLevel"
          value={values.headingLevel}
          options={HEADING_LEVELS}
          onChange={set('headingLevel')}
        />
      ),
    },
  ]

  const accent = values.emphasis === 'accent'

  return (
    <Playground
      preview={
        <div className="w-72 max-w-full">
          <ContentBlock
            emphasis={values.emphasis}
            floating={values.floating}
            headingLevel={Number(values.headingLevel) as ContentBlockHeadingLevel}
          >
            <ContentBlock.Header>{values.title}</ContentBlock.Header>
            <ContentBlock.Content>
              <Text size="2xl" weight="semibold" color="inherit">
                3.9%
              </Text>
              <Text
                size="sm"
                color={accent ? 'inherit' : 'subtle'}
                className={accent ? 'opacity-70' : undefined}
              >
                Last 30 days
              </Text>
            </ContentBlock.Content>
          </ContentBlock>
        </div>
      }
      code={contentBlockCode(values)}
      rows={rows}
      nameWidth={112}
      note={
        <>
          <Code>ContentBlock.Header</Code> takes <Code>icon</Code>, <Code>titleSlot</Code> and{' '}
          <Code>actions</Code>; they are under Parts on the Overview. Every element passes the rest
          of its <Code>{'<div>'}</Code> attributes through, including <Code>className</Code>.
        </>
      }
    />
  )
}
