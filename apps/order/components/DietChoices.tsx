import { Checkbox } from 'yet-another-design-system'

import { diets } from '../data/diets'

/** What somebody doesn't eat, in onboarding and on Account. */
export function DietChoices({
  value,
  onChange,
}: {
  value: string[]
  onChange: (value: string[]) => void
}) {
  return (
    <Checkbox.Group aria-label="Dietary preferences" value={value} onValueChange={onChange}>
      {diets.map((d) => (
        <Checkbox key={d} value={d} label={d} inContainer />
      ))}
    </Checkbox.Group>
  )
}
