import { useState } from 'react'
import { House } from 'lucide-react'

import { Breadcrumbs } from '../../../src/components/Breadcrumbs'
import { Code } from '../../../src/components/Code'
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
  BREADCRUMBS_DEFAULTS,
  CRUMBS,
  SEPARATORS,
  breadcrumbsCode,
  type BreadcrumbsValues,
} from './breadcrumbsCode'
import { StayHere } from './LinkPlayground'

/**
 * The Properties tab: a live trail, the code for it, and a table of the props
 * a caller sets, on the trail and on its crumbs.
 */
export function BreadcrumbsPlayground() {
  const [values, setValues] = useState(BREADCRUMBS_DEFAULTS)
  const set =
    <K extends keyof BreadcrumbsValues>(key: K) =>
    (value: BreadcrumbsValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'separator',
      type: union(SEPARATORS),
      description:
        'The glyph between crumbs. Defaults to slash, the character; the other three are 16px icons in the same 16px box.',
      control: (
        <ChoiceControl
          label="separator"
          value={values.separator}
          options={SEPARATORS}
          onChange={set('separator')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Names the nav landmark. Defaults to Breadcrumb. Give each trail its own when a page has more than one.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
    {
      name: 'startIcon',
      type: 'LucideIcon',
      description: (
        <>
          <Code>Breadcrumbs.Item</Code>’s. An icon before the label, at 16px. Pass the component
          itself: <Code>startIcon={'{House}'}</Code>. Here, on the first crumb.
        </>
      ),
      control: (
        <ToggleControl label="startIcon" checked={values.startIcon} onChange={set('startIcon')} />
      ),
    },
    {
      name: 'disabled',
      type: 'boolean',
      description: (
        <>
          <Code>Breadcrumbs.Item</Code>’s. Plain text at 40%, out of the tab order. Here, on the
          middle crumb.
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
          <Breadcrumbs separator={values.separator} aria-label={values.ariaLabel || undefined}>
            {CRUMBS.map((crumb, index) => (
              <Breadcrumbs.Item
                key={crumb.label}
                href={crumb.href}
                startIcon={index === 0 && values.startIcon ? House : undefined}
                disabled={index === 1 && values.disabled}
              >
                {crumb.label}
              </Breadcrumbs.Item>
            ))}
          </Breadcrumbs>
        </StayHere>
      }
      code={breadcrumbsCode(values)}
      rows={rows}
      nameWidth={124}
      note={
        <>
          <Code>Breadcrumbs.Item</Code> also takes <Code>href</Code> (leave it out for a crumb that
          goes nowhere) and <Code>isCurrent</Code>, which overrides the rule that the last crumb is
          the current page. Every other <Code>{'<a>'}</Code> attribute passes through to a linked
          crumb, and every <Code>{'<nav>'}</Code> attribute to the trail. In the preview, a click
          that would leave this page is stopped.
        </>
      }
    />
  )
}
