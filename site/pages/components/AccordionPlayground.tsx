import { useState } from 'react'

import { Accordion, type AccordionHeadingLevel } from '../../../src/components/Accordion'
import { Code } from '../../../src/components/Code'
import { ChoiceControl, Playground, ToggleControl, type PropRow } from '../../docs/Playground'
import {
  ACCORDION_DEFAULTS,
  FAQ,
  HEADING_LEVELS,
  NONE,
  OPEN_CHOICES,
  accordionCode,
  type AccordionValues,
} from './accordionCode'

/**
 * The Properties tab: a live Accordion, the code for it, and a table of the
 * root's props with a control for each.
 */
export function AccordionPlayground() {
  const [values, setValues] = useState(ACCORDION_DEFAULTS)
  const set =
    <K extends keyof AccordionValues>(key: K) =>
    (value: AccordionValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'container',
      type: 'boolean',
      description:
        'The card around the stack, on by default. Turn it off inside something that draws its own frame; the dividers stay.',
      control: (
        <ToggleControl label="container" checked={values.container} onChange={set('container')} />
      ),
    },
    {
      name: 'headingLevel',
      type: HEADING_LEVELS.join(' | '),
      description:
        'The heading each trigger sits in. Defaults to 3. Pick the level below the heading that introduces the accordion.',
      control: (
        <ChoiceControl
          label="headingLevel"
          value={values.headingLevel}
          options={HEADING_LEVELS}
          onChange={set('headingLevel')}
        />
      ),
    },
    {
      name: 'multiple',
      type: 'boolean',
      description: 'Lets any number of sections stand open. Off, opening one closes the last.',
      control: (
        <ToggleControl label="multiple" checked={values.multiple} onChange={set('multiple')} />
      ),
    },
    {
      name: 'defaultValue',
      type: 'any[]',
      description: (
        <>
          The items open on first render, by their <Code>value</Code>. For controlled state, pass{' '}
          <Code>value</Code> and <Code>onValueChange</Code> instead.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultValue"
          value={values.defaultValue}
          options={OPEN_CHOICES}
          onChange={set('defaultValue')}
        />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description:
        'Disables every item: 40% opacity and no opening, but each trigger stays a tab stop and is announced.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
    {
      name: 'hiddenUntilFound',
      type: 'boolean',
      description: (
        <>
          Keeps closed panels in the page as <Code>hidden="until-found"</Code>, so the browser’s
          find-in-page can reach their text and open them.
        </>
      ),
      control: (
        <ToggleControl
          label="hiddenUntilFound"
          checked={values.hiddenUntilFound}
          onChange={set('hiddenUntilFound')}
        />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-100 max-w-full text-base text-content-primary">
          {/* Remounted when a first-render prop changes, so the change shows. */}
          <Accordion
            key={`${values.defaultValue}-${values.multiple}`}
            container={values.container}
            headingLevel={Number(values.headingLevel) as AccordionHeadingLevel}
            multiple={values.multiple}
            defaultValue={values.defaultValue === NONE ? undefined : [values.defaultValue]}
            disabled={values.disabled}
            hiddenUntilFound={values.hiddenUntilFound}
          >
            {FAQ.map((item) => (
              <Accordion.Item key={item.value} value={item.value}>
                <Accordion.Trigger>{item.question}</Accordion.Trigger>
                <Accordion.Panel>{item.answer}</Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </div>
      }
      code={accordionCode(values)}
      rows={rows}
      nameWidth={168}
      typeWidth={150}
      note={
        <>
          The rest of Base UI’s root passes through: <Code>value</Code>, <Code>onValueChange</Code>{' '}
          and <Code>keepMounted</Code>. <Code>Accordion.Item</Code> takes <Code>value</Code> and{' '}
          <Code>disabled</Code>; <Code>Accordion.Trigger</Code> takes <Code>startIcon</Code>;{' '}
          <Code>Accordion.Panel</Code> takes <Code>contentClassName</Code> for the padded box inside
          it.
        </>
      }
    />
  )
}
