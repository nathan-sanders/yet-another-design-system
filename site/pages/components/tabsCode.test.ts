import { describe, expect, it } from 'vitest'

import { TABS_DEFAULTS, tabsCode } from './tabsCode'
import { jsxBlock } from '../../docs/jsxCode'

const PANELS = `  <Tabs.Panel value="overview" className="pt-4">
    <Text>Everything at a glance.</Text>
  </Tabs.Panel>
  <Tabs.Panel value="activity" className="pt-4">
    <Text>Who did what, and when.</Text>
  </Tabs.Panel>
  <Tabs.Panel value="settings" className="pt-4">
    <Text>Knobs and switches.</Text>
  </Tabs.Panel>`

describe('tabsCode', () => {
  it('writes the whole composition and leaves every default out', () => {
    expect(tabsCode(TABS_DEFAULTS)).toBe(`<Tabs defaultValue="overview">
  <Tabs.List aria-label="Project sections">
    <Tabs.Tab value="overview">Overview</Tabs.Tab>
    <Tabs.Tab value="activity">Activity</Tabs.Tab>
    <Tabs.Tab value="settings">Settings</Tabs.Tab>
  </Tabs.List>
${PANELS}
</Tabs>`)
  })

  it('puts each prop on the part that takes it', () => {
    expect(
      tabsCode({
        ...TABS_DEFAULTS,
        size: 'small',
        layout: 'fill',
        defaultValue: 'activity',
        divider: false,
        activateOnFocus: true,
        startIcon: true,
        endSlot: true,
        disabled: true,
      }),
    ).toBe(`<Tabs size="small" layout="fill" defaultValue="activity">
  <Tabs.List
    aria-label="Project sections"
    divider={false}
    activateOnFocus
  >
    <Tabs.Tab value="overview" startIcon={LayoutGrid}>Overview</Tabs.Tab>
    <Tabs.Tab
      value="activity"
      startIcon={Activity}
      endSlot={<Badge>12</Badge>}
    >
      Activity
    </Tabs.Tab>
    <Tabs.Tab
      value="settings"
      startIcon={Settings}
      disabled
    >
      Settings
    </Tabs.Tab>
  </Tabs.List>
${PANELS}
</Tabs>`)
  })

  it('braces an awkward label', () => {
    expect(tabsCode({ ...TABS_DEFAULTS, ariaLabel: 'The "project"' })).toContain(
      '<Tabs.List aria-label={"The \\"project\\""}>',
    )
  })
})

describe('jsxBlock', () => {
  it('breaks the opening tag the way jsxElement does', () => {
    expect(
      jsxBlock(
        'Group',
        ['first="a long value to fill the line"', 'second="and then some more"'],
        ['<Child />'],
      ),
    ).toBe(`<Group
  first="a long value to fill the line"
  second="and then some more"
>
  <Child />
</Group>`)
  })
})
