import { fromParam } from '../../shared/from'

/** `#/yak?from=/plan/creators`: the full view, and the page it was opened from. */
export function yakPath(from: string): string {
  return `/yak?from=${encodeURIComponent(from)}`
}

/** Where the full view goes back to. Never itself, and Home when nothing says. */
export function yakFrom(params: URLSearchParams): string {
  const from = fromParam(params)
  return from && !from.startsWith('/yak') ? from : '/home'
}
