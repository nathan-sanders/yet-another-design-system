import { Code } from '../../../src/components/Code'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { CodePlayground } from './CodePlayground'

const heroCode = `<Text>
  Call <Code>useState</Code> at the top of a component to add a state variable. It
  hands back the current value and a <Code>setCount</Code> function that updates it.
</Text>
<Text>
  Run <Code>npm run dev</Code> to start the local server, then edit{" "}
  <Code>src/App.tsx</Code> and save to see the change.
</Text>`

const sizesCode = `<Code>useState</Code>
<Code size="base">useState</Code>
<Code size="lg">useState</Code>
<Code color="secondary">useState</Code>
<Code color="secondary" size="base">useState</Code>
<Code color="secondary" size="lg">useState</Code>`

const secondaryCode = `<Text size="sm" color="subtle">
  Needs <Code color="secondary">node 20</Code> or later. Set{" "}
  <Code color="secondary">VITE_API_URL</Code> in your env file before the first build.
</Text>
<Text size="lg">
  At <Code size="base">text-lg</Code>, reach for <Code size="base">size="base"</Code>.
</Text>`

const longCode = `<div className="w-60">
  <Text>
    The config lives in{" "}
    <Code>src/components/CodeBlock/CodeBlock.stories.tsx</Code> for now.
  </Text>
</div>`

/** Code's two colors on its translucent fill. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Primary',
    foreground: 'content-primary',
    background: 'surface-overlay-subtle',
    against: 'Text on Overlay Subtle, laid over Canvas.',
  },
  {
    part: 'Secondary',
    foreground: 'content-subtle',
    background: 'surface-overlay-subtle',
    against: 'Text on Overlay Subtle, laid over Canvas.',
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-code--in-context"
          code={heroCode}
          description="Code inside running text, at the default size: one type step below the prose, with the fill the full height of the line."
          preview={
            <div className="flex max-w-140 flex-col gap-4">
              <Text>
                Call <Code>useState</Code> at the top of a component to add a state variable. It
                hands back the current value and a <Code>setCount</Code> function that updates it.
              </Text>
              <Text>
                Run <Code>npm run dev</Code> to start the local server, then edit{' '}
                <Code>src/App.tsx</Code> and save to see the change.
              </Text>
            </div>
          }
        />,
        <ComponentUsage key="usage" name="Code" registry="code">
          Code marks a short technical reference inside running text: a function, a prop, a file
          path or a flag. It never runs past one line. For a snippet that stands on its own, use
          CodeBlock; for a keyboard shortcut, use Kbd.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-sizes"
              title="Code — Sizes and colors"
              subtitle="Three type steps, two colors"
            >
              <ExampleCard
                storybook="components-code--variants"
                code={sizesCode}
                description="Each box is exactly one line tall: 20, 24 and 28px. Secondary sets the text in Content Subtle."
                preview={
                  <div className="grid grid-cols-3 items-center gap-x-8 gap-y-4">
                    {(['primary', 'secondary'] as const).flatMap((color) =>
                      (['sm', 'base', 'lg'] as const).map((size) => (
                        <div key={`${color}-${size}`}>
                          <Code color={color} size={size}>
                            useState
                          </Code>
                        </div>
                      )),
                    )}
                  </div>
                }
              />
            </Example>
            <Example
              id="example-prose"
              title="Code — Matching the prose"
              subtitle="Secondary in subtle copy, a step down in larger copy"
            >
              <ExampleCard
                storybook="components-code--in-context"
                code={secondaryCode}
                description={
                  <>
                    In caption copy set subtle, Code turns secondary so it doesn’t jump out of the
                    sentence. In <Code>text-lg</Code> prose it goes up to <Code>base</Code>.
                  </>
                }
                preview={
                  <div className="flex max-w-140 flex-col gap-4">
                    <Text size="sm" color="subtle">
                      Needs <Code color="secondary">node 20</Code> or later. Set{' '}
                      <Code color="secondary">VITE_API_URL</Code> in your env file before the first
                      build.
                    </Text>
                    <Text size="lg">
                      At <Code size="base">text-lg</Code>, reach for{' '}
                      <Code size="base">size="base"</Code>.
                    </Text>
                  </div>
                }
              />
            </Example>
            <Example
              id="example-long"
              title="Code — A long path"
              subtitle="Breaks inside its own box"
            >
              <ExampleCard
                storybook="components-code--in-context"
                code={longCode}
                description="A path too long for its column breaks inside its own box rather than overflowing. It is a floor, not a pattern: past one line, reach for CodeBlock."
                preview={
                  <div className="w-60">
                    <Text>
                      The config lives in{' '}
                      <Code>src/components/CodeBlock/CodeBlock.stories.tsx</Code> for now.
                    </Text>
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
                'Fill',
                'Surface Overlay Subtle, 10% of the neutral over whatever is behind, so it reads on the canvas, a card or a highlighted row. Rounded xs, 4px of padding left and right and none above or below.',
              ],
              [
                'Text',
                'Geist Mono at normal weight, in Content Primary or, for secondary, Content Subtle.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Code/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for short technical terms that sit inside a sentence: a function, a prop, a file path or a flag.',
            },
            {
              kind: 'do',
              text: 'Match Size to the text around it, so the code shares the line height of the sentence it sits in.',
            },
            {
              kind: 'do',
              text: 'Switch to Secondary when the sentence around it is set in subtle text, such as helper or caption copy.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for a snippet that stands on its own or runs past one line. That is what Code Block is for.',
            },
            {
              kind: 'dont',
              text: 'Do not make it the click target for a copy or a link. Put a Button or Link next to it instead.',
            },
            {
              kind: 'dont',
              text: 'Do not use it for keyboard shortcuts. A shortcut is not code; use Kbd.',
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
            None. Code is not interactive and takes no focus; a copy or a link goes in a Button or
            Link beside it.
          </Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Element',
                <>
                  A native <Code>{'<code>'}</Code>, with no ARIA added. Its text is read as part of
                  the sentence around it.
                </>,
              ],
              [
                'Long text',
                'A path that breaks across lines is still one element, read in one piece.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the Semantic Theme tokens, in both themes, at this page’s neutral
            ramp. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3). The fill is translucent, so it is laid over
            Canvas; on a card or a highlighted row the figure moves with the surface under it.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Code`, from `src/components/Code` (Figma `↪ Code`, set `40006576:366`). */
export function CodePage() {
  return (
    <ComponentPage
      title="Code"
      source="src/components/Code"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <CodePlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
