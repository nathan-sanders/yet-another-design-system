import { useState, type ComponentProps } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Input } from '../../../src/components/Input'
import { Stepper } from '../../../src/components/Stepper'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { StepperPlayground, StepperPreview } from './StepperPlayground'
import { STEPPER_DEFAULTS, stepperCode, type StepperValues } from './stepperCode'

const CHECKOUT = ['Cart', 'Shipping', 'Payment', 'Review', 'Confirm']

const layoutsCode = `const [step, setStep] = useState(2)

<Stepper activeStep={step} onStepClick={setStep} layout="on-track">
  <Stepper.Step label="Cart" />
  {/* Shipping, Payment, Review and Confirm, the same way. */}
</Stepper>
<Stepper activeStep={step} onStepClick={setStep} orientation="vertical">
  {/* The same five steps. */}
</Stepper>
<Stepper
  activeStep={step}
  onStepClick={setStep}
  orientation="vertical"
  layout="on-track"
>
  {/* The same five steps. */}
</Stepper>`

const statusCode = `<Stepper activeStep={3} orientation="vertical">
  <Stepper.Step label="Email verified" description="you@example.com" status="success" />
  <Stepper.Step label="Phone verified" description="+1 (555) 012-3456" status="success" />
  <Stepper.Step
    label="Identity document"
    description="Passport upload failed"
    status="error"
  />
  <Stepper.Step label="Address verification" description="Pending review" />
  <Stepper.Step label="Background check" description="Starts after review" />
</Stepper>`

const contentCode = `const [step, setStep] = useState(0)

<Stepper activeStep={step} orientation="vertical" indicator="number" onStepClick={setStep}>
  <Stepper.Step label="Project details" description="Name it and point us at the source">
    {step === 0 && (
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Field label="Project name" className="flex-1">
            <Input placeholder="My project" />
          </Field>
          <Field label="Repository URL" className="flex-1">
            <Input placeholder="https://github.com/…" />
          </Field>
        </div>
        <div>
          <Button onClick={() => setStep(1)}>Continue</Button>
        </div>
      </div>
    )}
  </Stepper.Step>
  {/* Review the build and Deploy, each with its own Continue. */}
  <Stepper.Step label="Live" />
</Stepper>`

const compactCode = `const [step, setStep] = useState(1)

{/* In a 320px column: four steps need 460px. */}
<Stepper activeStep={step} onStepClick={setStep}>
  <Stepper.Step label="Cart" />
  <Stepper.Step label="Shipping" />
  <Stepper.Step label="Delivery" />
  <Stepper.Step label="Payment" />
</Stepper>`

/** A stepper that moves when you click it, starting where it is told. */
function Checkout({
  start,
  steps = CHECKOUT,
  ...props
}: Omit<ComponentProps<typeof Stepper>, 'activeStep' | 'onStepClick' | 'children'> & {
  start: number
  steps?: string[]
}) {
  const [step, setStep] = useState(start)
  return (
    <Stepper {...props} activeStep={step} onStepClick={setStep}>
      {steps.map((label) => (
        <Stepper.Step key={label} label={label} />
      ))}
    </Stepper>
  )
}

/** The hero: the playground's defaults, clickable. */
function HeroStepper() {
  const [values, setValues] = useState(STEPPER_DEFAULTS)
  return (
    <StepperPreview
      values={values}
      onStep={(step) =>
        setValues((current) => ({
          ...current,
          activeStep: String(step) as StepperValues['activeStep'],
        }))
      }
    />
  )
}

/** The CustomContent story: fields on the current step, and a Continue under them. */
function ContentDemo() {
  const [step, setStep] = useState(0)
  const flow = [
    { label: 'Project details', description: 'Name it and point us at the source' },
    { label: 'Review the build', description: 'What we detected from your default branch' },
    { label: 'Deploy', description: 'Ships to production' },
    { label: 'Live' },
  ]
  return (
    <div className="w-full max-w-160">
      <Stepper activeStep={step} orientation="vertical" indicator="number" onStepClick={setStep}>
        {flow.map((item, index) => (
          <Stepper.Step key={item.label} {...item}>
            {step === index && index < flow.length - 1 && (
              <div className="flex flex-col gap-3">
                {index === 0 && (
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Field label="Project name" className="flex-1">
                      <Input placeholder="My project" />
                    </Field>
                    <Field label="Repository URL" className="flex-1">
                      <Input placeholder="https://github.com/…" />
                    </Field>
                  </div>
                )}
                <div>
                  <Button onClick={() => setStep(index + 1)}>Continue</Button>
                </div>
              </div>
            )}
          </Stepper.Step>
        ))}
      </Stepper>
    </div>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-stepper--playground"
          code={stepperCode(STEPPER_DEFAULTS)}
          description="A five-step checkout on its third step. Click any step to move there: steps before it are complete and steps after it upcoming."
          preview={<HeroStepper />}
        />,
        <ComponentUsage key="usage" name="Stepper" registry="stepper">
          Stepper shows where someone is in a sequence of steps: which are done, which one is
          current and what is still ahead. Use it for a flow of three to seven steps, such as a
          checkout or a setup. For fewer steps, a heading or a ProgressBar says it more simply. For
          moving between unrelated pages, use Nav.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-layouts"
              title="Stepper — Layouts"
              subtitle="On a track, and vertical"
            >
              <ExampleCard
                storybook="components-stepper--layouts"
                code={layoutsCode}
                description={
                  <>
                    <Code>layout="on-track"</Code> threads the indicators onto one line, where the
                    default gives each step its own bar. Vertical runs down the side of a flow, with
                    room for descriptions and content.
                  </>
                }
                preview={
                  <div className="flex w-full max-w-160 flex-col gap-12">
                    <Checkout start={2} layout="on-track" />
                    <div className="grid gap-8 sm:grid-cols-2">
                      <Checkout start={2} orientation="vertical" />
                      <Checkout start={2} orientation="vertical" layout="on-track" />
                    </div>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-status"
              title="Stepper — Status"
              subtitle="Success, warning and error on the indicator"
            >
              <ExampleCard
                storybook="components-stepper--status"
                code={statusCode}
                description={
                  <>
                    <Code>status</Code> swaps a step’s indicator for a status glyph and adds the
                    word to its name. The track still shows how far along the flow is. With no{' '}
                    <Code>onStepClick</Code>, the steps are read-only.
                  </>
                }
                preview={
                  <div className="w-80">
                    <Stepper activeStep={3} orientation="vertical">
                      <Stepper.Step
                        label="Email verified"
                        description="you@example.com"
                        status="success"
                      />
                      <Stepper.Step
                        label="Phone verified"
                        description="+1 (555) 012-3456"
                        status="success"
                      />
                      <Stepper.Step
                        label="Identity document"
                        description="Passport upload failed"
                        status="error"
                      />
                      <Stepper.Step label="Address verification" description="Pending review" />
                      <Stepper.Step label="Background check" description="Starts after review" />
                    </Stepper>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-content"
              title="Stepper — Content"
              subtitle="A step’s own fields, on the current step only"
            >
              <ExampleCard
                storybook="components-stepper--custom-content"
                code={contentCode}
                description={
                  <>
                    A vertical step’s <Code>children</Code> sit under its label, lined up with it.
                    Render them for the current step only and the flow opens one step at a time. The
                    content is not part of the step’s button.
                  </>
                }
                preview={<ContentDemo />}
              />
            </Example>
            <Example
              id="example-compact"
              title="Stepper — Compact"
              subtitle="Below 112px a step, it collapses"
            >
              <ExampleCard
                storybook="components-stepper--compact"
                code={compactCode}
                description="A horizontal, separated stepper with less than 112px a step becomes a segmented track, with the current step and Previous and Next under it. It is a container query on the stepper’s own width, so nothing is measured."
                preview={
                  <div className="w-80">
                    <Checkout start={1} steps={['Cart', 'Shipping', 'Delivery', 'Payment']} />
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            first={140}
            rows={[
              [
                'Stepper',
                <>
                  The root: an ordered list of steps. <Code>activeStep</Code> decides which are
                  complete, current and upcoming.
                </>,
              ],
              [
                'Stepper.Step',
                'One step. Its number is its position among the Stepper’s direct children.',
              ],
              [
                'Track',
                'A 4px bar per step when separated, or one line through every indicator when on track. It fills as the flow moves.',
              ],
              [
                'Indicator',
                'A check when done, a ring when current and a number ahead; or a number throughout, an icon of your own, a status glyph, or nothing.',
              ],
              [
                'Label',
                'The step’s name. Semibold on the current step, and lighter on the steps ahead.',
              ],
              ['Description', 'An optional second line under the label.'],
              ['Content', 'Anything under a vertical step’s label: fields, a summary, a banner.'],
              [
                'Compact summary',
                'The current step’s name and “Step 3 of 5”, with Previous and Next, when a horizontal stepper collapses.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Stepper/CLAUDE.md and the Figma Docs page,
        // with the record's notes on how each rule reads in code.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Keep step labels short: "Payment," not "Enter your payment information."',
            },
            {
              kind: 'do',
              text: 'Use the vertical orientation when steps carry descriptions or content of their own.',
            },
            {
              kind: 'do',
              text: 'Show a step’s content on the current step only, so the flow opens one step at a time.',
            },
            {
              kind: 'do',
              text: 'Below 112px a step, use Compact rather than squeezing the labels: a segmented track with the current step named under it. (In code it collapses on its own.)',
            },
            {
              kind: 'do',
              text: (
                <>
                  Set a step’s Indicator to Success, Warning or Error to report a status. The track
                  still shows progress. (In code, <Code>status</Code>.)
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Let people click back to a completed step when they may need to change an answer.
                  (In code, <Code>onStepClick</Code>.)
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Use a stepper for fewer than 3 steps. A heading or a Progress Bar says it more simply.',
            },
            {
              kind: 'dont',
              text: 'Use more than 7 steps. Group related steps or split the flow.',
            },
            {
              kind: 'dont',
              text: 'Use it as navigation between unrelated pages. It is an ordered list of one flow, not a nav landmark.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

/** The Properties tab: the playground, then the props each `Stepper.Step` takes. */
function Properties() {
  return (
    <div className="flex flex-col gap-8">
      <StepperPlayground />
      <DocSection id="step-props" title="Stepper.Step">
        <Text>
          Each step sets its own. A step has to be a direct child of Stepper: a fragment or a
          wrapper hides it, and it throws.
        </Text>
        <TwoColumns
          label="Stepper.Step props"
          head={['Property', 'Description']}
          first={140}
          rows={[
            [
              'label',
              <>
                <Code>ReactNode</Code>. Required. The step’s name, and its button’s name when the
                stepper is clickable.
              </>,
            ],
            [
              'description',
              <>
                <Code>ReactNode</Code>. A second line under the label, read as the button’s
                description. Truncated when horizontal.
              </>,
            ],
            [
              'indicator',
              <>
                <Code>'auto' | 'number' | 'none'</Code>. Overrides the stepper’s{' '}
                <Code>indicator</Code> for this step.
              </>,
            ],
            [
              'icon',
              <>
                <Code>LucideIcon</Code>. Draws this icon as the indicator, darker once the step is
                reached. Pass the component itself: <Code>icon={'{Truck}'}</Code>.
              </>,
            ],
            [
              'status',
              <>
                <Code>'success' | 'warning' | 'error'</Code>. Swaps the indicator for a status glyph
                in its Feedback color, and adds “completed”, “warning” or “error” to the step’s
                name. Not drawn when the indicator is none.
              </>,
            ],
            [
              'children',
              <>
                <Code>ReactNode</Code>. Content under the label. Vertical only: a horizontal step
                ignores it.
              </>,
            ],
          ]}
        />
        <Text>
          Every other <Code>{'<li>'}</Code> attribute passes through, including{' '}
          <Code>className</Code>.
        </Text>
      </DocSection>
    </div>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Only a clickable stepper takes focus. Without <Code>onStepClick</Code> the steps are
            plain list items and nothing is in the tab order.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves to each step in order. Each is a native button, so every step is its own stop.',
              ],
              [
                'Enter or Space',
                <>
                  Asks to move to the focused step, through <Code>onStepClick</Code>.
                </>,
              ],
              [
                'Compact',
                'While collapsed the steps leave the tab order, and the Previous and Next buttons move instead. Each is disabled at its end of the flow.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            An ordered list of one flow, not a navigation landmark. There is no Base UI primitive
            underneath.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={140}
            rows={[
              [
                'List',
                <>
                  An <Code>{'<ol>'}</Code> named by <Code>aria-label</Code>, “Progress” by default.
                </>,
              ],
              [
                'Current step',
                <>
                  <Code>aria-current="step"</Code> on its list item.
                </>,
              ],
              [
                'Step name',
                'The label, then a status word where there is one: “Cart, completed”, “Identity document, error”.',
              ],
              [
                'Description',
                <>
                  On a clickable step, the button’s description through{' '}
                  <Code>aria-describedby</Code>.
                </>,
              ],
              [
                'Compact',
                'Every step keeps its name in the list. The visible summary is hidden, since the list already says it.',
              ],
              ['Indicators and track', 'Hidden from assistive technology.'],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens each part paints with, in both themes, at this page’s
            neutral ramp and primary theme. Text needs 4.5:1, and the fill, status glyphs and focus
            ring 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11).
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Label',
                foreground: 'content-primary',
                background: 'surface-canvas',
                against: 'A complete or current step’s label, on Canvas.',
              },
              {
                part: 'Upcoming label',
                foreground: 'content-subtle',
                background: 'surface-canvas',
                against: 'An upcoming step’s label, and every description, on Canvas.',
              },
              {
                part: 'Number',
                foreground: 'content-inverse',
                background: 'content-primary',
                against: 'A reached step’s number in its filled badge.',
              },
              {
                part: 'Upcoming number',
                foreground: 'content-primary',
                background: 'surface-border',
                against: 'An upcoming step’s number in its gray badge.',
              },
              {
                part: 'Upcoming number, hovered',
                foreground: 'content-primary',
                background: 'action-secondary-border',
                against: 'The same number when the badge steps up under the hover wash.',
              },
              {
                part: 'Hover',
                foreground: 'content-primary',
                background: 'action-ghost-background-hover',
                against: 'The label on the hover wash, laid over Canvas.',
              },
              {
                part: 'Fill',
                foreground: 'content-primary',
                background: 'surface-border',
                against: 'The filled track against the empty track it runs along.',
                minimum: 3,
              },
              {
                part: 'Success',
                foreground: 'feedback-success-highlight',
                background: 'surface-canvas',
                against: 'The success glyph, on Canvas.',
                minimum: 3,
              },
              {
                part: 'Warning',
                foreground: 'feedback-warning-highlight',
                background: 'surface-canvas',
                against: 'The warning glyph, on Canvas.',
                minimum: 3,
              },
              {
                part: 'Error',
                foreground: 'feedback-danger-highlight',
                background: 'surface-canvas',
                against: 'The error glyph, on Canvas.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-canvas',
                against: 'The outer ring on Canvas.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Components / Stepper`: Overview, Properties and Accessibility, from the record and the stories. */
export function StepperPage() {
  return (
    <ComponentPage
      title="Stepper"
      source="src/components/Stepper"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <Properties /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
