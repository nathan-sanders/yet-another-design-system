import { jsxElement, stringAttribute } from '../../docs/jsxCode'

/**
 * The Questionnaire page's sample questions, the playground's state and the
 * code they write, as plain data so `questionnaireCode.test.ts` can check it
 * without a browser.
 *
 * The questions are the stories' (`src/components/Questionnaire/story-data.ts`):
 * an assistant clarifying a request about this design system before it acts.
 * An icon is named here as a string and mapped to its Lucide component by the
 * page, so this file stays plain data.
 */
export interface ChoiceData {
  value: string
  label: string
  description?: string
  icon?: string
}

export interface QuestionData {
  name: string
  prompt: string
  description?: string
  required?: boolean
  multiple?: boolean
  choices: readonly ChoiceData[]
  input?: { ariaLabel: string; placeholder?: string }
}

export const NEUTRAL: QuestionData = {
  name: 'neutral',
  required: true,
  prompt: 'Which neutral should it use?',
  description: 'Choose an option or describe an alternative.',
  choices: [
    { value: 'stone', label: 'Stone' },
    { value: 'slate', label: 'Slate' },
    { value: 'zinc', label: 'Zinc' },
  ],
  input: { ariaLabel: 'Another neutral', placeholder: 'Describe another option...' },
}

export const THEMES: QuestionData = {
  name: 'themes',
  required: true,
  multiple: true,
  prompt: 'Which themes should it cover?',
  description: 'Select every one that applies.',
  choices: [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'contrast', label: 'High contrast' },
  ],
}

export const DOCS: QuestionData = {
  name: 'docs',
  required: true,
  prompt: 'Where should it be documented?',
  choices: [
    { value: 'storybook', label: 'Storybook' },
    { value: 'figma', label: 'Figma' },
    { value: 'both', label: 'Both' },
  ],
}

/** The Figma mock's three questions, in order. */
export const QUESTIONS: readonly QuestionData[] = [NEUTRAL, THEMES, DOCS]

/** The Skip story's first question: optional, so it gets a Skip. */
export const OPTIONAL_NEUTRAL: QuestionData = {
  name: 'neutral',
  prompt: 'Which neutral should it use?',
  description: 'Skip this if you have no preference.',
  choices: NEUTRAL.choices,
}

/** The first question with Figma's `Icon` and `Sub Label` booleans on. */
export const DESCRIBED_NEUTRAL: QuestionData = {
  ...NEUTRAL,
  choices: [
    { value: 'stone', label: 'Stone', description: 'Warm, the default', icon: 'Palette' },
    { value: 'slate', label: 'Slate', description: 'Cool, a little blue', icon: 'Layers' },
    { value: 'zinc', label: 'Zinc', description: 'Neutral, almost gray', icon: 'Sun' },
  ],
}

/** What `onAnswers` hands over for the three questions: the Recap story's answers. */
export const RECAP_ANSWERS = { neutral: 'stone', themes: ['light', 'dark'], docs: 'storybook' }

export const RECAP_CODE = `<Questionnaire.Recap
  items={questions}
  answers={{ neutral: "stone", themes: ["light", "dark"], docs: "storybook" }}
/>`

/** The children control's two compositions: the mock's three questions, or the first alone. */
export const SETS = ['three', 'one'] as const
export type QuestionSet = (typeof SETS)[number]

export const questionsFor = (set: QuestionSet) => (set === 'one' ? [NEUTRAL] : QUESTIONS)

export const SHORTCUTS = ['letters', 'numbers', 'none'] as const

/** The empty choice for `defaultItem`. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'

export interface QuestionnaireValues {
  children: QuestionSet
  shortcuts: (typeof SHORTCUTS)[number]
  progress: boolean
  /** A question's `name`, or `NONE` to open the first. */
  defaultItem: string
}

export const QUESTIONNAIRE_DEFAULTS: QuestionnaireValues = {
  children: 'three',
  shortcuts: 'letters',
  progress: true,
  defaultItem: NONE,
}

const indent = (code: string) => code.replace(/^/gm, '  ')

/** An opening tag, written as `jsxElement` writes a self-closing one: one line while it fits. */
function openTag(name: string, attributes: Parameters<typeof jsxElement>[1]) {
  const closed = jsxElement(name, attributes)
  return closed.endsWith('\n/>') ? `${closed.slice(0, -2)}>` : `${closed.slice(0, -3)}>`
}

/** An element with element children, each on its own line. */
function block(name: string, attributes: Parameters<typeof jsxElement>[1], children: string[]) {
  return `${openTag(name, attributes)}\n${indent(children.join('\n'))}\n</${name}>`
}

export function choiceCode(choice: ChoiceData) {
  return jsxElement('Questionnaire.Choice', [
    stringAttribute('value', choice.value),
    stringAttribute('label', choice.label),
    choice.description && stringAttribute('description', choice.description),
    choice.icon && `icon={${choice.icon}}`,
  ])
}

/** One question as the stories map it: name, required, multiple, prompt, description. */
export function itemCode(question: QuestionData) {
  return block(
    'Questionnaire.Item',
    [
      stringAttribute('name', question.name),
      question.required && 'required',
      question.multiple && 'multiple',
      stringAttribute('prompt', question.prompt),
      question.description && stringAttribute('description', question.description),
    ],
    [
      ...question.choices.map(choiceCode),
      ...(question.input
        ? [
            jsxElement('Questionnaire.Input', [
              stringAttribute('aria-label', question.input.ariaLabel),
              question.input.placeholder &&
                stringAttribute('placeholder', question.input.placeholder),
            ]),
          ]
        : []),
    ],
  )
}

/** A whole questionnaire: the root's attributes, every question, then the footer. */
export function formCode(
  questions: readonly QuestionData[],
  attributes: Parameters<typeof jsxElement>[1] = [],
) {
  return block(
    'Questionnaire',
    [...attributes, 'onAnswers={reply}'],
    [...questions.map(itemCode), '<Questionnaire.Actions />'],
  )
}

/**
 * The code for what the playground shows, with every default left out.
 * `onAnswers` is always written: without it the form submits natively.
 */
export function questionnaireCode(values: QuestionnaireValues) {
  return formCode(questionsFor(values.children), [
    values.shortcuts !== QUESTIONNAIRE_DEFAULTS.shortcuts && `shortcuts="${values.shortcuts}"`,
    !values.progress && 'progress={false}',
    values.defaultItem !== NONE && stringAttribute('defaultItem', values.defaultItem),
  ])
}
