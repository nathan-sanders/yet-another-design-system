import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router'

import { Button } from '../../src/components/Button'
import { Code } from '../../src/components/Code'
import { CodeBlock } from '../../src/components/CodeBlock'
import { Text } from '../../src/components/Text'
import { Token } from '../../src/components/Token'
import { Callout, DocPage, DocSection } from '../docs/DocPage'

const NEUTRALS = ['Stone', 'Taupe', 'Mauve', 'Mist', 'Olive', 'Slate', 'Gray', 'Zinc', 'Neutral']
const PRIMARIES = [
  'Neutral',
  'Red',
  'Orange',
  'Amber',
  'Yellow',
  'Lime',
  'Green',
  'Emerald',
  'Teal',
  'Cyan',
  'Sky',
  'Blue',
  'Indigo',
  'Violet',
  'Purple',
  'Fuchsia',
  'Pink',
  'Rose',
]
const RADII = ['Default', 'Soft', 'Round', 'Sharp']

const fonts = `import "@fontsource/inter/400.css"
import "@fontsource/inter/600.css"
import "@fontsource/inter/700.css"
import "@fontsource-variable/geist-mono"`

const indexCss = `/* the whole file, in place of @import "tailwindcss" */
@import "./styles/theme.css";`

/**
 * One `<html>` attribute this page lets the reader try: picking a token sets
 * it on the document, so the whole page (rail included) shows the choice, and
 * the code under the tokens says what to write. Leaving the page takes it off
 * again — a preview, not a setting.
 */
function usePreview(attribute: string) {
  const [value, setValue] = useState<string | null>(null)
  useEffect(() => {
    const html = document.documentElement
    if (value) html.setAttribute(attribute, value)
    else html.removeAttribute(attribute)
    return () => html.removeAttribute(attribute)
  }, [attribute, value])
  return [value, setValue] as const
}

/** The row of choices: each a clickable Token, the picked one pressed. */
function Choices({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly string[]
  value: string | null
  onChange: (value: string | null) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const key = option.toLowerCase()
        const pressed = value === key
        return (
          // The pressed state goes on the token's own button (`Token.Action`),
          // which is what a screen reader lands on; the token is a span.
          <Token
            key={key}
            action={
              <Token.Action aria-pressed={pressed} onClick={() => onChange(pressed ? null : key)} />
            }
          >
            {option}
          </Token>
        )
      })}
    </div>
  )
}

/** `Docs / Theming` (`40006679:125239`). */
export function Theming() {
  const [neutral, setNeutral] = usePreview('data-neutral')
  const [primary, setPrimary] = usePreview('data-primary-theme')
  const [radius, setRadius] = usePreview('data-radius')

  return (
    <DocPage
      title="Theming"
      lede="Every component binds to semantic tokens, so re-theming is a small set of token changes, never a component rewrite."
    >
      <DocSection id="how-tokens-flow" title="How tokens flow">
        <Text>
          Figma is the source of truth. Variables are exported as JSON, transformed by a generation
          script, and compiled into the CSS custom properties the components consume.
        </Text>
        <Text className="font-mono">
          Figma → tokens/*.json → generate.py → src/styles/theme.css
        </Text>
        <Text>
          In this repo, when Figma changes, re-export the JSON files into <Code>tokens/</Code> and
          rebuild:
        </Text>
        <CodeBlock code="python3 generate.py" language="bash" languageLabel={false} />
        <Text>
          In a project that uses YADS, <Code>theme.css</Code> came from the registry. Add it again
          to pick up token changes. <Code>-y</Code> skips the CLI's prompt, which cancels by
          default, and <Code>--overwrite</Code> replaces the file:
        </Text>
        <CodeBlock
          code="npx shadcn@latest add @yads/theme -y --overwrite"
          language="bash"
          languageLabel={false}
        />
        <Callout label="Rule of thumb">
          theme.css is generated, in this repo and in yours. Change the tokens and rebuild or re-add
          it; never edit the file by hand.
        </Callout>
        <Text>
          In your app, the theme arrives through one import. <Code>theme.css</Code> brings its own
          Tailwind, so that import is the only line your stylesheet needs.
        </Text>
        <CodeBlock code={indexCss} language="css" title="src/index.css" />
        <Callout label="If you ran shadcn init" color="amber">
          init also wrote shadcn's own theme into this file: Geist as the sans font, its own radius
          scale, and body colors. They come after the import, so they win, and YADS renders in the
          wrong font with the wrong corners. Delete them, so the import above is all that's left.
        </Callout>
        <Text>
          The theme also installs Inter and Geist Mono, the two fonts the tokens name. Import them
          once, in your entry file.
        </Text>
        <CodeBlock code={fonts} language="tsx" title="src/main.tsx" />
      </DocSection>

      <DocSection id="neutral-ramps" title="Neutral ramps">
        <Text>
          Nine ramps ship, with Stone as the default. Pick one to preview it on this page, or set{' '}
          <Code>data-neutral</Code> on the html element, or on one section. Check contrast on the
          non-default ramps.
        </Text>
        <Choices label="Neutral ramp" options={NEUTRALS} value={neutral} onChange={setNeutral} />
        <CodeBlock
          code={`<html data-neutral="${neutral ?? 'taupe'}">`}
          language="html"
          languageLabel={false}
        />
      </DocSection>

      <DocSection id="primary-color" title="Primary color">
        <Text>
          Eighteen accent colors set the primary action color, and each has an inverse version for
          dark surfaces. Set <Code>data-primary-theme</Code> on the html element, or on one section
          to theme only that part of the page.
        </Text>
        <Choices label="Primary color" options={PRIMARIES} value={primary} onChange={setPrimary} />
        <CodeBlock
          code={`<html data-primary-theme="${primary ?? 'blue'}">`}
          language="html"
          languageLabel={false}
        />
      </DocSection>

      <DocSection id="radius" title="Radius">
        <Text>
          Four radius sets reshape every component at once. Default is the house shape; Soft, Round
          and Sharp are the alternatives. Like the others, <Code>data-radius</Code> works on the
          html element or on one section.
        </Text>
        <Choices label="Radius" options={RADII} value={radius} onChange={setRadius} />
        <CodeBlock
          code={`<html data-radius="${radius ?? 'soft'}">`}
          language="html"
          languageLabel={false}
        />
      </DocSection>

      <DocSection id="dark-mode" title="Dark mode">
        <Text>
          Add <Code>class="dark"</Code> to the html element. Components don't need{' '}
          <Code>dark:</Code> variants.
        </Text>
        <CodeBlock code={`<html class="dark">`} language="html" languageLabel={false} />
      </DocSection>

      <DocSection id="try-it-live" title="Try it live">
        <Text>
          Preview fonts, ramps, primary color and radius on real components, then copy theme.css.
        </Text>
        <div>
          <Button render={<RouterLink to="/customize" />}>Open Customize</Button>
        </div>
      </DocSection>
    </DocPage>
  )
}
