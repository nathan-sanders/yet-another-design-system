import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import ts from 'typescript'
import { describe, expect, it } from 'vitest'

/**
 * The golden rule, enforced: **components paint with semantic tokens, never
 * primitives or raw color.**
 *
 * Until this file the rule lived only in prose — CLAUDE.md, comments in Button
 * and Text — and held because every session was careful. That is the wrong
 * thing to lean on when most of the code is written by agents: an agent fixes
 * a red test reliably and remembers a paragraph unreliably. Every failure here
 * renders *plausibly*, which is why nothing else in the suite catches it. A
 * `bg-stone-100` looks right in light mode with the default neutral, and is
 * the one thing on the page that ignores dark mode and `data-neutral`.
 *
 * `tokens.test.ts` is the companion check one step over: there a semantic
 * utility names a token that does not exist; here a utility skips the
 * semantic layer altogether.
 *
 * **It reads string literals, not source text.** Each file is parsed with the
 * TypeScript compiler and only strings are checked, so a comment that *names*
 * the rule (`no bg-stone-800 here`) is never a hit. Strings rendered as a
 * JSX child — `<Code>{`bg-stone-100`}</Code>` on the Introduction page — are
 * skipped too, because rendered text can't be a class list.
 */

const REPO = join(import.meta.dirname, '../..')
const theme = readFileSync(join(REPO, 'src/styles/theme.css'), 'utf8')

/**
 * Every primitive ramp theme.css defines, read from the file so a ramp added
 * by generate.py is covered the day it lands. Semantic names never match: in
 * `--color-surface-canvas` the segment after the first word is not a number.
 */
const RAMPS = [...new Set([...theme.matchAll(/^\s*--color-([a-z]+)-\d+:/gm)].map((m) => m[1]))]
const PRIMITIVE = String.raw`(?:(?:${RAMPS.join('|')})-\d{2,3}|white|black)`

/** Utility prefixes that take a color. */
const PREFIX = String.raw`(?:bg|text|border(?:-[xytrblse])?|ring|ring-offset|inset-ring|outline|fill|stroke|shadow|inset-shadow|drop-shadow|text-shadow|decoration|divide|accent|caret|from|via|to)`

/**
 * YADS has three weights. Tailwind still *builds* the other six utilities,
 * pointing at a `--font-weight-*` that does not exist, so the declaration is
 * dropped and the text renders at 400 — which looks deliberate.
 */
const TAILWIND_WEIGHTS = [
  'thin',
  'extralight',
  'light',
  'normal',
  'medium',
  'semibold',
  'bold',
  'extrabold',
  'black',
]
const DEFINED_WEIGHTS = new Set(
  [...theme.matchAll(/^\s*--font-weight-([a-z]+):/gm)].map((m) => m[1]),
)
const MISSING_WEIGHTS = TAILWIND_WEIGHTS.filter((w) => !DEFINED_WEIGHTS.has(w))

type RuleId =
  | 'primitive-utility'
  | 'primitive-var'
  | 'neutral-tier'
  | 'raw-color'
  | 'dark-variant'
  | 'missing-weight'

/** What each rule protects and what to write instead. This is the text a failing run prints. */
const WHY: Record<RuleId, string> = {
  'primitive-utility':
    'Paints with a primitive ramp, so it ignores dark mode and the neutral swap. Use the semantic utility for the role: bg-surface-background-primary, text-content-subtle, border-surface-border, bg-action-primary-background, bg-feedback-*, bg-decorative-*.',
  'primitive-var':
    'Reads a primitive through a CSS variable (an SVG stroke, an inline style, an arbitrary value). Same failure as a primitive utility. Use the semantic variable instead: var(--content-primary), var(--data-viz-categorical-01).',
  'neutral-tier':
    'Reads the neutral tier directly. The tier follows data-neutral but not .dark; the semantic token built on it does both. Use var(--surface-*), var(--content-*) and friends.',
  'raw-color':
    'A literal color is frozen: it follows neither theme nor neutral. Use a semantic token. A brand color that must not change goes in EXEMPT in src/styles/golden-rule.test.ts, with the reason.',
  'dark-variant':
    'A dark: color fights the token, which already swaps itself under .dark. Delete the dark: class; if the light value is a primitive, replace it with the semantic token for the role.',
  'missing-weight': `YADS defines only ${[...DEFINED_WEIGHTS].join(', ')}. This utility points at a --font-weight that does not exist, so the text silently renders at 400. Label-above-a-control weight is font-semibold.`,
}

/**
 * Paths a rule does not apply to, each with its reason. A prefix ending in `/`
 * covers a folder. Keep this short: every entry is a place the rule is off.
 */
const EXEMPT: { path: string; rules: RuleId[]; why: string }[] = [
  {
    path: 'src/foundations/',
    rules: ['primitive-utility', 'primitive-var', 'neutral-tier', 'raw-color'],
    why: 'The foundations pages document the primitive and tier layers; naming them is the point.',
  },
]

/** Split a class token at its top-level colons: `md:[&>svg]:bg-x` → variants `md`, `[&>svg]`, utility `bg-x`. */
function splitVariants(token: string): { variants: string[]; utility: string } {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < token.length; i++) {
    const c = token[i]
    if (c === '[' || c === '(') depth++
    else if (c === ']' || c === ')') depth--
    else if (c === ':' && depth === 0) {
      parts.push(token.slice(start, i))
      start = i + 1
    }
  }
  return { variants: parts, utility: token.slice(start) }
}

const PRIMITIVE_UTILITY = new RegExp(String.raw`^!?${PREFIX}-${PRIMITIVE}(?:\/[\w.%\[\]-]+)?!?$`)
const ARBITRARY_COLOR = new RegExp(
  String.raw`^!?${PREFIX}-\[(?:#|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\()`,
)
const COLOR_UTILITY = new RegExp(String.raw`^!?${PREFIX}-`)
const WEIGHT = new RegExp(String.raw`^!?font-(?:${MISSING_WEIGHTS.join('|')})!?$`)
const PRIMITIVE_VAR = new RegExp(String.raw`--color-${PRIMITIVE}(?![-\w])`, 'g')
const TIER_VAR = /--neutral-\d+(?![-\w])/g
const COLOR_LITERAL =
  /^\s*(?:#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(?:rgba?|hsla?|oklch|oklab|lab|lch)\(.*\))\s*$/i

type Hit = { line: number; match: string; rule: RuleId }

function checkString(text: string): { match: string; rule: RuleId }[] {
  const hits: { match: string; rule: RuleId }[] = []
  for (const m of text.matchAll(PRIMITIVE_VAR)) hits.push({ match: m[0], rule: 'primitive-var' })
  for (const m of text.matchAll(TIER_VAR)) hits.push({ match: m[0], rule: 'neutral-tier' })
  if (COLOR_LITERAL.test(text)) hits.push({ match: text.trim(), rule: 'raw-color' })

  for (const token of text.split(/\s+/)) {
    if (!token) continue
    const { variants, utility } = splitVariants(token)
    if (PRIMITIVE_UTILITY.test(utility)) hits.push({ match: token, rule: 'primitive-utility' })
    else if (ARBITRARY_COLOR.test(utility)) hits.push({ match: token, rule: 'raw-color' })
    if (variants.includes('dark') && COLOR_UTILITY.test(utility))
      hits.push({ match: token, rule: 'dark-variant' })
    if (WEIGHT.test(utility)) hits.push({ match: token, rule: 'missing-weight' })
  }
  return hits
}

/** Every golden-rule hit in one file's source. Exported shape is what the fixtures below assert against. */
function scan(source: string, fileName: string): Hit[] {
  const kind = fileName.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  const sf = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, kind)
  const hits: Hit[] = []

  const visit = (node: ts.Node) => {
    const isString =
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddle(node) ||
      ts.isTemplateTail(node)
    if (isString && !isRenderedText(node) && !isAssertion(node, sf)) {
      const line = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1
      for (const h of checkString(node.text)) hits.push({ line, ...h })
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return hits
}

/** A string that is a JSX child (`<Code>{'…'}</Code>`, or a template inside one) is shown, not applied. */
function isRenderedText(node: ts.Node): boolean {
  let n: ts.Node = node
  if (ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) {
    while (!ts.isTemplateExpression(n)) n = n.parent
  }
  const expr = n.parent
  return (
    !!expr &&
    ts.isJsxExpression(expr) &&
    (ts.isJsxElement(expr.parent) || ts.isJsxFragment(expr.parent))
  )
}

/**
 * A string handed to an `expect(…)` matcher is what the browser *reported* —
 * `toBe('rgba(0, 0, 0, 0)')` in a story's play function checks a computed
 * style — not a color anything paints with.
 */
function isAssertion(node: ts.Node, sf: ts.SourceFile): boolean {
  let n: ts.Node = node
  while (n.parent && !ts.isCallExpression(n.parent)) n = n.parent
  const call = n.parent
  return !!call && ts.isCallExpression(call) && /^expect\b/.test(call.expression.getText(sf))
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    if (e.isDirectory()) return e.name === 'node_modules' ? [] : sourceFiles(p)
    // Tests are skipped: their fixtures are violations on purpose, this file's included.
    return /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [p] : []
  })
}

function exempt(file: string, rule: RuleId): boolean {
  return EXEMPT.some(
    (e) =>
      e.rules.includes(rule) &&
      (file === e.path || (e.path.endsWith('/') && file.startsWith(e.path))),
  )
}

describe('the golden rule', () => {
  it('no component, app or doc page paints outside the semantic layer', () => {
    const failures = new Map<RuleId, string[]>()
    for (const abs of ['src', 'apps', 'site'].flatMap((dir) => sourceFiles(join(REPO, dir)))) {
      const file = abs.slice(REPO.length + 1)
      for (const h of scan(readFileSync(abs, 'utf8'), file)) {
        if (exempt(file, h.rule)) continue
        failures.set(h.rule, [...(failures.get(h.rule) ?? []), `${file}:${h.line}  ${h.match}`])
      }
    }

    const report = [...failures]
      .map(([rule, lines]) => `\n${rule} — ${WHY[rule]}\n  ${lines.join('\n  ')}`)
      .join('\n')
    expect(
      failures.size,
      `these break the golden rule (CLAUDE.md, "The golden rule for components"):\n${report}\n`,
    ).toBe(0)
  })
})

describe('the scanner', () => {
  const rules = (src: string, file = 'x.tsx') => scan(src, file).map((h) => `${h.rule} ${h.match}`)

  it('reads the ramps and weights from theme.css', () => {
    expect(RAMPS).toEqual(expect.arrayContaining(['stone', 'neutral', 'blue', 'taupe']))
    expect(RAMPS).not.toContain('surface')
    expect(MISSING_WEIGHTS).toContain('medium')
    expect(MISSING_WEIGHTS).not.toContain('semibold')
  })

  it('catches every rule', () => {
    expect(rules(`<div className="bg-stone-100 hover:text-blue-500/50 border-t-white" />`)).toEqual(
      [
        'primitive-utility bg-stone-100',
        'primitive-utility hover:text-blue-500/50',
        'primitive-utility border-t-white',
      ],
    )
    expect(rules(`const c = tv({ base: 'data-[open]:ring-neutral-300' })`, 'styles.ts')).toEqual([
      'primitive-utility data-[open]:ring-neutral-300',
    ])
    expect(rules(`<Line stroke="var(--color-red-500)" />`)).toEqual([
      'primitive-var --color-red-500',
    ])
    expect(rules(`const s = { color: 'var(--neutral-800)' }`)).toEqual([
      'neutral-tier --neutral-800',
    ])
    expect(rules(`<path fill="#1877F2" />`)).toEqual(['raw-color #1877F2'])
    expect(rules(`<div style={{ color: 'oklch(50% 0.1 200)' }} />`)).toEqual([
      'raw-color oklch(50% 0.1 200)',
    ])
    expect(rules(`<div className="bg-[#123456]" />`)).toEqual(['raw-color bg-[#123456]'])
    expect(rules(`<div className="dark:bg-surface-canvas" />`)).toEqual([
      'dark-variant dark:bg-surface-canvas',
    ])
    expect(rules(`<div className="md:dark:text-stone-50" />`)).toEqual([
      'primitive-utility md:dark:text-stone-50',
      'dark-variant md:dark:text-stone-50',
    ])
    expect(rules('const c = cn(`text-sm ${x} font-medium`)')).toEqual([
      'missing-weight font-medium',
    ])
  })

  it('leaves semantic classes, comments and rendered text alone', () => {
    expect(
      rules(`
        // no bg-stone-800 here
        /** never font-medium, never dark:bg-x */
        const a = 'bg-surface-background-primary text-content-primary font-semibold'
        const b = 'bg-[color-mix(in_oklab,var(--surface-canvas)_50%,transparent)]'
        const c = 'var(--data-viz-categorical-01)'
        document.documentElement.classList.add('dark')
        const d = <a href="#main">skip</a>
        const e = <Code>{\`<div className="bg-stone-100 text-stone-800" />\`}</Code>
        const f = <Mono>{'bg-stone-200'}</Mono>
        await expect(getComputedStyle(row).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      `),
    ).toEqual([])
  })
})
