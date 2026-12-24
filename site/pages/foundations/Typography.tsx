import type { ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import { TYPE_SCALE, type TypeStep } from './typeScale'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 &@#$%'

/** One family in the Families card: its token and name, a 3xl line, and its glyphs. */
function Family({ token, name, mono }: { token: string; name: string; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline gap-3 whitespace-nowrap">
        <Text render={<span />} mono>
          {token}
        </Text>
        <Text render={<span />} size="sm" color="subtle">
          {name}
        </Text>
      </div>
      {/* text-3xl brings Figma's −2% tracking, as text-3xl/normal and /mono regular carry. */}
      <Text data-demo mono={mono} color="emphasized" className="text-3xl">
        The quick brown fox jumps
      </Text>
      <Text data-demo mono={mono} color="subtle">
        {GLYPHS}
      </Text>
    </div>
  )
}

interface Weight {
  token: string
  value: number
  style: string
  className: string
}

const WEIGHTS: Weight[] = [
  { token: '--font-weight-normal', value: 400, style: '*/normal', className: 'font-normal' },
  { token: '--font-weight-semibold', value: 600, style: '*/semibold', className: 'font-semibold' },
  { token: '--font-weight-bold', value: 700, style: '*/bold', className: 'font-bold' },
]

const mono = (text: ReactNode, color?: 'subtle') => (
  <Text render={<span />} mono color={color} className="whitespace-nowrap">
    {text}
  </Text>
)

const WEIGHT_COLUMNS: TableColumn<Weight>[] = [
  { key: 'token', header: 'Token', width: pixel(220), renderCell: (w) => mono(w.token) },
  {
    key: 'value',
    header: 'Value',
    width: pixel(80),
    renderCell: (w) => mono(String(w.value), 'subtle'),
  },
  { key: 'style', header: 'Figma style', width: pixel(150), renderCell: (w) => mono(w.style) },
  {
    key: 'specimen',
    header: 'Specimen',
    width: proportional(1, 220),
    renderCell: (w) => (
      <Text
        render={<span />}
        color="emphasized"
        className={`text-xl whitespace-nowrap ${w.className}`}
      >
        The quick brown fox
      </Text>
    ),
  },
]

/*
 * Figma's four columns need 492px: Token, Size and Line height at their
 * content plus padding (120 + 80 + 110), and a specimen column as wide as its
 * widest word, "Quick" at 60px (158 + 24), inside the frame's 1px borders, so
 * the Scale section switches at `@min-[494px]`. Narrower than that, which is a
 * 1024px window with the contents rail open or any phone, it shows
 * FOLDED_SCALE_COLUMNS, so the specimen keeps the room instead of the table
 * scrolling sideways.
 */
const SPECIMEN_MIN = 182

/** Wraps between words, so a narrow column shows the step's line height too. */
const specimen = (s: TypeStep) => (
  <Text render={<span />} color="emphasized" className={s.className}>
    {s.specimen}
  </Text>
)

const SCALE_COLUMNS: TableColumn<TypeStep>[] = [
  { key: 'token', header: 'Token', width: pixel(120), renderCell: (s) => mono(s.token) },
  {
    key: 'size',
    header: 'Size',
    width: pixel(80),
    renderCell: (s) => mono(`${s.size}px`, 'subtle'),
  },
  {
    key: 'lineHeight',
    header: 'Line height',
    width: pixel(110),
    renderCell: (s) => mono(`${s.lineHeight}px`, 'subtle'),
  },
  {
    key: 'specimen',
    header: 'Specimen',
    width: proportional(1, SPECIMEN_MIN),
    renderCell: (s) => specimen(s),
  },
]

const FOLDED_SCALE_COLUMNS: TableColumn<TypeStep>[] = [
  {
    key: 'token',
    header: 'Token',
    width: pixel(120),
    renderCell: (s) => (
      <span className="flex flex-col gap-1">
        {mono(s.token)}
        {mono(`${s.size} / ${s.lineHeight}px`, 'subtle')}
      </span>
    ),
  },
  {
    key: 'specimen',
    header: 'Specimen',
    width: proportional(1, SPECIMEN_MIN),
    renderCell: (s) => specimen(s),
  },
]

interface Style {
  variant: string
  example: ReactNode
  use: string
}

const EXAMPLE = 'Updated 2 hours ago'

const STYLES: Style[] = [
  {
    variant: 'normal',
    example: <Text render={<span />}>{EXAMPLE}</Text>,
    use: 'Body copy, table cells, descriptions.',
  },
  {
    variant: 'semibold',
    example: (
      <Text render={<span />} weight="semibold">
        {EXAMPLE}
      </Text>
    ),
    use: 'Labels, buttons, emphasis inside a sentence.',
  },
  {
    variant: 'bold',
    example: (
      <Text render={<span />} weight="bold">
        {EXAMPLE}
      </Text>
    ),
    use: 'Titles and section headings, like the ones on this page.',
  },
  {
    variant: 'italic regular',
    example: (
      <Text render={<span />} italic>
        {EXAMPLE}
      </Text>
    ),
    use: 'Italic counterpart of normal. Semibold and bold italics exist too.',
  },
  {
    variant: 'underlined',
    example: (
      <Text render={<span />} className="underline">
        {EXAMPLE}
      </Text>
    ),
    use: 'Inline links.',
  },
  {
    variant: 'mono regular',
    example: mono('--text-base'),
    use: 'Code, tokens, keys and any value someone might copy.',
  },
  {
    variant: 'mono bold',
    example: (
      <Text render={<span />} mono weight="bold">
        --text-base
      </Text>
    ),
    use: 'Emphasis inside code.',
  },
]

const STYLE_COLUMNS: TableColumn<Style>[] = [
  { key: 'variant', header: 'Variant', width: pixel(168), renderCell: (s) => mono(s.variant) },
  { key: 'example', header: 'Example', width: pixel(248), renderCell: (s) => s.example },
  { key: 'use', header: 'Use for', width: proportional(1, 240) },
]

const utilities = `<h2 className="text-lg font-bold text-content-primary">Weekly report</h2>
<p className="text-base text-content-subtle">Updated 2 hours ago</p>
<code className="font-mono text-sm">--text-base</code>`

const variables = `.caption {
  font-size: var(--text-sm);
  line-height: var(--text-sm--line-height);
  font-weight: var(--font-weight-semibold);
}`

/** `Foundations / Typography` (`40006763:37732`). */
export function Typography() {
  return (
    <DocPage
      title="Typography"
      meta="src/styles/theme.css · Figma: Text styles"
      lede="Inter for interface text, Geist Mono for anything you could type. Three weights, and a scale where each size carries its own line height."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          Every size ships with its line height. <Code>text-base</Code> sets{' '}
          <Code>--text-base</Code> and <Code>--text-base--line-height</Code> together, so no
          component has to remember the pairing, and the Figma text style carries the same pair.
        </Text>
        <Text>
          The scale is Figma’s, not Tailwind’s. <Code>text-base</Code> is 14px, not 16, and{' '}
          <Code>text-sm</Code> is 12px. Everything sits one notch lower than Tailwind’s
          documentation, which is the most common surprise when reading this code.
        </Text>
        <Text>
          Both families are self-hosted through <Code>@fontsource</Code>, so the system never
          depends on a font CDN being reachable.
        </Text>
      </DocSection>

      <DocSection id="families" title="Families">
        <div className="flex flex-col gap-6 rounded-lg border border-surface-border bg-surface-background-primary p-6">
          <Family token="--font-sans" name="Inter" />
          <Family token="--font-mono" name="Geist Mono" mono />
        </div>
      </DocSection>

      <DocSection id="weights" title="Weights">
        <Text>Three, and no more. A system with five weights has two nobody can tell apart.</Text>
        <Table label="Font weights" columns={WEIGHT_COLUMNS} data={WEIGHTS} idKey="token" />
      </DocSection>

      <DocSection id="scale" title="Scale">
        <Text>
          Each step sets its own line height, and from <Code>3xl</Code> up a −2% letter spacing that
          tightens large type. The <Code>text-*</Code> class brings both. Figma carries{' '}
          <Code>xs</Code> through <Code>6xl</Code>; code adds <Code>7xl</Code>, <Code>8xl</Code> and{' '}
          <Code>9xl</Code> (72, 96 and 128px) for display sizes, tracked like <Code>6xl</Code>.
        </Text>
        {/* The article's width picks the table, so it is right on first paint. */}
        <div className="@container">
          <div className="hidden @min-[494px]:block">
            <Table
              label="Type scale"
              columns={SCALE_COLUMNS}
              data={TYPE_SCALE}
              idKey="token"
              verticalAlign="top"
            />
          </div>
          <div data-demo className="@min-[494px]:hidden">
            <Table
              label="Type scale"
              columns={FOLDED_SCALE_COLUMNS}
              data={TYPE_SCALE}
              idKey="token"
              verticalAlign="top"
            />
          </div>
        </div>
      </DocSection>

      <DocSection id="text-styles" title="Text styles">
        <Text>
          Each size has nine styles in Figma: the three weights, their italics, an underlined style
          and two mono weights, 90 in all. They are named{' '}
          <Code>
            text-{'{size}'}/{'{variant}'}
          </Code>
          .
        </Text>
        <Table
          label="Text styles"
          columns={STYLE_COLUMNS}
          data={STYLES}
          idKey="variant"
          textOverflow="wrap"
          verticalAlign="top"
        />
      </DocSection>

      <DocSection id="using-type-tokens" title="Using type tokens">
        <Text>
          Pick a size utility and a weight utility. The size brings its line height, and color comes
          from the Content tokens.
        </Text>
        <CodeBlock code={utilities} language="tsx" title="ReportTitle.tsx" lineNumbers />
        <CodeBlock code={variables} language="css" title="caption.css" lineNumbers />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: (
              <>
                Pick a size and let its line height come with it. Override <Code>leading-*</Code>{' '}
                only for a measured reason.
              </>
            ),
          },
          {
            kind: 'do',
            text: 'Apply a Figma text style rather than setting family, size and line height by hand, so the node follows the scale.',
          },
          {
            kind: 'do',
            text: 'Set tokens, code, keyboard keys and copyable values in Geist Mono.',
          },
          {
            kind: 'dont',
            text: (
              <>
                Use <Code>font-medium</Code>. YADS has three weights, so it paints nothing and the
                text silently stays normal.
              </>
            ),
          },
          {
            kind: 'dont',
            text: (
              <>
                Read sizes off Tailwind’s docs. Here <Code>text-base</Code> is 14px and{' '}
                <Code>text-sm</Code> is 12px.
              </>
            ),
          },
        ]}
      />
    </DocPage>
  )
}
