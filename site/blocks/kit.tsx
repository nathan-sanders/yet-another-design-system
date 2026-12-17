import { createContext, useContext, type ReactNode } from 'react'

import { Card } from '../../src/components/Card'
import { Text } from '../../src/components/Text'

/**
 * The pieces every showcase card is made of, shared by Home's wall and the
 * Customize page. In Figma each card is a `Card` whose content is a 16-gap
 * stack opening with a `Header` (`Titles`: a text-lg semibold title over a
 * subtle description), drawn 408 wide in the Customize showcase
 * (`40006666:53299`).
 */

/** The showcase's card width. Home's wall scales a block down from this. */
export const BLOCK_WIDTH = 408

/**
 * Whether a block's card floats. Home's wall lifts each block off the dot
 * grid; the Customize showcase draws them as plain cards in columns.
 */
export const BlockFloating = createContext(true)

/** A block's header: the showcase's Titles, with an optional control at the end. */
export function Header({
  title,
  description,
  end,
}: {
  title: string
  description?: string
  end?: ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col">
        <Text size="lg" weight="semibold">
          {title}
        </Text>
        {description != null && <Text color="subtle">{description}</Text>}
      </div>
      {end}
    </div>
  )
}

/** One showcase card: a Card holding a 16-gap stack. */
export function Block({ children, className }: { children: ReactNode; className?: string }) {
  const floating = useContext(BlockFloating)
  return (
    <Card floating={floating} className={className}>
      <div className="flex flex-col gap-4">{children}</div>
    </Card>
  )
}

/** The showcase's `Tile`: a subtle card holding a small mono label over a value. */
export function Tile({
  label,
  value,
  children,
}: {
  label: string
  value: string
  children?: ReactNode
}) {
  return (
    <Card emphasis="subtle" className="flex-1">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col">
          <Text size="sm" color="subtle" mono>
            {label}
          </Text>
          <Text size="xl" weight="semibold" mono>
            {value}
          </Text>
        </div>
        {children}
      </div>
    </Card>
  )
}

/** A label and its value at either end of a line. */
export function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Text color="subtle">{label}</Text>
      <Text weight="semibold">{value}</Text>
    </div>
  )
}
