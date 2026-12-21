import { useState } from 'react'

import { Card } from '../../../src/components/Card'
import { Code } from '../../../src/components/Code'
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
import { CARD_BODY, CARD_DEFAULTS, EMPHASES, PADDINGS, cardCode, type CardValues } from './cardCode'

/**
 * The Properties tab: a live Card, the code for it, and a table of every prop
 * with a control that sets it. The preview sits on Background Primary, since a
 * subtle card on the recessed gray is the same color as what is behind it.
 */
export function CardPlayground() {
  const [values, setValues] = useState(CARD_DEFAULTS)
  const set =
    <K extends keyof CardValues>(key: K) =>
    (value: CardValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description:
        'Whatever the card is about, stacked 8px apart. Here, a title and a line under it.',
      control: <TextControl label="children" value={values.title} onChange={set('title')} />,
    },
    {
      name: 'emphasis',
      type: union(EMPHASES),
      description:
        'Which surface it draws. Defaults to default. Subtle is a recessed well for inside another surface; accent is the loud one.',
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
      description: 'Raises the card off its surface with the low drop shadow.',
      control: (
        <ToggleControl label="floating" checked={values.floating} onChange={set('floating')} />
      ),
    },
    {
      name: 'padding',
      type: PADDINGS.join(' | '),
      description: (
        <>
          Inner padding as a spacing step: <Code>padding={'{4}'}</Code> is <Code>spacing/4</Code>.
          Defaults to 3 (12px). Use 0 for content that reaches the border.
        </>
      ),
      control: (
        <ChoiceControl
          label="padding"
          value={values.padding}
          options={PADDINGS}
          onChange={set('padding')}
        />
      ),
    },
    {
      name: 'selected',
      type: 'boolean',
      description:
        'The card whose detail is open, for a card that holds its own controls. Draws the selected surface and sets aria-current.',
      control: (
        <ToggleControl label="selected" checked={values.selected} onChange={set('selected')} />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      preview={
        <div className="w-80">
          <Card
            emphasis={values.emphasis}
            floating={values.floating}
            padding={Number(values.padding) as 0 | 2 | 3 | 4}
            selected={values.selected}
          >
            <Text weight="semibold" color="inherit">
              {values.title}
            </Text>
            <Text color={values.emphasis === 'accent' ? 'inherit' : 'subtle'}>{CARD_BODY}</Text>
          </Card>
        </div>
      }
      code={cardCode(values)}
      rows={rows}
      nameWidth={112}
      note={
        <>
          Every other <Code>{'<div>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. <Code>ClickableCard</Code> takes{' '}
          <Code>emphasis</Code> (default or ghost), <Code>padding</Code>, <Code>href</Code>,{' '}
          <Code>disabled</Code>, <Code>selected</Code> and <Code>render</Code>; they are listed
          under Parts on the Overview.
        </>
      }
    />
  )
}
