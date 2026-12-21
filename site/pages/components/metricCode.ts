import { dailyData } from '../../../src/components/Chart/sample-data'
import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The Metric playground's state and the code it writes, as plain data so
 * `metricCode.test.ts` can check it without a browser.
 */

/** Fourteen days of the stories' sample data, which `SPARK_CODE` calls `last14`. */
export const LAST_14 = dailyData(14)

export const GOOD_DIRECTIONS = ['up', 'down'] as const

export interface MetricValues {
  label: string
  value: string
  /** As typed: empty means no badge. */
  trend: string
  goodDirection: (typeof GOOD_DIRECTIONS)[number]
  spark: boolean
}

/** The Playground story's args. */
export const METRIC_DEFAULTS: MetricValues = {
  label: 'Total sessions',
  value: '1,234',
  trend: '8',
  goodDirection: 'up',
  spark: false,
}

/** The spark the With spark story puts beside the number. */
export const SPARK_CODE =
  '<Spark data={last14} dataKey="sessions" type="line" height={36} decorative />'

/**
 * The code for what the preview shows. `label` and `value` are required and
 * always written; `trend` when there is one, and `goodDirection` only when it
 * is not the default.
 */
export function metricCode(values: MetricValues, element = 'Metric') {
  const trend = typedNumber(values.trend)
  return jsxElement(element, [
    stringAttribute('label', values.label),
    stringAttribute('value', values.value),
    trend !== undefined && `trend={${trend}}`,
    values.goodDirection !== 'up' && `goodDirection="${values.goodDirection}"`,
    values.spark && `spark={\n  ${SPARK_CODE}\n}`,
  ])
}

/** The Grid story: the row a dashboard opens with. */
export const GRID_CODE = `<ContentBlock>
  <ContentBlock.Header>Overview</ContentBlock.Header>
  <ContentBlock.Content>
    <MetricGrid>
      <MetricCard label="Total sessions" value="12,480" trend={8} />
      <MetricCard label="Signups" value="3,204" trend={12} />
      <MetricCard label="Conversion" value="4.2%" trend={-3} />
      <MetricCard label="Churn" value="1.8%" trend={-6} goodDirection="down" />
    </MetricGrid>
  </ContentBlock.Content>
</ContentBlock>`

/** The Trend story's two rows. */
export const TREND_CODE = `{/* goodDirection="up": sessions, signups, revenue */}
<TrendBadge trend={8} />
<TrendBadge trend={0} />
<TrendBadge trend={-3} />

{/* goodDirection="down": churn, load time, cost */}
<TrendBadge trend={8} goodDirection="down" />
<TrendBadge trend={0} goodDirection="down" />
<TrendBadge trend={-3} goodDirection="down" />`
