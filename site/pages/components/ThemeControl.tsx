import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Text } from '../../../src/components/Text'
import { ThemeControl, type Theme } from '../../../src/components/ThemeControl'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ThemeControlPlayground } from './ThemeControlPlayground'

const heroCode = `<ThemeControl theme="light" />
<ThemeControl theme="dark" />`

/** The record's three lines, as the `Wired` story writes them. */
const wiringCode = `const [theme, setTheme] = useState<Theme>("light")

<ThemeControl
  theme={theme}
  onThemeChange={(next) => {
    setTheme(next)
    document.documentElement.classList.toggle("dark", next === "dark")
  }}
/>`

const scopedCode = `const [theme, setTheme] = useState<Theme>("light")

<div className={theme === "dark" ? "dark" : undefined}>
  <div className="flex items-center gap-3 rounded-container-inner bg-surface-background-primary p-3">
    <ThemeControl theme={theme} onThemeChange={setTheme} />
    <Text color="subtle">This box is {theme}.</Text>
  </div>
</div>`

const uncontrolledCode = `<ThemeControl defaultTheme="dark" />`

const CONTRAST: ContrastPair[] = [
  {
    part: 'Icon',
    foreground: 'action-ghost-foreground',
    background: 'surface-background-primary',
    against: 'The moon or sun on Background Primary. The ghost button has no fill of its own.',
    minimum: 3,
  },
  {
    part: 'Icon on canvas',
    foreground: 'action-ghost-foreground',
    background: 'surface-canvas',
    against: 'The same icon on Canvas.',
    minimum: 3,
  },
  {
    part: 'Icon on hover',
    foreground: 'action-ghost-foreground',
    background: 'action-ghost-background-hover',
    against: 'On the hover wash, laid over Canvas.',
    minimum: 3,
  },
  {
    part: 'Focus ring',
    foreground: 'focus-focus-outer-border',
    background: 'surface-background-primary',
    against: 'Outer ring on Background Primary.',
    minimum: 3,
  },
]

/** The record's wiring, scoped to a box so it doesn't fight the site's own switch. */
function Scoped() {
  const [theme, setTheme] = useState<Theme>('light')
  return (
    <div className={theme === 'dark' ? 'dark' : undefined}>
      <div className="flex items-center gap-3 rounded-container-inner bg-surface-background-primary p-3">
        <ThemeControl theme={theme} onThemeChange={setTheme} />
        <Text color="subtle">This box is {theme}.</Text>
      </div>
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
          storybook="components-themecontrol--both-themes"
          code={heroCode}
          description="Both values. The icon is the theme you would get: a moon while you are in light, a sun while you are in dark."
          preview={
            <>
              <ThemeControl theme="light" />
              <ThemeControl theme="dark" />
            </>
          }
        />,
        <ComponentUsage key="usage" name="ThemeControl" registry="theme-control">
          ThemeControl is the button that switches between the light and dark themes. Put it with
          the app-level controls, in a side rail’s utilities or a top bar’s actions. It reports
          which theme was asked for and never touches the document, so the app adds the class and
          remembers the choice. For a third, system option, use a SegmentedControl or a Select.
        </ComponentUsage>,
        <DocSection key="wiring" id="wiring" title="Wiring it up">
          <Text>
            Out of the box it changes its own icon and nothing else. Dark mode is{' '}
            <Code>class="dark"</Code> on <Code>{'<html>'}</Code>, so these lines go where the rest
            of the app’s state lives, beside whatever saves the choice.
          </Text>
          <CodeBlock code={wiringCode} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-controlled"
              title="ThemeControl — Controlled"
              subtitle="The caller holds the theme"
            >
              <ExampleCard
                storybook="components-themecontrol--wired"
                code={scopedCode}
                description={
                  <>
                    The same wiring with the class on a box rather than the page, since this site
                    has its own switch. While the site itself is dark the box stays dark: a dark
                    page has no light scope to undo.
                  </>
                }
                preview={<Scoped />}
              />
            </Example>
            <Example
              id="example-uncontrolled"
              title="ThemeControl — Uncontrolled"
              subtitle="It keeps its own state"
            >
              <ExampleCard
                storybook="components-themecontrol--playground"
                code={uncontrolledCode}
                description={
                  <>
                    With no <Code>theme</Code>, it starts at <Code>defaultTheme</Code> and flips its
                    own icon and name on each press. Nothing else changes.
                  </>
                }
                preview={<ThemeControl defaultTheme="dark" />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              ['Button', 'A ghost, icon-only Button at the default size: 42 × 32.'],
              ['Icon', 'The theme you would switch to: a moon in light, a sun in dark.'],
              [
                'Name',
                '“Switch to dark theme” or “Switch to light theme”, so the direction is said out loud.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/ThemeControl/CLAUDE.md. Its Figma set has
        // no Docs page of its own, so the record is the only copy.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Wire it up. Out of the box it changes its own icon and nothing else, and the three lines that add the class and remember the choice belong where the rest of the app’s state lives.',
            },
            {
              kind: 'do',
              text: 'Put it where the app-level controls already are — a side rail’s utilities, or a top bar’s actions.',
            },
            {
              kind: 'do',
              text: 'Trust the direction. The icon is the theme you would get rather than the one you are in, and the accessible name says so out loud so nobody has to infer it from a glyph.',
            },
            {
              kind: 'dont',
              text: 'Do not expect it to change the theme by itself. It never touches the document — no class toggle, no storage, no media listener — because the application owns all three.',
            },
            {
              kind: 'dont',
              text: 'Do not add a system option here. Three states are a Segmented Control or a Select, not one button.',
            },
            {
              kind: 'dont',
              text: 'Do not reach for a Switch, and do not add aria-pressed. Neither theme is on, so both would announce an off state that does not exist.',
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
            It is a native button, so the browser handles every key. Nothing here is custom.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            rows={[
              ['Enter', 'Asks for the other theme.'],
              ['Space', 'Asks for the other theme.'],
              ['Tab', 'Moves focus to the next control. A disabled one is skipped.'],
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
                  A native <Code>{'<button>'}</Code>, announced as a button. No{' '}
                  <Code>aria-pressed</Code> and not a switch: neither theme is on.
                </>,
              ],
              [
                'Name',
                '“Switch to dark theme” in light, “Switch to light theme” in dark. It changes with each press, naming the action rather than the state. An aria-label you pass replaces it, for a translation: keep it naming the destination.',
              ],
              ['Icon', 'Hidden. The name already says where it goes.'],
              [
                'Type',
                <>
                  Always <Code>type="button"</Code>, so it never submits a form.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the Semantic Theme tokens, in both themes, at this page’s neutral
            ramp. The icon is the only thing that identifies the control, so it and the focus ring
            need 3:1 (WCAG 2.2 AA, 1.4.11).
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `ThemeControl`, from `src/components/ThemeControl` (Figma set `40004486:27878`). */
export function ThemeControlPage() {
  return (
    <ComponentPage
      title="ThemeControl"
      source="src/components/ThemeControl"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ThemeControlPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
