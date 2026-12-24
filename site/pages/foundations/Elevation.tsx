import type { ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import {
  BLUR_SCALE,
  DIRECTIONAL,
  HEIGHTS,
  INSET_SHADOWS,
  SHADOWS,
  type BlurStep,
  type Shadow,
} from './elevationScale'

const mono = (text: ReactNode, color?: 'subtle') => (
  <Text render={<span />} mono color={color} className="whitespace-nowrap">
    {text}
  </Text>
)

const byToken = (token: string) => SHADOWS.find((s) => s.token === token)!

/** One demo tile and its label, as the frame's Shadows and Inset rows draw them. */
function Tile({ label, className }: { label: string; className: string }) {
  return (
    <div className="flex min-w-0 flex-1 basis-24 flex-col items-start gap-3">
      <div
        aria-hidden
        className={`h-20 w-full rounded-lg bg-surface-background-primary ${className}`}
      />
      <Text size="sm" mono color="subtle" className="whitespace-nowrap">
        {label}
      </Text>
    </div>
  )
}

const SHADOW_COLUMNS: TableColumn<Shadow>[] = [
  {
    key: 'token',
    header: 'Token',
    width: pixel(200),
    renderCell: (s) => mono(`--shadow-${s.token}`),
  },
  { key: 'figma', header: 'Figma style', width: pixel(120), renderCell: (s) => s.figma },
  {
    key: 'offset',
    header: 'Offset · blur',
    width: pixel(130),
    renderCell: (s) => mono(`${s.x} ${s.y} · ${s.blur}`, 'subtle'),
  },
  {
    key: 'used',
    header: 'Used in',
    width: proportional(1, 200),
    renderCell: (s) => s.usedIn || <Text color="subtle">—</Text>,
  },
]

interface Height {
  height: string
  for: string
  examples: string
}

const CHOOSING: Height[] = [
  {
    height: 'low',
    for: 'Surfaces that rest on the page and scroll with it.',
    examples: 'Cards, panels, tooltips',
  },
  {
    height: 'medium',
    for: 'Popups that float over content and close when you click away.',
    examples: 'Menus, popovers, select lists, toasts',
  },
  {
    height: 'high',
    for: 'Modal surfaces that block the page until they are dismissed.',
    examples: 'Dialogs, drawers',
  },
]

const CHOOSING_COLUMNS: TableColumn<Height>[] = [
  { key: 'height', header: 'Height', width: pixel(120), renderCell: (h) => mono(h.height) },
  { key: 'for', header: 'For', width: proportional(1, 240), renderCell: (h) => h.for },
  {
    key: 'examples',
    header: 'Examples',
    width: proportional(1, 200),
    renderCell: (h) => h.examples,
  },
]

const BLUR_COLUMNS: TableColumn<BlurStep>[] = [
  { key: 'token', header: 'Token', width: pixel(250), renderCell: (b) => mono(`--blur-${b.step}`) },
  {
    key: 'value',
    header: 'Value',
    width: pixel(130),
    renderCell: (b) => mono(`${b.px}px`, 'subtle'),
  },
  {
    key: 'figma',
    header: 'Figma variable',
    width: proportional(1, 160),
    renderCell: (b) => mono(`blur/${b.step}`),
  },
]

const utility = `<div role="menu" className="rounded-container-outer bg-surface-background-primary shadow-medium">
  <MenuItem>Duplicate</MenuItem>
</div>`

const css = `.floating-toolbar {
  box-shadow: var(--shadow-medium);
}`

/** `Foundations / Elevation` (`40006765:40431`). */
export function Elevation() {
  return (
    <DocPage
      title="Elevation"
      meta="src/styles/theme.css · Figma: Elevation effect styles"
      lede="Height is a shadow, and the shadow’s color is a token, so the scale is written once and works in both themes."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          Every shadow ends in <Code>var(--surface-drop-shadow)</Code>. The color is a semantic
          token, so shadows deepen in dark mode instead of vanishing, and there is no second set of
          shadow tokens to keep in step.
        </Text>
        <Text>
          Four heights, plus directional variants for surfaces that open upward or slide in from a
          side. In Figma each one is an effect style under <Code>Elevation/Drop Shadow</Code>.
        </Text>
      </DocSection>

      <DocSection id="drop-shadows" title="Drop shadows">
        <Text>
          The four heights, then the directional variants. Shown on the canvas surface, where
          floating things usually sit.
        </Text>
        <div
          data-demo
          className="flex flex-col gap-12 rounded-lg border border-surface-border bg-surface-canvas p-8"
        >
          {[HEIGHTS, DIRECTIONAL].map((row) => (
            <div key={row[0]} className="flex flex-wrap gap-6">
              {row.map((token) => (
                <Tile key={token} label={token} className={byToken(token).className} />
              ))}
            </div>
          ))}
        </div>
        <Table
          label="Drop shadows"
          columns={SHADOW_COLUMNS}
          data={SHADOWS}
          idKey="token"
          textOverflow="wrap"
          verticalAlign="top"
        />
      </DocSection>

      <DocSection id="choosing-a-height" title="Choosing a height">
        <Text>
          Pick by behavior, not by how important something feels. The higher a surface sits, the
          more of the page it interrupts.
        </Text>
        <Table
          label="Choosing a height"
          columns={CHOOSING_COLUMNS}
          data={CHOOSING}
          idKey="height"
          textOverflow="wrap"
        />
      </DocSection>

      <DocSection id="inset-shadows" title="Inset shadows">
        <Text>
          For the scroll-edge fades that tell you a list continues past the fold; no component uses
          them yet. They paint with <Code>--surface-inner-shadow</Code>, the inner counterpart of
          the drop shadow color.
        </Text>
        <div className="flex flex-wrap gap-6 rounded-lg border border-surface-border bg-surface-canvas p-6">
          {INSET_SHADOWS.map((inset) => (
            <Tile
              key={inset.side}
              label={inset.className}
              className={`border border-surface-border ${inset.className}`}
            />
          ))}
        </div>
      </DocSection>

      <DocSection id="blur" title="Blur">
        <Text>
          Seven steps for backdrop and layer blur, mirrored from the <Code>blur/*</Code> variables
          in Design Tokens.
        </Text>
        <Table label="Blur" columns={BLUR_COLUMNS} data={BLUR_SCALE} idKey="step" />
      </DocSection>

      <DocSection id="using-elevation-tokens" title="Using elevation tokens">
        <Text>
          Use the <Code>shadow-*</Code> utilities in components. In CSS, reference the token so the
          color still follows the theme.
        </Text>
        <CodeBlock code={utility} language="tsx" title="ActionsMenu.tsx" lineNumbers />
        <CodeBlock code={css} language="css" title="toolbar.css" lineNumbers />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: 'Choose the height by behavior: low for resting surfaces, medium for popups that dismiss, high for modal surfaces.',
          },
          {
            kind: 'do',
            text: 'Use the directional variant when a surface opens upward or from a side, so its shadow falls away from the edge it is attached to.',
          },
          {
            kind: 'do',
            text: 'Apply the Figma effect style rather than a hand-built shadow, so dark mode picks up the token color.',
          },
          {
            kind: 'dont',
            text: (
              <>
                Use a shadow to separate surfaces at the same level. That is what{' '}
                <Code>Surface/Border</Code> is for.
              </>
            ),
          },
          {
            kind: 'dont',
            text: 'Stack shadows or invent a fifth height. If two floating surfaces need to read apart, change the surface, not the shadow.',
          },
        ]}
      />
    </DocPage>
  )
}
