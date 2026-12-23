import { categorical, ChartSwatch } from 'yet-another-design-system'

import type { Cents } from '../data/types'
import { money } from '../state/pricing'

/** The key under Yet Pass's two charts, which gives each part's amount beside its color. */
export function PassParts({ parts }: { parts: readonly { label: string; cents: Cents }[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {parts.map(({ label, cents }, i) => (
        <li key={label} className="flex items-center gap-2 text-content-subtle">
          <ChartSwatch shape="colorSwatch" color={categorical(i)} />
          {label} · {money(cents)}
        </li>
      ))}
    </ul>
  )
}
