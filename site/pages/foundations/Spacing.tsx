import type { ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { DocPage, DocSection } from '../../docs/DocPage'
import { SPACING_SCALE, figmaVariable, px, type SpacingStep } from './spacingScale'

const mono = (text: ReactNode, color?: 'subtle') => (
  <Text render={<span />} mono color={color} className="whitespace-nowrap">
    {text}
  </Text>
)

const SCALE_COLUMNS: TableColumn<SpacingStep>[] = [
  { key: 'step', header: 'Step', width: pixel(112), renderCell: (s) => mono(s.step) },
  { key: 'utility', header: 'Utility', width: pixel(150), renderCell: (s) => mono(`p-${s.step}`) },
  {
    key: 'figma',
    header: 'Figma variable',
    width: pixel(188),
    renderCell: (s) => mono(figmaVariable(s.step)),
  },
  {
    key: 'value',
    header: 'Value',
    width: pixel(100),
    renderCell: (s) => mono(`${px(s.step)}px`, 'subtle'),
  },
  {
    key: 'size',
    header: 'Size',
    width: proportional(1, 120),
    renderCell: (s) => (
      <span
        aria-hidden
        className={`block h-3 rounded-2xs bg-surface-background-emphasized ${s.bar}`}
      />
    ),
  },
]

interface CommonStep {
  step: string
  job: ReactNode
}

const COMMON: CommonStep[] = [
  { step: '1', job: 'Tight clusters: a badge’s padding, a label and the hint under it.' },
  {
    step: '2',
    job: 'The workhorse. The gap between an icon and its label, padding inside small controls.',
  },
  {
    step: '3',
    job: (
      <>
        Gaps between cards and blocks. <Code>BentoGrid</Code> and <Code>MetricGrid</Code> default to{' '}
        <Code>gap-3</Code>.
      </>
    ),
  },
  { step: '4', job: 'Stacks inside a card: header, body and footer.' },
  {
    step: '5',
    job: (
      <>
        The loose dashboard gutter, <Code>BentoGrid</Code>’s <Code>loose</Code> gap.
      </>
    ),
  },
]

const COMMON_COLUMNS: TableColumn<CommonStep>[] = [
  { key: 'step', header: 'Step', width: pixel(112), renderCell: (s) => mono(s.step) },
  {
    key: 'value',
    header: 'Value',
    width: pixel(100),
    renderCell: (s) => mono(`${px(s.step)}px`, 'subtle'),
  },
  { key: 'job', header: 'Typical job', width: proportional(1, 240), renderCell: (s) => s.job },
]

/** The In use examples: the same three items, padded by each step. Written out for Tailwind. */
const STACKS = [
  { label: 'p-2', className: 'p-2' },
  { label: 'p-4', className: 'p-4' },
  { label: 'p-6', className: 'p-6' },
]

const utilities = `<div className="flex flex-col gap-3 p-4">
  <h3 className="text-lg font-bold">Weekly report</h3>
  <p className="text-base text-content-subtle">Updated 2 hours ago</p>
</div>`

const variables = `.sidebar {
  padding: calc(var(--spacing) * 4);
  gap: calc(var(--spacing) * 1.5);
}`

/** `Foundations / Spacing` (`40006762:44604`). */
export function Spacing() {
  return (
    <DocPage
      title="Spacing"
      meta="src/styles/theme.css · Figma: Design Tokens / spacing"
      lede="One base unit and a multiplier. Every padding, gap and margin in the library is a multiple of 4px."
    >
      <DocSection id="overview" title="Overview">
        <Text>
          Spacing is one token: <Code>--spacing: 0.25rem</Code>. Tailwind multiplies it, so{' '}
          <Code>p-4</Code> is four times the base and <Code>gap-1.5</Code> is one and a half. There
          is no list of sizes to keep in sync, only arithmetic.
        </Text>
        <Text>
          A 4px base is what makes the half steps land on whole pixels. <Code>gap-1.5</Code> is 6px
          and <Code>p-2.5</Code> is 10px, and both are used, so a fine adjustment never needs an
          arbitrary value.
        </Text>
        <Text>
          In Figma the same steps are FLOAT variables in Design Tokens, named after the utility:{' '}
          <Code>spacing/3</Code> is 12px and <Code>spacing/2-5</Code> is 10px. Bind gaps and padding
          to them instead of typing the number.
        </Text>
      </DocSection>

      <DocSection id="scale" title="Scale">
        <Text>
          The steps the components reach for. Each bar is bound to its variable, so it moves if the
          value does.
        </Text>
        <Table label="Spacing scale" columns={SCALE_COLUMNS} data={SPACING_SCALE} idKey="step" />
      </DocSection>

      <DocSection id="common-steps" title="Common steps">
        <Text>
          Three steps, 4, 8 and 12px, do most of the work in the library. Start from these before
          reaching further up the scale.
        </Text>
        <Table
          label="Common steps"
          columns={COMMON_COLUMNS}
          data={COMMON}
          idKey="step"
          textOverflow="wrap"
        />
      </DocSection>

      <DocSection id="in-use" title="In use">
        <Text>
          The same three steps as the padding of a stack, which is all any layout in the library is.
        </Text>
        <div
          data-demo
          className="flex flex-col gap-4 rounded-lg border border-surface-border bg-surface-background-primary p-6"
        >
          {STACKS.map((stack) => (
            <div key={stack.label} className="flex items-center gap-4">
              <Text mono color="subtle" className="w-14 shrink-0">
                {stack.label}
              </Text>
              <div
                aria-hidden
                className={`flex gap-2 rounded-md border border-surface-border bg-surface-background-subtle ${stack.className}`}
              >
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-8 rounded-xs bg-surface-background-emphasized" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="using-spacing-tokens" title="Using spacing tokens">
        <Text>
          Use the utilities in components. When you are writing CSS by hand, multiply the base the
          same way Tailwind does, so the value still follows the token.
        </Text>
        <CodeBlock code={utilities} language="tsx" title="ReportHeader.tsx" lineNumbers />
        <CodeBlock code={variables} language="css" title="sidebar.css" lineNumbers />
      </DocSection>

      <BestPractices
        practices={[
          {
            kind: 'do',
            text: (
              <>
                Use a step from the scale: <Code>gap-3</Code>, not <Code>gap-[12px]</Code>. The half
                steps are there for fine adjustments.
              </>
            ),
          },
          {
            kind: 'do',
            text: (
              <>
                Bind Figma gaps and padding to <Code>spacing/*</Code> variables so a change to the
                scale reaches the file.
              </>
            ),
          },
          {
            kind: 'do',
            text: 'Reach for the default gutter first: 12px between blocks, 20px only where the layout is meant to feel loose.',
          },
          {
            kind: 'dont',
            text: 'Type a number into Figma that happens to match a step. It looks right and is invisible to the next change.',
          },
          {
            kind: 'dont',
            text: 'Mix neighboring steps in one group. Sibling cards 12px apart in one row and 16px in the next reads as drift, not design.',
          },
        ]}
      />
    </DocPage>
  )
}
