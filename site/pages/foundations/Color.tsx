import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import { PairTable, RampTable, TokenTable, type Ramp } from '../../docs/tokens'
import { steps } from '../../docs/tokenValues'

const SURFACE = [
  'surface-canvas',
  'surface-canvas-transparent',
  'surface-canvas-overlay',
  'surface-background-primary',
  'surface-background-subtle',
  'surface-background-emphasized',
  'surface-overlay-subtle',
  'surface-border',
  'surface-border-emphasized',
  'surface-border-ghost',
  'surface-drop-shadow',
  'surface-inner-shadow',
]

const CONTENT = [
  'content-primary',
  'content-subtle',
  'content-emphasized',
  'content-inverse',
  'content-danger',
]

const INPUT_AND_FOCUS = [
  'input-background',
  'input-border',
  'input-border-hover',
  'input-selected',
  'input-selected-foreground',
  'focus-focus-inner-border',
  'focus-focus-outer-border',
]

const SYNTAX = [
  'keyword',
  'string',
  'comment',
  'number',
  'function',
  'type',
  'variable',
  'operator',
  'constant',
  'tag',
  'attribute',
  'property',
  'punctuation',
  'background',
  'added',
  'removed',
  'diff-header',
  'added-marker',
  'removed-marker',
].map((role) => `syntax-${role}`)

const ACTION_VARIANTS = ['Primary', 'Secondary', 'Destructive', 'Ghost', 'Overlay', 'Link'] as const
const ACTION_ROLES = [
  { key: 'foreground', header: 'Foreground' },
  { key: 'foreground-hover', header: 'Fg hover' },
  { key: 'background', header: 'Background' },
  { key: 'background-hover', header: 'Bg hover' },
  { key: 'border', header: 'Border' },
  { key: 'border-hover', header: 'Border hover' },
]
/** Which roles each variant has: Overlay draws no border, Link only text. */
const ACTION_HAS: Record<(typeof ACTION_VARIANTS)[number], readonly string[]> = {
  Primary: ['foreground', 'background', 'background-hover', 'border', 'border-hover'],
  Secondary: ['foreground', 'background', 'background-hover', 'border', 'border-hover'],
  Destructive: ['foreground', 'background', 'background-hover', 'border', 'border-hover'],
  Ghost: ['foreground', 'background', 'background-hover', 'border', 'border-hover'],
  Overlay: ['foreground', 'background', 'background-hover'],
  Link: ['foreground', 'foreground-hover'],
}
const actionToken = (variant: (typeof ACTION_VARIANTS)[number], role: string) =>
  ACTION_HAS[variant].includes(role) ? `action-${variant.toLowerCase()}-${role}` : null

const THREE_ROLES = [
  { key: 'background', header: 'Background' },
  { key: 'highlight', header: 'Highlight' },
  { key: 'foreground', header: 'Foreground' },
]

const STATUSES = ['Success', 'Info', 'Warning', 'Danger'] as const
const feedbackToken = (status: string, role: string) => `feedback-${status.toLowerCase()}-${role}`

const HUES = [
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
  'Neutral',
] as const
const decorativeToken = (hue: string, role: string) => `decorative-${hue.toLowerCase()}-${role}`

const DATA_VIZ: Ramp[] = [
  {
    name: 'Categorical',
    pattern: '--color-data-viz-categorical-{01–12}',
    tokens: steps('data-viz-categorical-', 12),
  },
  {
    name: 'Categorical utility',
    pattern: '--color-data-viz-categorical-{benchmark…}',
    tokens: ['benchmark', 'benchmark-alt', 'placeholder'].map((t) => `data-viz-categorical-${t}`),
  },
  {
    name: 'Diverging',
    pattern: '--color-data-viz-diverging-{neg-08…pos-08}',
    tokens: [
      ...steps('data-viz-diverging-neg-', 8).reverse(),
      ...steps('data-viz-diverging-pos-', 8),
    ],
  },
  {
    name: 'Mono A',
    pattern: '--color-data-viz-mono-a{01–10}',
    tokens: steps('data-viz-mono-a', 10),
  },
  {
    name: 'Mono B',
    pattern: '--color-data-viz-mono-b{01–10}',
    tokens: steps('data-viz-mono-b', 10),
  },
  {
    name: 'Mono C',
    pattern: '--color-data-viz-mono-c{01–10}',
    tokens: steps('data-viz-mono-c', 10),
  },
  {
    name: 'Sentiment',
    pattern: '--color-data-viz-sentiment-{positive…}',
    tokens: ['positive', 'neutral', 'negative'].map((t) => `data-viz-sentiment-${t}`),
  },
]

const utility = `<div className="bg-surface-background-primary border border-surface-border">
  <p className="text-content-primary">Quarterly report</p>
  <p className="text-content-subtle">Updated 2 hours ago</p>
</div>`

const variable = `.callout {
  background: var(--color-feedback-info-background);
  color: var(--color-feedback-info-foreground);
}`

/** `Foundations / Color` (`40006711:19384`). */
export function Color() {
  return (
    <DocPage
      title="Color"
      meta="src/styles/theme.css · Figma: Semantic Theme"
      lede="Semantic color tokens for surfaces, content, actions, inputs, feedback and data."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          Color tokens are named for the job they do, not the color they are. Bind{' '}
          <Code>Surface/Border</Code> because you’re drawing a divider, not because it happens to be
          the right gray.
        </Text>
        <Text>
          Every token has a Light and a Dark value. Add <Code>class="dark"</Code> to any ancestor
          and the whole set swaps, so components never need a <Code>dark:</Code> variant.
        </Text>
        <Text>
          Tokens resolve through two theme layers: the Neutral Palette (nine neutral ramps) and the
          Primary Theme (18 accent colors, each with an inverse, so 36 modes). Change either mode on
          a frame, or <Code>data-neutral</Code> and <Code>data-primary-theme</Code> in code, and
          everything below re-resolves.
        </Text>
      </DocSection>

      <DocSection id="surface" title="Surface">
        <Text>
          Layers from back to front: canvas, then background, then overlay. Borders separate
          surfaces that sit at the same level. Shadow colors are tokens too, so shadows deepen in
          dark mode instead of vanishing.
        </Text>
        <TokenTable label="Surface tokens" tokens={SURFACE} />
      </DocSection>

      <DocSection id="content" title="Content">
        <Text>
          Text and icons. Primary for body copy, Subtle for supporting text, Emphasized for anything
          that needs to step forward. Inverse sits on Emphasized backgrounds.
        </Text>
        <TokenTable label="Content tokens" tokens={CONTENT} />
      </DocSection>

      <DocSection id="action" title="Action">
        <Text>
          One set per button appearance. Pick the variant by intent, then the role by what you’re
          painting. Each cell shows Light, then Dark. Tokens follow{' '}
          <Code>
            --color-action-{'{variant}'}-{'{role}'}
          </Code>
          .
        </Text>
        <PairTable
          label="Action tokens"
          rowHeader="Variant"
          rows={ACTION_VARIANTS}
          roles={ACTION_ROLES}
          token={actionToken}
          firstColumn={128}
        />
      </DocSection>

      <DocSection id="input-and-focus" title="Input and focus">
        <Text>
          Form controls and the two-ring focus indicator. The inner ring separates the outer ring
          from the control, so focus reads on any surface.
        </Text>
        <TokenTable label="Input and focus tokens" tokens={INPUT_AND_FOCUS} />
      </DocSection>

      <DocSection id="feedback" title="Feedback">
        <Text>
          Status colors for alerts, banners, toasts and badges. Background fills the container,
          Highlight carries the icon and accent, and Foreground is the text that sits on Background.
          Tokens follow{' '}
          <Code>
            --color-feedback-{'{status}'}-{'{role}'}
          </Code>
          .
        </Text>
        <PairTable
          label="Feedback tokens"
          rowHeader="Status"
          rows={STATUSES}
          roles={THREE_ROLES}
          token={feedbackToken}
        />
      </DocSection>

      <DocSection id="decorative" title="Decorative">
        <Text>
          Eighteen hues for categorizing things that carry no status: tags, avatars, labels,
          calendar entries. Same three roles as Feedback, following{' '}
          <Code>
            --color-decorative-{'{hue}'}-{'{role}'}
          </Code>
          .
        </Text>
        <PairTable
          label="Decorative tokens"
          rowHeader="Hue"
          rows={HUES}
          roles={THREE_ROLES}
          token={decorativeToken}
        />
      </DocSection>

      <DocSection id="syntax" title="Syntax">
        <Text>
          Highlighting for the Code and Code Block components. Diff backgrounds are 25% tints so the
          code on top keeps its own colors.
        </Text>
        <TokenTable label="Syntax tokens" tokens={SYNTAX} />
      </DocSection>

      <DocSection id="data-viz" title="Data viz">
        <Text>
          Chart colors. Categorical for unordered series, Diverging for values either side of a
          midpoint, Mono for ordered ramps. Sentiment colors stay the same in both modes. Usage
          guidance lives on the Data Viz pages.
        </Text>
        <RampTable label="Data viz ramps" ramps={DATA_VIZ} />
      </DocSection>

      <DocSection id="using-color-tokens" title="Using color tokens">
        <Text>
          Every token ships as a Tailwind utility and a CSS custom property with the same name.
          Reach for the utility in components, and use the variable when you’re writing CSS. In
          Figma, bind the variable from the Semantic Theme collection.
        </Text>
        <CodeBlock code={utility} language="tsx" title="ReportCard.tsx" />
        <CodeBlock code={variable} language="css" title="callout.css" />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: (
              <>
                Choose a token by its job. A divider is <Code>Surface/Border</Code> even when
                another token resolves to the same gray.
              </>
            ),
          },
          {
            kind: 'do',
            text: 'Keep Feedback and Decorative roles together. Foreground is contrast-checked against its own Background, not any background.',
          },
          {
            kind: 'do',
            text: 'Pair Focus Inner Border with Focus Outer Border for every focus ring.',
          },
          {
            kind: 'dont',
            text: 'Don’t bind a primitive from Tailwind Colors or the Neutral Palette in a component. It won’t follow dark mode or the theme.',
          },
          {
            kind: 'dont',
            text: (
              <>
                Don’t write <Code>dark:</Code> variants for color. The dark class already swaps
                every token.
              </>
            ),
          },
          {
            kind: 'dont',
            text: 'Don’t signal status with Decorative or Data viz colors. Status belongs to Feedback, which keeps its meaning across themes.',
          },
        ]}
      />
    </DocPage>
  )
}
