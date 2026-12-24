import { find, isSilent, textOf, type Element, type Node } from './tree.ts'

/**
 * A page as blocks, the shape Markdown and plain HTML are both written from,
 * so the two cannot say different things.
 */
export type Block =
  | { kind: 'heading'; level: number; id?: string; inline: Inline[] }
  | { kind: 'paragraph'; inline: Inline[] }
  | { kind: 'quote'; inline: Inline[] }
  | { kind: 'code'; language: string; title?: string; code: string }
  | { kind: 'table'; head: Inline[][]; rows: Inline[][][] }
  | { kind: 'list'; ordered: boolean; items: Inline[][] }

export type Inline =
  | { kind: 'text'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'link'; href: string; inline: Inline[] }

const isElement = (node: Node): node is Element => typeof node !== 'string'

/** What starts a new block. Anything else runs on in the line it is in. */
const BLOCKS = new Set([
  'article',
  'aside',
  'blockquote',
  'dd',
  'div',
  'dl',
  'dt',
  'figure',
  'form',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'header',
  'li',
  'main',
  'ol',
  'p',
  'pre',
  'section',
  'table',
  'ul',
])

const holdsBlock = (node: Node): boolean =>
  isElement(node) && !isSilent(node) && (BLOCKS.has(node.tag) || node.children.some(holdsBlock))

/** File extensions and language names, to the name a Markdown fence takes. */
const FENCE: Record<string, string> = { Code: '' }

/** A CodeBlock: its rows are `data-line`s (an empty one holds a bare newline), and its scroll region is named after its file or language. */
function codeBlock(pre: Element, name: string | undefined): Block {
  const lines = find(pre, (e) => 'data-line' in e.attrs)
  const code = lines.length
    ? lines.map((line) => textOf(line).replace(/\n$/, '')).join('\n')
    : textOf(pre).replace(/\n$/, '')
  const label = name ?? ''
  const title = label.includes('.') ? label : undefined
  const language = title ? title.slice(title.lastIndexOf('.') + 1) : label
  return { kind: 'code', language: FENCE[language] ?? language, title, code }
}

export function blocksOf(root: Element): Block[] {
  const out: Block[] = []
  let run: Inline[] = []
  const flush = () => {
    const inline = tidy(run)
    if (inline.length) out.push({ kind: 'paragraph', inline })
    run = []
  }

  const walk = (node: Node) => {
    if (isElement(node) && isSilent(node)) return
    if (!isElement(node) || !holdsBlock(node)) {
      run.push(...inlineOf(node))
      return
    }
    flush()
    const heading = /^h([1-6])$/.exec(node.tag)
    if (heading) {
      const inline = tidy(inlineOf(node))
      out.push({ kind: 'heading', level: Number(heading[1]), id: node.attrs.id, inline })
    } else if (node.tag === 'pre') {
      out.push(codeBlock(node, undefined))
    } else if (node.tag === 'table') {
      out.push(table(node))
    } else if (
      (node.tag === 'ul' || node.tag === 'ol') &&
      !node.children.some(
        (li) =>
          isElement(li) &&
          li.children.some(
            (c) => isElement(c) && find(c, (e) => e.tag === 'pre' || e.tag === 'table').length,
          ),
      )
    ) {
      const items = node.children.map((li) => tidy(inlineOf(li))).filter((item) => item.length)
      if (items.length) out.push({ kind: 'list', ordered: node.tag === 'ol', items })
    } else if (node.tag === 'a') {
      // A card that is a link: its title is the link, and the rest follows.
      const [first, ...rest] = blocksOf({ ...node, tag: 'div' }).flatMap((b) =>
        b.kind === 'paragraph' ? [b.inline] : b.kind === 'heading' ? [b.inline] : [],
      )
      if (first) {
        const inline: Inline[] = [{ kind: 'link', href: node.attrs.href, inline: first }]
        for (const part of rest) inline.push({ kind: 'text', text: ': ' }, ...part)
        const last = out[out.length - 1]
        // Cards in a row read as one list.
        if (last?.kind === 'list' && !last.ordered) last.items.push(inline)
        else out.push({ kind: 'list', ordered: false, items: [inline] })
      }
    } else {
      // A CodeBlock's header repeats the file name its scroll region has.
      const pre = codeHolder(node)
      if (pre) out.push(codeBlock(pre.pre, pre.name))
      else
        node.children.forEach((child, i) => {
          // Two things a layout set apart would read as one word.
          if (i > 0 && isElement(child) && isElement(node.children[i - 1])) {
            run.push({ kind: 'text', text: ' ' })
          }
          walk(child)
        })
      flush()
    }
  }
  walk({ ...root, tag: 'div', attrs: {} })
  flush()
  return out
}

/** The `<pre>` of a CodeBlock, when `node` is one (`data-container` is what it sets on its root). */
function codeHolder(node: Element) {
  if (!('data-container' in node.attrs)) return null
  const group = find(node, (e) => e.attrs.role === 'group')[0]
  const pre = find(node, (e) => e.tag === 'pre')[0]
  return pre ? { pre, name: group?.attrs['aria-label'] } : null
}

function table(node: Element): Block {
  const cells = (row: Element) =>
    row.children
      .filter((c): c is Element => isElement(c) && (c.tag === 'td' || c.tag === 'th'))
      .map((cell) => tidy(inlineOf(cell)))
  const rows = find(node, (e) => e.tag === 'tr').map(cells)
  const [head = [], ...body] = rows
  // A column that is only drawn (a bar, a corner) or only known in a browser (a
  // measured ratio, `…` until then) has nothing in any row.
  const says = head.map((_, i) => body.some((row) => !['', '…'].includes(plainText(row[i] ?? []))))
  const kept = (row: Inline[][]) => row.filter((_, i) => says[i])
  return { kind: 'table', head: kept(head), rows: body.map(kept) }
}

/** Text runs, with a space where a block boundary would have been a line break. */
export function inlineOf(node: Node): Inline[] {
  if (!isElement(node)) return [{ kind: 'text', text: node }]
  if (isSilent(node)) return []
  const { tag, attrs } = node
  if (attrs.role === 'img')
    return attrs['aria-label'] ? [{ kind: 'code', text: attrs['aria-label'] }] : []
  if (tag === 'br') return [{ kind: 'text', text: ' ' }]
  if (tag === 'code' || tag === 'kbd') return [{ kind: 'code', text: textOf(node) }]
  if (tag === 'strong' || tag === 'b') return [{ kind: 'strong', text: textOf(node) }]
  const inline = node.children.flatMap((child, i) => {
    const part = inlineOf(child)
    // Two things a layout set apart (a stacked label and note) would read as one word.
    const apart = i > 0 && isElement(child) && isElement(node.children[i - 1])
    return apart || (isElement(child) && BLOCKS.has(child.tag))
      ? [{ kind: 'text' as const, text: ' ' }, ...part]
      : part
  })
  if (tag === 'a' && attrs.href) return [{ kind: 'link', href: attrs.href, inline: tidy(inline) }]
  return inline
}

/** One line: whitespace collapsed, neighbors joined, ends trimmed. */
export function tidy(inline: Inline[]): Inline[] {
  const out: Inline[] = []
  for (const part of inline) {
    const last = out[out.length - 1]
    if (part.kind === 'text' && last?.kind === 'text') last.text += part.text
    else out.push({ ...part })
  }
  for (const part of out) if (part.kind === 'text') part.text = part.text.replace(/\s+/g, ' ')
  if (out[0]?.kind === 'text') out[0].text = out[0].text.trimStart()
  const last = out[out.length - 1]
  if (last?.kind === 'text') last.text = last.text.trimEnd()
  return out.filter((part) => (part.kind === 'link' ? part.inline.length : part.text !== ''))
}

export const plainText = (inline: Inline[]): string =>
  inline.map((part) => (part.kind === 'link' ? plainText(part.inline) : part.text)).join('')

// Markdown ------------------------------------------------------------------

/** A code span whose fence is longer than any run of backticks inside it. */
function codeSpan(text: string) {
  const longest = Math.max(0, ...[...text.matchAll(/`+/g)].map(([run]) => run.length))
  const fence = '`'.repeat(longest + 1)
  return longest ? `${fence} ${text} ${fence}` : fence + text + fence
}

const inlineMarkdown = (inline: Inline[], href: (to: string) => string): string =>
  inline
    .map((part) => {
      switch (part.kind) {
        case 'text':
          // Only what Markdown would act on here: a tag, emphasis, a link.
          return part.text.replace(/[\\`*[]|<(?=[a-z/!])|\b_|_\b/gi, '\\$&')
        case 'code':
          return codeSpan(part.text)
        case 'strong':
          return `**${part.text}**`
        case 'link':
          return `[${inlineMarkdown(part.inline, href)}](${href(part.href)})`
      }
    })
    .join('')

export function toMarkdown(blocks: Block[], href: (to: string) => string = (to) => to): string {
  const line = (inline: Inline[]) => inlineMarkdown(inline, href)
  // GitHub-flavored tables split on `|` even inside a code span.
  const cell = (inline: Inline[]) => line(inline).replaceAll('|', '\\|')
  const row = (cells: Inline[][]) => `| ${cells.map(cell).join(' | ')} |`
  return (
    blocks
      .map((block) => {
        switch (block.kind) {
          case 'heading':
            return `${'#'.repeat(block.level)} ${line(block.inline)}`
          case 'paragraph':
            return line(block.inline)
          case 'quote':
            return `> ${line(block.inline)}`
          case 'code':
            return `${block.title ? `\`${block.title}\`\n\n` : ''}\`\`\`${block.language}\n${block.code}\n\`\`\``
          case 'table':
            return [
              row(block.head),
              `| ${block.head.map(() => '---').join(' | ')} |`,
              ...block.rows.map(row),
            ].join('\n')
          case 'list':
            return block.items
              .map((item, i) => `${block.ordered ? `${i + 1}.` : '-'} ${line(item)}`)
              .join('\n')
        }
      })
      .join('\n\n') + '\n'
  )
}

// HTML ----------------------------------------------------------------------

export const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

const inlineHtml = (inline: Inline[]): string =>
  inline
    .map((part) => {
      switch (part.kind) {
        case 'text':
          return escapeHtml(part.text)
        case 'link':
          return `<a href="${escapeHtml(part.href)}">${inlineHtml(part.inline)}</a>`
        default:
          return `<${part.kind}>${escapeHtml(part.text)}</${part.kind}>`
      }
    })
    .join('')

export function toHtml(blocks: Block[]): string {
  const cells = (tag: string, row: Inline[][]) =>
    `<tr>${row.map((cell) => `<${tag}>${inlineHtml(cell)}</${tag}>`).join('')}</tr>`
  return blocks
    .map((block) => {
      switch (block.kind) {
        case 'heading': {
          const id = block.id ? ` id="${escapeHtml(block.id)}"` : ''
          return `<h${block.level}${id}>${inlineHtml(block.inline)}</h${block.level}>`
        }
        case 'paragraph':
        case 'quote':
          return `<p>${inlineHtml(block.inline)}</p>`
        case 'code':
          return `<pre><code>${escapeHtml(block.code)}</code></pre>`
        case 'table':
          return `<table><thead>${cells('th', block.head)}</thead><tbody>${block.rows.map((r) => cells('td', r)).join('')}</tbody></table>`
        case 'list': {
          const tag = block.ordered ? 'ol' : 'ul'
          return `<${tag}>${block.items.map((item) => `<li>${inlineHtml(item)}</li>`).join('')}</${tag}>`
        }
      }
    })
    .join('\n')
}
