import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { OTPInput } from '../../../src/components/OTPInput'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { OTPInputPlayground } from './OTPInputPlayground'

const heroCode = `<Field label="Verification code" description="We sent it to your email">
  <OTPInput length={6} />
</Field>`

const sizesCode = `<OTPInput length={6} size="small" aria-label="Verification code" />
<OTPInput length={6} aria-label="Verification code" />
<OTPInput length={6} size="large" aria-label="Verification code" />`

const statesCode = `<Field label="Partly filled" description="Filled slots take a stronger border">
  <OTPInput length={6} defaultValue="417" />
</Field>
<Field label="Invalid" description="Sub label" error="That code has expired">
  <OTPInput length={6} defaultValue="417293" />
</Field>
<Field label="Disabled" description="Sub label" disabled>
  <OTPInput length={6} defaultValue="417293" />
</Field>`

const maskedCode = `<Field label="Recovery code" description="Hidden while you type">
  <OTPInput length={6} mask defaultValue="4172" />
</Field>`

/** The tokens each slot paints with (`OTPInput.tsx`'s `slot` recipe). */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Character',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'A typed character on the slot’s fill. It stays this color when invalid.',
  },
  {
    part: 'Border on Canvas',
    foreground: 'input-border',
    background: 'surface-canvas',
    against: 'An empty slot’s edge, which identifies it, on the page.',
    minimum: 3,
  },
  {
    part: 'Border on a card',
    foreground: 'input-border',
    background: 'surface-background-primary',
    against: 'The same edge on Background Primary.',
    minimum: 3,
  },
  {
    part: 'Filled border',
    foreground: 'input-border-hover',
    background: 'surface-canvas',
    against: 'A filled or hovered slot’s edge on the page.',
    minimum: 3,
  },
  {
    part: 'Invalid border',
    foreground: 'feedback-danger-highlight',
    background: 'surface-canvas',
    against: 'The invalid edge on the page.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-canvas',
    against: 'The outer ring around the focused slot, on the page.',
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
          storybook="components-otpinput--playground"
          code={heroCode}
          description="A six-digit code in a Field, which names the row and says where the code went."
          preview={
            <Field label="Verification code" description="We sent it to your email">
              <OTPInput length={6} />
            </Field>
          }
        />,
        <ComponentUsage key="usage" name="OTPInput" registry="otp-input">
          OTPInput is a row of single-character boxes for a short code somebody was just sent: a
          two-factor sign-in, an email verification, a device pairing code. Typing moves from box to
          box, and a pasted code fills them all at once. For anything typed from memory, such as a
          password or an account number, use Input.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, variations and states.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-sizes"
              title="OTPInput — Sizes"
              subtitle="Small, default and large"
            >
              <ExampleCard
                storybook="components-otpinput--standalone"
                code={sizesCode}
                description={
                  <>
                    Square boxes at Input’s heights, 24, 32 and 40px, so a row lines up with a field
                    beside it. Standing alone, each takes an <Code>aria-label</Code>.
                  </>
                }
                preview={
                  <div className="flex flex-col items-start gap-6">
                    <OTPInput length={6} size="small" aria-label="Verification code" />
                    <OTPInput length={6} aria-label="Verification code" />
                    <OTPInput length={6} size="large" aria-label="Verification code" />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-states"
              title="OTPInput — States"
              subtitle="Partly filled, invalid and disabled"
            >
              <ExampleCard
                storybook="components-otpinput--states"
                code={statesCode}
                description="A filled box takes a stronger border. Validity and disabled are set on the Field and reach every box; only the border turns red, never the characters."
                preview={
                  <div className="flex flex-col gap-6">
                    <Field label="Partly filled" description="Filled slots take a stronger border">
                      <OTPInput length={6} defaultValue="417" />
                    </Field>
                    <Field label="Invalid" description="Sub label" error="That code has expired">
                      <OTPInput length={6} defaultValue="417293" />
                    </Field>
                    <Field label="Disabled" description="Sub label" disabled>
                      <OTPInput length={6} defaultValue="417293" />
                    </Field>
                  </div>
                }
              />
            </Example>
            <Example id="example-masked" title="OTPInput — Masked" subtitle="Hidden as it is typed">
              <ExampleCard
                storybook="components-otpinput--masked"
                code={maskedCode}
                description={
                  <>
                    <Code>mask</Code> turns each box into a password field, for a code that should
                    not sit on screen.
                  </>
                }
                preview={
                  <Field label="Recovery code" description="Hidden while you type">
                    <OTPInput length={6} mask defaultValue="4172" />
                  </Field>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            OTPInput renders its boxes from <Code>length</Code>, so most callers never need more.
            For a code shown in chunks, such as 123-456, it also carries Base UI’s raw parts. They
            come unstyled: the slot recipe is not exported, so a chunked row is yours to draw.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'What it is']}
            first={180}
            rows={[
              [
                'OTPInput.Root',
                <>
                  Base UI’s <Code>OTPField.Root</Code>. Holds the value and needs{' '}
                  <Code>length</Code>.
                </>,
              ],
              [
                'OTPInput.Slot',
                <>
                  Base UI’s <Code>OTPField.Input</Code>: one box. Render one per character.
                </>,
              ],
              [
                'OTPInput.Separator',
                <>
                  Base UI’s <Code>Separator</Code>, the same primitive Divider wraps. Takes{' '}
                  <Code>orientation</Code>.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              ['Row', 'The boxes, 8px apart. It draws nothing itself, and never a focus ring.'],
              [
                'Slot',
                'A native input holding one character, square at the field’s height. It carries its own border, focus ring and invalid state.',
              ],
              [
                'Character',
                'Centered in the slot, in Content Primary whatever the state, invalid included.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/OTPInput/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for a short code that arrived out of band: two-factor sign-in, email verification, a device pairing code.',
            },
            {
              kind: 'do',
              text: 'Let people paste. A pasted code fills every box at once, which is how most codes actually get entered.',
            },
            {
              kind: 'do',
              text: 'Draw as many boxes as the code you send has characters. The length is what tells the field the code is complete.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for anything typed from memory. A password or an account number belongs in an Input, where it can be corrected as one string.',
            },
            {
              kind: 'dont',
              text: 'Do not let the boxes be the only thing naming the field. The label names it, and it reaches the first box only.',
            },
            {
              kind: 'dont',
              text: 'Do not stretch it past a code somebody can hold in their head. Past eight boxes the row stops reading as one value.',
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
            Base UI’s OTP field handles the keys. The row is one stop in the tab order, and the
            arrow keys move between boxes from inside it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves focus into the row, on the first empty box (the last when it is full), then out of it. A disabled row is skipped.',
              ],
              [
                'A character',
                <>
                  Fills the box and moves to the next. A character <Code>validationType</Code>{' '}
                  doesn’t allow is dropped.
                </>,
              ],
              [
                'Backspace',
                'Deletes the character in the box, or in the one before when this box is empty, and moves back one. Later characters move up to close the gap.',
              ],
              ['Delete', 'Deletes the character in the box. Later characters move up.'],
              ['Ctrl or Cmd + Backspace', 'Clears the whole code and moves to the first box.'],
              [
                'Left and right arrows',
                'Move one box. With Ctrl or Cmd, to the first box or to the end of the code.',
              ],
              ['Home or Up arrow', 'Moves to the first box.'],
              [
                'End or Down arrow',
                'Moves to the end of the code: the first empty box, or the last box when it is full.',
              ],
              [
                'Paste',
                'Fills the boxes from the focused one on, dropping characters that aren’t allowed.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  The row is a <Code>group</Code>. Each box is a native text input, or a password
                  input with <Code>mask</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  The first box takes the field’s name: a Field’s label, or <Code>aria-label</Code>{' '}
                  on its own, which arrives as an <Code>aria-labelledby</Code> pointing at a hidden
                  element. The others are named by position, such as “Character 2 of 6”.
                </>,
              ],
              [
                'Description',
                <>
                  A Field’s sub-label and validation message, through <Code>aria-describedby</Code>{' '}
                  on the row.
                </>,
              ],
              [
                'Autofill',
                <>
                  The first box has <Code>autocomplete="one-time-code"</Code>, so a phone can offer
                  a code that just arrived by text. Numeric codes bring up a number pad.
                </>,
              ],
              [
                'Invalid',
                <>
                  <Code>aria-invalid</Code> on every box, from the <Code>invalid</Code> prop or from
                  an invalid Field around it.
                </>,
              ],
              [
                'Disabled',
                'The native disabled attribute on every box. Announced as unavailable and skipped by Tab.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens each slot paints with, in both themes, at this page’s
            neutral ramp. Characters need 4.5:1; borders and the focus ring need 3:1 (WCAG 2.2 AA,
            1.4.3 and 1.4.11). Disabled rows are exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** OTPInput, in the template of Button's three frames. */
export function OTPInputPage() {
  return (
    <ComponentPage
      title="OTPInput"
      source="src/components/OTPInput"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <OTPInputPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
