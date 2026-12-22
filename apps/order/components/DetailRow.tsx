import { ChevronRight, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { cn, Icon, Text } from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'

interface DetailRowProps {
  icon: LucideIcon
  title: string
  detail?: string
  /** On the right instead of a chevron, for a row that only states something. */
  value?: ReactNode
  to?: string
  /** Where the screen it opens goes back to. */
  back?: string
  onClick?: () => void
}

/** Checkout's address, door and phone, Account's lists, and the receipt lines on a placed order. */
export function DetailRow({ icon, title, detail, value, to, back, onClick }: DetailRowProps) {
  const body = (
    <>
      <Icon icon={icon} size="large" />
      <span className="flex min-w-0 flex-1 flex-col text-left">
        <Text render={<span />}>{title}</Text>
        {detail ? (
          <Text render={<span />} size="sm" color="subtle">
            {detail}
          </Text>
        ) : null}
      </span>
      {value ? <span>{value}</span> : null}
      {to || onClick ? <Icon icon={ChevronRight} /> : null}
    </>
  )
  const row = 'flex w-full items-center gap-3 rounded-sm py-1'
  return (
    <li className="border-t border-surface-border py-2 first:border-t-0">
      {to ? (
        <Link to={to} state={back ? { back } : undefined} className={cn(row, ...focusRing)}>
          {body}
        </Link>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={cn(row, 'cursor-pointer', ...focusRing)}>
          {body}
        </button>
      ) : (
        <div className={row}>{body}</div>
      )}
    </li>
  )
}
