import { useState, type ReactNode } from 'react'

import { Calendar, DateInput, DatePicker } from '../../../src/components/Calendar'
import { Code } from '../../../src/components/Code'
import { Field } from '../../../src/components/Field'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { CalendarPlayground } from './CalendarPlayground'
import { CALENDAR_DEFAULTS, calendarCode, weekdaysOnly } from './calendarCode'

const heroCode = calendarCode(CALENDAR_DEFAULTS)

const rangeCode = `<Calendar
  defaultValue={[new Date(2025, 0, 12), new Date(2025, 1, 8)]}
  numberOfMonths={2}
  aria-label="Choose dates"
/>`

const constrainedCode = `<Calendar
  defaultValue={new Date(2025, 0, 15)}
  min={new Date(2025, 0, 6)}
  max={new Date(2025, 0, 24)}
  dateConstraints={[(date) => date.getDay() !== 0 && date.getDay() !== 6]}
  aria-label="Choose a weekday"
/>`

const datePickerCode = `<DatePicker
  defaultValue={[new Date(2025, 0, 12), new Date(2025, 1, 8)]}
  onApply={applyRange}
  onCancel={closePanel}
  aria-label="Choose a date range"
/>`

const dateInputCode = `const [start, setStart] = useState<Date | null>(new Date(2026, 9, 19))
const [end, setEnd] = useState<Date | null>(null)

<Field label="Start date">
  <DateInput value={start} onValueChange={setStart} />
</Field>
<Field label="End date">
  <DateInput value={end} onValueChange={setEnd} min={start ?? undefined} />
</Field>`

/** Nothing to do in a preview: the panel's actions only need to be there. */
const ignore = () => {}

/** Two wide previews scroll inside their card on a phone rather than past it. */
function Wide({ children }: { children: ReactNode }) {
  return <div className="max-w-full overflow-x-auto">{children}</div>
}

/** The StartAndEnd story: the end's `min` is the start. */
function StartAndEnd() {
  const [start, setStart] = useState<Date | null>(new Date(2026, 9, 19))
  const [end, setEnd] = useState<Date | null>(null)
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Field label="Start date" className="w-48">
        <DateInput value={start} onValueChange={setStart} />
      </Field>
      <Field label="End date" className="w-48">
        <DateInput value={end} onValueChange={setEnd} min={start ?? undefined} />
      </Field>
    </div>
  )
}

function Overview() {
  return (
    <Sections>
      {[
        // Calendar paints no surface of its own: it sits on whatever panel
        // holds it, white in DatePicker, so the bare grid previews on primary.
        <ExampleCard
          key="hero"
          hero
          surface="primary"
          storybook="components-calendar--playground"
          code={heroCode}
          description="One month with a single date picked. The arrows move a month at a time, and the days of the neighboring months fill the first and last rows."
          preview={<Calendar defaultValue={new Date(2025, 0, 8)} aria-label="Choose a date" />}
        />,
        <ComponentUsage key="usage" name="Calendar" registry="calendar">
          Calendar picks a date, or a range, from a month grid. Use it where someone needs to see
          the days around the one they pick: a booking, a report filter, a time-off request. Two
          more components come from the same import. <Code>DatePicker</Code> puts the grid in a
          panel with preset ranges and a footer that shows the range as text. <Code>DateInput</Code>{' '}
          is a form field that opens that panel under itself, for one date typed or picked. For a
          date far from today, like a birth date, a text field is faster.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-range"
              title="Calendar — Range"
              subtitle="A start and an end, across two months"
            >
              <ExampleCard
                surface="primary"
                storybook="components-calendar--range"
                code={rangeCode}
                description={
                  <>
                    Pass a pair and it is a range picker; there is no mode prop.{' '}
                    <Code>numberOfMonths={'{2}'}</Code> shows two months side by side, with an arrow
                    on each outer edge. While a start is picked, the days under the pointer fill in
                    before the second click.
                  </>
                }
                preview={
                  <Wide>
                    <Calendar
                      defaultValue={[new Date(2025, 0, 12), new Date(2025, 1, 8)]}
                      numberOfMonths={2}
                      aria-label="Choose dates"
                    />
                  </Wide>
                }
              />
            </Example>
            <Example
              id="example-constrained"
              title="Calendar — Limits"
              subtitle="Only the days that are valid"
            >
              <ExampleCard
                surface="primary"
                storybook="components-calendar--constrained"
                code={constrainedCode}
                description={
                  <>
                    <Code>min</Code> and <Code>max</Code> set the window, and{' '}
                    <Code>dateConstraints</Code> takes out what a window cannot, here the weekends.
                    Unavailable days fade but stay focusable, so the keyboard can cross them.
                  </>
                }
                preview={
                  <Calendar
                    defaultValue={new Date(2025, 0, 15)}
                    min={new Date(2025, 0, 6)}
                    max={new Date(2025, 0, 24)}
                    dateConstraints={[weekdaysOnly]}
                    aria-label="Choose a weekday"
                  />
                }
              />
            </Example>
            <Example
              id="example-date-picker"
              title="DatePicker"
              subtitle="The grid in a panel, with presets and a footer"
            >
              <ExampleCard
                storybook="components-datepicker--playground"
                code={datePickerCode}
                description={
                  <>
                    A range brings the presets rail and the footer; a single <Code>Date</Code>{' '}
                    leaves the bare card. The footer’s fields take a typed date on Enter or blur.
                    Cancel and Apply appear only with <Code>onCancel</Code> and <Code>onApply</Code>
                    .
                  </>
                }
                preview={
                  <Wide>
                    <DatePicker
                      defaultValue={[new Date(2025, 0, 12), new Date(2025, 1, 8)]}
                      onApply={ignore}
                      onCancel={ignore}
                      aria-label="Choose a date range"
                    />
                  </Wide>
                }
              />
            </Example>
            <Example
              id="example-date-input"
              title="DateInput"
              subtitle="One date in a form, typed or picked"
            >
              <ExampleCard
                storybook="components-dateinput--start-and-end"
                code={dateInputCode}
                description={
                  <>
                    Click into a field and the month opens under it, with focus left in the field so
                    typing still works. A range is two fields: here the end’s <Code>min</Code> is
                    the start, so earlier days are unavailable and an earlier typed date reverts.
                  </>
                }
                preview={<StartAndEnd />}
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="parts" id="parts" title="Parts">
          <Text>
            Three components, one import. The Properties tab drives Calendar; the other two add
            these.
          </Text>
          <TwoColumns
            label="Parts"
            head={['Component', 'What it adds']}
            first={120}
            rows={[
              [
                'Calendar',
                'The month grid. It paints no surface of its own, so it sits on whatever holds it.',
              ],
              [
                'DatePicker',
                <>
                  Every Calendar prop, in a 12px-rounded card with a medium shadow. In range mode,{' '}
                  <Code>presets</Code> (a <Code>DatePreset[]</Code>, falling back to the eight in{' '}
                  <Code>DATE_RANGE_PRESETS</Code>, or <Code>false</Code> for none);{' '}
                  <Code>onApply</Code> and <Code>onCancel</Code>, which show the actions;{' '}
                  <Code>applyLabel</Code> and <Code>cancelLabel</Code> (Apply and Cancel); and{' '}
                  <Code>startLabel</Code> and <Code>endLabel</Code> for the footer’s fields (Start
                  date and End date).
                </>,
              ],
              [
                'DateInput',
                <>
                  Input’s props, with <Code>value</Code> and <Code>defaultValue</Code> as a{' '}
                  <Code>Date</Code> or <Code>null</Code>, never a range. <Code>onValueChange</Code>{' '}
                  fires with a picked day, a typed date once it commits, and <Code>null</Code> when
                  the text is cleared. Takes <Code>min</Code>, <Code>max</Code>,{' '}
                  <Code>dateConstraints</Code>, <Code>weekStartsOn</Code>, <Code>monthHeader</Code>,{' '}
                  <Code>yearRange</Code> and <Code>locale</Code> for its panel;{' '}
                  <Code>placeholder</Code> defaults to Select date and <Code>pickerLabel</Code>, the
                  panel’s name, to Choose date. Put it in a Field for its label.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            first={140}
            rows={[
              [
                'Month header',
                <>
                  The month and year between two ghost arrow buttons, or month and year Selects with{' '}
                  <Code>monthHeader="picker"</Code>.
                </>,
              ],
              ['Column headings', 'Two-letter day names, starting on weekStartsOn.'],
              [
                'Day',
                'A 40 × 32 button. Six rows every month, so the grid never changes height as you move between months.',
              ],
              [
                'Today',
                'A raised Background Primary card with a 2px rule above the number. A selection paints over it.',
              ],
              [
                'Selection',
                'A solid Background Emphasized fill with inverse text. A range is one bar per week, rounded at each end of every row.',
              ],
              [
                'Outside days',
                'Days from the neighboring months, in subtle text. Hidden with hasOutsideDays={false}, leaving blank cells.',
              ],
              [
                'Presets rail',
                'DatePicker only, in range mode: a 224px column of full-width secondary buttons.',
              ],
              [
                'Footer',
                'DatePicker only, in range mode: the range as two date fields, then Cancel and Apply. It wraps to two rows at one month.',
              ],
            ]}
          />
        </DocSection>,
        // Word for word from src/components/Calendar/CLAUDE.md and the Figma Docs page.
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Set <Code>min</Code> and <Code>max</Code> to the window that is actually valid —
                  future dates only for a booking, the current quarter for a report.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Pass a pair to <Code>value</Code> when the user needs a start and an end. Range
                  mode is the value's shape, not a prop.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>dateConstraints</Code> for rules a range cannot express — weekends,
                  holidays — and say somewhere why those days are unavailable.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Use <Code>numberOfMonths={'{2}'}</Code> when the two ends usually fall in
                  different months, which is most booking and travel flows.
                </>
              ),
            },
            {
              kind: 'dont',
              text: (
                <>
                  Reach for a calendar for a date far from today, like a birth date. A text field is
                  faster for open-ended entry; <Code>monthHeader="picker"</Code> only narrows the
                  gap.
                </>
              ),
            },
            {
              kind: 'dont',
              text: 'Disable large blocks of dates with no explanation. A user who cannot tell why half the month is gray assumes the picker is broken.',
            },
          ]}
        />,
      ]}
    </Sections>
  )
}

function Accessibility() {
  return (
    <Sections>
      {[
        <DocSection key="keyboard" id="keyboard" title="Keyboard">
          <Text>
            Base UI ships no calendar, so the grid’s keys are the component’s own, after the ARIA
            grid pattern. Exactly one day is in the tab order at a time.
          </Text>
          <TwoColumns
            label="Keyboard"
            head={['Key', 'Action']}
            first={200}
            rows={[
              [
                'Tab',
                'Moves between the month arrows (or the month and year Selects) and the one tabbable day. A disabled arrow is skipped.',
              ],
              [
                'Left and right arrows',
                'The previous or next day. Moving past the visible month brings the next one into view.',
              ],
              ['Up and down arrows', 'The same day in the previous or next week.'],
              ['Home and End', 'The first or last day of the focused day’s week.'],
              ['Page Up and Page Down', 'The same day in the previous or next month.'],
              ['Shift + Page Up or Down', 'The same day in the previous or next year.'],
              [
                'Enter or Space',
                'Picks the focused day. In range mode the first pick starts a range, the second ends it, and a third starts a new one. An unavailable day does nothing.',
              ],
            ]}
          />
          <Text>
            Focus never moves before <Code>min</Code> or after <Code>max</Code>, but it does land on
            days <Code>dateConstraints</Code> rules out. DateInput adds these to the field:
          </Text>
          <TwoColumns
            label="DateInput keyboard"
            head={['Key', 'Action']}
            first={200}
            rows={[
              ['Tab into the field', 'Opens the panel under it. Focus stays in the field.'],
              ['Down arrow', 'With the panel open, moves focus into the grid on its tabbable day.'],
              [
                'Enter',
                'In the field, commits the typed date and closes the panel. On a day, picks it, closes the panel and returns focus to the field.',
              ],
              [
                'Escape',
                'Closes the panel and returns focus to the field. Inside a Dialog, the dialog stays open.',
              ],
              ['Tab out', 'Commits the typed date and closes the panel.'],
            ]}
          />
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>What assistive technology announces, and where that comes from.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Part', 'What is announced']}
            first={140}
            rows={[
              [
                'Calendar',
                <>
                  A <Code>role="group"</Code>, named by <Code>aria-label</Code>.
                </>,
              ],
              [
                'Month',
                <>
                  Each month is a <Code>role="grid"</Code> named by its month and year, so two
                  months announce separately.
                </>,
              ],
              [
                'Column headings',
                <>
                  <Code>role="columnheader"</Code>, with the full day name as its label rather than
                  the two letters shown.
                </>,
              ],
              [
                'Day',
                'A button named by the full date, such as “January 8, 2025”, in the calendar’s locale.',
              ],
              [
                'Selected',
                <>
                  <Code>aria-selected</Code> on the day’s grid cell, on every day of a range.
                </>,
              ],
              [
                'Unavailable',
                <>
                  <Code>aria-disabled</Code> rather than <Code>disabled</Code>, so the day stays
                  focusable and is read as unavailable.
                </>,
              ],
              [
                'Month change',
                'A polite live region reads the visible month, since moving between months moves nothing else a screen reader would read.',
              ],
              [
                'Today',
                <>
                  <Code>aria-current="date"</Code> on its day, as well as the drawn card and rule.
                </>,
              ],
              [
                'DateInput',
                <>
                  A text field with <Code>aria-haspopup="dialog"</Code>, and{' '}
                  <Code>aria-controls</Code> pointing at the panel while it is open. The panel is a{' '}
                  <Code>role="dialog"</Code> named by <Code>pickerLabel</Code>.
                </>,
              ],
              [
                'DatePicker footer',
                'Two labeled fields, Start date and End date. The arrow between them is hidden.',
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes, at this page’s neutral ramp and primary
            theme, on DatePicker’s Background Primary. Text needs 4.5:1, and the strokes that mark
            today, hover and focus 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11). An outside day inside a
            range is inverse text at 70%, which this table does not measure. Unavailable days are
            faded to 50% and exempt.
          </Text>
          <ContrastTable
            pairs={[
              {
                part: 'Day',
                foreground: 'content-primary',
                background: 'surface-background-primary',
                against: 'Day number on Background Primary, and on today’s card.',
              },
              {
                part: 'Outside day',
                foreground: 'content-subtle',
                background: 'surface-background-primary',
                against: 'Outside day and column heading on Background Primary.',
              },
              {
                part: 'Month caption',
                foreground: 'content-emphasized',
                background: 'surface-background-primary',
                against: 'The month and year on Background Primary.',
              },
              {
                part: 'Selected day',
                foreground: 'content-inverse',
                background: 'surface-background-emphasized',
                against: 'Day number on the selection’s Background Emphasized fill.',
              },
              {
                part: 'Today and hover',
                foreground: 'surface-border-emphasized',
                background: 'surface-background-primary',
                against: 'Today’s rule and the hover stroke on Background Primary.',
                minimum: 3,
              },
              {
                part: 'Focus ring',
                foreground: 'focus-focus-outer-border',
                background: 'surface-background-primary',
                against: 'Outer ring on Background Primary.',
                minimum: 3,
              },
            ]}
          />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** Calendar's page, with DatePicker and DateInput, written in code from the component page template. */
export function CalendarPage() {
  return (
    <ComponentPage
      title="Calendar"
      source="src/components/Calendar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <CalendarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
