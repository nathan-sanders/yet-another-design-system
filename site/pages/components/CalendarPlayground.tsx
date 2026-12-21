import { useState } from 'react'

import { Calendar, type WeekDay } from '../../../src/components/Calendar'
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
  CALENDAR_DEFAULTS,
  FOCUS_MONTHS,
  LOCALES,
  MAXES,
  MINS,
  MONTHS,
  MONTH_HEADERS,
  NONE,
  VALUES,
  WEEKDAYS_ONLY,
  WEEK_DAYS,
  WEEK_DAY_NAMES,
  YEAR_RANGES,
  calendarCode,
  valueOf,
  weekdaysOnly,
  type CalendarValues,
  type ValueChoice,
} from './calendarCode'

const VALUE_CHOICES = Object.keys(VALUES) as ValueChoice[]
const withNone = (choices: Record<string, unknown>) => [NONE, ...Object.keys(choices)]

/**
 * The Properties tab: a live Calendar, the code for it, and a table of every
 * prop a reader sets, with a control for each. DatePicker and DateInput share
 * most of these; their own props are in the Overview's Parts section.
 */
export function CalendarPlayground() {
  const [values, setValues] = useState(CALENDAR_DEFAULTS)
  const set =
    <K extends keyof CalendarValues>(key: K) =>
    (value: CalendarValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'defaultValue',
      type: 'Date | null | DateRange',
      description: (
        <>
          The starting selection. A <Code>Date</Code> picks one day; a pair, even{' '}
          <Code>[null, null]</Code>, makes it a range picker. <Code>value</Code> and{' '}
          <Code>onValueChange</Code> control it instead.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultValue"
          value={values.defaultValue}
          options={VALUE_CHOICES}
          onChange={set('defaultValue')}
        />
      ),
    },
    {
      name: 'defaultFocusMonth',
      type: 'Date',
      description:
        'The month it opens on. Any day in it will do. Defaults to the selection’s month, else today’s.',
      control: (
        <ChoiceControl
          label="defaultFocusMonth"
          value={values.defaultFocusMonth}
          options={withNone(FOCUS_MONTHS)}
          onChange={set('defaultFocusMonth')}
        />
      ),
    },
    {
      name: 'numberOfMonths',
      type: '1 | 2',
      description: 'One month, or two side by side for a range that crosses a boundary.',
      control: (
        <ChoiceControl
          label="numberOfMonths"
          value={values.numberOfMonths}
          options={MONTHS}
          onChange={set('numberOfMonths')}
        />
      ),
    },
    {
      name: 'min',
      type: 'Date',
      description:
        'The first selectable day. Earlier days are unavailable, and the previous-month arrow stops at its month.',
      control: (
        <ChoiceControl
          label="min"
          value={values.min}
          options={withNone(MINS)}
          onChange={set('min')}
        />
      ),
    },
    {
      name: 'max',
      type: 'Date',
      description: 'The last selectable day, the same way.',
      control: (
        <ChoiceControl
          label="max"
          value={values.max}
          options={withNone(MAXES)}
          onChange={set('max')}
        />
      ),
    },
    {
      name: 'dateConstraints',
      type: 'Array<(date: Date) => boolean>',
      description:
        'Rules a range cannot express. Each answers “is this date selectable?”, and a day has to pass them all.',
      control: (
        <ChoiceControl
          label="dateConstraints"
          value={values.dateConstraints}
          options={[NONE, WEEKDAYS_ONLY]}
          onChange={set('dateConstraints')}
        />
      ),
    },
    {
      name: 'weekStartsOn',
      type: '0 | 1 | 2 | 3 | 4 | 5 | 6',
      description: 'The first column. Sunday is 0, the default.',
      control: (
        <ChoiceControl
          label="weekStartsOn"
          value={values.weekStartsOn}
          options={WEEK_DAYS}
          onChange={set('weekStartsOn')}
          labelOf={(day) => `${day} · ${WEEK_DAY_NAMES[Number(day)]}`}
        />
      ),
    },
    {
      name: 'hasOutsideDays',
      type: 'boolean',
      description:
        'Draws the days from neighboring months. Defaults to true; off, those cells stay blank.',
      control: (
        <ToggleControl
          label="hasOutsideDays"
          checked={values.hasOutsideDays}
          onChange={set('hasOutsideDays')}
        />
      ),
    },
    {
      name: 'monthHeader',
      type: union(MONTH_HEADERS),
      description:
        'Defaults to default, the caption between two arrows. Picker swaps the caption for month and year Selects.',
      control: (
        <ChoiceControl
          label="monthHeader"
          value={values.monthHeader}
          options={MONTH_HEADERS}
          onChange={set('monthHeader')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'yearRange',
      type: '[number, number]',
      description:
        'The years the picker header offers. Defaults to ten either side of today, narrowed by min and max.',
      control: (
        <ChoiceControl
          label="yearRange"
          value={values.yearRange}
          options={withNone(YEAR_RANGES)}
          onChange={set('yearRange')}
        />
      ),
    },
    {
      name: 'locale',
      type: 'string',
      description:
        'A BCP 47 tag for the month, weekday and day names. Defaults to the browser’s language.',
      control: (
        <ChoiceControl
          label="locale"
          value={values.locale}
          options={LOCALES}
          onChange={set('locale')}
        />
      ),
    },
    {
      name: 'aria-label',
      type: 'string',
      description:
        'Names the calendar for screen readers. Each month’s grid is named by its month.',
      control: (
        <TextControl label="aria-label" value={values.ariaLabel} onChange={set('ariaLabel')} />
      ),
    },
  ]

  return (
    <Playground
      preview={
        <div className="max-w-full overflow-x-auto">
          <Calendar
            // The starting values are read once, on mount, so a change remounts it.
            key={JSON.stringify(values)}
            defaultValue={valueOf(values.defaultValue)}
            defaultFocusMonth={FOCUS_MONTHS[values.defaultFocusMonth]?.date()}
            numberOfMonths={values.numberOfMonths === '2' ? 2 : 1}
            min={MINS[values.min]?.date()}
            max={MAXES[values.max]?.date()}
            dateConstraints={values.dateConstraints === WEEKDAYS_ONLY ? [weekdaysOnly] : undefined}
            weekStartsOn={Number(values.weekStartsOn) as WeekDay}
            hasOutsideDays={values.hasOutsideDays}
            monthHeader={values.monthHeader}
            yearRange={YEAR_RANGES[values.yearRange]}
            locale={values.locale === NONE ? undefined : values.locale}
            aria-label={values.ariaLabel || undefined}
          />
        </div>
      }
      code={calendarCode(values)}
      rows={rows}
      nameWidth={168}
      typeWidth={200}
      note={
        <>
          <Code>value</Code>, <Code>onValueChange</Code>, <Code>focusMonth</Code> and{' '}
          <Code>onFocusMonthChange</Code> control the selection and the visible month, and every
          other <Code>{'<div>'}</Code> attribute passes through, including <Code>className</Code>.
          DatePicker takes all of these plus its presets, actions and footer labels; DateInput takes
          the limits, <Code>weekStartsOn</Code>, <Code>monthHeader</Code>, <Code>yearRange</Code>{' '}
          and <Code>locale</Code> plus Input’s own. Both are listed under Parts on the Overview tab.
        </>
      }
    />
  )
}
