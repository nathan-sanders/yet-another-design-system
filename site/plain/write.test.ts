import { describe, expect, it } from 'vitest'

import { parse } from './tree'
import { blocksOf, toHtml, toMarkdown } from './write'

const markdown = (html: string) => toMarkdown(blocksOf(parse(html))).trim()

describe('a page written out', () => {
  it('writes headings, paragraphs and inline code', () => {
    expect(
      markdown(
        '<h2 id="use">Usage</h2><p>Set <code>data-neutral</code> on <strong>one</strong>.</p>',
      ),
    ).toBe('## Usage\n\nSet `data-neutral` on **one**.')
  })

  it('reads a CodeBlock line by line, with its file name and language', () => {
    const block = (label: string) =>
      `<div data-container="card"><span>${label}</span><div role="group" aria-label="${label}">` +
      '<pre><code><span data-line="1"><span>a {</span></span><span data-line="2"><span>\n</span></span>' +
      '<span data-line="3">  b &lt; c</span></code></pre></div><button>Copy</button></div>'
    expect(markdown(block('tsx'))).toBe('```tsx\na {\n\n  b < c\n```')
    expect(markdown(block('src/index.css'))).toBe('`src/index.css`\n\n```css\na {\n\n  b < c\n```')
  })

  it('keeps a union type inside its table cell', () => {
    expect(
      markdown(
        "<table><tr><th>Type</th></tr><tr><td>'a' | 'b'</td></tr><tr><td><code>x | y</code></td></tr></table>",
      ),
    ).toBe("| Type |\n| --- |\n| 'a' \\| 'b' |\n| `x \\| y` |")
  })

  it('drops a column that is only drawn or only measured in a browser', () => {
    expect(
      markdown(
        '<table><tr><th>Token</th><th>Size</th><th>Light</th></tr>' +
          '<tr><td>p-2</td><td><div aria-hidden="true">x</div></td><td>…</td></tr></table>',
      ),
    ).toBe('| Token |\n| --- |\n| p-2 |')
  })

  it('leaves out controls, icons and demos, and names a drawing that has a name', () => {
    expect(
      markdown(
        '<p>Before</p><button>Press</button><svg><path></path></svg><input value="x">' +
          '<div data-demo=""><p>Specimen</p></div><p><span role="img" aria-label="--color-x"></span></p>',
      ),
    ).toBe('Before\n\n`--color-x`')
  })

  it('reads a row of linked cards as a list', () => {
    expect(
      markdown('<div><a href="/a"><p>One</p><p>First.</p></a><a href="/b"><p>Two</p></a></div>'),
    ).toBe('- [One](/a): First.\n- [Two](/b)')
  })

  it('escapes what Markdown would act on, and leaves a name with underscores alone', () => {
    expect(markdown('<p>a * b, &lt;form&gt;, snake_case, 1 &lt; 2</p>')).toBe(
      'a \\* b, \\<form>, snake_case, 1 < 2',
    )
  })

  it('writes the same words as HTML, escaped', () => {
    expect(toHtml(blocksOf(parse('<p class="x">a &lt; b <a href="/c?d&amp;e">c</a></p>')))).toBe(
      '<p>a &lt; b <a href="/c?d&amp;e">c</a></p>',
    )
  })
})
