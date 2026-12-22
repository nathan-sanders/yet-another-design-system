import { Code } from '../../../src/components/Code'
import { ProgressBar } from '../../../src/components/ProgressBar'
import { Text } from '../../../src/components/Text'
import { BestPractices } from '../../docs/BestPractices'
import { ComponentPage, ComponentUsage } from '../../docs/ComponentPage'
import { ContrastTable, type ContrastPair } from '../../docs/ContrastTable'
import { DocSection, Sections } from '../../docs/DocPage'
import { Example, ExampleCard } from '../../docs/Example'
import { TwoColumns } from '../../docs/TwoColumns'
import { ProgressBarPlayground } from './ProgressBarPlayground'

/** The Types story's four bars. */
const TYPED = [
  { type: 'default', label: 'Default', value: 60 },
  { type: 'success', label: 'Success', value: 80 },
  { type: 'warning', label: 'Warning', value: 50 },
  { type: 'danger', label: 'Danger', value: 92 },
] as const

const heroCode = TYPED.map(({ type, label, value }) =>
  type === 'default'
    ? `<ProgressBar label="${label}" value={${value}} valueLabel />`
    : `<ProgressBar type="${type}" label="${label}" value={${value}} valueLabel />`,
).join('\n')

const indeterminateCode = `<ProgressBar label="Preparing export" value={null} />`

const marksCode = `<ProgressBar
  label="Storage used"
  value={45}
  valueLabel
  marks={[{ value: 80, label: "Free tier" }]}
/>
<ProgressBar label="Sync" value={62} marks={[25, 50, 75]} />`

const formatCode = `<ProgressBar
  label="Disk usage"
  value={3.2}
  max={5}
  valueLabel
  format={{ style: "unit", unit: "gigabyte", maximumFractionDigits: 1 }}
/>
<ProgressBar
  label="Seats used"
  value={17}
  max={25}
  valueLabel
  format={{ style: "decimal" }}
  formatValue={(formatted) => \`\${formatted} of 25\`}
/>`

/** The fills are read against the track, the label and value against the page. */
const CONTRAST: ContrastPair[] = [
  {
    part: 'Label',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'Label on the canvas.',
  },
  {
    part: 'Value',
    foreground: 'content-subtle',
    background: 'surface-canvas',
    against: 'Value and mark labels on the canvas.',
  },
  {
    part: 'Default fill',
    foreground: 'input-selected',
    background: 'surface-border',
    against: 'Fill on the track. The boundary between them is how the value is read.',
    minimum: 3,
  },
  {
    part: 'Success fill',
    foreground: 'feedback-success-highlight',
    background: 'surface-border',
    against: 'Fill on the track.',
    minimum: 3,
  },
  {
    part: 'Warning fill',
    foreground: 'feedback-warning-highlight',
    background: 'surface-border',
    against: 'Fill on the track.',
    minimum: 3,
  },
  {
    part: 'Danger fill',
    foreground: 'feedback-danger-highlight',
    background: 'surface-border',
    against: 'Fill on the track.',
    minimum: 3,
  },
  {
    part: 'Mark',
    foreground: 'content-primary',
    background: 'surface-canvas',
    against: 'The tick where it pokes out of the track, on the canvas.',
    minimum: 3,
  },
]

function Overview() {
  return (
    <Sections>
      {[
        <ExampleCard
          key="hero"
          hero
          storybook="components-progressbar--types"
          code={heroCode}
          description="The four types. Default is the ordinary one; a severity is for when the number itself is the news, as with a quota nearly spent."
          preview={
            <div className="flex w-full max-w-96 flex-col gap-4">
              {TYPED.map(({ type, label, value }) => (
                <ProgressBar key={type} type={type} label={label} value={value} valueLabel />
              ))}
            </div>
          }
        />,
        <ComponentUsage key="usage" name="ProgressBar" registry="progress-bar">
          ProgressBar reports how far along a task is: an upload, an import, a storage quota. Reach
          for it when the system is reporting, not when the user is choosing: for a number the user
          sets, use Slider. For content still loading whose shape you know, use Skeleton.
        </ComponentUsage>,
        <DocSection key="examples" id="examples" title="Examples">
          <Text>Common configurations, with the code behind each one.</Text>
          <div className="flex flex-col gap-8">
            <Example
              id="example-indeterminate"
              title="ProgressBar — Indeterminate"
              subtitle="Working, with no known end"
            >
              <ExampleCard
                storybook="components-progressbar--indeterminate"
                code={indeterminateCode}
                description={
                  <>
                    <Code>value={'{null}'}</Code> sweeps instead of filling, and the bar stops
                    claiming a number. With reduced motion it holds still, full width at 40%.
                  </>
                }
                preview={
                  <div className="w-full max-w-96">
                    <ProgressBar label="Preparing export" value={null} />
                  </div>
                }
              />
            </Example>
            <Example id="example-marks" title="ProgressBar — Marks" subtitle="Targets on the track">
              <ExampleCard
                storybook="components-progressbar--marks"
                code={marksCode}
                description="A quota, a goal, the point a download becomes playable. A labeled mark is drawn under the track and spoken with the value: “45%, Free tier 80%”."
                preview={
                  <div className="flex w-full max-w-96 flex-col gap-8">
                    <ProgressBar
                      label="Storage used"
                      value={45}
                      valueLabel
                      marks={[{ value: 80, label: 'Free tier' }]}
                    />
                    <ProgressBar label="Sync" value={62} marks={[25, 50, 75]} />
                  </div>
                }
              />
            </Example>
            <Example
              id="example-format"
              title="ProgressBar — Format"
              subtitle="Units, counts and a scale of your own"
            >
              <ExampleCard
                storybook="components-progressbar--custom-format"
                code={formatCode}
                description={
                  <>
                    <Code>max</Code> sets the scale and <Code>format</Code> prints the value with{' '}
                    <Code>Intl.NumberFormat</Code>. <Code>formatValue</Code> rewrites what is
                    printed.
                  </>
                }
                preview={
                  <div className="flex w-full max-w-96 flex-col gap-8">
                    <ProgressBar
                      label="Disk usage"
                      value={3.2}
                      max={5}
                      valueLabel
                      format={{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }}
                    />
                    <ProgressBar
                      label="Seats used"
                      value={17}
                      max={25}
                      valueLabel
                      format={{ style: 'decimal' }}
                      formatValue={(formatted) => `${formatted} of 25`}
                    />
                  </div>
                }
              />
            </Example>
          </div>
        </DocSection>,
        <DocSection key="anatomy" id="anatomy" title="Anatomy">
          <TwoColumns
            label="Anatomy"
            head={['Element', 'Description']}
            rows={[
              [
                'Label',
                '14px semibold, Content/Primary. Required, unless aria-label names the bar.',
              ],
              [
                'Value',
                <>
                  The formatted value at the row’s end, in Content/Subtle, with{' '}
                  <Code>valueLabel</Code>.
                </>,
              ],
              ['Track', 'The 8px trough, in Surface/Border. It clips the fill and the sweep.'],
              [
                'Fill',
                'The value as a width, in the type’s color. It eases to a new value rather than jumping.',
              ],
              [
                'Mark',
                'A 16px tick behind the track, poking out of each side, with an optional label under it.',
              ],
            ]}
          />
        </DocSection>,
        <BestPractices
          key="best-practices"
          practices={[
            {
              kind: 'do',
              text: (
                <>
                  Use a determinate bar when you know how much work there is, and pass{' '}
                  <Code>null</Code> as the value when you do not — the bar then sweeps instead of
                  filling.
                </>
              ),
            },
            {
              kind: 'do',
              text: (
                <>
                  Always give it a label, even a hidden one. A screen reader has nothing else to
                  announce, and the types will not compile without either a <Code>label</Code> or an{' '}
                  <Code>aria-label</Code>.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Keep the default color for ordinary progress. Reach for a severity only when the number itself is the news, as with a quota nearly spent.',
            },
            {
              kind: 'do',
              text: (
                <>
                  Turn the value on when the exact figure matters, and let <Code>format</Code> print
                  it in whatever the task counts in — gigabytes, seats, pages.
                </>
              ),
            },
            {
              kind: 'do',
              text: 'Use a mark for a target the reader is working toward: a free-tier ceiling, a goal, the point a download becomes playable.',
            },
            {
              kind: 'dont',
              text: 'Do not put text or icons inside the bar. The label and the value sit above it, where they can be read at any width.',
            },
            {
              kind: 'dont',
              text: 'Do not use one for something instantaneous. A bar that appears and vanishes reads as a glitch, not as progress.',
            },
            {
              kind: 'dont',
              text: 'Do not stack several bars for one operation. Use one bar and say more in its label.',
            },
            {
              kind: 'dont',
              text: 'Do not expect it to turn green on its own at 100%. A quota reaching full is bad news, so the color is the caller’s decision, not the component’s.',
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
          <Text>None. A progress bar reports and takes no input, so it takes no focus.</Text>
        </DocSection>,
        <DocSection key="screen-readers" id="screen-readers" title="Screen readers">
          <Text>Base UI’s Progress supplies the semantics; nothing is patched.</Text>
          <TwoColumns
            label="Screen readers"
            head={['Behavior', 'Detail']}
            rows={[
              [
                'Role',
                <>
                  <Code>role="progressbar"</Code>, with <Code>aria-valuemin</Code>,{' '}
                  <Code>aria-valuemax</Code> and <Code>aria-valuenow</Code>.
                </>,
              ],
              [
                'Name',
                <>
                  The label, through <Code>aria-labelledby</Code>, even with{' '}
                  <Code>labelHidden</Code>. Otherwise <Code>aria-label</Code>: the props require one
                  or the other.
                </>,
              ],
              [
                'Value',
                <>
                  <Code>aria-valuetext</Code> is the formatted value, “45%”, with each labeled mark
                  after it. The printed value is <Code>aria-hidden</Code>, so it is not read twice.
                </>,
              ],
              [
                'Indeterminate',
                <>
                  No <Code>aria-valuenow</Code>, and the value text reads “indeterminate progress”.
                </>,
              ],
              [
                'Disabled',
                <>
                  <Code>aria-disabled="true"</Code> on the bar.
                </>,
              ],
            ]}
          />
        </DocSection>,
        <DocSection key="color-contrast" id="color-contrast" title="Color contrast">
          <Text>
            Measured live from the tokens, in both themes. Text needs 4.5:1 (WCAG 2.2 AA, 1.4.3);
            each fill needs 3:1 against the track, because that edge is how the value is read
            (1.4.11). A disabled bar is exempt.
          </Text>
          <ContrastTable pairs={CONTRAST} />
        </DocSection>,
      ]}
    </Sections>
  )
}

/** ProgressBar's Overview, Properties and Accessibility, on the Button and Radial template. */
export function ProgressBarPage() {
  return (
    <ComponentPage
      title="ProgressBar"
      source="src/components/ProgressBar"
      tabs={[
        { value: 'overview', label: 'Overview', content: <Overview /> },
        { value: 'properties', label: 'Properties', content: <ProgressBarPlayground /> },
        { value: 'accessibility', label: 'Accessibility', content: <Accessibility /> },
      ]}
    />
  )
}
