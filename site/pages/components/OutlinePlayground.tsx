import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Outline } from '../../../src/components/Outline'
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
  DATASETS,
  FIRST_ACTIVE,
  NONE,
  OUTLINE_DEFAULTS,
  SIZES,
  outlineCode,
  type OutlineValues,
} from './outlineCode'
import { typedNumber } from '../../docs/jsxCode'

/**
 * What the playground's values draw. The headings are not on this page, so
 * the scroll-spy has nothing to read and the mark stays where it is put: a
 * click moves it, as in the stories' Playground.
 */
export function OutlinePreview({ values }: { values: OutlineValues }) {
  return (
    <div className="w-60">
      {/* Keyed on what is read only on mount. */}
      <Outline
        key={`${values.items} ${values.defaultActiveId}`}
        items={DATASETS[values.items]}
        size={values.size}
        defaultActiveId={values.defaultActiveId === NONE ? undefined : values.defaultActiveId}
        offset={typedNumber(values.offset)}
        scrollOnClick={values.scrollOnClick}
        aria-label={values.ariaLabel || undefined}
      />
    </div>
  )
}

/** The Properties tab: a live Outline, the code for it, and a control per prop. */
export function OutlinePlayground() {
  const [values, setValues] = useState(OUTLINE_DEFAULTS)
  const set =
    <K extends keyof OutlineValues>(key: K) =>
    (value: OutlineValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const ids = [NONE, ...DATASETS[values.items].map((item) => item.id)]

  const rows: PropRow[] = [
    {
      name: 'items',
      type: 'readonly OutlineItem[]',
      description: (
        <>
          The headings, in page order: <Code>{'{ id, label, level? }'}</Code>. Each <Code>id</Code>{' '}
          is a heading’s id on the page. <Code>level</Code> defaults to 2; levels 1 and 2 share the
          base indent and each level after steps in 16px.
        </>
      ),
      control: (
        <ChoiceControl
          label="items"
          value={values.items}
          options={Object.keys(DATASETS) as (keyof typeof DATASETS)[]}
          onChange={(items) =>
            setValues((current) => ({ ...current, items, defaultActiveId: FIRST_ACTIVE[items] }))
          }
        />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Row height: 32px at 14px type, or 24px at 12px. Tabs’ two sizes.',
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
      name: 'defaultActiveId',
      type: 'string',
      description: (
        <>
          The heading marked on first render. The scroll-spy takes over from there. Pass{' '}
          <Code>activeId</Code> instead to own the mark, which turns the spy off.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultActiveId"
          value={values.defaultActiveId}
          options={ids}
          onChange={set('defaultActiveId')}
        />
      ),
    },
    {
      name: 'offset',
      type: 'number',
      description:
        'Pixels from the top of the scroll area to the line a heading becomes active at, and where a click lands it. Set it to the height of a fixed header. Defaults to 0.',
      control: (
        <TextControl label="offset" value={values.offset} onChange={set('offset')} numeric />
      ),
    },
    {
      name: 'scrollOnClick',
      type: 'boolean',
      description:
        'Scroll to the heading on click. Off, a click only marks it and updates the address. Defaults to true.',
      control: (
        <ToggleControl
          label="scrollOnClick"
          checked={values.scrollOnClick}
          onChange={set('scrollOnClick')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Names the navigation landmark. Defaults to “Table of contents”. Give two outlines on one page different names.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={<OutlinePreview values={values} />}
      code={outlineCode(values)}
      rows={rows}
      nameWidth={152}
      note={
        <>
          The headings aren’t on this preview, so nothing scrolls: a click marks a heading. Also
          taken: <Code>activeId</Code> with <Code>onActiveChange</Code> to control the mark,{' '}
          <Code>scrollContainerRef</Code> when the content scrolls in its own box, and{' '}
          <Code>onNavigateStart</Code> / <Code>onNavigateEnd</Code>, which bracket a click’s scroll.
          Every other <Code>{'<nav>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>.
        </>
      }
    />
  )
}
