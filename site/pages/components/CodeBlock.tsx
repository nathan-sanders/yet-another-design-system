import { Play } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Text } from '../../../src/components/Text'
import { Tooltip } from '../../../src/components/Tooltip'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { CodeBlockPlayground } from './CodeBlockPlayground'
import { SAMPLES } from './codeBlockCode'

const heroCode = `<CodeBlock
  code={counter}
  language="tsx"
  title="Counter.tsx"
  lineNumbers
  highlightLines={[4]}
/>`

const commandCode = `<CodeBlock
  code="npm install @base-ui/react lucide-react"
  language="bash"
  languageLabel={false}
/>`

const diffCode = `<CodeBlock code={themeDiff} language="css" title="theme.css" diff />
<CodeBlock code={themeDiff} language="css" title="theme.css" diff split lineNumbers />`

const collapsibleCode = `<CodeBlock
  code={counter}
  language="tsx"
  title="Counter.tsx"
  lineNumbers
  collapsible
/>`

const actionsCode = `const run = (
  <Tooltip label="Run">
    <Button appearance="ghost" size="small" startIcon={Play} aria-label="Run" />
  </Tooltip>
)

<CodeBlock title="Counter.tsx" language="tsx" code={counter} actions={run} />
<CodeBlock language="bash" languageLabel={false} code="npm run storybook" actions={run} />`

/** The stories' samples, as the code above names them. */
const SAMPLES_CODE = `const counter = \`${SAMPLES.counter}\`

const themeDiff = \`${SAMPLES.themeDiff}\``

/** Each Syntax role on the card, then the chrome that names or operates the block. */
const SYNTAX_ROLES: [string, string][] = [
  ['Keyword', 'keyword'],
  ['String', 'string'],
  ['Comment', 'comment'],
  ['Number', 'number'],
  ['Function', 'function'],
  ['Type', 'type'],
  ['Variable', 'variable'],
  ['Operator', 'operator'],
  ['Constant', 'constant'],
  ['Tag', 'tag'],
  ['Attribute', 'attribute'],
  ['Property', 'property'],
  ['Punctuation', 'punctuation'],
]

const CONTRAST: ContrastPair[] = [
  ...SYNTAX_ROLES.map(([part, role]) => ({
    part,
    foreground: `syntax-${role}`,
    background: 'syntax-background',
    against: `Syntax ${part} on Syntax Background.${
      role === 'comment'
        ? ' The title is drawn in it too.'
        : role === 'punctuation'
          ? ' Line numbers and diff markers too.'
          : role === 'variable'
            ? ' Plain text and plaintext blocks.'
            : ''
    }`,
  })),
  {
    part: 'Language',
    foreground: 'content-subtle',
    background: 'syntax-background',
    against: 'The language label on Syntax Background.',
  },
  {
    part: 'Copy icon',
    foreground: 'action-ghost-foreground',
    background: 'syntax-background',
    against: 'The ghost button’s icon on Syntax Background.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'Outer ring on Background Primary, around Copy, the toggle and the code region.',
    minimum: 3,
  },
]

/** The Actions story's Run button. */
const run = (
  <Tooltip label="Run">
    <Button appearance="ghost" size="small" startIcon={Play} aria-label="Run" />
  </Tooltip>
)

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-codeblock--preview"
          code={heroCode}
          description="A file with a title, numbered lines and line 4 highlighted. Copy sits in the header, beside the language."
          preview={
            <div className="w-full">
              <CodeBlock
                code={SAMPLES.counter}
                language="tsx"
                title="Counter.tsx"
                lineNumbers
                highlightLines={[4]}
              />
            </div>
          }
        />,
        <ComponentUsage key="usage" name="CodeBlock" registry="code-block">
          CodeBlock shows read-only code that stands on its own: a source file, a terminal command,
          a config example or a diff. It highlights with the Syntax tokens, so it follows dark mode
          and a swapped neutral. For a name or a flag inside a sentence, use Code.
        </ComponentUsage>,
        <DocSection key="samples" id="samples" title="Samples">
          <Text>
            The examples and the Properties tab use the stories’ own samples. <Code>code</Code> is
            one string; a trailing newline is dropped from the display and kept in what Copy copies.
          </Text>
          <CodeBlock code={SAMPLES_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-command" title="CodeBlock — Command" subtitle="No header, one row">
              <ExampleCard
                storybook="components-codeblock--preview"
                code={commandCode}
                description={
                  <>
                    With no <Code>title</Code> and <Code>languageLabel={'{false}'}</Code> there is
                    no header, and Copy moves into its own column beside the line.
                  </>
                }
                preview={
                  <div className="w-full">
                    <CodeBlock
                      code="npm install @base-ui/react lucide-react"
                      language="bash"
                      languageLabel={false}
                    />
                  </div>
                }
              />
            </Example>
            <Example id="example-diff" title="CodeBlock — Diff" subtitle="Unified, then split">
              <ExampleCard
                storybook="components-codeblock--split"
                code={diffCode}
                description={
                  <>
                    <Code>diff</Code> reads the code as a unified diff, markers in their own column.{' '}
                    <Code>split</Code> shows it before and after, each side numbered from its hunk
                    header.
                  </>
                }
                preview={
                  <div className="flex w-full flex-col gap-6">
                    <CodeBlock code={SAMPLES.themeDiff} language="css" title="theme.css" diff />
                    <CodeBlock
                      code={SAMPLES.themeDiff}
                      language="css"
                      title="theme.css"
                      diff
                      split
                      lineNumbers
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-collapsible"
              title="CodeBlock — Collapsible"
              subtitle="Fold the code under its header"
            >
              <ExampleCard
                storybook="components-codeblock--collapsible"
                code={collapsibleCode}
                description="The title, the language and a chevron become the toggle. Copy stays a separate button beside it."
                preview={
                  <div className="w-full">
                    <CodeBlock
                      code={SAMPLES.counter}
                      language="tsx"
                      title="Counter.tsx"
                      lineNumbers
                      collapsible
                    />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-actions"
              title="CodeBlock — Actions"
              subtitle="Your own controls, beside Copy"
            >
              <ExampleCard
                storybook="components-codeblock--actions"
                code={actionsCode}
                description={
                  <>
                    <Code>actions</Code> go just before Copy: in the header, or beside the first
                    line with no header. Ghost small icon Buttons match Copy.
                  </>
                }
                preview={
                  <div className="flex w-full flex-col gap-6">
                    <CodeBlock
                      title="Counter.tsx"
                      language="tsx"
                      code={SAMPLES.counter}
                      actions={run}
                    />
                    <CodeBlock
                      language="bash"
                      languageLabel={false}
                      code="npm run storybook"
                      actions={run}
                    />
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
                'Header',
                <>
                  There when the block has a <Code>title</Code> or shows its language. A 1px rule
                  divides it from the code.
                </>,
              ],
              ['Title', 'A filename, in mono, in Syntax Comment.'],
              ['Language', 'The language, in Content Subtle. A diff with no language reads diff.'],
              [
                'Chevron',
                <>
                  With <Code>collapsible</Code>: turns a quarter when open. The title group is the
                  toggle.
                </>,
              ],
              [
                'Actions',
                <>
                  Your own controls, through <Code>actions</Code>, just before Copy.
                </>,
              ],
              [
                'Copy',
                'A ghost small icon Button. Turns to a check for two seconds, or a cross if the copy failed.',
              ],
              [
                'Line number',
                <>
                  With <Code>lineNumbers</Code>, right-aligned and hidden from screen readers and
                  from a text selection.
                </>,
              ],
              ['Gutter', 'The 1px rule between the numbers and the code.'],
              ['Marker', 'In a diff, the +, − or space in its own column.'],
              [
                'Line',
                'One row of code. Highlighted, added and removed rows run the full width of the longest line.',
              ],
            ]}
            first={140}
          />
        </DocSection>,
        // Word for word from src/components/CodeBlock/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Give the block a title when the code is a file. The name tells readers where it lives, and it sits in the header next to Copy.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Turn Header off for a one-line command. The copy button moves into its own column
                  beside the line, so the block reads as one row. (In code: no <Code>title</Code>{' '}
                  and <Code>languageLabel={'{false}'}</Code>.)
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Color tokens with the Syntax variables, never raw hex, so dark mode and any re-themed palette follow along.',
            },
            {
              kind: 'dont',
              text: 'Do not number the lines of a short snippet. Under five lines, numbers add noise without helping anyone find their place.',
            },
            {
              kind: 'dont',
              text: (
                <>
                  Do not lay a button or badge over the code. Extra actions go in the header beside
                  Copy, where they never cover a line. (In code: <Code>actions</Code>.)
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Do not use it for a name or flag inside a sentence. That is what Code is for.',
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
            Every stop is a native button or a focusable scroll region, so the browser handles the
            keys.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              [
                'Tab',
                'Moves through the block: the toggle when it is collapsible, your actions and Copy in the header, then the code. With no header, the code comes first and the buttons after it.',
              ],
              [
                'Arrow keys',
                'On the focused code, scroll it, which is how a long line is reached without a pointer.',
              ],
              ['Enter or Space', 'On Copy, copies the code. On the toggle, folds or unfolds it.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Code',
                <>
                  A <Code>role="group"</Code> with a tab stop, named by the title, else the
                  language, else “Code”. It is always focusable, since it can overflow at any width.
                </>,
              ],
              [
                'Line numbers',
                <>
                  <Code>aria-hidden</Code>, so a line is not read as “1 import”. Diff markers are
                  read: they are part of the source.
                </>,
              ],
              [
                'Copy',
                <>
                  A button named “Copy code”, which becomes “Copied” or “Failed to copy” for two
                  seconds. A polite <Code>role="status"</Code> says the same, since a name change on
                  a focused button is not reliably spoken.
                </>,
              ],
              [
                'Toggle',
                <>
                  Base UI’s Collapsible trigger: a button with <Code>aria-expanded</Code>, named by
                  the title and language. Folded, the code leaves the page.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the Semantic Theme tokens, in both themes, at this page’s neutral
            ramp. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3), and the Copy icon and the focus ring 3:1
            (1.4.11). The highlighted, added and removed row fills are translucent tints over the
            card, which this table would lay over the canvas instead, so they are left out.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `CodeBlock`, from `src/components/CodeBlock` (Figma `↪ Code Block`, set `40006580:1235`). */
export function CodeBlockPage() {
  return (
    <ComponentPage
      title="CodeBlock"
      source="src/components/CodeBlock"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <CodeBlockPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
