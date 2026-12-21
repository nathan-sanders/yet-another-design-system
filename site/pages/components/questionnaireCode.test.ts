import { describe, expect, it } from 'vitest'

import {
  DESCRIBED_NEUTRAL,
  DOCS,
  QUESTIONNAIRE_DEFAULTS,
  choiceCode,
  formCode,
  itemCode,
  questionnaireCode,
} from './questionnaireCode'

describe('questionnaireCode', () => {
  it('leaves every root default out and always writes onAnswers', () => {
    const code = questionnaireCode(QUESTIONNAIRE_DEFAULTS)
    expect(code.split('\n')[0]).toBe('<Questionnaire onAnswers={reply}>')
    expect(code).toContain('  <Questionnaire.Actions />\n</Questionnaire>')
    expect(code.match(/<Questionnaire\.Item/g)).toHaveLength(3)
  })

  it('writes the root props a caller changed, in the order the table lists them', () => {
    const code = questionnaireCode({
      ...QUESTIONNAIRE_DEFAULTS,
      shortcuts: 'numbers',
      progress: false,
      defaultItem: 'themes',
    })
    expect(code.split('\n').slice(0, 6).join('\n')).toBe(`<Questionnaire
  shortcuts="numbers"
  progress={false}
  defaultItem="themes"
  onAnswers={reply}
>`)
  })

  it('writes one question for the one-question composition', () => {
    const code = questionnaireCode({ ...QUESTIONNAIRE_DEFAULTS, children: 'one' })
    expect(code.match(/<Questionnaire\.Item/g)).toHaveLength(1)
    expect(code).toContain('aria-label="Another neutral"')
  })

  it('writes a question as the stories map it, children indented', () => {
    expect(itemCode(DOCS)).toBe(`<Questionnaire.Item
  name="docs"
  required
  prompt="Where should it be documented?"
>
  <Questionnaire.Choice value="storybook" label="Storybook" />
  <Questionnaire.Choice value="figma" label="Figma" />
  <Questionnaire.Choice value="both" label="Both" />
</Questionnaire.Item>`)
  })

  it('breaks a long choice onto one attribute a line, icons in braces', () => {
    expect(choiceCode(DESCRIBED_NEUTRAL.choices[0])).toBe(`<Questionnaire.Choice
  value="stone"
  label="Stone"
  description="Warm, the default"
  icon={Palette}
/>`)
  })

  it('nests a broken element one level in', () => {
    expect(formCode([DESCRIBED_NEUTRAL])).toContain(`    <Questionnaire.Choice
      value="slate"`)
  })
})
