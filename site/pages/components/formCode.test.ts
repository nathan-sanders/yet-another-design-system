import { describe, expect, it } from 'vitest'

import { FORM_DEFAULTS, formCode } from './formCode'

describe('formCode', () => {
  it('writes the name and the submit handler, and leaves every default out', () => {
    const code = formCode(FORM_DEFAULTS)
    expect(code.startsWith('<Form aria-label="Sign up" onFormSubmit={save}>\n')).toBe(true)
    expect(code).toContain('\n  <Field name="name" label="Full name">\n')
    expect(code).toContain('\n  <Form.Actions>\n')
    expect(code.endsWith('\n</Form>')).toBe(true)
  })

  it('holds server errors in state, and writes the props a caller changed in table order', () => {
    const code = formCode({
      ...FORM_DEFAULTS,
      validationMode: 'onBlur',
      emailError: 'That email is already registered',
    })
    expect(code).toContain(`const [errors, setErrors] = useState<FormErrors>({
  email: "That email is already registered",
})

<Form
  validationMode="onBlur"
  errors={errors}
  aria-label="Sign up"
  onFormSubmit={save}
>
  <Field name="name"`)
  })

  it('drops the name when it is cleared', () => {
    expect(formCode({ ...FORM_DEFAULTS, ariaLabel: '' })).toMatch(/^<Form onFormSubmit={save}>\n/)
  })
})
