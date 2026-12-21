import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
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
  CONTAINERS,
  DEFAULTS,
  LANGUAGES,
  SAMPLES,
  SAMPLE_NAMES,
  SAMPLE_SETUP,
  SIZES,
  codeBlockCode,
  typedLines,
  type Values,
} from './codeBlockCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * The Properties tab: a live CodeBlock, the code for it, and a table of every
 * prop with a control that sets it.
 */
export function CodeBlockPlayground() {
  const [values, setValues] = useState(DEFAULTS)
  const set =
    <K extends keyof Values>(key: K) =>
    (value: Values[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  // Picking a sample also picks the language, title and diff it is drawn with.
  const pickSample = (code: Values['code']) =>
    setValues((current) => ({ ...current, code, ...SAMPLE_SETUP[code] }))

  const toggle = (key: keyof Values, label = key) => (
    <ToggleControl label={label} checked={values[key] as boolean} onChange={set(key)} />
  )

  const rows: PropRow[] = [
    {
      name: 'code',
      type: 'string',
      description:
        'The code, as one string. It is also exactly what Copy puts on the clipboard. The choices are the stories’ samples.',
      control: (
        <ChoiceControl
          label="code"
          value={values.code}
          options={SAMPLE_NAMES}
          onChange={pickSample}
        />
      ),
    },
    {
      name: 'language',
      type: 'string',
      description: (
        <>
          What to highlight it as: Prism’s bundle plus <Code>bash</Code>. Defaults to{' '}
          <Code>plaintext</Code>, which turns highlighting off, as does a language it doesn’t know.
        </>
      ),
      control: (
        <ChoiceControl
          label="language"
          value={values.language}
          options={LANGUAGES}
          onChange={set('language')}
        />
      ),
    },
    {
      name: 'title',
      type: 'string',
      description: 'A filename for the header. A title or a shown language is what gives it one.',
      control: <TextControl label="title" value={values.title} onChange={set('title')} />,
    },
    {
      name: 'languageLabel',
      type: 'boolean',
      description:
        'Shows the language in the header. On by default. Off, with no title, makes a headerless block with Copy beside the first line.',
      control: toggle('languageLabel'),
    },
    {
      name: 'container',
      type: union(CONTAINERS),
      description:
        'Defaults to card, which stands on its own. Section drops the fill, border and radius to blend into the card or panel it sits in.',
      control: (
        <ChoiceControl
          label="container"
          value={values.container}
          options={CONTAINERS}
          onChange={set('container')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Defaults to default: 24px lines. Small sets the code at 20px lines.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'lineNumbers',
      type: 'boolean',
      description: 'Numbers the lines. Leave it off under five lines.',
      control: toggle('lineNumbers'),
    },
    {
      name: 'startLineNumber',
      type: 'number',
      description:
        'The first line’s number, so an excerpt reads with its real ones. Defaults to 1.',
      control: (
        <TextControl
          label="startLineNumber"
          value={values.startLineNumber}
          onChange={set('startLineNumber')}
          placeholder="1"
          numeric
        />
      ),
    },
    {
      name: 'highlightLines',
      type: 'number[]',
      description: 'Lines to highlight, in the gutter’s numbering. Type them comma-separated.',
      control: (
        <TextControl
          label="highlightLines"
          value={values.highlightLines}
          onChange={set('highlightLines')}
          placeholder="4"
        />
      ),
    },
    {
      name: 'diff',
      type: 'boolean',
      description: (
        <>
          Reads the code as a unified diff: <Code>+</Code> added, <Code>-</Code> removed,{' '}
          <Code>@@</Code> a hunk header. The label stays the language.
        </>
      ),
      control: toggle('diff'),
    },
    {
      name: 'split',
      type: 'boolean',
      description:
        'Shows a diff as two sides, before and after, each numbered from its hunk header. Needs diff.',
      control: toggle('split'),
    },
    {
      name: 'wrap',
      type: 'boolean',
      description: 'Wraps long lines instead of scrolling sideways.',
      control: toggle('wrap'),
    },
    {
      name: 'maxHeight',
      type: 'number | string',
      description:
        'The tallest the code gets before it scrolls, in pixels or as a CSS length. The header stays put.',
      control: (
        <TextControl
          label="maxHeight"
          value={values.maxHeight}
          onChange={set('maxHeight')}
          placeholder="None"
          numeric
        />
      ),
    },
    {
      name: 'copyButton',
      type: 'boolean',
      description: 'Shows the copy button. On by default.',
      control: toggle('copyButton'),
    },
    {
      name: 'collapsible',
      type: 'boolean',
      description:
        'Makes the title, language and a chevron a toggle that folds the code away. Needs a header.',
      control: toggle('collapsible'),
    },
    {
      name: 'defaultOpen',
      type: 'boolean',
      description: 'Whether a collapsible block starts open. Defaults to true.',
      control: toggle('defaultOpen'),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-full">
          {/* `defaultOpen` is read once, so a change to it remounts the block. */}
          <CodeBlock
            key={`${values.collapsible}-${values.defaultOpen}`}
            code={SAMPLES[values.code]}
            language={values.language}
            title={values.title || undefined}
            languageLabel={values.languageLabel}
            container={values.container}
            size={values.size}
            lineNumbers={values.lineNumbers}
            startLineNumber={typedNumber(values.startLineNumber)}
            highlightLines={typedLines(values.highlightLines)}
            diff={values.diff}
            split={values.split}
            wrap={values.wrap}
            maxHeight={typedNumber(values.maxHeight)}
            copyButton={values.copyButton}
            collapsible={values.collapsible}
            defaultOpen={values.defaultOpen}
          />
        </div>
      }
      code={codeBlockCode(values)}
      rows={rows}
      nameWidth={152}
      note={
        <>
          <Code>actions</Code> takes your own controls, placed before Copy (see Actions on the
          Overview). A collapsible block can also be controlled with <Code>open</Code> and{' '}
          <Code>onOpenChange</Code>, and <Code>onCopy</Code> and <Code>onCopyError</Code> report the
          clipboard write. Every other <Code>{'<div>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>.
        </>
      }
    />
  )
}
