import { useState, type MouseEvent, type ReactNode } from 'react'

import { Code } from '../../../src/components/Code'
import { Link } from '../../../src/components/Link'
import {
  ChoiceControl,
  Playground,
  TextControl,
  ToggleControl,
  union,
  type PropRow,
} from '../../docs/Playground'
import { LINK_DEFAULTS, NONE, SIZES, SIZE_CHOICES, linkCode, type LinkValues } from './linkCode'

/**
 * Keeps a preview's sample links on the page: a click on one that would
 * leave the doc site in this tab is cancelled. A link that opens a new tab
 * still opens it. The capture phase runs before React Router's own handler,
 * which skips a click that is already prevented.
 */
export function StayHere({ children }: { children: ReactNode }) {
  const stay = (event: MouseEvent) => {
    const anchor = (event.target as Element).closest('a')
    if (anchor && anchor.target !== '_blank') event.preventDefault()
  }
  return (
    <div className="contents" onClickCapture={stay}>
      {children}
    </div>
  )
}

/**
 * The Properties tab: a live Link, the code for it, and a table of every prop
 * with a control that sets it.
 */
export function LinkPlayground() {
  const [values, setValues] = useState(LINK_DEFAULTS)
  const set =
    <K extends keyof LinkValues>(key: K) =>
    (value: LinkValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: 'The link text, and its accessible name. Say where it goes.',
      control: <TextControl label="children" value={values.children} onChange={set('children')} />,
    },
    {
      name: 'href',
      type: 'string',
      description: 'Where it goes. Dropped when the link is disabled.',
      control: <TextControl label="href" value={values.href} onChange={set('href')} />,
    },
    {
      name: 'size',
      type: union(SIZES),
      description:
        'A step of the type scale. No default: leave it out in body copy and the link takes the size and line height of the sentence around it. A link that stands on its own pins one.',
      control: (
        <ChoiceControl
          label="size"
          value={values.size}
          options={SIZE_CHOICES}
          onChange={set('size')}
        />
      ),
    },
    {
      name: 'external',
      type: 'boolean',
      description: (
        <>
          Opens a new tab. Adds the arrow, <Code>target="_blank"</Code>,{' '}
          <Code>noopener noreferrer</Code> merged into any <Code>rel</Code>, and hidden text that
          announces the new tab.
        </>
      ),
      control: (
        <ToggleControl label="external" checked={values.external} onChange={set('external')} />
      ),
    },
    {
      name: 'newTabLabel',
      type: 'string',
      description: (
        <>
          The hidden text an external link announces. Defaults to <Code>(opens in new tab)</Code>.
          Override it to localize.
        </>
      ),
      control: (
        <TextControl label="newTabLabel" value={values.newTabLabel} onChange={set('newTabLabel')} />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: (
        <>
          Renders a <Code>{'<span>'}</Code> at 40% with no <Code>href</Code>, so it is out of the
          tab order and goes nowhere.
        </>
      ),
      control: (
        <ToggleControl label="disabled" checked={values.disabled} onChange={set('disabled')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <StayHere>
          <Link
            href={values.href || undefined}
            size={values.size === NONE ? undefined : values.size}
            external={values.external}
            newTabLabel={values.newTabLabel}
            disabled={values.disabled}
          >
            {values.children}
          </Link>
        </StayHere>
      }
      code={linkCode(values)}
      rows={rows}
      nameWidth={136}
      note={
        <>
          <Code>render</Code> swaps the <Code>{'<a>'}</Code> for your router’s link:{' '}
          <Code>{'render={<RouterLink to="/about" />}'}</Code>. Every other anchor attribute passes
          through, including <Code>target</Code>, <Code>rel</Code>, <Code>onClick</Code>,{' '}
          <Code>className</Code> and <Code>ref</Code>. In the preview, a click that would leave this
          page is stopped.
        </>
      }
    />
  )
}
