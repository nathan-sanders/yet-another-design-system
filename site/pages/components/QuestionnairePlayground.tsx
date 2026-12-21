import { useState, type ReactNode } from 'react'
import { Layers, Palette, RotateCcw, Sun, type LucideIcon } from 'lucide-react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import {
  Questionnaire,
  type QuestionnaireAnswers,
  type QuestionnaireProps,
} from '../../../src/components/Questionnaire'
import {
  ChoiceControl,
  Playground,
  ToggleControl,
  union,
  type PropRow,
} from '../../docs/Playground'
import {
  NONE,
  QUESTIONNAIRE_DEFAULTS,
  SETS,
  SHORTCUTS,
  questionnaireCode,
  questionsFor,
  type QuestionData,
  type QuestionSet,
  type QuestionnaireValues,
} from './questionnaireCode'

/** The glyphs the sample data names, by the name the code writes. */
const ICONS: Record<string, LucideIcon> = { Palette, Layers, Sun }

/** Maps question data into the parts, as the stories' `Items` does. */
export function Items({ questions }: { questions: readonly QuestionData[] }) {
  return questions.map((question) => (
    <Questionnaire.Item
      key={question.name}
      name={question.name}
      required={question.required}
      multiple={question.multiple}
      prompt={question.prompt}
      description={question.description}
    >
      {question.choices.map((choice) => (
        <Questionnaire.Choice
          key={choice.value}
          value={choice.value}
          label={choice.label}
          description={choice.description}
          icon={choice.icon ? ICONS[choice.icon] : undefined}
        />
      ))}
      {question.input && (
        <Questionnaire.Input
          aria-label={question.input.ariaLabel}
          placeholder={question.input.placeholder}
        />
      )}
    </Questionnaire.Item>
  ))
}

/**
 * A working questionnaire: answer it and the recap takes its place, as it
 * does in the assistant's turn, with Start over to bring the form back.
 * `onAnswers` is always set, which is also what stops the form submitting
 * natively and reloading the page.
 */
export function QuestionnaireDemo({
  questions,
  width = 'max-w-70',
  ...props
}: Omit<QuestionnaireProps, 'children' | 'onAnswers'> & {
  questions: readonly QuestionData[]
  /** Figma draws it 280 wide; a row with a description needs 384. */
  width?: 'max-w-70' | 'max-w-96'
}) {
  const [answers, setAnswers] = useState<QuestionnaireAnswers | null>(null)
  const [round, setRound] = useState(0)

  let content: ReactNode
  if (answers) {
    content = (
      <div className="flex flex-col items-start gap-3">
        <Questionnaire.Recap items={questions} answers={answers} className="w-full" />
        <Button
          appearance="ghost"
          startIcon={RotateCcw}
          onClick={() => {
            setAnswers(null)
            setRound((r) => r + 1)
          }}
        >
          Start over
        </Button>
      </div>
    )
  } else {
    content = (
      <Questionnaire key={round} {...props} onAnswers={setAnswers}>
        <Items questions={questions} />
        <Questionnaire.Actions />
      </Questionnaire>
    )
  }

  return <div className={`w-full ${width}`}>{content}</div>
}

const SET_LABELS: Record<QuestionSet, string> = {
  three: 'Three questions',
  one: 'One question',
}

/**
 * The Properties tab: a live questionnaire, the code for it, and the root's
 * props, each with a control. The parts' props are on the Overview's Parts
 * table.
 */
export function QuestionnairePlayground() {
  const [values, setValues] = useState(QUESTIONNAIRE_DEFAULTS)
  const set =
    <K extends keyof QuestionnaireValues>(key: K) =>
    (value: QuestionnaireValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const questions = questionsFor(values.children)
  const itemChoices = [NONE, ...questions.map((question) => question.name)]

  const rows: PropRow[] = [
    {
      name: 'children',
      type: 'ReactNode',
      description: (
        <>
          <Code>Questionnaire.Item</Code>s, then a <Code>Questionnaire.Actions</Code>. With one
          question there is no count, and Submit stands where Next would.
        </>
      ),
      control: (
        <ChoiceControl
          label="children"
          value={values.children}
          options={SETS}
          labelOf={(set) => SET_LABELS[set]}
          // A one-question form has only its first question to open.
          onChange={(children) =>
            setValues((current) => ({
              ...current,
              children,
              defaultItem: children === 'one' ? NONE : current.defaultItem,
            }))
          }
        />
      ),
    },
    {
      name: 'shortcuts',
      type: union(SHORTCUTS),
      description:
        'The key on every answer. Defaults to letters, because Figma draws a key on every row. A key picks its answer and never moves on.',
      control: (
        <ChoiceControl
          label="shortcuts"
          value={values.shortcuts}
          options={SHORTCUTS}
          onChange={set('shortcuts')}
        />
      ),
    },
    {
      name: 'progress',
      type: 'boolean',
      description:
        'Draws “Question 1 of 3” above each question. Defaults to true, and never shows with one question.',
      control: (
        <ToggleControl label="progress" checked={values.progress} onChange={set('progress')} />
      ),
    },
    {
      name: 'defaultItem',
      type: 'string',
      description: (
        <>
          The <Code>name</Code> of the question open first. Leave it out for the first one.
        </>
      ),
      control: (
        <ChoiceControl
          label="defaultItem"
          value={values.defaultItem}
          options={itemChoices}
          onChange={set('defaultItem')}
        />
      ),
    },
  ]

  return (
    <Playground
      surface="primary"
      preview={
        <QuestionnaireDemo
          // Remount on every change: `defaultItem` is read once, when it mounts.
          key={JSON.stringify(values)}
          questions={questions}
          shortcuts={values.shortcuts}
          progress={values.progress}
          defaultItem={values.defaultItem === NONE ? undefined : values.defaultItem}
        />
      }
      code={questionnaireCode(values)}
      rows={rows}
      nameWidth={132}
      note={
        <>
          <Code>onAnswers</Code> receives every answer once the last question submits, an array for
          a <Code>multiple</Code> one and nothing for a skipped one. <Code>item</Code> and{' '}
          <Code>onItemChange</Code> control which question is open, <Code>items</Code> checks the
          rendered questions against the array they came from, and every other{' '}
          <Code>{'<form>'}</Code> attribute passes through, including <Code>onSubmit</Code> and{' '}
          <Code>className</Code>. The props of <Code>Questionnaire.Item</Code>, <Code>Choice</Code>,{' '}
          <Code>Input</Code>, <Code>Actions</Code> and <Code>Recap</Code> are in Parts on the
          Overview.
        </>
      }
    />
  )
}
