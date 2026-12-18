import { CodeBlock } from '../../src/components/CodeBlock'
import { Text } from '../../src/components/Text'
import { Callout } from './DocPage'

const indexCss = `/* the whole file, in place of @import "tailwindcss" */
@import "./styles/theme.css";`

const fonts = `import "@fontsource/inter/400.css"
import "@fontsource/inter/600.css"
import "@fontsource/inter/700.css"
import "@fontsource-variable/geist-mono"`

/**
 * The theme's setup after `add @yads/theme`: the stylesheet, the warning about
 * what `shadcn init` left in it, and the fonts. Getting started and every
 * component page's Usage say it the same way, so it is written once.
 */
export function ThemeSetup() {
  return (
    <>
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
    </>
  )
}
