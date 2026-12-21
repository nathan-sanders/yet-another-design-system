import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Combobox } from '../../../src/components/Combobox'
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
  COMBOBOX_DEFAULTS,
  DATASETS,
  DATASET_NAMES,
  EMPTY_MESSAGE,
  INDICATORS,
  PLACEHOLDER,
  SEARCH_PLACEHOLDER,
  SIZES,
  comboboxCode,
  type ComboboxValues,
} from './comboboxCode'

/** The Properties tab: a live Combobox, the code for it, and a control per prop. */
export function ComboboxPlayground() {
  const [values, setValues] = useState(COMBOBOX_DEFAULTS)
  const set =
    <K extends keyof ComboboxValues>(key: K) =>
    (value: ComboboxValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'items',
      type: 'ComboboxItemData[] | ComboboxItemGroup[]',
      description: (
        <>
          The rows, flat or as <Code>{'{ value, items }'}</Code> groups. This is what typing
          filters: rows written as children are not.
        </>
      ),
      control: (
        <ChoiceControl
          label="items"
          value={values.items}
          options={DATASET_NAMES}
          onChange={set('items')}
        />
      ),
    },
    {
      name: 'multiple',
      type: 'boolean',
      description:
        'Several values, shown as Tokens in the field. The field becomes the input, with no trigger and no chevron.',
      control: (
        <ToggleControl label="multiple" checked={values.multiple} onChange={set('multiple')} />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Defaults to default: 24, 32 or 40px tall.',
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
      name: 'indicator',
      type: union(INDICATORS),
      description:
        'The mark on a chosen row in a single select: a trailing check, or a leading radio. A multi select always draws a checkbox.',
      control: (
        <ChoiceControl
          label="indicator"
          value={values.indicator}
          options={INDICATORS}
          onChange={set('indicator')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'placeholder',
      type: 'string',
      description: `Shown in italic while nothing is chosen, and the single-select popup’s name. Defaults to ${PLACEHOLDER}`,
      control: (
        <TextControl label="placeholder" value={values.placeholder} onChange={set('placeholder')} />
      ),
    },
    {
      name: 'searchPlaceholder',
      type: 'string',
      description: `The popup search field’s placeholder. Single select only. Defaults to ${SEARCH_PLACEHOLDER}`,
      control: (
        <TextControl
          label="searchPlaceholder"
          value={values.searchPlaceholder}
          onChange={set('searchPlaceholder')}
        />
      ),
    },
    {
      name: 'emptyMessage',
      type: 'ReactNode',
      description: `Shown in place of the list when the filter matches nothing. Defaults to ${EMPTY_MESSAGE}`,
      control: (
        <TextControl
          label="emptyMessage"
          value={values.emptyMessage}
          onChange={set('emptyMessage')}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description: 'Draws the field’s border in Feedback/Danger and sets aria-invalid.',
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades the field to 40% and takes it out of the tab order.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description: 'Names the field when no Field label does. Lands on the trigger or the caret.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-80">
          <Combobox
            // One value or several are different shapes of state, so switching
            // either the shape or the list starts the combobox afresh.
            key={`${values.items}-${values.multiple}`}
            items={DATASETS[values.items]}
            multiple={values.multiple}
            size={values.size}
            indicator={values.indicator}
            placeholder={values.placeholder || undefined}
            searchPlaceholder={values.searchPlaceholder || undefined}
            emptyMessage={values.emptyMessage || undefined}
            invalid={values.invalid}
            disabled={values.disabled}
            aria-label={values.ariaLabel || undefined}
          />
        </div>
      }
      code={comboboxCode(values)}
      rows={rows}
      nameWidth={168}
      typeWidth={200}
      note={
        <>
          <Code>countries</Code>, <Code>people</Code> and <Code>destinations</Code> are the stories’
          data. Not in the table: <Code>value</Code>, <Code>defaultValue</Code> and{' '}
          <Code>onValueChange</Code> (one item, or an array when <Code>multiple</Code>);{' '}
          <Code>onCreate</Code> and <Code>createLabel</Code>, for a list that grows; a function
          child that draws one row as a <Code>Combobox.Item</Code>; <Code>searchLabel</Code>, the
          search field’s spoken name; and Base UI’s <Code>open</Code>, <Code>name</Code>,{' '}
          <Code>required</Code>, <Code>readOnly</Code>, <Code>filter</Code>, <Code>limit</Code> and{' '}
          <Code>inputValue</Code>, which pass through. <Code>className</Code> lands on the field.
        </>
      }
    />
  )
}
