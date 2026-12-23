/** The file's number (`40006626:6642`), on Checkout too. */
export const PHONE = '(312) 555-0142'

/** What the demo "texts". Nothing is sent to anybody. */
export const CODE = '482913'

/** A US number however it was typed, as "(312) 555-0142", or nothing if it isn't one. */
export function readPhone(text: string): string | undefined {
  if (/[a-z]/i.test(text)) return undefined
  const digits = text.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
  const [, area, prefix, line] = /^([2-9]\d{2})(\d{3})(\d{4})$/.exec(digits) ?? []
  return area && `(${area}) ${prefix}-${line}`
}
