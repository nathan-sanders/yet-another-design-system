/**
 * How big the library is, counted the way the Community file's description
 * counts it: components and chart types, separately.
 *
 * The count is still a glob over the component folders. What a glob cannot see
 * is which of them are charts, because that lives in a story's title, so the
 * Data Viz folders are named here. `library.test.ts` reads the titles and fails
 * if this list and the Data Viz group in the sidebar ever disagree.
 */

/** Each folder under Data Viz that is a chart. */
export const chartTypes = [
  'AreaSeries',
  'Donut',
  'Gauge',
  'HeatMap',
  'HorizontalBar',
  'LineSeries',
  'Radar',
  'Radial',
  'Sankey',
  'Scatter',
  'Spark',
  'StackedBar',
  'TreeMap',
  'VerticalBar',
]

/**
 * ...and the two that are not: `Chart` is the container, legend, tooltip and
 * palette every chart shares, and `Metric` is the stat that sits beside them.
 * Neither counts as a component or as a chart type.
 */
export const chartSupport = ['Chart', 'Metric']

const folders = Object.keys(import.meta.glob('../components/*/index.ts')).map(
  (path) => path.split('/')[2],
)

const dataViz = new Set([...chartTypes, ...chartSupport])

/** Every component folder outside Data Viz. */
export const components = folders.filter((folder) => !dataViz.has(folder))
