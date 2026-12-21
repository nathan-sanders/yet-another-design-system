import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { OTPInput } from '../../../src/components/OTPInput'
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
  LENGTHS,
  OTP_INPUT_DEFAULTS,
  SIZES,
  VALIDATION_TYPES,
  otpInputCode,
  type OTPInputValues,
} from './otpInputCode'

/**
 * The Properties tab: a live OTPInput, the code for it, and a table of the
 * props a reader sets, each with a control.
 */
export function OTPInputPlayground() {
  const [values, setValues] = useState(OTP_INPUT_DEFAULTS)
  const set =
    <K extends keyof OTPInputValues>(key: K) =>
    (value: OTPInputValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'length',
      type: 'number',
      description:
        'Required. How many characters, and so how many boxes. The field knows the code is complete when they are all filled.',
      control: (
        <ChoiceControl
          label="length"
          value={values.length}
          options={LENGTHS}
          onChange={set('length')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'The name, when no Field labels the row. It reaches the first box through a hidden element, since Base UI ignores aria-label there.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'size',
      type: union(SIZES),
      description: 'Square boxes at Input’s heights: 24, 32 or 40px. Defaults to default.',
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
      name: 'validationType',
      type: union(VALIDATION_TYPES),
      description:
        'Which characters a box takes; anything else is dropped as it is typed or pasted. Defaults to numeric, which also brings up a number pad on a phone.',
      control: (
        <ChoiceControl
          label="validationType"
          value={values.validationType}
          options={VALIDATION_TYPES}
          onChange={set('validationType')}
        />
      ),
    },
    {
      name: 'mask',
      type: 'boolean',
      description: 'Hides each character as it is entered, as a password field does.',
      control: <ToggleControl label="mask" checked={values.mask} onChange={set('mask')} />,
    },
    {
      name: 'invalid',
      type: 'boolean',
      description: (
        <>
          Turns every box’s border red and sets <Code>aria-invalid</Code> on it, for a row standing
          on its own. Inside a Field, set the Field’s <Code>invalid</Code> or <Code>error</Code>{' '}
          instead.
        </>
      ),
      control: <ToggleControl label="invalid" checked={values.invalid} onChange={set('invalid')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: 'Fades every box to 40% and takes the row out of the tab order.',
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <OTPInput
          // A new length or character set starts a fresh code.
          key={`${values.length}-${values.validationType}`}
          length={Number(values.length)}
          aria-label={values.ariaLabel || undefined}
          size={values.size}
          validationType={values.validationType}
          mask={values.mask}
          invalid={values.invalid}
          disabled={values.disabled}
        />
      }
      code={otpInputCode(values)}
      rows={rows}
      nameWidth={144}
      note={
        <>
          Base UI’s other Root props pass through, including <Code>value</Code>,{' '}
          <Code>defaultValue</Code>, <Code>onValueChange</Code>, <Code>onValueComplete</Code>,{' '}
          <Code>autoSubmit</Code>, <Code>name</Code>, <Code>required</Code>, <Code>readOnly</Code>{' '}
          (which has no look of its own yet) and <Code>normalizeValue</Code>. <Code>className</Code>{' '}
          goes on the row. The raw parts are under Parts on the Overview.
        </>
      }
    />
  )
}
