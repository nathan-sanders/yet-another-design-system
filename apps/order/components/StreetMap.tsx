import type { LucideIcon } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'

import { cn, Icon } from 'yet-another-design-system'

/** The file's placeholder city, street for street: a grid turned 14°, and two parks. */
const plans = {
  /** Order tracking, 402 × 280 (`40006474:2611`). */
  tracking: {
    size: [402, 280],
    origin: [-241.2, -196],
    extent: [965, 728],
    parks: [
      [362, 266, 150, 96],
      [603, 420, 120, 70],
    ],
  },
  /** Checkout, 370 × 132 (`40006474:2313`). */
  checkout: {
    size: [370, 132],
    origin: [-222, -92.4],
    extent: [888, 343],
    parks: [
      [333, 125, 150, 96],
      [555, 198, 120, 70],
    ],
  },
  /** Addresses, 370 × 128 (`40006548:2229`). */
  addresses: {
    size: [370, 128],
    origin: [-222, -90],
    extent: [888, 333],
    parks: [
      [333, 121, 150, 96],
      [555, 192, 120, 70],
    ],
  },
  /** Onboarding's Location, 370 × 220 (`40006626:6866`): the same corner of town, and more of it. */
  location: {
    size: [370, 220],
    origin: [-222, -90],
    extent: [888, 333],
    parks: [
      [333, 121, 150, 96],
      [555, 192, 120, 70],
    ],
  },
  /** Pickup, 402 × 340 (`40006548:2587`). */
  pickup: {
    size: [402, 340],
    origin: [-241, -238],
    extent: [965, 884],
    parks: [
      [362, 323, 150, 96],
      [603, 510, 120, 70],
    ],
  },
} as const

/** Every third street across and every second one down is an avenue. */
const across = Array.from({ length: 14 }, (_, i) => ({
  at: 40 + i * 64,
  width: i % 3 === 0 ? 12 : 6,
}))
const down = Array.from({ length: 11 }, (_, i) => ({
  at: 30 + i * 92,
  width: i % 2 === 0 ? 12 : 6,
}))

/**
 * A picture of a map: the streets are decorative, since every screen that shows
 * them also says the address and where things are. What is put on it may not be. It stays at the size it was drawn and is
 * centered, so a narrower phone crops it and a wider one sees more streets.
 */
export function StreetMap({
  plan,
  className,
  children,
}: {
  plan: keyof typeof plans
  className?: string
  children?: ReactNode
}) {
  const { size, origin, extent, parks } = plans[plan]
  return (
    <div className={cn('relative overflow-clip bg-surface-border', className)}>
      <div
        className="absolute left-1/2 h-(--map-h) w-(--map-w) -translate-x-1/2"
        style={{ '--map-w': `${size[0]}px`, '--map-h': `${size[1]}px` } as CSSProperties}
      >
        <svg
          aria-hidden
          viewBox={`0 0 ${size[0]} ${size[1]}`}
          className="size-full overflow-visible"
        >
          <g transform={`translate(${origin[0]} ${origin[1]}) rotate(14)`}>
            <g className="fill-decorative-green-background">
              {parks.map(([x, y, width, height]) => (
                <rect key={x} x={x} y={y} width={width} height={height} rx={8} />
              ))}
            </g>
            <g className="fill-surface-background-primary">
              {across.map(({ at, width }) => (
                <rect key={at} x={0} y={at} width={extent[0]} height={width} />
              ))}
              {down.map(({ at, width }) => (
                <rect key={at} x={at} y={0} width={width} height={extent[1]} />
              ))}
            </g>
          </g>
        </svg>
        {children}
      </div>
    </div>
  )
}

/** A 36px circle holding an icon: a pin on the map, and a stop on the progress row. */
export function StopCircle({
  icon,
  done,
  className,
  style,
}: {
  icon: LucideIcon
  done: boolean
  className?: string
  style?: CSSProperties
}) {
  return (
    <span
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-medium ease-standard',
        done
          ? 'border-action-primary-background bg-action-primary-background text-action-primary-foreground'
          : 'border-surface-border-emphasized bg-surface-background-primary text-content-primary',
        className,
      )}
      style={style}
    >
      <Icon icon={icon} />
    </span>
  )
}

export function Pin({
  icon,
  x,
  y,
  done = true,
}: {
  icon: LucideIcon
  x: number
  y: number
  done?: boolean
}) {
  return (
    <StopCircle
      icon={icon}
      done={done}
      className="absolute top-0 left-0 translate-x-(--pin-x) translate-y-(--pin-y) transition-[translate] duration-slow motion-reduce:transition-none"
      style={{ '--pin-x': `${x}px`, '--pin-y': `${y}px` } as CSSProperties}
    />
  )
}
