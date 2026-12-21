import { Code } from '../../../src/components/Code'
import { Questionnaire } from '../../../src/components/Questionnaire'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { QuestionnaireDemo, QuestionnairePlayground } from './QuestionnairePlayground'
import {
  DESCRIBED_NEUTRAL,
  DOCS,
  OPTIONAL_NEUTRAL,
  QUESTIONS,
  RECAP_ANSWERS,
  RECAP_CODE,
  THEMES,
  formCode,
} from './questionnaireCode'

const heroCode = formCode(QUESTIONS)
const multipleCode = formCode([THEMES, DOCS])
const optionalCode = formCode([OPTIONAL_NEUTRAL, DOCS])
const describedCode = formCode([DESCRIBED_NEUTRAL, DOCS])

/**
 * The pairs the questionnaire really paints with (`styles.ts`, the shared
 * control card in `Checkbox/styles.ts`, Input's box and Kbd). The rows have
 * no fill of their own: they sit on the surface around them, which is
 * Background Primary in a chat bubble, so that is what each is measured on.
 */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Question',
    foreground: 'content-emphasized',
    background: 'surface-background-primary',
    against: 'The prompt on Background Primary.',
  },
  {
    part: 'Description',
    foreground: 'content-subtle',
    background: 'surface-background-primary',
    against:
      'The line under the prompt, the count above it and a sub-label, on Background Primary.',
  },
  {
    part: 'Answer',
    foreground: 'content-primary',
    background: 'surface-background-primary',
    against: 'An answer’s label at rest, and the recap’s answers in their Card.',
  },
  {
    part: 'Answer, hovered',
    foreground: 'content-primary',
    background: 'surface-background-subtle',
    against: 'The label on the wash hover and focus paint on the row.',
  },
  {
    part: 'Sub-label, hovered',
    foreground: 'content-subtle',
    background: 'surface-background-subtle',
    against: 'The sub-label on the same wash.',
  },
  {
    part: 'Key',
    foreground: 'content-primary',
    background: 'surface-overlay-subtle',
    against: 'The Kbd’s letter on its translucent fill, laid over the canvas.',
  },
  {
    part: 'Error',
    foreground: 'content-danger',
    background: 'surface-background-primary',
    against: 'The message under an unanswered question.',
  },
  {
    part: 'Typed answer',
    foreground: 'content-primary',
    background: 'input-background',
    against: 'Text in the free-text field.',
  },
  {
    part: 'Placeholder',
    foreground: 'content-subtle',
    background: 'input-background',
    against: 'The free-text field’s placeholder.',
  },
  {
    part: 'Dial, box and field',
    foreground: 'input-border',
    background: 'surface-background-primary',
    against: 'The border of an unselected dial or box, and of the free-text field.',
    minimum: 3,
  },
  {
    part: 'Selected indicator',
    foreground: 'input-selected',
    background: 'surface-background-primary',
    against: 'A picked dial or ticked box, against the surface around it.',
    minimum: 3,
  },
  {
    part: 'Dot and tick',
    foreground: 'input-selected-foreground',
    background: 'input-selected',
    against: 'The dot or tick inside a selected indicator.',
    minimum: 3,
  },
  {
    part: 'Selected row',
    foreground: 'surface-border-emphasized',
    background: 'surface-background-primary',
    against: 'The ring a picked row swaps to.',
    minimum: 3,
  },
  {
    part: 'Invalid ring',
    foreground: 'feedback-danger-highlight',
    background: 'surface-background-primary',
    against: 'The ring on every row, and the field’s border, while the question is invalid.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'Outer ring round the focused row or field.',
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
          surface="primary"
          storybook="components-questionnaire--playground"
          code={heroCode}
          description="Figma’s mock: three questions, the first with a free-text answer, the second multi select, a key on every answer and Next in the footer. Answer all three and the recap takes the form’s place."
          preview={<QuestionnaireDemo questions={QUESTIONS} />}
        />,
        <ComponentUsage key="usage" name="Questionnaire" registry="questionnaire">
          Questionnaire is an assistant asking before it acts, one question at a time: pick one of a
          few, tick everything that applies, or type an answer the list did not anticipate, then
          Next. Put it in the assistant’s turn of a conversation, and swap in its recap once it is
          answered. For one question with no follow-up, use a Radio or a Checkbox under a Field; for
          a form a person fills in on a page, use Form.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-multiple"
              title="Questionnaire — Multi select"
              subtitle="More than one answer can be true"
            >
              <ExampleCard
                surface="primary"
                storybook="components-questionnaire--multi-select"
                code={multipleCode}
                description={
                  <>
                    <Code>multiple</Code> on a question turns its dials into boxes, and its answer
                    into a list. Enter from a ticked box continues.
                  </>
                }
                preview={<QuestionnaireDemo questions={[THEMES, DOCS]} />}
              />
            </Example>
            <Example
              id="example-optional"
              title="Questionnaire — Optional question"
              subtitle="A question that may go unanswered gets a Skip"
            >
              <ExampleCard
                surface="primary"
                storybook="components-questionnaire--skip"
                code={optionalCode}
                description={
                  <>
                    Leave <Code>required</Code> off and the footer adds Skip. Next still asks for an
                    answer, and the message says to answer or skip. A skipped question is left out
                    of the answers.
                  </>
                }
                preview={<QuestionnaireDemo questions={[OPTIONAL_NEUTRAL, DOCS]} />}
              />
            </Example>
            <Example
              id="example-described"
              title="Questionnaire — Icons and descriptions"
              subtitle="A glyph and a second line on each answer"
            >
              <ExampleCard
                surface="primary"
                storybook="components-questionnaire--with-icons-and-descriptions"
                code={describedCode}
                description={
                  <>
                    <Code>icon</Code> puts a 16px glyph before the label and{' '}
                    <Code>description</Code> a line under it, which also describes the answer to a
                    screen reader. Give the form room: a described row wraps at Figma’s 280.
                  </>
                }
                preview={
                  <QuestionnaireDemo questions={[DESCRIBED_NEUTRAL, DOCS]} width="max-w-96" />
                }
              />
            </Example>
            <Example
              id="example-recap"
              title="Questionnaire — Recap"
              subtitle="The questionnaire, answered"
            >
              <ExampleCard
                surface="primary"
                storybook="components-questionnaire--recap"
                code={RECAP_CODE}
                description={
                  <>
                    <Code>Questionnaire.Recap</Code> takes the same questions the form was mapped
                    from and what <Code>onAnswers</Code> returned. Values print as their labels, a
                    list is joined with commas, free text prints as typed, and a skipped question
                    still gets a line.
                  </>
                }
                preview={
                  <div className="w-full max-w-96">
                    <Questionnaire.Recap items={QUESTIONS} answers={RECAP_ANSWERS} />
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            One import, and every part hangs off it. The playground on Properties drives the root;
            these are the parts inside it and the props each takes.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Part', 'What it is']}
            first={200}
            rows={[
              [
                'Questionnaire',
                <>
                  The <Code>{'<form>'}</Code>. <Code>shortcuts</Code>, <Code>progress</Code>,{' '}
                  <Code>defaultItem</Code>, <Code>item</Code> and <Code>onItemChange</Code>,{' '}
                  <Code>items</Code>, and <Code>onAnswers</Code>.
                </>,
              ],
              [
                'Questionnaire.Item',
                <>
                  One question, a <Code>{'<fieldset>'}</Code>. <Code>name</Code> and{' '}
                  <Code>prompt</Code> are required; <Code>description</Code>, <Code>error</Code>{' '}
                  (replaces the default message), <Code>required</Code>, <Code>multiple</Code>,{' '}
                  <Code>disabled</Code>, <Code>invalid</Code> and <Code>onStatusChange</Code>.
                </>,
              ],
              [
                'Questionnaire.Choice',
                <>
                  One answer. <Code>value</Code> and <Code>label</Code> are required;{' '}
                  <Code>description</Code>, <Code>icon</Code> (a Lucide component),{' '}
                  <Code>disabled</Code>, and <Code>defaultChecked</Code> or <Code>checked</Code>. A
                  dial or a box, from its question’s <Code>multiple</Code>.
                </>,
              ],
              [
                'Questionnaire.Input',
                <>
                  A typed answer under the choices. <Code>aria-label</Code> is required, since it
                  has no visible label. <Code>size</Code> defaults to large, the rows’ 40px.
                </>,
              ],
              [
                'Questionnaire.Actions',
                <>
                  The footer, aligned to the end. Leave out its children for Previous, Skip, Next
                  and Submit, each shown only where it applies.
                </>,
              ],
              [
                'Questionnaire.Previous, .Skip, .Next, .Submit',
                <>
                  The four buttons, for a footer of your own. Each takes <Code>children</Code>,{' '}
                  <Code>appearance</Code> (secondary, ghost, primary and primary by default),{' '}
                  <Code>startIcon</Code> and <Code>endIcon</Code>.
                </>,
              ],
              [
                'Questionnaire.Recap',
                <>
                  The answered form, a Card. <Code>items</Code> and <Code>answers</Code> are
                  required; <Code>skippedLabel</Code> defaults to “Skipped”.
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
              [
                'Progress',
                '“Question 1 of 3” above the prompt. Drawn only with more than one question.',
              ],
              ['Question', 'The prompt, and the name of its group of answers.'],
              ['Description', 'An optional line under the prompt.'],
              [
                'Answer row',
                'The whole row is the hit target: a dial or a box, an optional icon, the label and a sub-label, then its key.',
              ],
              [
                'Key',
                'The letter or number that picks the answer, drawn as a Kbd. Hidden with shortcuts off.',
              ],
              [
                'Free-text field',
                'An answer the list did not anticipate. Typing into it unpicks the radio above.',
              ],
              ['Message', 'Shown when Next finds the question unanswered.'],
              ['Footer', 'Previous, Skip, Next and Submit, each where it applies.'],
              ['Recap', 'The answers as question and answer pairs, in a Card.'],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Questionnaire/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Ask one thing per question, and keep it to between two and seven answers.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Use multi select (<Code>multiple</Code>) when more than one answer can be true at
                  once. The rows become boxes and the answer becomes a list.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Add the free-text field only where "something else" is a real answer, and give it
                  a label (<Code>aria-label</Code>) that says what an answer typed there is.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Leave a question optional (<Code>required</Code> off) when it may honestly go
                  unanswered. That is what gives it a Skip.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Put it in the assistant's own turn, filling the message (
                  <Code>layout="fill"</Code>), so the answers read as part of the conversation.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Once it is answered, put the recap (<Code>Questionnaire.Recap</Code>) where the
                  form was, in the same turn. The log keeps the answers, not a dead form.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Do not use it for one question with no follow-up. That is a Radio or a Checkbox under a Field, and it does not need a footer.',
            },
            {
              kind: 'dont',
              text: 'Do not turn shortcuts off where a keyboard is expected. They are the fastest way through, and they never advance on their own.',
            },
            {
              kind: 'dont',
              text: 'Do not put a second form inside it, or it inside another form. The root is the form.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not read the answers off the rows. The submitted answers (
                  <Code>onAnswers</Code>) already have them, lists and all.
                </>
              ),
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
            All of it is the headless primitive’s, on native inputs and buttons, and the keys work
            anywhere inside the form. Every way forward checks the open question first: an
            unanswered one stays open, shows its message and puts focus on its first answer. When a
            question opens, focus moves to it.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'From the question, its answers (a group of radios is one stop, as the browser draws it), then the free-text field, then the footer. Closed questions and the buttons that don’t apply are inert, so Tab skips them.',
              ],
              [
                'Up and down arrows',
                'The next or previous answer, the free-text field included, wrapping at the ends. A radio is picked as it is reached; a checkbox only takes focus. In the field they work only while it is empty.',
              ],
              ['Space', 'Picks the focused radio, or ticks and unticks the focused checkbox.'],
              [
                'A letter or number',
                'Picks the answer with that key, or toggles it on a checkbox, and focuses it. It never moves on. Ignored while you type in the free-text field.',
              ],
              [
                'Enter',
                'From a picked answer or the filled field: the next question, or Submit on the last. On a footer button, presses it.',
              ],
              [
                'Cmd or Ctrl + Enter',
                'The next question, or Submit on the last, from anywhere in the form, the field included.',
              ],
              [
                'Left arrow',
                'The previous question. Not from a radio or the field, where the arrow keeps its usual job.',
              ],
              [
                'Right arrow',
                'The next question, once the open one is answered or skipped. Same exceptions.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>Native form elements throughout, so most of this is the browser’s.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Question',
                <>
                  A <Code>{'<fieldset>'}</Code> named by its prompt and described by its
                  description, and by the message while it is invalid, with{' '}
                  <Code>aria-invalid</Code>. Only the open question is in the page: the others are{' '}
                  <Code>hidden</Code> and <Code>inert</Code>.
                </>,
              ],
              [
                'Progress',
                <>
                  <Code>role="progressbar"</Code>, named “Questionnaire progress”, its value read as
                  “Question 2 of 3” and announced politely as it changes.
                </>,
              ],
              [
                'Answer',
                <>
                  A native radio or checkbox, named by its label and described by its sub-label,
                  with its key in <Code>aria-keyshortcuts</Code>. The drawn dial, box and key are
                  hidden from the tree.
                </>,
              ],
              [
                'Free-text field',
                <>
                  A textbox named by its <Code>aria-label</Code>. It joins the form only once
                  something is typed.
                </>,
              ],
              [
                'Message',
                <>
                  <Code>role="alert"</Code> while the question is invalid, so it is read out as it
                  appears.
                </>,
              ],
              [
                'Footer',
                <>
                  Native buttons. The ones that don’t apply are <Code>hidden</Code>,{' '}
                  <Code>inert</Code> and <Code>aria-hidden</Code>; Next and Submit carry{' '}
                  <Code>aria-keyshortcuts="Enter"</Code>.
                </>,
              ],
              [
                'Recap',
                <>
                  A <Code>{'<dl>'}</Code>: each question a term and its answer the definition.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme. Text needs 4.5:1, and an indicator, border or focus ring that identifies the
            control 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). A disabled answer is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Written in code from the component's record, source and stories; Questionnaire has no doc-site frame. */
export function QuestionnairePage() {
  return (
    <ComponentPage
      title="Questionnaire"
      source="src/components/Questionnaire"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <QuestionnairePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
