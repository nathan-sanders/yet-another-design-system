import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Link } from '../../../src/components/Link'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import { COLLECTIONS, NEUTRALS, RADIUS_MODES, type Collection } from './tokenCollections'

const mono = (text: ReactNode, color?: 'subtle') => (
  <Text render={<span />} mono color={color} className="whitespace-nowrap">
    {text}
  </Text>
)

/** A comma list of `Code`s, as the frame sets value lists. */
const codes = (items: readonly string[]) =>
  items.map((item, i) => (
    <span key={item}>
      {i > 0 && ', '}
      <Code>{item}</Code>
    </span>
  ))

const IN_CODE: Record<string, ReactNode> = {
  'Semantic Theme': (
    <>
      <Code>--color-*</Code>, switched by <Code>.dark</Code>
    </>
  ),
  'Tailwind Colors': (
    <>
      <Code>{'--color-{hue}-{step}'}</Code> ramps
    </>
  ),
  'Design Tokens': codes([
    '--spacing',
    '--text-*',
    '--font-*',
    '--radius-*',
    '--shadow-*',
    '--blur-*',
    '--opacity-*',
    '--border-width-*',
  ]),
  'Neutral Palette': (
    <>
      <Code>--neutral-*</Code>, switched by <Code>data-neutral</Code>
    </>
  ),
  'Primary Theme': (
    <>
      <Code>Action/Primary</Code> and <Code>Input/Selected</Code>, switched by{' '}
      <Code>data-primary-theme</Code>
    </>
  ),
  'Navigation Theme': (
    <>
      Side navigation colors, switched by <Code>data-nav-theme</Code>
    </>
  ),
  'Border Radius': (
    <>
      <Code>--radius-button</Code> and the other roles, switched by <Code>data-radius</Code>
    </>
  ),
}

const COLLECTION_COLUMNS: TableColumn<Collection>[] = [
  { key: 'name', header: 'Collection', width: pixel(170), renderCell: (c) => c.name },
  {
    key: 'variables',
    header: 'Variables',
    width: pixel(100),
    renderCell: (c) => mono(c.variables, 'subtle'),
  },
  { key: 'modes', header: 'Modes', width: pixel(190), renderCell: (c) => c.modes },
  {
    key: 'code',
    header: 'In code',
    width: proportional(1, 240),
    renderCell: (c) => IN_CODE[c.name],
  },
]

interface Switch {
  attr: string
  values: ReactNode
  changes: string
}

const SWITCHES: Switch[] = [
  {
    attr: 'class="dark"',
    values: 'Light by default, dark when present',
    changes: 'Every Semantic Theme color',
  },
  {
    attr: 'data-neutral',
    values: (
      <>
        <Code>{NEUTRALS[0]}</Code> (default), {codes(NEUTRALS.slice(1))}
      </>
    ),
    changes: 'The gray behind surfaces, borders and text',
  },
  {
    attr: 'data-primary-theme',
    values: (
      <>
        <Code>neutral</Code> and 17 hues, each with an <Code>-inverse</Code>
      </>
    ),
    changes: 'Primary actions and selected inputs',
  },
  {
    attr: 'data-nav-theme',
    values: (
      <>
        <Code>canvas</Code> (default), <Code>neutral</Code>, 17 hues, each with an{' '}
        <Code>-inverse</Code>
      </>
    ),
    changes: 'The side navigation',
  },
  { attr: 'data-radius', values: codes(RADIUS_MODES), changes: 'The eight radius roles' },
]

const SWITCH_COLUMNS: TableColumn<Switch>[] = [
  { key: 'attr', header: 'Switch', width: pixel(210), renderCell: (s) => mono(s.attr) },
  { key: 'values', header: 'Values', width: proportional(1, 240), renderCell: (s) => s.values },
  { key: 'changes', header: 'Changes', width: pixel(300), renderCell: (s) => s.changes },
]

interface Foundation {
  page: string
  path: string
  covers: string
  tokens: string
}

const FOUNDATIONS: Foundation[] = [
  {
    page: 'Color',
    path: '/docs/foundations/color',
    covers: 'Surfaces, content, actions, inputs, feedback, decorative, data viz and syntax',
    tokens: '--color-*',
  },
  {
    page: 'Elevation',
    path: '/docs/foundations/elevation',
    covers: 'Drop shadows, inset shadows and blur',
    tokens: '--shadow-*, --blur-*',
  },
  {
    page: 'Icons',
    path: '/docs/foundations/icons',
    covers: 'Lucide sizes, stroke and color',
    tokens: '--icon-stroke-weight',
  },
  {
    page: 'Motion',
    path: '/docs/foundations/motion',
    covers: 'Durations and easing',
    tokens: '--transition-duration-*, --ease-*',
  },
  {
    page: 'Radius',
    path: '/docs/foundations/radius',
    covers: 'The scale and the eight shape roles',
    tokens: '--radius-*',
  },
  {
    page: 'Spacing',
    path: '/docs/foundations/spacing',
    covers: 'The base unit and its steps',
    tokens: '--spacing',
  },
  {
    page: 'Typography',
    path: '/docs/foundations/typography',
    covers: 'Families, weights and the type scale',
    tokens: '--font-*, --text-*',
  },
]

const FOUNDATION_COLUMNS: TableColumn<Foundation>[] = [
  {
    key: 'page',
    header: 'Page',
    width: pixel(140),
    renderCell: (f) => <Link render={<RouterLink to={f.path} />}>{f.page}</Link>,
  },
  { key: 'covers', header: 'Covers', width: proportional(1, 240), renderCell: (f) => f.covers },
  { key: 'tokens', header: 'Tokens', width: pixel(300), renderCell: (f) => mono(f.tokens) },
]

interface ReferenceOnly {
  tokens: string
  values: string
  figma: string
}

const REFERENCE_ONLY: ReferenceOnly[] = [
  { tokens: '--border-width-*', values: '0, 1, 2, 4, 6 and 8px', figma: 'border-width/*' },
  { tokens: '--opacity-*', values: '0 to 100, in steps of 5', figma: 'opacity/*' },
]

const REFERENCE_COLUMNS: TableColumn<ReferenceOnly>[] = [
  { key: 'tokens', header: 'Tokens', width: pixel(240), renderCell: (r) => mono(r.tokens) },
  { key: 'values', header: 'Values', width: proportional(1, 200), renderCell: (r) => r.values },
  { key: 'figma', header: 'Figma', width: pixel(260), renderCell: (r) => mono(r.figma) },
]

const css = `.empty-state {
  color: var(--color-content-subtle);
  padding: calc(var(--spacing) * 6);
  border-radius: var(--radius-container-outer);
  box-shadow: var(--shadow-low);
}`

const html = `<html class="dark" data-neutral="slate" data-primary-theme="blue" data-radius="soft">`

const wrapTop = { textOverflow: 'wrap', verticalAlign: 'top' } as const

/** `Foundations / All tokens` (`40006768:43613`). */
export function AllTokens() {
  return (
    <DocPage
      title="All tokens"
      meta="tokens/*.json → generate.py → src/styles/theme.css"
      lede="Every token in YADS: which Figma collection carries it, what it is called in code, and which switch changes it."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          Tokens come in three layers. Primitives are raw values: Tailwind’s color ramps and the
          Design Tokens scales. Semantic tokens name a job, like <Code>--color-surface-border</Code>
          , and point at a primitive. Theme layers change which primitive a semantic token points
          at.
        </Text>
        <Text>
          Figma is where tokens are designed. They are exported into <Code>tokens/*.json</Code>, and{' '}
          <Code>generate.py</Code> writes <Code>src/styles/theme.css</Code> from those files,
          reading each color’s canonical OKLCH value from Tailwind instead of Figma’s rounded hex.
        </Text>
      </DocSection>

      <DocSection id="collections" title="Collections">
        <Text>The seven Figma variable collections, and where each lands in code.</Text>
        <Table
          label="Figma variable collections"
          columns={COLLECTION_COLUMNS}
          data={COLLECTIONS}
          idKey="name"
          {...wrapTop}
        />
        <Text>
          Primary Theme and Navigation Theme have fewer modes in Figma than in code because of the
          Figma plan, not the design. This file is on the Professional plan, which caps how many
          modes a collection can hold; Primary Theme sits at that cap of ten. The other ramps are
          derived in code from recipes Figma does define, and could move into Figma on a plan with a
          higher cap.
        </Text>
      </DocSection>

      <DocSection id="theme-switches" title="Theme switches">
        <Text>
          Five attributes theme the whole library. Every one works on <Code>{'<html>'}</Code>; all
          but <Code>data-nav-theme</Code> also work on any section of the page.
        </Text>
        <Table
          label="Theme switches"
          columns={SWITCH_COLUMNS}
          data={SWITCHES}
          idKey="attr"
          {...wrapTop}
        />
      </DocSection>

      <DocSection id="foundations" title="Foundations">
        <Text>Where each family is documented in detail.</Text>
        <Table
          label="Foundations pages"
          columns={FOUNDATION_COLUMNS}
          data={FOUNDATIONS}
          idKey="page"
          {...wrapTop}
        />
      </DocSection>

      <DocSection id="reference-only-tokens" title="Reference-only tokens">
        <Text>
          Two families exist so Figma and code name the same values. Tailwind already generates{' '}
          <Code>border-*</Code> and <Code>opacity-*</Code> utilities, so nothing in the library
          reads these variables directly.
        </Text>
        <Table
          label="Reference-only tokens"
          columns={REFERENCE_COLUMNS}
          data={REFERENCE_ONLY}
          idKey="tokens"
          {...wrapTop}
        />
      </DocSection>

      <DocSection id="using-tokens" title="Using tokens">
        <Text>
          Utilities in components, custom properties in hand-written CSS, and the switches once at
          the root.
        </Text>
        <CodeBlock code={css} language="css" title="empty-state.css" lineNumbers />
        <CodeBlock code={html} language="html" title="index.html" lineNumbers />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: 'Reach for a semantic token first. A primitive is for the rare case where no job fits.',
          },
          {
            kind: 'do',
            text: (
              <>
                Change a token in Figma, export it into <Code>tokens/*.json</Code>, then run{' '}
                <Code>generate.py</Code>, so all three stay one source.
              </>
            ),
          },
          {
            kind: 'do',
            text: 'Theme with the switches at the root rather than overriding tokens in a component.',
          },
          {
            kind: 'dont',
            text: (
              <>
                Hand-edit token values in <Code>theme.css</Code>. It is generated, so the next run
                puts the old value back.
              </>
            ),
          },
          {
            kind: 'dont',
            text: (
              <>
                Add a <Code>dark:</Code> variant. Semantic tokens already swap, so a component never
                needs one.
              </>
            ),
          },
        ]}
      />
    </DocPage>
  )
}
