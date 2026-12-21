import { jsxBlock, stringAttribute, textChildren } from '../../docs/jsxCode'

/**
 * The Chat playground's state and the code it writes, as plain data so
 * `chatCode.test.ts` can check it without a browser. The playground drives
 * `ChatMessage`; its bubble, header and metadata are written as the parts
 * they are.
 */
export const DIRECTIONS = ['received', 'sent'] as const
export const LAYOUTS = ['hug', 'fill'] as const

/** The metadata control's empty choice. Base UI reads an empty string as no selection at all. */
export const NONE = 'None'
export const METADATA = [NONE, 'status', 'actions'] as const

export interface ChatValues {
  /** The one bubble's text. */
  children: string
  direction: (typeof DIRECTIONS)[number]
  layout: (typeof LAYOUTS)[number]
  /** As typed: empty leaves the prop out. */
  sender: string
  header: boolean
  avatar: boolean
  metadata: (typeof METADATA)[number]
}

export const CHAT_DEFAULTS: ChatValues = {
  children: 'Cursor-based, with a limit parameter. The response includes a nextCursor field.',
  direction: 'received',
  layout: 'hug',
  sender: 'Katie Powell',
  header: false,
  avatar: true,
  metadata: 'actions',
}

/** The sample person the avatar and header name. */
export const PERSON = 'Katie Powell'

export const AVATAR_CODE = `<Avatar size="small" name="${PERSON}" />`

export const HEADER_CODE = `<ChatMessage.Header
  name="${PERSON}"
  badge={<Badge>Internal</Badge>}
  timestamp="11:01 AM"
/>`

export const STATUS_CODE = '<ChatMessage.Metadata status="read" timestamp="11:01 AM" />'

export const ACTIONS_CODE = `<ChatMessage.Metadata
  timestamp="11:01 AM"
  actions={
    <>
      <Button appearance="ghost" size="small" startIcon={Copy} aria-label="Copy" />
      <Button appearance="ghost" size="small" startIcon={RefreshCw} aria-label="Regenerate" />
    </>
  }
/>`

/** A JSX value spread over lines, braced and indented as an attribute. */
const block = (name: string, code: string) =>
  code.includes('\n') ? `${name}={\n  ${code.replace(/\n/g, '\n  ')}\n}` : `${name}={${code}}`

/**
 * The code for what the preview shows, with every default left out. A
 * message always wraps its bubble, so the bubble goes on its own line.
 */
export function chatCode(values: ChatValues) {
  const text = values.children && textChildren(values.children)
  const oneLine = `<ChatMessage.Bubble>${text}</ChatMessage.Bubble>`
  // Indented two under the message, so a line past 70 breaks the text onto its own.
  const bubble = !text
    ? '<ChatMessage.Bubble />'
    : oneLine.length <= 70
      ? oneLine
      : `<ChatMessage.Bubble>\n  ${text}\n</ChatMessage.Bubble>`
  return jsxBlock(
    'ChatMessage',
    [
      values.direction !== CHAT_DEFAULTS.direction && `direction="${values.direction}"`,
      values.layout !== 'hug' && `layout="${values.layout}"`,
      values.sender && stringAttribute('sender', values.sender),
      values.header && block('header', HEADER_CODE),
      values.avatar && block('avatar', AVATAR_CODE),
      values.metadata === 'status' && block('metadata', STATUS_CODE),
      values.metadata === 'actions' && block('metadata', ACTIONS_CODE),
    ],
    bubble,
  )
}
