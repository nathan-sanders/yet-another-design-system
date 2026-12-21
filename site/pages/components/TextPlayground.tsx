import { createElement, useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { cn } from '../../../src/lib/cn'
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
  COLORS,
  DEFAULTS,
  ELEMENTS,
  SIZES,
  TRUNCATES,
  TRUNCATE_LABELS,
  WEIGHTS,
  textCode,
  truncateValue,
  type Values,
} from './textCode'

/**
 * The Properties tab: a live Text, the code for it, and a table of every prop
 * with a control that sets it. Heading's props are on the Overview, under
 * Heading.
 */
export function TextPlayground() {
  const [values, setValues] = useState(DEFAULTS)
  const set =
    <K extends keyof Values>(key: K) =>
    (value: Values[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The text.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'render',
      type: 'ReactElement | function',
      description: (
        <>
          The element it renders as, Base UI’s <Code>render</Code>. A <Code>{'<p>'}</Code> by
          default; pass <Code>{'render={<span />}'}</Code> for text inside a sentence or a flex row.
        </>
      ),
      control: (
        <ChoiceControl
          label="render"
          value={values.render}
          options={ELEMENTS}
          onChange={set('render')}
          labelOf={(tag) => `<${tag} />`}
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: (
        <>
          The type step, with its line height. Defaults to base (14px). One step off Tailwind’s:{' '}
          <Code>sm</Code> is 12px.
        </>
      ),
      control: (
        <ChoiceControl label="size" value={values.size} options={SIZES} onChange={set('size')} />
      ),
    },
    {
      name: 'weight',
      type: union(WEIGHTS),
      description: 'Defaults to normal. There is no medium weight.',
      control: (
        <ChoiceControl
          label="weight"
          value={values.weight}
          options={WEIGHTS}
          onChange={set('weight')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'color',
      type: union(COLORS),
      description: (
        <>
          One of the five Content tokens. Defaults to primary. <Code>inherit</Code> adds no color
          class, for text on a surface that has picked its own.
        </>
      ),
      control: (
        <ChoiceControl
          label="color"
          value={values.color}
          options={COLORS}
          onChange={set('color')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'mono',
      type: 'boolean',
      description: 'Geist Mono, for what a person could type or copy: an id, a key, a path.',
      control: <ToggleControl label="mono" checked={values.mono} onChange={set('mono')} />,
    },
    {
      name: 'italic',
      type: 'boolean',
      description: 'Sets the text in italic.',
      control: <ToggleControl label="italic" checked={values.italic} onChange={set('italic')} />,
    },
    {
      name: 'truncate',
      type: 'boolean | number',
      description:
        'Cuts the text off with an ellipsis: true for one line, a number for that many lines. The full text stays in the DOM.',
      control: (
        <ChoiceControl
          label="truncate"
          value={values.truncate}
          options={TRUNCATES}
          onChange={set('truncate')}
          labelOf={(value) => TRUNCATE_LABELS[value]}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        // 320 wide, so truncate has a line to cut. Inverse sits on the
        // emphasized surface it is for.
        <div
          className={cn(
            'w-80 max-w-full',
            values.color === 'inverse' && 'rounded-md bg-surface-background-emphasized px-3 py-2',
          )}
        >
          <Text
            render={values.render === 'p' ? undefined : createElement(values.render)}
            size={values.size}
            weight={values.weight}
            color={values.color}
            mono={values.mono}
            italic={values.italic}
            truncate={truncateValue(values.truncate)}
          >
            {values.children}
          </Text>
        </div>
      }
      code={textCode(values)}
      rows={rows}
      note={
        <>
          Heading’s props are on the Overview, under Heading. Every other attribute of the element
          passes through, including <Code>className</Code>, <Code>id</Code> and <Code>ref</Code>.
        </>
      }
    />
  )
}
