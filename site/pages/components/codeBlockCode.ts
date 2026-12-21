import { jsxElement, stringAttribute, typedNumber } from '../../docs/jsxCode'

/**
 * The CodeBlock playground's state and the code it writes, as plain data so
 * `codeBlockCode.test.ts` can check it without a browser.
 */

/** The stories' three samples: a file, a one-line command, and a diff. */
export const SAMPLES = {
  counter: `import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <Button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </Button>
  );
}
`,
  install: 'npm install @base-ui/react lucide-react',
  themeDiff: `@@ -1,5 +1,6 @@
 :root {
   --font-code: 'Geist Mono';
-  --radius: 0.5rem;
+  --radius: 0.75rem;
+  --radius-inner: 0.25rem;
 }
`,
} as const

export type Sample = keyof typeof SAMPLES

export const SAMPLE_NAMES = Object.keys(SAMPLES) as Sample[]

/** What picking a sample sets beside it, so each one starts out drawn as the stories draw it. */
export const SAMPLE_SETUP: Record<
  Sample,
  Pick<Values, 'language' | 'title' | 'languageLabel' | 'diff'>
> = {
  counter: { language: 'tsx', title: 'Counter.tsx', languageLabel: true, diff: false },
  install: { language: 'bash', title: '', languageLabel: false, diff: false },
  themeDiff: { language: 'css', title: 'theme.css', languageLabel: true, diff: true },
}

export const LANGUAGES = ['plaintext', 'tsx', 'ts', 'css', 'bash', 'json', 'html'] as const
export const CONTAINERS = ['card', 'section'] as const
export const SIZES = ['default', 'small'] as const

export interface Values {
  code: Sample
  language: (typeof LANGUAGES)[number]
  title: string
  languageLabel: boolean
  container: (typeof CONTAINERS)[number]
  size: (typeof SIZES)[number]
  lineNumbers: boolean
  /** As typed: empty or 1 means the prop is left out. */
  startLineNumber: string
  /** As typed, comma-separated: `4` or `2, 4`. */
  highlightLines: string
  diff: boolean
  split: boolean
  wrap: boolean
  /** As typed, in pixels: empty means the prop is left out. */
  maxHeight: string
  copyButton: boolean
  collapsible: boolean
  defaultOpen: boolean
}

/** The playground opens on the counter file; every other value is the component's default. */
export const DEFAULTS: Values = {
  code: 'counter',
  ...SAMPLE_SETUP.counter,
  container: 'card',
  size: 'default',
  lineNumbers: false,
  startLineNumber: '',
  highlightLines: '',
  split: false,
  wrap: false,
  maxHeight: '',
  copyButton: true,
  collapsible: false,
  defaultOpen: true,
}

/** The line numbers typed into `highlightLines`, in order, whole numbers only. */
export const typedLines = (value: string) =>
  value
    .split(/[\s,]+/)
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isInteger(n) && n > 0)

/**
 * The code for what the preview shows. `code` is always written, as the name
 * of its sample; the rest only when it differs from the component's default.
 */
export function codeBlockCode(values: Values) {
  const start = typedNumber(values.startLineNumber)
  const lines = typedLines(values.highlightLines)
  const maxHeight = typedNumber(values.maxHeight)
  return jsxElement('CodeBlock', [
    `code={${values.code}}`,
    values.language !== 'plaintext' && `language="${values.language}"`,
    values.title && stringAttribute('title', values.title),
    !values.languageLabel && 'languageLabel={false}',
    values.container !== DEFAULTS.container && `container="${values.container}"`,
    values.size !== DEFAULTS.size && `size="${values.size}"`,
    values.lineNumbers && 'lineNumbers',
    start !== undefined && start !== 1 && `startLineNumber={${start}}`,
    lines.length > 0 && `highlightLines={[${lines.join(', ')}]}`,
    values.diff && 'diff',
    values.split && 'split',
    values.wrap && 'wrap',
    maxHeight !== undefined && `maxHeight={${maxHeight}}`,
    !values.copyButton && 'copyButton={false}',
    values.collapsible && 'collapsible',
    !values.defaultOpen && 'defaultOpen={false}',
  ])
}
