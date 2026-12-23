import { Bike, ChefHat, House, Store } from 'lucide-react'
import { Fragment } from 'react'

import { cn } from 'yet-another-design-system'

import { StopCircle } from './StreetMap'

const stops = [
  { icon: Store, label: 'Order placed' },
  { icon: ChefHat, label: 'Preparing' },
  { icon: Bike, label: 'On the way' },
  { icon: House, label: 'Delivered' },
]

/** The four stops of an order, on Order tracking and on the lock screen. */
export function OrderProgress({ done }: { done: number }) {
  return (
    <ol aria-label="Progress" className="flex items-center gap-1.5">
      {stops.map(({ icon, label }, i) => (
        <Fragment key={label}>
          <li
            aria-current={i === done - 1 ? 'step' : undefined}
            className={cn('flex items-center gap-1.5', i > 0 && 'flex-1')}
          >
            {i > 0 ? (
              <span
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-medium ease-standard',
                  i < done ? 'bg-action-primary-background' : 'bg-surface-border',
                )}
              />
            ) : null}
            <StopCircle icon={icon} done={i < done} />
            <span className="sr-only">
              {label}
              {i < done ? ', done' : ''}
            </span>
          </li>
        </Fragment>
      ))}
    </ol>
  )
}
