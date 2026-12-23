import type { ReactNode } from 'react'

import { Avatar, Badge, Text } from 'yet-another-design-system'

import { HOST, progressOf, type Person } from '../state/group'
import { countLabel, itemCount } from '../state/pricing'

/** Somebody in a group order, with a badge or an amount at the end. */
export function PersonRow({
  person,
  detail,
  children,
}: {
  person: Person
  detail?: string
  children?: ReactNode
}) {
  const host = person.id === HOST
  const items = itemCount(person.lines)
  return (
    <div className="flex items-center gap-3">
      {/* The name is beside it. */}
      <span aria-hidden="true" className="flex">
        <Avatar initials={person.initials} name={person.name} />
      </span>
      <div className="min-w-0 flex-1">
        <Text weight="semibold">{person.name}</Text>
        <Text size="sm" color="subtle">
          {detail ??
            (host
              ? ['Host', items > 0 && countLabel(items)].filter(Boolean).join(' · ')
              : progressOf(person))}
        </Text>
      </div>
      {children}
    </div>
  )
}

const badges = {
  invited: { label: 'Invited', color: 'neutral' },
  choosing: { label: 'Choosing', color: 'neutral' },
  done: { label: 'Done', color: 'green' },
} as const

export function StatusBadge({ person }: { person: Person }) {
  if (!person.status) return null
  const { label, color } = badges[person.status]
  return <Badge color={color}>{label}</Badge>
}
