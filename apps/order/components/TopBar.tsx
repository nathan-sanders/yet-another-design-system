import { ArrowLeft, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'

import { Button, Heading } from 'yet-another-design-system'

/** The way back and the screen's name, on Orders, Receipt and Rate order. */
export function TopBar({
  title,
  to,
  back,
  icon = ArrowLeft,
}: {
  title: string
  to: string
  /** The button's name: where it goes. */
  back: string
  icon?: LucideIcon
}) {
  return (
    <div className="flex items-center gap-2">
      <Button
        appearance="ghost"
        size="large"
        startIcon={icon}
        aria-label={back}
        render={<Link to={to} />}
      />
      <Heading level={1} size="lg" weight="bold">
        {title}
      </Heading>
    </div>
  )
}
