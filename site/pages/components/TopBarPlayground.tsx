import { useState, type ReactNode } from 'react'
import { Share } from 'lucide-react'

import { Autocomplete } from '../../../src/components/Autocomplete'
import { Breadcrumbs } from '../../../src/components/Breadcrumbs'
import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { ThemeControl } from '../../../src/components/ThemeControl'
import { TopBar } from '../../../src/components/TopBar'
import { ChoiceControl, Playground, type PropRow } from '../../docs/Playground'
import { StayHere } from './LinkPlayground'
import {
  END_CHOICES,
  MIDDLE_CHOICES,
  NONE,
  RECENT,
  START_CHOICES,
  TOP_BAR_DEFAULTS,
  topBarCode,
  type TopBarValues,
} from './topBarCode'

/** The stories' search: a ghost Autocomplete, as Figma's Top Bar instantiates it. */
export const SearchField = () => (
  <Autocomplete items={RECENT} placeholder="Search…" appearance="ghost" aria-label="Search" />
)

/** The stories' trail. `label` names it when a page has more than one. */
export const Trail = ({ label }: { label?: string }) => (
  <Breadcrumbs aria-label={label}>
    <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
    <Breadcrumbs.Item href="/projects">Projects</Breadcrumbs.Item>
    <Breadcrumbs.Item>Atlas</Breadcrumbs.Item>
  </Breadcrumbs>
)

/**
 * The stories' end slot. ThemeControl here is uncontrolled and leaves the
 * document alone, so pressing it does not switch this site's theme.
 */
export const Actions = () => (
  <>
    <Button appearance="ghost" startIcon={Share} aria-label="Share" />
    <ThemeControl />
  </>
)

/** A bar the width of the preview, on the page surface it is drawn over, its links kept here. */
export function BarFrame({ children }: { children: ReactNode }) {
  return (
    <StayHere>
      <div className="w-full bg-surface-background-primary">{children}</div>
    </StayHere>
  )
}

/**
 * The Properties tab: a live bar, the code for it, and a control per slot,
 * each offering what the stories put there.
 */
export function TopBarPlayground() {
  const [values, setValues] = useState(TOP_BAR_DEFAULTS)
  const set =
    <K extends keyof TopBarValues>(key: K) =>
    (value: TopBarValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const start =
    values.start === 'search' ? (
      <SearchField />
    ) : values.start === 'breadcrumbs' ? (
      <Trail />
    ) : undefined
  const middle =
    values.middle === 'search' ? (
      <TopBar.Search>
        <SearchField />
      </TopBar.Search>
    ) : undefined
  const end = values.end === 'actions' ? <Actions /> : undefined

  const rows: PropRow[] = [
    {
      name: 'start',
      type: 'ReactNode',
      description:
        'The leading slot: a Breadcrumbs when the page has a trail, the search when it does not. Its content stretches to the slot, up to 600px.',
      control: (
        <ChoiceControl
          label="start"
          value={values.start}
          options={START_CHOICES}
          onChange={set('start')}
        />
      ),
    },
    {
      name: 'middle',
      type: 'ReactNode',
      description: (
        <>
          The centered slot, usually a search in <Code>TopBar.Search</Code>, which adds the wash. It
          is centered only while <Code>start</Code> is there too. Up to 600px.
        </>
      ),
      control: (
        <ChoiceControl
          label="middle"
          value={values.middle}
          options={MIDDLE_CHOICES}
          onChange={set('middle')}
        />
      ),
    },
    {
      name: 'end',
      type: 'ReactNode',
      description:
        'The trailing controls, pushed to the right edge: a Button, a ThemeControl. The slot keeps its share of the bar even when empty, so the middle stays centered.',
      control: (
        <ChoiceControl label="end" value={values.end} options={END_CHOICES} onChange={set('end')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <BarFrame>
          <TopBar start={start} middle={middle} end={end} />
        </BarFrame>
      }
      code={topBarCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          Every other <Code>{'<header>'}</Code> attribute passes through, including{' '}
          <Code>className</Code> and <Code>ref</Code>. <Code>TopBar.Search</Code> is a{' '}
          <Code>{'<div>'}</Code> and takes a div’s. The search’s <Code>recent</Code> list is{' '}
          {RECENT.length} past searches; a slot set to {NONE} is left out.
        </>
      }
    />
  )
}
