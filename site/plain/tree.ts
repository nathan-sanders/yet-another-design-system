/**
 * A page's rendered markup, cut down to what it says.
 *
 * The input is always React's own `renderToStaticMarkup`, never HTML from
 * somewhere else, so it is well formed: every tag closes, every attribute is
 * double-quoted and escaped. That is why a few lines of tokenizer are enough
 * and there is no HTML parser here. Do not point it at anything else.
 */
export type Node = string | Element

export interface Element {
  tag: string
  attrs: Record<string, string>
  children: Node[]
}

const VOID = new Set(['area', 'br', 'col', 'hr', 'img', 'input', 'link', 'meta', 'source', 'wbr'])

const ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#x27;': "'",
}
const unescape = (text: string) => text.replace(/&(?:amp|lt|gt|quot|#x27);/g, (e) => ENTITIES[e])

export function parse(html: string): Element {
  const root: Element = { tag: 'root', attrs: {}, children: [] }
  const open = [root]
  for (const [, comment, close, tag, attributes, text] of html.matchAll(
    /(<!--.*?-->)|<\/([a-z][\w:-]*)>|<([a-zA-Z][\w:-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*\/?>|([^<]+)/gs,
  )) {
    const parent = open[open.length - 1]
    if (comment) continue
    if (text !== undefined) {
      parent.children.push(unescape(text))
    } else if (close) {
      open.pop()
    } else {
      const attrs: Record<string, string> = {}
      for (const [, name, value = ''] of attributes.matchAll(/\s+([^\s=>/]+)(?:="([^"]*)")?/g)) {
        attrs[name] = unescape(value)
      }
      const element: Element = { tag, attrs, children: [] }
      parent.children.push(element)
      if (!VOID.has(tag)) open.push(element)
    }
  }
  return root
}

/** Controls and pictures: nothing in them is part of what a page says. */
const SKIP = new Set([
  'svg',
  'button',
  'input',
  'textarea',
  'select',
  'nav',
  'script',
  'style',
  'caption',
])

/** Whether an element is there to be looked at or pressed, not read. */
export function isSilent({ tag, attrs }: Element) {
  return (
    SKIP.has(tag) ||
    attrs['aria-hidden'] === 'true' ||
    'hidden' in attrs ||
    'data-demo' in attrs ||
    attrs.role === 'status'
  )
}

export function textOf(node: Node): string {
  if (typeof node === 'string') return node
  if (isSilent(node)) return ''
  // A drawing with a name reads as its name: a color swatch, a ramp.
  if (node.attrs.role === 'img') return node.attrs['aria-label'] ?? ''
  return node.children.map(textOf).join('')
}

/** Every element that passes, in document order. */
export function find(node: Node, test: (element: Element) => boolean): Element[] {
  if (typeof node === 'string') return []
  return [...(test(node) ? [node] : []), ...node.children.flatMap((child) => find(child, test))]
}
