import { Card, cn } from 'yet-another-design-system'

/** Three figures in a card, split by dashed rules: Store's terms, Item's macros. */
export function Facts({
  facts,
  large = false,
}: {
  facts: { label: string; value: string }[]
  large?: boolean
}) {
  return (
    <Card>
      <dl className="flex gap-4">
        {facts.map(({ label, value }, i) => (
          // Reversed, so the label comes first in the markup and second on screen. The
          // rule is a border because a `<dl>` cannot hold a Divider's `<hr>`.
          <div
            key={label}
            className={cn(
              'flex flex-1 flex-col-reverse justify-end',
              i > 0 && 'border-l border-dashed border-surface-border-emphasized pl-4',
            )}
          >
            <dt className="text-sm whitespace-nowrap text-content-subtle">{label}</dt>
            <dd className={cn('font-semibold whitespace-nowrap', large ? 'text-xl' : 'text-base')}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
