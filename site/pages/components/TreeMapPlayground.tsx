import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { TreeMap } from '../../../src/components/TreeMap'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  DATASETS,
  LEGENDS,
  TREE_MAP_DEFAULTS,
  treeMapCode,
  type TreeMapDataset,
  type TreeMapValues,
} from './treeMapCode'
import { typedNumber } from '../../docs/jsxCode'

/** The Properties tab: a live TreeMap, the code for it, and a control per prop. */
export function TreeMapPlayground() {
  const [values, setValues] = useState(TREE_MAP_DEFAULTS)
  const set =
    <K extends keyof TreeMapValues>(key: K) =>
    (value: TreeMapValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const height = typedNumber(values.height)

  const rows: PropRow[] = [
    {
      name: 'groups',
      type: 'TreeMapGroup[]',
      description: (
        <>
          One entry per group, each a <Code>key</Code>, a <Code>label</Code> and its{' '}
          <Code>tiles</Code> (<Code>{'{ name, value }'}</Code>). A group’s tiles share its color.
        </>
      ),
      control: (
        <ChoiceControl
          label="groups"
          value={values.data}
          options={Object.keys(DATASETS) as TreeMapDataset[]}
          onChange={set('data')}
        />
      ),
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
      description: 'Defaults to horizontal. The legend names the groups, not the tiles.',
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
    {
      name: 'showValues',
      type: 'boolean',
      description: 'Shows each tile’s value under its name, where the tile is big enough.',
      control: (
        <ToggleControl
          label="showValues"
          checked={values.showValues}
          onChange={set('showValues')}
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
        <TreeMap
          className="w-full"
          groups={DATASETS[values.data]}
          label={values.label}
          // A height being typed passes through 3 and 32 on its way to 320;
          // below 120 the tiles have no room, so it waits.
          height={height !== undefined && height >= 120 ? height : 320}
          legend={values.legend === 'false' ? false : values.legend}
          showValues={values.showValues}
        />
      }
      code={treeMapCode(values)}
      rows={rows}
      note={
        <>
          <Code>formatValue</Code> sets how a value reads on the tile, in the tooltip and in the
          table; it defaults to a full number with thousands separators. <Code>className</Code> goes
          on the wrapper. Group colors come from the Data Viz categorical tokens in order, so there
          is no color prop.
        </>
      }
    />
  )
}
