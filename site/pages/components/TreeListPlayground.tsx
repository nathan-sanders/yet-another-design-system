import { useState } from 'react'

import { Code } from '../../../src/components/Code'
import { TreeList } from '../../../src/components/TreeList'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  type PropRow,
} from '../../docs/Playground'
import {
  EXPANDED,
  EXPANDED_CHOICES,
  FILES,
  NONE,
  SELECTED_CHOICES,
  TREE_DEFAULTS,
  treeListCode,
  type TreeListValues,
} from './treeListCode'

/**
 * The Properties tab: a live TreeList, the code for it, and a table of the
 * props a reader sets, with a control for each.
 */
export function TreeListPlayground() {
  const [values, setValues] = useState(TREE_DEFAULTS)
  const set =
    <K extends keyof TreeListValues>(key: K) =>
    (value: TreeListValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Names the tree when nothing on screen does. The tree needs a name: header, aria-label or aria-labelledby.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'header',
      type: 'ReactNode',
      description: 'A visible title above the rows, wired to the tree as its name.',
      control: <TextControl label="header" value={values.header} onChange={set('header')} />,
    },
    {
      name: 'guides',
      type: 'boolean',
      description:
        'The vertical lines under each parent’s chevron. Defaults to true. Off, the rails keep their width, so nothing moves.',
      control: <ToggleControl label="guides" checked={values.guides} onChange={set('guides')} />,
    },
    {
      name: 'defaultExpandedIds',
      type: 'readonly string[]',
      description: (
        <>
          The parents open on first render. For controlled state, pass <Code>expandedIds</Code> and{' '}
          <Code>onExpandedChange</Code>.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultExpandedIds"
          value={values.defaultExpandedIds}
          options={EXPANDED_CHOICES}
          onChange={set('defaultExpandedIds')}
        />
      ),
    },
    {
      name: 'defaultSelectedId',
      type: 'string | null',
      description: (
        <>
          The selected row on first render. Giving one turns selection on: activating a row then
          selects it. For controlled state, pass <Code>selectedId</Code> and{' '}
          <Code>onSelectedChange</Code>.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultSelectedId"
          value={values.defaultSelectedId}
          options={SELECTED_CHOICES}
          onChange={set('defaultSelectedId')}
        />
      ),
    },
  ]

  // A first-render choice changes the tree's own state, so it remounts.
  const key = `${values.defaultExpandedIds}-${values.defaultSelectedId}`
  const name = values.header
    ? { header: values.header, 'aria-label': values.ariaLabel || undefined }
    : { 'aria-label': values.ariaLabel || 'Project files' }

  return (
    <Playground
      surface="primary"
      preview={
        <div className="w-70 text-base">
          <TreeList
            key={key}
            {...name}
            items={FILES}
            guides={values.guides}
            defaultExpandedIds={[...EXPANDED[values.defaultExpandedIds]]}
            defaultSelectedId={
              values.defaultSelectedId === NONE ? undefined : values.defaultSelectedId
            }
          />
        </div>
      }
      code={treeListCode(values)}
      rows={rows}
      nameWidth={176}
      typeWidth={170}
      note={
        <>
          <Code>items</Code> is required: the data above. Each item takes <Code>id</Code>,{' '}
          <Code>label</Code>, <Code>description</Code>, <Code>children</Code>, <Code>expanded</Code>
          , <Code>selected</Code>, <Code>disabled</Code>, <Code>href</Code>, <Code>onClick</Code>,{' '}
          <Code>startContent</Code> and <Code>endContent</Code>. Every other <Code>{'<div>'}</Code>{' '}
          attribute passes through to the wrapper, including <Code>className</Code>.
        </>
      }
    />
  )
}
