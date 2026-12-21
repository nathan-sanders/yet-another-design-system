import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Calendar playground's state and the code it writes, as plain data so
 * `calendarCode.test.ts` can check it without a browser.
 *
 * Every date is fixed, as the stories' are, so the grid a reader sees is the
 * same every day and the code can name it.
 */

/** The value control's empty choice, and every other control's. */
export const NONE = 'None'

/** A date a control offers: how it reads in the menu, the code for it, and the date. */
interface DateChoice {
  code: string
  date: () => Date
}

const day = (year: number, month: number, date: number): DateChoice => ({
  code: `new Date(${year}, ${month}, ${date})`,
  date: () => new Date(year, month, date),
})

/** `defaultValue`'s choices: a date, a range, an empty range, or nothing. */
export const VALUES = {
  'A date': { code: day(2025, 0, 8).code },
  'A range': { code: `[${day(2025, 0, 12).code}, ${day(2025, 1, 8).code}]` },
  'An empty range': { code: '[null, null]' },
  [NONE]: { code: '' },
} as const

export type ValueChoice = keyof typeof VALUES

/** The value a choice stands for, built fresh so each preview owns its dates. */
export function valueOf(choice: ValueChoice): Date | [Date | null, Date | null] | null {
  switch (choice) {
    case 'A date':
      return new Date(2025, 0, 8)
    case 'A range':
      return [new Date(2025, 0, 12), new Date(2025, 1, 8)]
    case 'An empty range':
      return [null, null]
    default:
      return null
  }
}

export const FOCUS_MONTHS: Record<string, DateChoice> = {
  'December 2024': day(2024, 11, 1),
  'January 2025': day(2025, 0, 1),
  'June 2025': day(2025, 5, 1),
}

export const MINS: Record<string, DateChoice> = { 'January 6, 2025': day(2025, 0, 6) }
export const MAXES: Record<string, DateChoice> = { 'January 24, 2025': day(2025, 0, 24) }

/** The constraint the Constrained story uses: weekdays only. */
export const WEEKDAYS_ONLY = 'Weekdays only'
export const weekdaysOnly = (date: Date) => date.getDay() !== 0 && date.getDay() !== 6
export const WEEKDAYS_ONLY_CODE =
  'dateConstraints={[(date) => date.getDay() !== 0 && date.getDay() !== 6]}'

export const YEAR_RANGES: Record<string, [number, number]> = {
  '2015 – 2025': [2015, 2025],
  '2025 – 2030': [2025, 2030],
}

export const MONTHS = ['1', '2'] as const
export const WEEK_DAYS = ['0', '1', '2', '3', '4', '5', '6'] as const
export const WEEK_DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]
export const MONTH_HEADERS = ['default', 'picker'] as const
export const LOCALES = [NONE, 'en-GB', 'de-DE', 'fr-FR', 'ja-JP'] as const

export interface CalendarValues {
  defaultValue: ValueChoice
  defaultFocusMonth: string
  numberOfMonths: (typeof MONTHS)[number]
  min: string
  max: string
  dateConstraints: string
  weekStartsOn: (typeof WEEK_DAYS)[number]
  hasOutsideDays: boolean
  monthHeader: (typeof MONTH_HEADERS)[number]
  yearRange: string
  locale: (typeof LOCALES)[number]
  ariaLabel: string
}

export const CALENDAR_DEFAULTS: CalendarValues = {
  defaultValue: 'A date',
  defaultFocusMonth: NONE,
  numberOfMonths: '1',
  min: NONE,
  max: NONE,
  dateConstraints: NONE,
  weekStartsOn: '0',
  hasOutsideDays: true,
  monthHeader: 'default',
  yearRange: NONE,
  locale: NONE,
  ariaLabel: 'Choose a date',
}

/**
 * The code for what the preview shows, with every default left out, in the
 * order the Props table lists them. `aria-label` is written whenever it is
 * set: the calendar has no name without it.
 */
export function calendarCode(values: CalendarValues) {
  const yearRange = YEAR_RANGES[values.yearRange]
  return jsxElement('Calendar', [
    values.defaultValue !== NONE && `defaultValue={${VALUES[values.defaultValue].code}}`,
    values.defaultFocusMonth !== NONE &&
      `defaultFocusMonth={${FOCUS_MONTHS[values.defaultFocusMonth].code}}`,
    values.numberOfMonths !== '1' && `numberOfMonths={${values.numberOfMonths}}`,
    values.min !== NONE && `min={${MINS[values.min].code}}`,
    values.max !== NONE && `max={${MAXES[values.max].code}}`,
    values.dateConstraints === WEEKDAYS_ONLY && WEEKDAYS_ONLY_CODE,
    values.weekStartsOn !== '0' && `weekStartsOn={${values.weekStartsOn}}`,
    !values.hasOutsideDays && 'hasOutsideDays={false}',
    values.monthHeader !== 'default' && `monthHeader="${values.monthHeader}"`,
    yearRange && `yearRange={[${yearRange[0]}, ${yearRange[1]}]}`,
    values.locale !== NONE && `locale="${values.locale}"`,
    values.ariaLabel && stringAttribute('aria-label', values.ariaLabel),
  ])
}
