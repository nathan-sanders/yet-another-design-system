import { useState } from 'react'
import { Rocket } from 'lucide-react'

import { Banner } from '../../../src/components/Banner'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { capitalize } from '../../docs/Playground'
import { TwoColumns } from '../../docs/TwoColumns'
import { BannerPlayground } from './BannerPlayground'
import { TYPES } from './bannerCode'

/** The four types with the copy the stories give them. */
const NOTICES = [
  {
    type: 'info',
    title: 'New feature available',
    body: 'Try the new dashboard layout in Settings.',
  },
  {
    type: 'success',
    title: 'Deployment complete',
    body: 'Version 3.2.0 is now live in production.',
  },
  {
    type: 'warning',
    title: 'Scheduled maintenance tonight',
    body: 'The system will be briefly unavailable from 2:00–3:00 AM.',
  },
  { type: 'danger', title: 'Payment failed', body: 'We could not process your last payment.' },
] as const

const heroCode = NOTICES.map(({ type, title, body }) =>
  type === 'info'
    ? `<Banner title="${title}">\n  ${body}\n</Banner>`
    : `<Banner type="${type}" title="${title}">\n  ${body}\n</Banner>`,
).join('\n')

const actionsCode = `<Banner
  type="warning"
  title="Your trial expires in 3 days"
  action={<Button appearance="overlay" size="small">Upgrade</Button>}
>
  Upgrade now to keep access to all features.
</Banner>
<Banner type="success" title="Deployment complete" icon={Rocket}>
  Version 3.2.0 is now live in production.
</Banner>`

const dismissCode = `const [open, setOpen] = useState(true)

{open && (
  <Banner
    type="success"
    title="Deployment complete"
    onDismiss={() => setOpen(false)}
  >
    Version 3.2.0 is now live in production.
  </Banner>
)}`

const floatingCode = `<Banner title="Inline">
  The default — the banner sits in the flow of the page.
</Banner>
<Banner title="Floating" floating>
  Raised on the medium drop shadow, so it reads as an overlay.
</Banner>`

/** The Dismissable story's shape: the banner leaves, and the caller brings it back. */
function DismissDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="flex w-full max-w-100 justify-center">
      {open ? (
        <Banner type="success" title="Deployment complete" onDismiss={() => setOpen(false)}>
          Version 3.2.0 is now live in production.
        </Banner>
      ) : (
        <Button appearance="secondary" size="small" onClick={() => setOpen(true)}>
          Bring it back
        </Button>
      )}
    </div>
  )
}

const CONTRAST: ContrastPair[] = [
  ...TYPES.map((type) => ({
    part: capitalize(type),
    foreground: `feedback-${type}-foreground`,
    background: `feedback-${type}-background`,
    against: 'Title, description and glyph on the background.',
  })),
  {
    part: 'Overlay button',
    foreground: 'action-overlay-foreground',
    background: 'action-overlay-background',
    against:
      'Action label and dismiss glyph on the button’s translucent wash, laid over the canvas.',
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'focus-focus-inner-border',
    against: 'Outer ring on the 2px gap inside it, which goes everywhere the ring does.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-banner--all-types"
          code={heroCode}
          description="The four types. Info and success announce politely; warning and danger interrupt."
          preview={
            <div className="flex w-full max-w-100 flex-col gap-3">
              {NOTICES.map(({ type, title, body }) => (
                <Banner key={type} type={type} title={title}>
                  {body}
                </Banner>
              ))}
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Banner" registry="banner">
          Banner is a persistent message about the page or section it sits in, left there while the
          message is true. To confirm something that has already happened and then let it go, use
          Toast: a banner stays, a toast interrupts and leaves.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-actions"
              title="Banner — Action and icon"
              subtitle="Something to do about it, and a glyph of its own"
            >
              <ExampleCard
                storybook="components-banner--with-action"
                code={actionsCode}
                description={
                  <>
                    <Code>action</Code> takes any node; a small overlay Button works on all four
                    backgrounds. <Code>icon</Code> replaces the type’s glyph when the four say the
                    wrong thing.
                  </>
                }
                preview={
                  <div className="flex w-full max-w-100 flex-col gap-3">
                    <Banner
                      type="warning"
                      title="Your trial expires in 3 days"
                      action={
                        <Button appearance="overlay" size="small">
                          Upgrade
                        </Button>
                      }
                    >
                      Upgrade now to keep access to all features.
                    </Banner>
                    <Banner type="success" title="Deployment complete" icon={Rocket}>
                      Version 3.2.0 is now live in production.
                    </Banner>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-dismiss"
              title="Banner — Dismissable"
              subtitle="The caller owns whether it is on screen"
            >
              <ExampleCard
                storybook="components-banner--dismissable"
                code={dismissCode}
                description={
                  <>
                    Passing <Code>onDismiss</Code> draws the close button. The banner never hides
                    itself, so keep whether it is open in your own state.
                  </>
                }
                preview={<DismissDemo />}
              />
            </Example>
            <Example
              id="example-floating"
              title="Banner — Floating"
              subtitle="Raised above the page"
            >
              <ExampleCard
                storybook="components-banner--floating"
                code={floatingCode}
                description="Floating adds the medium drop shadow, for a banner that reads as an overlay rather than as part of the page."
                preview={
                  <div className="flex w-full max-w-100 flex-col gap-6">
                    <Banner title="Inline">
                      The default — the banner sits in the flow of the page.
                    </Banner>
                    <Banner title="Floating" floating>
                      Raised on the medium drop shadow, so it reads as an overlay.
                    </Banner>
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
            rows={[
              [
                'Icon',
                <>
                  The type’s 16px glyph, centered on the title’s line. <Code>icon</Code> replaces
                  it.
                </>,
              ],
              ['Title', 'The semibold first line. Required.'],
              ['Description', 'Regular weight, under the title, from children.'],
              ['Action', 'Any node, usually a small overlay Button.'],
              [
                'Dismiss',
                <>
                  An icon-only overlay Button, drawn when <Code>onDismiss</Code> is passed.
                </>,
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Banner/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for a message about the page or the section it sits in, and leave it there while the message is true.',
            },
            {
              kind: 'do',
              text: 'Let the type set the tone. Info and success announce politely; warning and danger interrupt what is being read.',
            },
            {
              kind: 'do',
              text: 'Pass onDismiss only when the caller really owns the dismissal. The banner never hides itself.',
            },
            {
              kind: 'dont',
              text: 'Do not use a banner to confirm something that has already finished. That is a Toast.',
            },
            {
              kind: 'dont',
              text: 'Do not stack banners. Two competing messages at the top of a page means neither one gets read.',
            },
            {
              kind: 'dont',
              text: 'Do not spend danger on something that is merely important. Keep it for what is actually wrong.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The banner itself takes no focus. Its action and dismiss buttons are native buttons, so
            the browser handles every key.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Tab', 'Moves to the action, then to the dismiss button.'],
              ['Enter or Space', 'Activates the focused button.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>The type decides whether a banner waits its turn or interrupts.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Info, success',
                <>
                  <Code>role="status"</Code>, a polite live region that waits for a pause.
                </>,
              ],
              [
                'Warning, danger',
                <>
                  <Code>role="alert"</Code>, which interrupts what is being read.
                </>,
              ],
              [
                'Override',
                <>
                  A <Code>role</Code> you pass wins, for a banner rendered into a region that
                  already announces itself.
                </>,
              ],
              ['Icon', 'Hidden from assistive technology. The title carries the meaning.'],
              [
                'Dismiss',
                <>
                  Named by <Code>dismissLabel</Code>, “Dismiss” by default.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes. Text needs 4.5:1 and the focus ring 3:1
            (WCAG 2.2 AA, 1.4.3 and 1.4.11).
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Banner's Overview, Properties and Accessibility, on the Button and Radial template. */
export function BannerPage() {
  return (
    <ComponentPage
      title="Banner"
      source="src/components/Banner"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <BannerPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
