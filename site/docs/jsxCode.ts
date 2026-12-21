/**
 * Writing JSX for a component page's Properties tab: the code for what the
 * preview shows, as someone would type it. Plain functions, so each page's
 * generator can be tested in node.
 */

/** A string attribute: in quotes, or in braces when quotes would need escaping. */
export const stringAttribute = (name: string, value: string) =>
  /["\\]/.test(value) ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`

/** Children as text: in braces when they hold JSX's own punctuation. */
export const textChildren = (value: string) =>
  /[{}<>]/.test(value) ? `{${JSON.stringify(value)}}` : value

/** Lines past this length break to one attribute a line. */
const WIDTH = 72

/**
 * One element. `attributes` are written as given, falsy ones dropped, so a
 * caller can write `size !== 'default' && 'size="small"'`. One line while it
 * fits; past that, one attribute a line. An attribute that spans lines
 * already (a JSX value) forces the broken form.
 */
export function jsxElement(
  name: string,
  attributes: readonly (string | false | undefined | null | '')[],
  children?: string,
) {
  const kept = attributes.filter(Boolean) as string[]
  const open = [name, ...kept].join(' ')
  const oneLine = children ? `<${open}>${children}</${name}>` : `<${open} />`
  if (oneLine.length <= WIDTH && !oneLine.includes('\n')) return oneLine

  const lines = kept.map((a) => `  ${a.replace(/\n/g, '\n  ')}`).join('\n')
  return children ? `<${name}\n${lines}\n>\n  ${children}\n</${name}>` : `<${name}\n${lines}\n/>`
}

/**
 * An element that holds other elements: `jsxElement`'s opening tag, then the
 * children indented under it, then the closing tag. `children` is the JSX
 * inside, as one string or one entry a line.
 */
export function jsxBlock(
  name: string,
  attributes: Parameters<typeof jsxElement>[1],
  children: string | readonly string[],
) {
  const open = jsxElement(name, attributes)
    .replace(/ \/>$/, '>')
    .replace(/\n\/>$/, '\n>')
  const inner = typeof children === 'string' ? children : children.join('\n')
  return `${open}\n  ${inner.replace(/\n/g, '\n  ')}\n</${name}>`
}

/**
 * A playground's text field read as a number, or `undefined` while it is
 * empty or not a number yet, so the preview and the code leave the prop out.
 */
export const typedNumber = (value: string) => {
  const number = Number(value)
  return value.trim() !== '' && Number.isFinite(number) ? number : undefined
}
