import { useState } from 'react'
import { Activity, LayoutGrid, Settings, type LucideIcon } from 'lucide-react'

import { Badge } from '../../../src/components/Badge'
import { Code } from '../../../src/components/Code'
import { Tabs } from '../../../src/components/Tabs'
import { Text } from '../../../src/components/Text'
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
  LAYOUTS,
  SIZES,
  TABS,
  TABS_DEFAULTS,
  TAB_VALUES,
  tabsCode,
  type TabValue,
  type TabsValues,
} from './tabsCode'

const ICONS: Record<string, LucideIcon> = { LayoutGrid, Activity, Settings }

/** What the playground's values draw: the strip, its three tabs and their panels. */
export function TabsPreview({ values }: { values: TabsValues }) {
  return (
    <div className="w-full max-w-120">
      {/* Keyed on the start tab: defaultValue is read once, on mount. */}
      <Tabs
        key={values.defaultValue}
        size={values.size}
        layout={values.layout}
        defaultValue={values.defaultValue}
      >
        <Tabs.List
          aria-label={values.ariaLabel || 'Tabs'}
          divider={values.divider}
          activateOnFocus={values.activateOnFocus}
        >
          {TABS.map((tab) => (
            <Tabs.Tab
              key={tab.value}
              value={tab.value}
              startIcon={values.startIcon ? ICONS[tab.icon] : undefined}
              endSlot={values.endSlot && tab.value === 'activity' ? <Badge>12</Badge> : undefined}
              disabled={values.disabled && tab.value === 'settings'}
            >
              {tab.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {TABS.map((tab) => (
          <Tabs.Panel key={tab.value} value={tab.value} className="pt-4">
            <Text>{tab.panel}</Text>
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  )
}

/**
 * The Properties tab: a live strip with its panels, the code for it, and a
 * control per prop. The root's props come first, then the ones that belong
 * to `Tabs.List` and `Tabs.Tab`, each saying which part takes it.
 */
export function TabsPlayground() {
  const [values, setValues] = useState(TABS_DEFAULTS)
  const set =
    <K extends keyof TabsValues>(key: K) =>
    (value: TabsValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'size',
      type: union(SIZES),
      description: 'Tab height: 24, 32 or 40, Button’s scale. Defaults to default.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZES}
          onChange={set('size')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'layout',
      type: union(LAYOUTS),
      description:
        'Hug sizes each tab to its label; fill stretches them to equal widths. The strip and its rule run the full width either way. Defaults to hug.',
      control: (
        <ChoiceControl
          label="layout"
          value={values.layout}
          options={LAYOUTS}
          onChange={set('layout')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'defaultValue',
      type: 'any',
      description: (
        <>
          The tab selected first, by its <Code>value</Code>. Leave it out and the first enabled tab
          is. Pass <Code>value</Code> and <Code>onValueChange</Code> instead to control it.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultValue"
          value={values.defaultValue}
          options={TAB_VALUES as TabValue[]}
          onChange={set('defaultValue')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description: (
        <>
          On <Code>Tabs.List</Code>. Names the strip, announced as “Project sections, tab list”.
        </>
      ),
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'divider',
      type: 'boolean',
      description: (
        <>
          On <Code>Tabs.List</Code>. The 1px rule under the strip. Turn it off when the strip
          already sits on a border. Defaults to true.
        </>
      ),
      control: <ToggleControl label="divider" checked={values.divider} onChange={set('divider')} />,
    },
    {
      name: 'activateOnFocus',
      type: 'boolean',
      description: (
        <>
          On <Code>Tabs.List</Code>. Select a tab as the arrow keys reach it, rather than on Enter
          or Space. Defaults to false, so arrowing past a tab never swaps the panel.
        </>
      ),
      control: (
        <ToggleControl
          label="activateOnFocus"
          checked={values.activateOnFocus}
          onChange={set('activateOnFocus')}
        />
      ),
    },
    {
      name: 'startIcon',
      type: 'LucideIcon',
      description: (
        <>
          On <Code>Tabs.Tab</Code>. An icon before the label. Pass the component itself:{' '}
          <Code>startIcon={'{LayoutGrid}'}</Code>. With no label, the tab is a square and needs an{' '}
          <Code>aria-label</Code>.
        </>
      ),
      control: (
        <ToggleControl label="startIcon" checked={values.startIcon} onChange={set('startIcon')} />
      ),
    },
    {
      name: 'endSlot',
      type: 'ReactNode',
      description: (
        <>
          On <Code>Tabs.Tab</Code>. Anything after the label, usually a count <Code>Badge</Code>.
          Here, on Activity.
        </>
      ),
      control: <ToggleControl label="endSlot" checked={values.endSlot} onChange={set('endSlot')} />,
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: (
        <>
          On <Code>Tabs.Tab</Code>. Fades it to 40% and stops it being selected. It stays in the
          arrow-key order and is announced as unavailable. Here, on Settings.
        </>
      ),
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={<TabsPreview values={values} />}
      code={tabsCode(values)}
      rows={rows}
      nameWidth={152}
      note={
        <>
          <Code>Tabs.Tab</Code> also takes its required <Code>value</Code> and every native{' '}
          <Code>{'<button>'}</Code> attribute. <Code>Tabs.List</Code> takes Base UI’s{' '}
          <Code>loopFocus</Code> (on by default), and <Code>Tabs.Panel</Code> its <Code>value</Code>{' '}
          and <Code>keepMounted</Code>. <Code>className</Code> and <Code>ref</Code> pass through on
          every part.
        </>
      }
    />
  )
}
