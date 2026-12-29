import { useState } from 'react'

import { Button } from '../../../src/components/Button'
import { Code } from '../../../src/components/Code'
import { Toast } from '../../../src/components/Toast'
import {
  ChoiceControl,
  Playground,
  TextControl,
  capitalize,
  union,
  type PropRow,
} from '../../docs/Playground'
import { POSITIONS, TOAST_DEFAULTS, TYPES, toastCode, type ToastValues } from './toastCode'
import { typedNumber } from '../../docs/jsxCode'

/** The trigger: adds the toast the controls describe, through the real manager. */
function ShowToast({ values }: { values: ToastValues }) {
  const toast = Toast.useToast()
  const timeout = typedNumber(values.timeout)
  return (
    <Button
      onClick={() =>
        toast.add({
          type: values.type,
          title: values.title,
          description: values.description || undefined,
          action: values.action ? { label: values.action } : undefined,
          // Left off rather than passed as undefined: an explicit undefined
          // would spread over the 0 that useToast gives danger.
          ...(timeout !== undefined && { timeout }),
        })
      }
    >
      Show toast
    </Button>
  )
}

/**
 * The Properties tab. A toast is created, not rendered, so the preview is a
 * button that adds one to a real stack, and the table's rows are what
 * `toast.add` takes, plus the viewport's `position`.
 */
export function ToastPlayground() {
  const [values, setValues] = useState(TOAST_DEFAULTS)
  const set =
    <K extends keyof ToastValues>(key: K) =>
    (value: ToastValues[K]) =>
      setValues((current) => ({ ...current, [key]: value }))

  const rows: PropRow[] = [
    {
      name: 'title',
      type: 'ReactNode',
      description:
        'Required. The semibold first line, a few words: “Changes saved”. It names the toast to a screen reader.',
      control: <TextControl label="title" value={values.title} onChange={set('title')} />,
    },
    {
      name: 'description',
      type: 'ReactNode',
      description: 'A second line under the title, at regular weight.',
      control: (
        <TextControl label="description" value={values.description} onChange={set('description')} />
      ),
    },
    {
      name: 'type',
      type: union(TYPES),
      description:
        'Defaults to default, the neutral card. Success and danger take the feedback colors.',
      control: (
        <ChoiceControl
          label="type"
          value={values.type}
          options={TYPES}
          onChange={set('type')}
          labelOf={capitalize}
        />
      ),
    },
    {
      name: 'action',
      type: 'ToastActionOptions',
      description: (
        <>
          <Code>{'{ label, onClick }'}</Code>: draws a small overlay button before the dismiss
          button. Undo, for anything reversible. Pressing it runs <Code>onClick</Code>, then closes
          the toast. Type a label to add one.
        </>
      ),
      control: (
        <TextControl
          label="action"
          value={values.action}
          onChange={set('action')}
          placeholder="Undo"
        />
      ),
    },
    {
      name: 'timeout',
      type: 'number',
      description:
        'Milliseconds before it leaves; 0 stays until dismissed. Defaults to 5000, and to 0 for danger.',
      control: (
        <TextControl
          label="timeout"
          value={values.timeout}
          onChange={set('timeout')}
          placeholder={values.type === 'danger' ? '0' : '5000'}
          numeric
        />
      ),
    },
    {
      name: 'position',
      type: union(POSITIONS),
      description: (
        <>
          On <Code>Toast.Viewport</Code>: the corner the stack sits in. Which way it grows, enters,
          leaves and swipes all follow from it.
        </>
      ),
      control: (
        <ChoiceControl
          label="position"
          value={values.position}
          options={POSITIONS}
          onChange={set('position')}
        />
      ),
    },
  ]

  return (
    <Toast.Provider>
      <Playground
        preview={<ShowToast values={values} />}
        code={toastCode(values)}
        rows={rows}
        nameWidth={124}
        note={
          <>
            <Code>toast.add</Code> also takes Base UI’s <Code>id</Code> (adding a toast whose id is
            on screen updates it), <Code>priority</Code> and <Code>onClose</Code>. The inline{' '}
            <Code>{'<Toast>'}</Code> card, for previews and docs, takes <Code>type</Code>,{' '}
            <Code>title</Code>, <Code>description</Code>, <Code>action</Code> as a node,{' '}
            <Code>onDismiss</Code> and <Code>dismissLabel</Code>.
          </>
        }
      />
      <Toast.Viewport position={values.position} />
    </Toast.Provider>
  )
}
