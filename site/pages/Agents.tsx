import { Code } from '../../src/components/Code'
import { CodeBlock } from '../../src/components/CodeBlock'
import { Link } from '../../src/components/Link'
import { Text } from '../../src/components/Text'
import { BestPractices } from '../docs/BestPractices'
import { Callout, DocPage, DocSection } from '../docs/DocPage'
import { DESIGN_SKILL, SITE } from '../paths'

const markdown = `${SITE}/llms.txt                          # every page, with a line on each
${SITE}/docs/components/button.md         # one page: props, examples, rules
${SITE}/docs/foundations/color.md`

const componentsJson = `{
  "registries": {
    "@yads": "${SITE}/r/{name}.json"
  }
}`

const mcp = `npx shadcn@latest mcp init --client claude    # or cursor, vscode, codex, opencode`

const rules = `## UI

Build UI with Yet Another Design System (YADS).

- Docs index: ${SITE}/llms.txt. It links every component's page; read that
  page before using the component for the first time.
- Add a component with \`npx shadcn@latest add @yads/<name>\`, then import it from
  \`@/components/<Name>\`. Use one that exists before writing your own.
- Color comes from semantic tokens: \`bg-surface-background-primary\`,
  \`text-content-subtle\`, \`border-surface-border\`. Never a palette class
  (\`bg-blue-500\`), \`text-white\`, or a hex.
- Never write \`dark:\` for color. The tokens change with the theme.
- Round with a role: \`rounded-button\`, \`rounded-input\`, \`rounded-container-outer\`.
- Three weights exist: \`font-normal\`, \`font-semibold\`, \`font-bold\`.
  \`font-medium\` paints nothing.
- Body text is \`text-base\`, which is 14px. \`text-sm\` is 12px.
- Icons are components from \`lucide-react\`.
- Never edit \`styles/theme.css\`. It is generated.
- To design a screen that has no mockup, follow the yads-design skill first:
  ${SITE}${DESIGN_SKILL}`

const skill = `npx shadcn@latest add @yads/design-skill`

const prompt = `Build a team settings page: a table of members with their role and status,
an "Invite member" button that opens a dialog with an email field and a role
picker, and an empty state. Use YADS. Read each component's page first.`

/** Written in code, with no Figma frame: the page Home's agent card leads to. */
export function Agents() {
  return (
    <DocPage
      title="Build with an agent"
      lede="Every page here is also a Markdown file, and every component installs with one command, so a coding agent can read the docs and build from them on its own."
    >
      <DocSection id="give-it-the-docs" title="Give it the docs">
        <Text>
          Add <Code>.md</Code> to the address of any page to get it as Markdown: what the component
          is for, its props, its examples as code, and its best practices. Start an agent at{' '}
          <Link href="/llms.txt">llms.txt</Link>, which lists every page.
        </Text>
        <CodeBlock code={markdown} language="bash" languageLabel={false} />
      </DocSection>

      <DocSection id="connect-the-registry" title="Connect the registry">
        <Text>
          Point the shadcn CLI at the YADS registry, as Getting started does. An agent that can run
          commands needs nothing else.
        </Text>
        <CodeBlock code={componentsJson} language="json" title="components.json" />
        <Text>
          The CLI also comes with an MCP server, which lets an agent search the registry, read a
          component's source and get its install command. It reads the same{' '}
          <Code>components.json</Code>. Run this once in your project, then restart the agent.
        </Text>
        <CodeBlock code={mcp} language="bash" languageLabel={false} />
      </DocSection>

      <DocSection id="tell-it-the-rules" title="Tell it the rules">
        <Text>
          Agents know Tailwind's own colors and weights well, and reach for them. Paste this into
          the file your agent reads at the start of every session: <Code>AGENTS.md</Code>, or{' '}
          <Code>CLAUDE.md</Code> for Claude Code.
        </Text>
        <CodeBlock code={rules} language="markdown" title="AGENTS.md" wrap />
        <Callout label="Rule of thumb">
          If an agent picks a raw color, it hasn't found the token. Send it to the Color page before
          you fix the value by hand.
        </Callout>
      </DocSection>

      <DocSection id="teach-it-the-design" title="Teach it the design">
        <Text>
          The component pages say how each part works. The design skill says how to put them
          together: what goes first, how dense a page is, which pattern fits, and how the words
          read. It comes from the three demo apps, and it is for screens that have no mockup.
        </Text>
        <CodeBlock code={skill} language="bash" languageLabel={false} />
        <Text>
          This adds <Code>yads-design</Code> to <Code>.claude/skills</Code>, where Claude Code finds
          it by itself. For another agent, move the folder to where it looks for skills, or give it
          the address of <Link href={DESIGN_SKILL}>the skill file</Link>.
        </Text>
      </DocSection>

      <DocSection id="ask-for-something" title="Ask for something">
        <Text>
          Say what the screen is for and what is on it, and let the agent pick the components. This
          one needs a Table, a Badge, a Dialog and a form.
        </Text>
        <CodeBlock code={prompt} language="plaintext" title="Prompt" wrap />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: 'Add the theme yourself before the agent starts, so the first screen it builds has the tokens.',
          },
          {
            kind: 'do',
            text: 'Ask it to read a component’s page before using that component for the first time.',
          },
          {
            kind: 'do',
            text: 'Look at the result in light and dark. A raw color shows up in the mode nobody checked.',
          },
          {
            kind: 'dont',
            text: 'Do not let it restyle a component to fit one screen. Look for the prop first.',
          },
          {
            kind: 'dont',
            text: 'Do not let it edit theme.css. Set an attribute from the Theming page, or change the tokens.',
          },
        ]}
      />
    </DocPage>
  )
}
