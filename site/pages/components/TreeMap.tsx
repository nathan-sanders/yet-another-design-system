import { useMemo } from 'react'

import { Code } from '../../../src/components/Code'
import { CodeBlock } from '../../../src/components/CodeBlock'
import { Table, pixel, proportional, type TableColumn } from '../../../src/components/Table'
import { Text } from '../../../src/components/Text'
import { TreeMap } from '../../../src/components/TreeMap'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { formatRatio } from '../../docs/contrast'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { useTokenValues, type Mode } from '../../docs/tokenValues'
import { TwoColumns } from '../../docs/TwoColumns'
import { TreeMapPlayground } from './TreeMapPlayground'
import {
  CATEGORICAL,
  CHANNELS,
  CHANNELS_CODE,
  LONG_TAIL,
  TREE_MAP_DEFAULTS,
  blend,
  treeMapCode,
  worstOver,
} from './treeMapCode'

const heroCode = treeMapCode(TREE_MAP_DEFAULTS)
const valuesCode = treeMapCode({ ...TREE_MAP_DEFAULTS, showValues: true })
const longTailCode = treeMapCode({
  ...TREE_MAP_DEFAULTS,
  data: 'longTail',
  label: 'Sessions by channel, with a long tail',
})

export interface PlateRow {
  part: string
  /**
   * What is under the plate: a tile, which is the categorical color itself,
   * or a Sankey ribbon, which is that color at 0.4 over the primary surface.
   */
  ground: 'tile' | 'ribbon'
  against: string
}

interface PlateCell {
  part: string
  light: string
  dark: string
  against: string
}

const PLATE_TOKENS = [
  ...CATEGORICAL,
  'content-inverse',
  'data-viz-utility-accessibility-overlay',
  'surface-background-primary',
]

/** Sankey's ribbons are drawn at this opacity (`LINK_OPACITY`). */
const RIBBON_OPACITY = 0.4

/**
 * A chart's label plate, measured live: `content-inverse` on the translucent
 * Accessibility Overlay, laid over each of the twelve categorical colors in
 * turn, in both themes. `ContrastTable` lays a translucent background over the
 * canvas; a plate sits over data, so this measures it there instead and
 * prints the lowest ratio and the color that gave it.
 */
export function PlateContrast({ rows }: { rows: readonly PlateRow[] }) {
  const values = useTokenValues(PLATE_TOKENS)

  const data: PlateCell[] = useMemo(
    () =>
      rows.map((row) => {
        const [light, dark] = (['light', 'dark'] as Mode[]).map((mode) => {
          const text = values?.['content-inverse']?.[mode]
          const plate = values?.['data-viz-utility-accessibility-overlay']?.[mode]
          const surface = values?.['surface-background-primary']?.[mode]
          const colors = CATEGORICAL.map((token) => values?.[token]?.[mode])
          if (!text || !plate || !surface || colors.some((color) => !color)) return '…'
          const grounds = (colors as string[]).map((color) =>
            row.ground === 'tile' ? color : blend(color, RIBBON_OPACITY, surface),
          )
          const worst = worstOver(text, plate, grounds)
          const slot = String(worst.index + 1).padStart(2, '0')
          const ratio = formatRatio(worst.ratio)
          return worst.ratio >= 4.5 ? `${ratio} (${slot})` : `${ratio} (${slot}, below 4.5:1)`
        })
        return { part: row.part, light, dark, against: row.against }
      }),
    [rows, values],
  )

  const columns: TableColumn<PlateCell>[] = [
    { key: 'part', header: 'Part', width: pixel(140), renderCell: ({ part }) => part },
    {
      key: 'light',
      header: 'Light',
      width: pixel(120),
      renderCell: ({ light }) => <Text mono>{light}</Text>,
    },
    {
      key: 'dark',
      header: 'Dark',
      width: pixel(120),
      renderCell: ({ dark }) => <Text mono>{dark}</Text>,
    },
    {
      key: 'against',
      header: 'Measured against',
      width: proportional(1, 200),
      renderCell: ({ against }) => against,
    },
  ]

  return (
    <Table label="Color contrast" columns={columns} data={data} idKey="part" textOverflow="wrap" />
  )
}

/** The stories' three channels. */
function Channels(props: Partial<Parameters<typeof TreeMap>[0]>) {
  return <TreeMap className="w-full" groups={CHANNELS} label="Sessions by channel" {...props} />
}

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          previewPadding={8}
          storybook="data-viz-treemap--playground"
          code={heroCode}
          description="Sessions by channel: three groups, each a block of tiles in one color, each tile sized by its value."
          preview={<Channels />}
        />,
        <ComponentUsage key="usage" name="TreeMap" registry="tree-map">
          TreeMap shows the parts of a whole when there are too many for a Donut. Past about six
          slices a donut’s small arcs are unreadable, while a tree map’s small tiles are merely
          small. Readers compare areas less accurately than arc lengths, so use it when the story is
          “these few dominate”, and a bar chart when two similar values have to be told apart.
        </ComponentUsage>,
        <DocSection key="data" id="data" title="Data">
          <Text>
            One entry per group, each with its tiles. A group is a series, so its <Code>key</Code>{' '}
            and <Code>label</Code> work as a series’ do, and its position picks its color. Every
            tile in a group shares that color, so the twelve categorical colors count groups, not
            tiles.
          </Text>
          <CodeBlock code={CHANNELS_CODE} language="tsx" languageLabel={false} />
        </DocSection>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example id="example-values" title="TreeMap — Values" subtitle="Each tile’s number">
              <ExampleCard
                surface="primary"
                storybook="data-viz-treemap--with-values"
                code={valuesCode}
                description={
                  <>
                    <Code>showValues</Code> puts each tile’s value under its name, inside the same
                    plate, where the tile is big enough to hold both.
                  </>
                }
                preview={<Channels showValues />}
              />
            </Example>
            <Example
              id="example-long-tail"
              title="TreeMap — Long tail"
              subtitle="Small tiles drop their label"
            >
              <ExampleCard
                surface="primary"
                storybook="data-viz-treemap--long-tail"
                code={longTailCode}
                description="A tile too small for its label gets none, rather than one cut off by its edges. Its name and value are still in the tooltip and the hidden table."
                preview={
                  <TreeMap
                    className="w-full"
                    groups={LONG_TAIL}
                    label="Sessions by channel, with a long tail"
                  />
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Tile',
                'One per tile, sized by its value and filled with its group’s color. Groups stay together as regions.',
              ],
              ['Gap', '2px between tiles, taken out of each tile rather than drawn as a border.'],
              [
                'Plate',
                'A translucent panel in Data Viz/Utility/Accessibility Overlay behind the label, sized to its text. A tile too small for it has no label.',
              ],
              [
                'Label',
                <>
                  The tile’s name in mono Content/Inverse, and its value under it with{' '}
                  <Code>showValues</Code>.
                </>,
              ],
              [
                'Legend',
                <>
                  Names each group by its color. Set <Code>legend</Code> to vertical for a long
                  list, or false to hide it.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: 'Use it for parts of a whole when there are too many for a Donut and a few of them dominate.',
            },
            {
              kind: 'do',
              text: 'Group the tiles by what the color should say. A group shares one hue, and the legend names the groups.',
            },
            {
              kind: 'do',
              text: 'Keep tile names short. A name that doesn’t fit its tile is dropped, and stays in the tooltip and the hidden table.',
            },
            {
              kind: 'dont',
              text: 'Don’t use it when two close values have to be told apart. Areas are harder to compare than lengths; use a Horizontal Bar.',
            },
            {
              kind: 'dont',
              text: 'Don’t turn the legend off. The tiles carry their own names, and nothing else on the chart names the groups.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            The chart is one stop in the tab order, and the arrow keys walk the tiles in the order
            they are drawn, group by group.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={180}
            rows={[
              ['Tab', 'Focuses the chart and shows the first tile’s tooltip.'],
              [
                'Arrow keys',
                'Move the tooltip to the next or previous tile. Right and Down go forward, Left and Up back, and it wraps.',
              ],
              ['Home and End', 'Move the tooltip to the first or last tile.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>
            The tiles are a picture to assistive technology, so the numbers travel beside them as a
            table.
          </Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={180}
            rows={[
              [
                'Chart',
                <>
                  <Code>role="img"</Code>, named by the <Code>label</Code> prop.
                </>,
              ],
              [
                'Data',
                'A visually hidden table, captioned with the label: a row per tile, with its group, name and value, including tiles too small to show a label.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color" id="color" title="Color">
          <Text>
            Groups take the Data Viz categorical colors in a fixed order. Color is never the only
            label: the legend names every group, and the tooltip and the hidden table carry each
            tile. This is the one chart whose marks carry their own text, so the text sits on a
            plate rather than on the color, and the plate flips with the theme.
          </Text>
          <Text>
            Measured live from the tokens, in both themes: Content/Inverse on the plate, laid over
            each of the twelve categorical colors in turn. Each cell is the lowest of the twelve,
            with the color that gave it. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3).
          </Text>
          <PlateContrast
            rows={[
              {
                part: 'Tile label',
                ground: 'tile',
                against: 'The name, and the value with showValues, on the plate over a tile.',
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** `Data Viz / TreeMap`, written from the Radial page's template and TreeMap's record. */
export function TreeMapPage() {
  return (
    <ComponentPage
      title="TreeMap"
      source="src/components/TreeMap"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <TreeMapPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
