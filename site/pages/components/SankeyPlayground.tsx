import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { Sankey } from '../../../src/components/Sankey'
import {
  ChoiceControl,
  Playground,
  TextControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  DATASETS,
  LEGENDS,
  SANKEY_DEFAULTS,
  sankeyCode,
  type SankeyDataset,
  type SankeyValues,
} from './sankeyCode'
import { typedNumber } from '../../docs/jsxCode'

/** The Properties tab: a live Sankey, the code for it, and a control per prop. */
export function SankeyPlayground() {
  const [values, setValues] = useState(SANKEY_DEFAULTS)
  const set =
    <K extends keyof SankeyValues>(key: K) =>
    (value: SankeyValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const height = typedNumber(values.height)
  const dataset = DATASETS[values.data]
  // Nodes and flows come as a pair: a flow names its nodes by key.
  const dataControl = (label: string) => (
    <ChoiceControl
      label={label}
      value={values.data}
      options={Object.keys(DATASETS) as SankeyDataset[]}
      onChange={set('data')}
    />
  )

  const rows: PropRow[] = [
    {
      name: 'nodes',
      type: 'ChartSeries[]',
      description: (
        <>
          Every node, each a <Code>key</Code> and a <Code>label</Code>. Its position here picks its
          color and its place in the legend.
        </>
      ),
      control: dataControl('nodes'),
    },
    {
      name: 'flows',
      type: 'SankeyFlow[]',
      description: (
        <>
          The flows, each a <Code>source</Code> and <Code>target</Code> node key and a{' '}
          <Code>value</Code>.
        </>
      ),
      control: dataControl('flows'),
    },
    {
      name: 'label',
      type: 'string',
      description: 'What the chart shows, as a sentence. Becomes its accessible name.',
      control: <TextControl label="label" value={values.label} onChange={set('label')} />,
    },
    {
      name: 'height',
      type: 'number',
      description: 'Height in pixels. Defaults to 320.',
      control: (
        <TextControl
          label="height"
          value={values.height}
          onChange={set('height')}
          placeholder="320"
          numeric
        />
      ),
    },
    {
      name: 'legend',
      type: union(LEGENDS),
      description:
        'Defaults to horizontal. The node labels already name the nodes, so false is reasonable here, unless the diagram is narrow enough to drop labels.',
      control: (
        <ChoiceControl
          label="legend"
          value={values.legend}
          options={LEGENDS}
          onChange={set('legend')}
          labelOf={(legend) => (legend === 'false' ? 'false' : capitalize(legend))}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      nameWidth={124}
      typeWidth={160}
      preview={
        <Sankey
          className="w-full"
          nodes={dataset.nodes}
          flows={dataset.flows}
          label={values.label}
          // A height being typed passes through 3 and 32 on its way to 320;
          // below 160 the nodes have no room, so it waits.
          height={height !== undefined && height >= 160 ? height : 320}
          legend={values.legend === 'false' ? false : values.legend}
        />
      }
      code={sankeyCode(values)}
      rows={rows}
      note={
        <>
          <Code>formatValue</Code> sets how a value reads in the tooltip and the table; it defaults
          to a full number with thousands separators. <Code>className</Code> goes on the wrapper.
          There is no interactive legend: hiding a node would leave its flows dangling.
        </>
      }
    />
  )
}
