import { describe, expect, it } from 'vitest'

import { STEPPER_DEFAULTS, stepperCode } from './stepperCode'

describe('stepperCode', () => {
  it('holds the step in state when clickable, and leaves every default out', () => {
    expect(stepperCode(STEPPER_DEFAULTS)).toBe(`const [step, setStep] = useState(2)

<Stepper activeStep={step} onStepClick={setStep}>
  <Stepper.Step label="Cart" />
  <Stepper.Step label="Shipping" />
  <Stepper.Step label="Payment" />
  <Stepper.Step label="Review" />
  <Stepper.Step label="Confirm" />
</Stepper>`)
  })

  it('writes a read-only stepper with its step as a number', () => {
    expect(
      stepperCode({
        ...STEPPER_DEFAULTS,
        clickable: false,
        activeStep: '0',
        orientation: 'vertical',
        layout: 'on-track',
        indicator: 'number',
        flow: 'setup',
      }),
    ).toBe(`<Stepper
  activeStep={0}
  orientation="vertical"
  layout="on-track"
  indicator="number"
>
  <Stepper.Step
    label="Create workspace"
    description="Name and configure your workspace"
  />
  <Stepper.Step
    label="Invite team members"
    description="Add collaborators by email"
  />
  <Stepper.Step
    label="Set up integrations"
    description="Connect Slack, GitHub, Jira"
  />
  <Stepper.Step
    label="Import data"
    description="Bring in existing projects"
  />
  <Stepper.Step label="Launch" description="Go live with your team" />
</Stepper>`)
  })

  it('writes compactControls and a renamed list, and leaves out an empty name', () => {
    expect(
      stepperCode({ ...STEPPER_DEFAULTS, compactControls: false, ariaLabel: 'Checkout' }),
    ).toContain(
      `<Stepper
  activeStep={step}
  onStepClick={setStep}
  compactControls={false}
  aria-label="Checkout"
>`,
    )
    expect(stepperCode({ ...STEPPER_DEFAULTS, ariaLabel: '' })).toContain(
      '<Stepper activeStep={step} onStepClick={setStep}>',
    )
  })
})
