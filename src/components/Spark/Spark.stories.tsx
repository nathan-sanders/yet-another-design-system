import type { Meta, StoryObj } from '@storybook/react-vite'

import { Spark } from './Spark'
import { dailyData } from '../Chart/sample-data'
import { categorical, sentiment } from '../Chart'
import { onSurface } from '../Chart/story-surface'
import { Text } from '../Text'

/**
 * **Spark**: a shape the size of a word.
 *
 * Import it as the examples below do, `import { Spark } from 'yet-another-design-system'`. In this
 * repo that name is `src/index.ts`, so it works in `apps/` and anywhere outside `src/`. Inside
 * `src/`, import from the folder (`../Spark`) instead, because the index imports every component.
 * In another project, install it with `npx shadcn@latest add @yads/spark` and import it from
 * `@/components/Spark`.
 *
 * No Best practices of its own yet. These are the data-viz family's, from Chart's record.
 *
 * **Do**
 *
 * - Pick the chart by the question. Change over time is a line or an area, amounts per category a
 *   bar — on its side when the category names need the room — parts of one whole a donut, two
 *   measures against each other a scatter.
 * - Keep the legend on, even for one series. The swatch is what says which color and shape mean the
 *   thing the title names.
 * - Keep every series in the order the data was given. Color and marker come from position, which
 *   is what lets two charts on one dashboard agree.
 * - Put a chart inside a Content Block. The block owns the title and the overflow menu; the chart
 *   owns the plot.
 * - Give every chart a label that says what it shows, as a sentence. It is the accessible name and
 *   the hidden table's caption.
 *
 * **Don't**
 *
 * - Don't put more than twelve series on one chart. Past twelve the scale returns gray on purpose;
 *   group, facet or filter instead.
 * - Don't color text in the series color. Identity comes from the swatch beside it, and three of
 *   the twelve hues are illegible as text.
 * - Don't add a target as a series. A benchmark takes the neutral gray and a dashed line, and no
 *   categorical slot.
 * - Don't dash a gridline. A dashed line means a projection or a benchmark, and it has to stay the
 *   only dashed thing on the plot.
 * - Don't animate a chart. Motion comes from the tokens, not from the chart library.
 *
 * Why each rule holds, and the decisions behind the props, are in `src/components/Spark/CLAUDE.md`.
 *
 * @summary a shape the size of a word
 */
const meta = {
  title: 'Data Viz/Spark',
  component: Spark,
  argTypes: {
    type: { control: 'inline-radio', options: ['line', 'bar', 'area'] },
    height: { control: { type: 'range', min: 24, max: 160, step: 8 } },
  },
  args: {
    data: dailyData(14),
    dataKey: 'sessions',
    type: 'line',
    height: 96,
    label: 'Sessions over 14 days',
  },
  decorators: [onSurface],
} satisfies Meta<typeof Spark>

export default meta
type Story = StoryObj<typeof meta>

/** Figma draws it at 96px tall. */
export const Playground: Story = {
  parameters: { surfaceWidth: 'w-68' },
  render: (args) => <Spark {...args} />,
}

/** The three types. Figma has the first two; `area` is the same line with a wash. */
export const Types: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-8">
      {(['line', 'bar', 'area'] as const).map((type) => (
        <figure key={type} className="flex w-68 flex-col gap-2">
          <figcaption className="text-content-subtle font-mono text-sm">{type}</figcaption>
          <Spark {...args} type={type} />
        </figure>
      ))}
    </div>
  ),
}

/**
 * The size it is actually for.
 *
 * A spark belongs beside the number it summarizes, at roughly the height of a
 * couple of lines of text. This is what `Metric Overview` will use it at.
 *
 * Note `decorative` here rather than a label: the value and its delta are
 * already stated in text beside it, so announcing "line chart" would give a
 * screen reader a vaguer second version of a number it has just read.
 */
export const InAMetric: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {[
        { label: 'Sessions', value: '12,480', delta: '+8%', color: sentiment.positive, key: 'sessions' },
        { label: 'Signups', value: '3,204', delta: '−3%', color: sentiment.negative, key: 'signups' },
        { label: 'Conversions', value: '862', delta: '+1%', color: categorical(0), key: 'conversions' },
      ].map((metric) => (
        <div
          key={metric.label}
          className="border-surface-border flex w-60 flex-col gap-1 rounded-lg border p-4"
        >
          <Text size="sm" color="subtle">{metric.label}</Text>
          <Text size="2xl" weight="semibold" color="emphasized">{metric.value}</Text>
          <Text size="sm" color="subtle" mono>{metric.delta} vs last month</Text>
          <Spark data={dailyData(14)} dataKey={metric.key} type="area" color={metric.color} height={40} decorative />
        </div>
      ))}
    </div>
  ),
}

/**
 * Labeled rather than decorative.
 *
 * When a spark is the only thing carrying the information — no value beside it —
 * it takes a `label` and becomes a labeled image. The types make one of the two
 * required: an unlabeled, non-decorative spark will not compile, because the
 * silent third case is the one an audit flags and a reader gets nothing from.
 */
export const Labeled: Story = {
  args: { label: 'Sessions trend over the last 14 days' },
  parameters: { surfaceWidth: 'w-68' },
  render: (args) => <Spark {...args} />,
}
