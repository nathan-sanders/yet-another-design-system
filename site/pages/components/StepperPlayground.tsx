import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Stepper } from '../../../src/components/Stepper'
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
  FLOWS,
  INDICATORS,
  LAYOUTS,
  ORIENTATIONS,
  STEPPER_DEFAULTS,
  STEP_CHOICES,
  stepperCode,
  type StepperValues,
} from './stepperCode'

/**
 * What the playground's values draw. A click moves the step by writing it
 * back into the values, so the Select and the code follow it.
 */
export function StepperPreview({
  values,
  onStep,
}: {
  values: StepperValues
  onStep?: (step: number) => void
}) {
  return (
    <div className={values.orientation === 'horizontal' ? 'w-full max-w-160' : 'w-full max-w-80'}>
      <Stepper
        activeStep={Number(values.activeStep)}
        onStepClick={values.clickable ? onStep : undefined}
        orientation={values.orientation}
        layout={values.layout}
        indicator={values.indicator}
        compactControls={values.compactControls}
        aria-label={values.ariaLabel || undefined}
      >
        {FLOWS[values.flow].map((step) => (
          <Stepper.Step key={step.label} label={step.label} description={step.description} />
        ))}
      </Stepper>
    </div>
  )
}

/**
 * The Properties tab: a live Stepper, the code for it, and a control per
 * prop, then `Stepper.Step`'s own props, which each step sets for itself.
 */
export function StepperPlayground() {
  const [values, setValues] = useState(STEPPER_DEFAULTS)
  const set =
    <K extends keyof StepperValues>(key: K) =>
    (value: StepperValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const onStep = (step: number) =>
    setValues((current) => ({
      ...current,
      activeStep: String(step) as StepperValues['activeStep'],
    }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: (
        <>
          The <Code>Stepper.Step</Code> elements, as direct children: each step’s number is its
          position. Here, the checkout flow or the setup flow with descriptions.
        </>
      ),
      control: (
        <ChoiceControl
          label="children"
          value={values.flow}
          options={Object.keys(FLOWS) as (keyof typeof FLOWS)[]}
          onChange={set('flow')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'activeStep',
      type: 'number',
      description:
        'Required. The current step, counted from 0. Steps before it are complete and steps after it upcoming.',
      control: (
        <ChoiceControl
          label="activeStep"
          value={values.activeStep}
          options={STEP_CHOICES}
          onChange={set('activeStep')}
        />
      ),
    },
    {
      name: 'onStepClick',
      type: '(index: number) => void',
      description:
        'Makes every step a button and reports the one clicked. Moving there is your call, so a flow can refuse to skip ahead. Without it the steps are read-only.',
      control: (
        <ToggleControl label="onStepClick" checked={values.clickable} onChange={set('clickable')} />
      ),
    },
    {
      name: 'orientation',
      type: union(ORIENTATIONS),
      description:
        'Horizontal across the top of a flow, or vertical down its side. Only vertical shows descriptions in full and a step’s content. Defaults to horizontal.',
      control: (
        <ChoiceControl
          label="orientation"
          value={values.orientation}
          options={ORIENTATIONS}
          onChange={set('orientation')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'layout',
      type: union(LAYOUTS),
      description:
        'Separated gives each step its own bar; on-track threads the indicators onto one line. Defaults to separated.',
      control: (
        <ChoiceControl
          label="layout"
          value={values.layout}
          options={LAYOUTS}
          onChange={set('layout')}
        />
      ),
    },
    {
      name: 'indicator',
      type: union(INDICATORS),
      description:
        'The mark beside every step: auto (a check when done, a ring when current, a number ahead), number, or none. A step can override it. Defaults to auto.',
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
      name: 'compactControls',
      type: 'boolean',
      description: (
        <>
          Previous and Next buttons under a collapsed stepper, when <Code>onStepClick</Code> is set.
          Turn them off when the page has its own Back and Continue. Defaults to true.
        </>
      ),
      control: (
        <ToggleControl
          label="compactControls"
          checked={values.compactControls}
          onChange={set('compactControls')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description: 'Names the list. Defaults to “Progress”.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={<StepperPreview values={values} onStep={onStep} />}
      code={stepperCode(values)}
      rows={rows}
      nameWidth={152}
      typeWidth={200}
      note={
        <>
          A horizontal, separated stepper collapses on its own below 112px a step. Every other{' '}
          <Code>{'<div>'}</Code> attribute passes through, including <Code>className</Code> and{' '}
          <Code>ref</Code>. <Code>Stepper.Step</Code>’s props are below.
        </>
      }
    />
  )
}
