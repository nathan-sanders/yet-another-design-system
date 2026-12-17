import { Link as RouterLink } from 'react-router'

import { ClickableCard } from '../../src/components/Card'
import { Code } from '../../src/components/Code'
import { CodeBlock } from '../../src/components/CodeBlock'
import { Text } from '../../src/components/Text'
import { Callout, DocPage, DocSection } from '../docs/DocPage'
import { GITHUB, STORYBOOK } from '../paths'

const componentsJson = `{
  "registries": {
    "@yads": "https://yet-ds.com/r/{name}.json"
  }
}`

const add = `npx shadcn@latest add @yads/theme           # theme.css: every token, light and dark
npx shadcn@latest add @yads/button @yads/radial`

const indexCss = `/* the whole file, in place of @import "tailwindcss" */
@import "./styles/theme.css";`

const fonts = `import "@fontsource/inter/400.css"
import "@fontsource/inter/600.css"
import "@fontsource/inter/700.css"
import "@fontsource-variable/geist-mono"`

const usage = `import { Button } from "@/components/Button"`

const clone = `git clone ${GITHUB}
cd yet-another-design-system
npm install
npm run dev          # token playground at localhost:5173
npm run storybook    # component library at localhost:6006`

const layout = `tokens/                  # Figma exports, the input to generate.py
generate.py              # tokens/*.json → src/styles/theme.css
src/styles/theme.css     # generated, do not hand-edit
src/components/          # one folder per component
.storybook/              # loads theme.css, adds the light/dark switch`

/** `Docs / Getting started` (`40006691:13096`). */
export function GettingStarted() {
  return (
    <DocPage
      title="Getting started"
      lede="Yet Another Design System is a set of React components you copy into your own project with the shadcn CLI, so the code is yours to read and change. Figma is the source of truth for every token they use."
    >
      <DocSection id="quick-start" title="Quick start">
        <Text>
          Start from a React 19 project with Tailwind CSS v4 and a <Code>components.json</Code> from{' '}
          <Code>npx shadcn@latest init</Code>. Then point the CLI at the YADS registry.
        </Text>
        <CodeBlock code={componentsJson} language="json" title="components.json" />
        <Text>
          Add the theme once, then components as you need them. Each component brings the YADS
          pieces it depends on, so Radial also brings the shared chart parts.
        </Text>
        <CodeBlock code={add} language="bash" languageLabel={false} />
        <Text>
          The theme brings its own Tailwind import, so it is the only line your stylesheet needs.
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
        <Text>
          Each component lands in its own folder under <Code>components/</Code>, and the code is now
          yours.
        </Text>
        <CodeBlock code={usage} language="tsx" languageLabel={false} />
      </DocSection>

      <DocSection id="the-semantic-layer" title="The semantic layer">
        <Text>
          The system is built in three tiers. Always design and build against the top tier, never
          reach past it into the raw values.
        </Text>
        <Text>
          <Text render={<strong />} weight="bold">
            1. Primitives
          </Text>{' '}
          The raw material: Tailwind's color scales expressed in OKLCH, plus the base spacing,
          radius, and type ramps.
        </Text>
        <Text>
          <Text render={<strong />} weight="bold">
            2. Semantic tokens
          </Text>{' '}
          The vocabulary you actually design with. Primitives are mapped to intent-based names so a
          value carries purpose, not just a hue.
        </Text>
        <Text>
          <Text render={<strong />} weight="bold">
            3. Components
          </Text>{' '}
          Every component is bound to variables at the semantic tier. Nothing is hardcoded.
        </Text>
        <Callout label="Rule of thumb">
          If you're picking a raw color or pixel value by hand, stop: there's a semantic token for
          that. If there isn't, that's a gap worth raising.
        </Callout>
      </DocSection>

      <DocSection id="working-on-yads" title="Working on YADS itself">
        <Text>
          To change the system rather than use it, clone the repo. Storybook is the workbench, and
          the token playground previews theme changes.
        </Text>
        <CodeBlock code={clone} language="bash" languageLabel={false} />
        <CodeBlock code={layout} language="bash" languageLabel={false} />
      </DocSection>

      <DocSection id="next-steps" title="Next steps">
        <div className="grid gap-3 sm:grid-cols-2">
          <NextStep
            title="Theming"
            description="Switch neutral ramps and dark mode, and see how tokens reach the code."
            to="/docs/theming"
          />
          <NextStep
            title="Components"
            description="Browse every component with its props, examples and accessibility notes."
            href={STORYBOOK}
          />
        </div>
      </DocSection>
    </DocPage>
  )
}

function NextStep({
  title,
  description,
  to,
  href,
}: {
  title: string
  description: string
  to?: string
  href?: string
}) {
  return (
    <ClickableCard
      href={href}
      render={to ? <RouterLink to={to} /> : undefined}
      className="flex flex-col items-start gap-2"
    >
      <Text weight="semibold">{title}</Text>
      <Text color="subtle">{description}</Text>
    </ClickableCard>
  )
}
