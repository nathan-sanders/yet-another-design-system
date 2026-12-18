import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Radial playground's state and the code it writes, as plain data so
 * `radialCode.test.ts` can check it without a browser.
 */

/** Figma's sample: five teams' rollout, which is also the stories' `radialData(5)`. */
export const ROLLOUT = [
  { team: 'Platform', complete: 92 },
  { team: 'Growth', complete: 78 },
  { team: 'Mobile', complete: 64 },
  { team: 'Data', complete: 51 },
  { team: 'Design', complete: 37 },
]

/** The same teams and three more, for a longer legend. */
export const ROLLOUT_ALL = [
  ...ROLLOUT,
  { team: 'Support', complete: 28 },
  { team: 'Infra', complete: 19 },
  { team: 'Docs', complete: 11 },
]

/** The data control's choices, by the name the code calls them. */
export const DATASETS = { rollout: ROLLOUT, rolloutAll: ROLLOUT_ALL } as const

export const ROLLOUT_CODE = `const rollout = [
${ROLLOUT.map((row) => `  { team: "${row.team}", complete: ${row.complete} },`).join('\n')}
]`

export const LEGENDS = ['horizontal', 'vertical', 'false'] as const

export interface RadialValues {
  data: keyof typeof DATASETS
  nameKey: string
  valueKey: string
  label: string
  /** As typed: empty means the prop is left out. */
  max: string
  center: boolean
  height: string
  legend: (typeof LEGENDS)[number]
  interactiveLegend: boolean
  valueLabel: string
}

export const RADIAL_DEFAULTS: RadialValues = {
  data: 'rollout',
  nameKey: 'team',
  valueKey: 'complete',
  label: 'Rollout completion by team',
  max: '100',
  center: false,
  height: '280',
  legend: 'horizontal',
  interactiveLegend: false,
  valueLabel: '',
}

/** A typed number, or nothing when the field is empty or not a number. */
export const typedNumber = (value: string) => {
  const number = Number(value)
  return value.trim() !== '' && Number.isFinite(number) ? number : undefined
}

/** The hole's figure, as the Center figure example writes it. */
export const CENTER_CODE = `<>
  <Text size="sm" color="subtle">Average</Text>
  <Text size="3xl" weight="semibold" color="emphasized">64%</Text>
</>`

/**
 * The code for what the preview shows. `data`, `nameKey`, `valueKey` and
 * `label` are always written (the first three are required, and `label` is
 * the accessible name); the rest only when they differ from the default.
 */
export function radialCode(values: RadialValues) {
  const max = typedNumber(values.max)
  const height = typedNumber(values.height)
  return jsxElement('Radial', [
    `data={${values.data}}`,
    stringAttribute('nameKey', values.nameKey),
    stringAttribute('valueKey', values.valueKey),
    max !== undefined && `max={${max}}`,
    stringAttribute('label', values.label),
    values.center && `center={\n  ${CENTER_CODE.replace(/\n/g, '\n  ')}\n}`,
    height !== undefined && height !== 280 && `height={${height}}`,
    values.legend !== 'horizontal' &&
      (values.legend === 'false' ? 'legend={false}' : `legend="${values.legend}"`),
    values.interactiveLegend && 'interactiveLegend',
    values.valueLabel && stringAttribute('valueLabel', values.valueLabel),
  ])
}
