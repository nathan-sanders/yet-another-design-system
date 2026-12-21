import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Stepper playground's state and the code it writes, as plain data so
 * `stepperCode.test.ts` can check it without a browser.
 */

/** The stories' two flows: five checkout steps, and five setup steps with descriptions. */
export const CHECKOUT = [
  { label: 'Cart' },
  { label: 'Shipping' },
  { label: 'Payment' },
  { label: 'Review' },
  { label: 'Confirm' },
]

export const SETUP = [
  { label: 'Create workspace', description: 'Name and configure your workspace' },
  { label: 'Invite team members', description: 'Add collaborators by email' },
  { label: 'Set up integrations', description: 'Connect Slack, GitHub, Jira' },
  { label: 'Import data', description: 'Bring in existing projects' },
  { label: 'Launch', description: 'Go live with your team' },
]

export interface Step {
  label: string
  description?: string
}

export const FLOWS: Record<'checkout' | 'setup', readonly Step[]> = {
  checkout: CHECKOUT,
  setup: SETUP,
}

export const ORIENTATIONS = ['horizontal', 'vertical'] as const
export const LAYOUTS = ['separated', 'on-track'] as const
export const INDICATORS = ['auto', 'number', 'none'] as const
export const STEP_CHOICES = ['0', '1', '2', '3', '4'] as const

export const DEFAULT_LABEL = 'Progress'

export interface StepperValues {
  /** Which flow the children are. */
  flow: keyof typeof FLOWS
  /** As the Select holds it; the code writes it as a number. */
  activeStep: (typeof STEP_CHOICES)[number]
  /** Whether `onStepClick` is passed, which is what makes the steps buttons. */
  clickable: boolean
  orientation: (typeof ORIENTATIONS)[number]
  layout: (typeof LAYOUTS)[number]
  indicator: (typeof INDICATORS)[number]
  compactControls: boolean
  ariaLabel: string
}

export const STEPPER_DEFAULTS: StepperValues = {
  flow: 'checkout',
  activeStep: '2',
  clickable: true,
  orientation: 'horizontal',
  layout: 'separated',
  indicator: 'auto',
  compactControls: true,
  ariaLabel: DEFAULT_LABEL,
}

const indent = (code: string) =>
  code
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n')

/** One step, as a caller writes it. */
export const stepCode = (step: Step) =>
  jsxElement('Stepper.Step', [
    stringAttribute('label', step.label),
    step.description && stringAttribute('description', step.description),
  ])

/**
 * The code for what the preview shows. A clickable stepper holds its step in
 * state, so the code starts with the `useState` that `onStepClick` writes to;
 * a read-only one takes the number as it is. `activeStep` is always written,
 * since it is required; the rest only when they differ from the default.
 */
export function stepperCode(values: StepperValues) {
  const tag = jsxElement('Stepper', [
    values.clickable ? 'activeStep={step}' : `activeStep={${values.activeStep}}`,
    values.clickable && 'onStepClick={setStep}',
    values.orientation !== STEPPER_DEFAULTS.orientation && `orientation="${values.orientation}"`,
    values.layout !== STEPPER_DEFAULTS.layout && `layout="${values.layout}"`,
    values.indicator !== STEPPER_DEFAULTS.indicator && `indicator="${values.indicator}"`,
    !values.compactControls && 'compactControls={false}',
    values.ariaLabel &&
      values.ariaLabel !== DEFAULT_LABEL &&
      stringAttribute('aria-label', values.ariaLabel),
  ])
  const open = tag.endsWith('\n/>') ? `${tag.slice(0, -3)}\n>` : `${tag.slice(0, -3)}>`
  const steps = FLOWS[values.flow].map((step) => indent(stepCode(step))).join('\n')
  const element = `${open}\n${steps}\n</Stepper>`
  return values.clickable
    ? `const [step, setStep] = useState(${values.activeStep})\n\n${element}`
    : element
}
