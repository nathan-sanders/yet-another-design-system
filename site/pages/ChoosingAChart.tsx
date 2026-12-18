import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'

import { AreaSeries } from '../../src/components/AreaSeries'
import { ClickableCard } from '../../src/components/Card'
import {
  dailyData,
  gaugeData,
  heatMapData,
  radarData,
  radialData,
  sankeyData,
  scatterData,
  sliceData,
  treeMapData,
} from '../../src/components/Chart/sample-data'
import { Donut } from '../../src/components/Donut'
import { Gauge } from '../../src/components/Gauge'
import { HeatMap } from '../../src/components/HeatMap'
import { HorizontalBar } from '../../src/components/HorizontalBar'
import { LineSeries } from '../../src/components/LineSeries'
import { MetricCard, MetricGrid } from '../../src/components/Metric'
import { Radar } from '../../src/components/Radar'
import { Radial } from '../../src/components/Radial'
import { Sankey } from '../../src/components/Sankey'
import { Scatter } from '../../src/components/Scatter'
import { Spark } from '../../src/components/Spark'
import { StackedBar } from '../../src/components/StackedBar'
import { Text } from '../../src/components/Text'
import { TreeMap } from '../../src/components/TreeMap'
import { VerticalBar } from '../../src/components/VerticalBar'
import { BestPractices } from '../docs/BestPractices'
import { DocPage, DocSection } from '../docs/DocPage'
import { storybookStory } from '../paths'

/**
 * A chart drawn at a size it is happy at, then scaled down to fit its box,
 * as the frame's thumbnails are the real chart components at about 40%.
 * Recharts measures the unscaled box, so the chart lays out as it would at
 * full size. It is a picture: `inert` and hidden from assistive technology,
 * since the card around it carries the name and the description.
 */
function Thumbnail({
  width = 480,
  height = 240,
  children,
}: {
  width?: number
  height?: number
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const element = box.current
    if (!element) return
    const fit = () => setScale(Math.min(element.clientWidth / width, element.clientHeight / height))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [width, height])

  return (
    <div ref={box} aria-hidden inert className="relative h-full w-full overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2"
        style={{
          width,
          height,
          transform: `translate(-50%, -50%) scale(${scale})`,
          visibility: scale ? undefined : 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  )
}

interface ChartChoice {
  title: string
  description: string
  /** A Storybook story id, or a path on this site once the chart has a page. */
  storybook?: string
  to?: string
  thumbnail: ReactNode
  /** The size the thumbnail is drawn at before it is scaled. */
  size?: [number, number]
}

/**
 * One card: the thumbnail in a 128px white well, then the chart's name and
 * when to use it (the frame's Card, padding `spacing/1`, corner
 * `container-outer`). The whole card links to the chart.
 */
function ChoiceCard({ choice }: { choice: ChartChoice }) {
  const [width, height] = choice.size ?? [480, 240]
  return (
    <ClickableCard
      href={choice.to ? undefined : storybookStory(choice.storybook!)}
      render={choice.to ? <RouterLink to={choice.to} /> : undefined}
      padding={0}
      className="flex flex-col gap-2 rounded-container-outer p-1"
    >
      <div className="h-32 w-full rounded-container-inner border border-surface-background-subtle bg-surface-background-primary p-3">
        <Thumbnail width={width} height={height}>
          {choice.thumbnail}
        </Thumbnail>
      </div>
      <div className="flex flex-col gap-1 px-3 pt-2 pb-3">
        <Text weight="semibold">{choice.title}</Text>
        <Text size="sm" color="subtle">
          {choice.description}
        </Text>
      </div>
    </ClickableCard>
  )
}

function Question({
  id,
  title,
  short,
  lede,
  choices,
}: {
  id: string
  title: string
  /** The Outline's name for it, as the frame shortens them. */
  short: string
  lede: string
  choices: readonly ChartChoice[]
}) {
  return (
    <DocSection id={id} title={title} outlineLabel={short}>
      <Text>{lede}</Text>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {choices.map((choice) => (
          <ChoiceCard key={choice.title} choice={choice} />
        ))}
      </div>
    </DocSection>
  )
}

const DAILY = dailyData(31)
const DAILY_SERIES = [
  { key: 'conversions', label: 'Conversions' },
  { key: 'signups', label: 'Signups' },
  { key: 'sessions', label: 'Sessions' },
]
const { nodes, flows } = sankeyData()
const HEAT = heatMapData()

// Each thumbnail is the chart's own Storybook Playground, data and all.
const COMPARE: ChartChoice[] = [
  {
    title: 'Vertical Bar',
    description:
      'A value per category, as columns. The default for a handful of categories or a short run of dates.',
    storybook: 'data-viz-verticalbar--playground',
    thumbnail: (
      <VerticalBar
        data={DAILY}
        xKey="date"
        series={DAILY_SERIES}
        label="Sessions, signups and conversions over 31 days"
        stacked
        height={240}
      />
    ),
  },
  {
    title: 'Radar',
    description:
      'A few series across the same five or six measures. Past four series it turns into a knot.',
    storybook: 'data-viz-radar--playground',
    size: [400, 300],
    thumbnail: (
      <Radar
        data={radarData(5)}
        axisKey="dimension"
        series={[
          { key: 'modelA', label: 'Model A' },
          { key: 'modelB', label: 'Model B' },
          { key: 'modelC', label: 'Model C' },
        ]}
        label="Three models compared across five dimensions"
        height={300}
      />
    ),
  },
  {
    title: 'Horizontal Bar',
    description:
      'The same chart on its side. Use it for long names or many rows, since every row gets a label.',
    storybook: 'data-viz-horizontalbar--playground',
    size: [480, 280],
    thumbnail: (
      <HorizontalBar
        data={sliceData(8)}
        yKey="browser"
        series={[{ key: 'sessions', label: 'Sessions' }]}
        label="Sessions by browser"
        height={280}
      />
    ),
  },
]

const OVER_TIME: ChartChoice[] = [
  {
    title: 'Line Series',
    description: 'How a level moves over time, for up to twelve series.',
    storybook: 'data-viz-lineseries--playground',
    thumbnail: (
      <LineSeries
        data={DAILY}
        xKey="date"
        series={DAILY_SERIES}
        label="Sessions, signups and conversions over 31 days"
        showPoints
        height={240}
      />
    ),
  },
  {
    title: 'Area Series',
    description: 'An amount over time. The fill shows how much, where a line shows what level.',
    storybook: 'data-viz-areaseries--playground',
    thumbnail: (
      <AreaSeries
        data={DAILY}
        xKey="date"
        series={[
          { key: 'sessions', label: 'Sessions' },
          { key: 'signups', label: 'Signups' },
        ]}
        label="Sessions and signups over 31 days"
        fill="solid"
        height={240}
      />
    ),
  },
  {
    title: 'Spark',
    description: 'A trend the size of a word, set beside a number. No axes, legend or tooltip.',
    storybook: 'data-viz-spark--playground',
    size: [320, 160],
    thumbnail: (
      <Spark
        data={dailyData(14)}
        dataKey="sessions"
        type="line"
        height={160}
        label="Sessions over 14 days"
      />
    ),
  },
]

const PARTS: ChartChoice[] = [
  {
    title: 'Donut',
    description: 'Shares of one total, for up to about six slices.',
    storybook: 'data-viz-donut--playground',
    size: [400, 300],
    thumbnail: (
      <Donut
        data={sliceData(6)}
        nameKey="browser"
        valueKey="sessions"
        label="Sessions by browser"
        height={250}
      />
    ),
  },
  {
    title: 'Stacked Bar',
    description:
      'One bar split into its parts, with no axes. It fits inside a table row or a card.',
    storybook: 'data-viz-stacked-bar--playground',
    size: [320, 120],
    thumbnail: (
      <div className="flex h-full items-center">
        <StackedBar
          label="Campaign budget"
          segments={[
            { label: 'Paid', value: 3200 },
            { label: 'Allocated', value: 4800 },
            { label: 'Unallocated', value: 2000 },
          ]}
        />
      </div>
    ),
  },
  {
    title: 'Tree Map',
    description: 'Shares when there are too many for a donut. Best when a few parts dominate.',
    storybook: 'data-viz-treemap--playground',
    size: [480, 300],
    thumbnail: <TreeMap groups={treeMapData()} label="Sessions by channel" height={300} />,
  },
]

const RELATIONSHIPS: ChartChoice[] = [
  {
    title: 'Scatter',
    description: 'Two measures against each other, one dot per observation.',
    storybook: 'data-viz-scatter--playground',
    thumbnail: (
      <Scatter
        series={scatterData()}
        label="Signups against spend, by campaign"
        xLabel="Spend"
        yLabel="Signups"
        height={240}
      />
    ),
  },
  {
    title: 'Heat Map',
    description: 'How much across two dimensions at once, such as day by hour.',
    storybook: 'data-viz-heatmap--playground',
    size: [720, 320],
    thumbnail: (
      <HeatMap
        rows={HEAT.rows}
        columns={HEAT.columns}
        values={HEAT.values}
        label="Sessions by day of week and hour"
        valueLabel="Sessions"
        cellHeight={32}
      />
    ),
  },
  {
    title: 'Sankey',
    description: 'Where a quantity went from one stage to the next, such as a signup funnel.',
    storybook: 'data-viz-sankey--playground',
    size: [480, 300],
    thumbnail: (
      <Sankey nodes={nodes} flows={flows} label="Signups by acquisition path" height={300} />
    ),
  },
]

const NUMBERS: ChartChoice[] = [
  {
    title: 'Metric Grid',
    description: 'Labeled numbers with a trend badge. The top row of a dashboard.',
    storybook: 'data-viz-metric--grid',
    size: [480, 200],
    thumbnail: (
      <MetricGrid columns={2}>
        <MetricCard label="Total sessions" value="12,480" trend={8} />
        <MetricCard label="Signups" value="3,204" trend={12} />
        <MetricCard label="Conversion" value="4.2%" trend={-3} />
        <MetricCard label="Churn" value="1.8%" trend={-6} goodDirection="down" />
      </MetricGrid>
    ),
  },
  {
    title: 'Gauge',
    description: 'How far along, folded into a half circle.',
    storybook: 'data-viz-gauge--playground',
    size: [400, 240],
    thumbnail: (
      <Gauge
        data={gaugeData()}
        nameKey="stage"
        valueKey="amount"
        label="Quarterly target by stage"
        height={200}
      />
    ),
  },
  {
    title: 'Radial',
    description: 'A few categories against a shared ceiling, one ring each.',
    to: '/docs/data-viz/radial',
    size: [400, 300],
    thumbnail: (
      <Radial
        data={radialData(5)}
        nameKey="team"
        valueKey="complete"
        max={100}
        label="Rollout completion by team"
        height={260}
      />
    ),
  },
]

/** `Data Viz / Choosing a chart` (`40006751:34590`). */
export function ChoosingAChart() {
  return (
    <DocPage
      title="Choosing a chart"
      lede="Start from what you want the reader to learn, not from the chart you like the look of. Find your question below, then pick the chart that answers it."
    >
      <Question
        id="compare-amounts"
        title="Compare amounts"
        short="Compare amounts"
        lede="One value per category, read against a shared baseline. Bars are the safest choice in the library."
        choices={COMPARE}
      />
      <Question
        id="change-over-time"
        title="Show change over time"
        short="Change over time"
        lede="Time runs left to right. Choose by whether the reader needs the level, the amount or only the shape."
        choices={OVER_TIME}
      />
      <Question
        id="parts-of-a-whole"
        title="Show parts of a whole"
        short="Parts of a whole"
        lede="Every part belongs to one total. Choose by how many parts there are and how much room you have."
        choices={PARTS}
      />
      <Question
        id="relationships-and-flow"
        title="Find relationships and flow"
        short="Relationships and flow"
        lede="For when the question is how things connect, not how much each one is."
        choices={RELATIONSHIPS}
      />
      <Question
        id="numbers-and-targets"
        title="Show key numbers and targets"
        short="Numbers and targets"
        lede="A few figures the reader should take in at a glance."
        choices={NUMBERS}
      />
      <BestPractices
        id="common-mix-ups"
        title="Common mix-ups"
        practices={[
          {
            kind: 'do',
            text: 'Use Horizontal Bar when the exact comparison is the point. Radial and Donut make the reader compare arcs, which is harder than bars on one baseline.',
          },
          {
            kind: 'do',
            text: 'Use Gauge for how far along something is, and Donut for what a whole is made of.',
          },
          {
            kind: 'do',
            text: 'Use Line Series for a level that moves, and Area Series for an amount that adds up.',
          },
          {
            kind: 'dont',
            text: 'Don’t use Donut past about six slices. Group the small ones into Other, or switch to Horizontal Bar.',
          },
          {
            kind: 'dont',
            text: 'Don’t stack bars unless the parts add up to a real total. Stacking invents a number the reader will try to read.',
          },
          {
            kind: 'dont',
            text: 'Don’t use Scatter when every point shares the same dates. That is a Line Series with its points turned on.',
          },
        ]}
      />
    </DocPage>
  )
}
