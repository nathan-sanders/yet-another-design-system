import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Heading, Icon, Text } from 'yet-another-design-system'

/** The middle of a screen with nothing on it, as Cart / Empty draws it (`40006607:3439`). */
export function Message({
  icon,
  level = 1,
  title,
  body,
  children,
}: {
  icon: LucideIcon
  /** 2 where the screen already has its name at the top, 3 inside a section with its own. */
  level?: 1 | 2 | 3
  title: string
  body: string
  children?: ReactNode
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-surface-background-primary">
        <Icon icon={icon} size="large" />
      </span>
      <div className="flex flex-col gap-1">
        <Heading level={level} size="lg" weight="bold">
          {title}
        </Heading>
        <Text color="subtle">{body}</Text>
      </div>
      {children}
    </div>
  )
}
