import { useState } from 'react'
import { Clock, Hash, MapPin, Search, type LucideIcon } from 'lucide-react'

import { Autocomplete } from '../../../src/components/Autocomplete'
import { Code } from '../../../src/components/Code'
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
  APPEARANCES,
  AUTOCOMPLETE_DEFAULTS,
  DATASETS,
  DATASET_NAMES,
  EMPTY_MESSAGE,
  ICON_NAMES,
  MODES,
  NONE,
  PLACEHOLDER,
  SIZES,
  autocompleteCode,
  type AutocompleteValues,
} from './autocompleteCode'

/** The glyphs the startIcon control offers: the default magnifier and the stories' others. */
const ICONS: Record<Exclude<(typeof ICON_NAMES)[number], typeof NONE>, LucideIcon> = {
  Search,
  MapPin,
  Hash,
  Clock,
}

/** The Properties tab: a live Autocomplete, the code for it, and a control per prop. */
export function AutocompletePlayground() {
  const [values, setValues] = useState(AUTOCOMPLETE_DEFAULTS)
  const set =
    <K extends keyof AutocompleteValues>(key: K) =>
    (value: AutocompleteValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'items',
      type: 'AutocompleteItemData[] | AutocompleteItemGroup[]',
      description: (
        <>
          The suggestions, flat or as <Code>{'{ value, items }'}</Code> groups. Typing filters them;
          nothing here limits what the field accepts.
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
      name: 'appearance',
      type: union(APPEARANCES),
      description:
        'Ghost is a quiet search field with no border until you go near it. Bare draws no field at all, for a line of text in a document. Neither is for a form.',
      control: (
        <ChoiceControl
          label="appearance"
          value={values.appearance}
          options={APPEARANCES}
          onChange={set('appearance')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'startIcon',
      type: 'LucideIcon | null',
      description: (
        <>
          The glyph before the text. Defaults to the magnifier; <Code>null</Code> draws none.
        </>
      ),
      control: (
        <ChoiceControl
          label="startIcon"
          value={values.startIcon}
          options={ICON_NAMES}
          onChange={set('startIcon')}
        />
      ),
    },
    {
      name: 'placeholder',
      type: 'string',
      description: `Shown in italic while the field is empty. Defaults to ${PLACEHOLDER}`,
      control: (
        <TextControl label="placeholder" value={values.placeholder} onChange={set('placeholder')} />
      ),
    },
    {
      name: 'emptyMessage',
      type: 'ReactNode',
      description: `Shown in place of the list when nothing matches. Defaults to ${EMPTY_MESSAGE}`,
      control: (
        <TextControl
          label="emptyMessage"
          value={values.emptyMessage}
          onChange={set('emptyMessage')}
        />
      ),
    },
    {
      name: 'mode',
      type: union(MODES),
      description:
        'Base UI’s. List filters the suggestions as you type. Inline leaves them unfiltered and writes the highlighted one into the field as you move. Both does both; none does neither.',
      control: (
        <ChoiceControl label="mode" value={values.mode} options={MODES} onChange={set('mode')} />
      ),
    },
    {
      name: 'openOnInputClick',
      type: 'boolean',
      description: 'Opens the list when the field is clicked. Off by default, and best left off.',
      control: (
        <ToggleControl
          label="openOnInputClick"
          checked={values.openOnInputClick}
          onChange={set('openOnInputClick')}
        />
      ),
    },
    {
      name: 'autoHighlight',
      type: "boolean | 'always'",
      description:
        'Highlights the first match as you type, so Enter picks it; always highlights it even before you type. Off by default, and best left off.',
      control: (
        <ToggleControl
          label="autoHighlight"
          checked={values.autoHighlight}
          onChange={set('autoHighlight')}
        />
      ),
    },
    {
      name: 'invalid',
      type: 'boolean',
      description:
        'Draws the field’s border in Feedback/Danger and sets aria-invalid. Bare draws nothing.',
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
      description: 'Names the field when no Field label does. Lands on the input.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="w-80">
          <Autocomplete
            // `mode` decides how Base UI filters, so a change starts afresh.
            key={`${values.items}-${values.mode}`}
            items={DATASETS[values.items]}
            size={values.size}
            appearance={values.appearance}
            startIcon={values.startIcon === NONE ? null : ICONS[values.startIcon]}
            placeholder={values.placeholder || undefined}
            emptyMessage={values.emptyMessage || undefined}
            mode={values.mode}
            openOnInputClick={values.openOnInputClick}
            autoHighlight={values.autoHighlight}
            invalid={values.invalid}
            disabled={values.disabled}
            aria-label={values.ariaLabel || undefined}
          />
        </div>
      }
      code={autocompleteCode(values)}
      rows={rows}
      nameWidth={150}
      typeWidth={200}
      note={
        <>
          <Code>recent</Code>, <Code>cities</Code>, <Code>people</Code> and <Code>grouped</Code> are
          the stories’ data. Not in the table: <Code>value</Code>, <Code>defaultValue</Code> and{' '}
          <Code>onValueChange</Code>, which are the typed text, not an item; a function child that
          draws one row as an <Code>Autocomplete.Item</Code>; and Base UI’s <Code>open</Code>,{' '}
          <Code>name</Code>, <Code>required</Code>, <Code>readOnly</Code>, <Code>filter</Code>,{' '}
          <Code>limit</Code>, <Code>submitOnItemClick</Code> and <Code>itemToStringValue</Code>,
          which pass through. <Code>className</Code> lands on the field.
        </>
      }
    />
  )
}
