import { jsxBlock } from '../../docs/jsxCode'
/**
 * The Accordion playground's state and the code it writes, as plain data so
 * `accordionCode.test.ts` can check it without a browser.
 */

/** The stories' three questions, which every example on the page reuses. */
export const FAQ = [
  {
    value: 'shipping',
    question: 'When will my order arrive?',
    answer:
      'Standard delivery takes two to three working days. You will get a tracking link the moment the parcel leaves the warehouse.',
  },
  {
    value: 'returns',
    question: 'How do returns work?',
    answer:
      'Send anything back within 30 days and we will refund it in full. The return label is in the box.',
  },
  {
    value: 'payment',
    question: 'Which cards do you take?',
    answer: 'Visa, Mastercard and American Express, plus Apple Pay and Google Pay at checkout.',
  },
] as const

export const HEADING_LEVELS = ['2', '3', '4', '5', '6'] as const

/** The open-on-first-render control's empty choice. */
export const NONE = 'None'
export const OPEN_CHOICES = [NONE, ...FAQ.map((item) => item.value)] as const

export interface AccordionValues {
  container: boolean
  headingLevel: (typeof HEADING_LEVELS)[number]
  multiple: boolean
  /** One section open on first render, or none. */
  defaultValue: (typeof OPEN_CHOICES)[number]
  disabled: boolean
  hiddenUntilFound: boolean
}

export const ACCORDION_DEFAULTS: AccordionValues = {
  container: true,
  headingLevel: '3',
  multiple: false,
  defaultValue: NONE,
  disabled: false,
  hiddenUntilFound: false,
}

/** The three items, as the code writes them. */
export const ITEMS_CODE = FAQ.map(
  (item) => `<Accordion.Item value="${item.value}">
  <Accordion.Trigger>${item.question}</Accordion.Trigger>
  <Accordion.Panel>${item.answer}</Accordion.Panel>
</Accordion.Item>`,
).join('\n')

/** The code for what the preview shows: the root's changed props, round the three items. */
export function accordionCode(values: AccordionValues) {
  return jsxBlock(
    'Accordion',
    [
      !values.container && 'container={false}',
      values.headingLevel !== ACCORDION_DEFAULTS.headingLevel &&
        `headingLevel={${values.headingLevel}}`,
      values.multiple && 'multiple',
      values.defaultValue !== NONE && `defaultValue={['${values.defaultValue}']}`,
      values.disabled && 'disabled',
      values.hiddenUntilFound && 'hiddenUntilFound',
    ],
    ITEMS_CODE,
  )
}
