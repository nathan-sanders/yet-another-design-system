import type { ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import {
  DURATIONS,
  EASE_STANDARD,
  TIERS,
  barPx,
  easeCss,
  type Duration,
  type Tier,
} from './motionScale'

const mono = (text: ReactNode, color?: 'subtle') => (
  <Text render={<span />} mono color={color} className="whitespace-nowrap">
    {text}
  </Text>
)

const DURATION_COLUMNS: TableColumn<Duration>[] = [
  {
    key: 'token',
    header: 'Token',
    width: pixel(300),
    renderCell: (d) => mono(`--transition-duration-${d.token}`),
  },
  {
    key: 'value',
    header: 'Value',
    width: pixel(100),
    renderCell: (d) => mono(`${d.ms}ms`, 'subtle'),
  },
  {
    key: 'bar',
    header: 'Duration',
    width: proportional(1, 120),
    renderCell: (d) => (
      <span
        aria-hidden
        className="block h-2 max-w-full rounded-full bg-surface-background-emphasized"
        style={{ width: barPx(d.ms) }}
      />
    ),
  },
]

const TIER_USE: Record<Tier['tier'], ReactNode> = {
  fast: 'State changes you should barely notice: hover, focus, a checkbox.',
  medium: 'Something appearing or leaving: a popup, a toast, a panel.',
  slow: (
    <>
      Movement across the whole screen, or anything you are meant to watch. Skeleton runs{' '}
      <Code>slow</Code> each way.
    </>
  ),
}

const TIER_COLUMNS: TableColumn<Tier>[] = [
  { key: 'tier', header: 'Tier', width: pixel(110), renderCell: (t) => mono(t.tier) },
  {
    key: 'range',
    header: 'Range',
    width: pixel(220),
    renderCell: (t) => mono(`${t.min}-${t.max}ms · ${t.value}`, 'subtle'),
  },
  {
    key: 'use',
    header: 'Use for',
    width: proportional(1, 240),
    renderCell: (t) => TIER_USE[t.tier],
  },
]

/**
 * `ease-standard` drawn from its own control points, in a 160px square with
 * linear as a dashed diagonal, as the frame's Curve does.
 */
function EaseCurve() {
  const [x1, y1, x2, y2] = EASE_STANDARD
  const s = 160
  return (
    <svg
      viewBox={`0 0 ${s} ${s}`}
      className="size-40 shrink-0 overflow-visible border border-surface-border"
      role="img"
      aria-label={`ease-standard, ${easeCss}`}
    >
      <path
        d={`M0 ${s}L${s} 0`}
        className="stroke-surface-border"
        strokeWidth={1}
        strokeDasharray="4 4"
        fill="none"
      />
      <path
        d={`M0 ${s}C${x1 * s} ${s - y1 * s} ${x2 * s} ${s - y2 * s} ${s} 0`}
        className="stroke-content-primary"
        strokeWidth={2}
        fill="none"
      />
    </svg>
  )
}

const utility = `<div className="transition-colors duration-fast ease-standard hover:bg-surface-background-subtle">
  {children}
</div>`

const css = `.panel[data-open] {
  transition: transform var(--transition-duration-medium) var(--ease-standard);
}`

/** `Foundations / Motion` (`40006766:41659`). */
export function Motion() {
  return (
    <DocPage
      title="Motion"
      meta="src/styles/theme.css · Figma: not yet mirrored"
      lede="Nine durations in three tiers and one easing curve, shipped as CSS tokens rather than an animation library."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          These are Astryx’s durations as CSS custom properties. They compose with Tailwind’s{' '}
          <Code>duration-*</Code> and <Code>ease-*</Code> utilities and cost nothing at runtime.
        </Text>
        <Text>
          Each tier has a <Code>-min</Code> and a <Code>-max</Code> either side of it. The tier is
          what you choose; the bounds are room to tune before you are really choosing a different
          tier.
        </Text>
        <Text>
          Figma has no motion variables yet. When you set a prototype transition by hand, match it
          to the values below.
        </Text>
      </DocSection>

      <DocSection id="durations" title="Durations">
        <Text>
          The whole scale. Bar length is proportional to the duration, so the gaps between tiers are
          the point.
        </Text>
        <Table label="Durations" columns={DURATION_COLUMNS} data={DURATIONS} idKey="token" />
      </DocSection>

      <DocSection id="tiers" title="Tiers">
        <Text>
          What each tier is for. Most transitions in the library are <Code>fast</Code> or{' '}
          <Code>fast-min</Code>; <Code>slow</Code> is rare.
        </Text>
        <Table
          label="Tiers"
          columns={TIER_COLUMNS}
          data={TIERS}
          idKey="tier"
          textOverflow="wrap"
          verticalAlign="top"
        />
      </DocSection>

      <DocSection id="easing" title="Easing">
        <Text>
          One curve, deliberately. A system with four easings has three nobody can justify.
        </Text>
        <div className="flex flex-wrap items-center gap-8 rounded-lg border border-surface-border bg-surface-background-primary p-6">
          <EaseCurve />
          <div className="flex min-w-60 flex-1 flex-col gap-1">
            <Text mono weight="bold">
              ease-standard
            </Text>
            <Text size="sm" mono color="subtle">
              {easeCss}
            </Text>
            <Text>
              Fast out of the gate, long settle. Motion that starts immediately reads as responsive
              even when it takes a while to finish.
            </Text>
          </div>
        </div>
      </DocSection>

      <DocSection id="reduced-motion" title="Reduced motion">
        <Text>
          Handled once, globally. Under <Code>prefers-reduced-motion</Code>, <Code>theme.css</Code>{' '}
          collapses every transition and animation on the page to 1ms, so no component has to
          remember to.
        </Text>
        <Text>
          It is 1ms rather than 0 because Base UI decides when a popup may unmount by asking{' '}
          <Code>element.getAnimations()</Code>, and a zero-length transition can mean no animation
          is ever observed. ProgressBar’s indeterminate bar turns its animation off instead, since a
          1ms loop would strand the fill off the end of the track.
        </Text>
      </DocSection>

      <DocSection id="using-motion-tokens" title="Using motion tokens">
        <Text>
          Pair a duration utility with <Code>ease-standard</Code>. In CSS, reference the tokens by
          name.
        </Text>
        <CodeBlock code={utility} language="tsx" title="Row.tsx" lineNumbers />
        <CodeBlock code={css} language="css" title="panel.css" lineNumbers />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: 'Pick the tier from what is moving: fast for state changes, medium for things appearing or leaving, slow for movement you are meant to watch.',
          },
          {
            kind: 'do',
            text: (
              <>
                Use <Code>ease-standard</Code>. Its quick start is what makes motion feel
                responsive.
              </>
            ),
          },
          {
            kind: 'do',
            text: (
              <>
                Tune within a tier’s <Code>-min</Code> and <Code>-max</Code> before reaching for the
                next tier.
              </>
            ),
          },
          {
            kind: 'dont',
            text: 'Set a duration to 0 to switch motion off. Reduced motion is already handled, and Base UI needs a transition it can observe.',
          },
          {
            kind: 'dont',
            text: (
              <>
                Write literal milliseconds. A <Code>200ms</Code> sits between tiers and can’t be
                named in Figma or traced back to the scale.
              </>
            ),
          },
        ]}
      />
    </DocPage>
  )
}
