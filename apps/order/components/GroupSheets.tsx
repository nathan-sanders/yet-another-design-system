import { useEffect, useId, useRef, useState } from 'react'

import {
  Badge,
  Button,
  Heading,
  Input,
  Radio,
  SegmentedControl,
  Text,
  useToast,
} from 'yet-another-design-system'

import { useGroupSheet } from '../state/useGroupSheet'
import { useOrder } from '../state/context'
import {
  CLOSES_IN,
  extrasOf,
  GROUP_LINK,
  groupNews,
  HOST,
  listNames,
  progressOf,
  sharesOf,
  type Person,
  type Split,
} from '../state/group'
import { money } from '../state/pricing'
import { PersonRow, StatusBadge } from './PersonRow'
import { Sheet } from './Sheet'

/**
 * Starting a group order, and once there is one, inviting people to it. On Store
 * and Cart. One sheet that changes: a second would slide in over the first.
 */
export function GroupSheet() {
  const { group, people } = useOrder()
  const [sheet, setSheet] = useGroupSheet()
  // What it shows stays put while it slides away.
  const [last, setLast] = useState(sheet)
  if (sheet && sheet !== last) setLast(sheet)
  const [shown, setShown] = useState(people)
  if (group && shown !== people) setShown(people)
  const inviting = shown.length > 0 && (last === 'invite' || group !== null)
  return (
    <Sheet
      title={inviting ? 'Invite people' : 'Start a group order'}
      open={sheet !== null}
      onOpenChange={(open) => {
        if (!open) setSheet(null)
      }}
    >
      {inviting ? (
        <Invite people={shown} onClose={() => setSheet(null)} />
      ) : (
        <Start onCreated={() => setSheet('invite')} />
      )}
    </Sheet>
  )
}

/** Start a group order (`40006614:4422`). */
function Start({ onCreated }: { onCreated: () => void }) {
  const { startGroup } = useOrder()
  const [split, setSplit] = useState<Split>('items')
  const [minutes, setMinutes] = useState('30')
  const [payId, closeId] = [useId(), useId()]
  return (
    <div className="flex flex-col gap-4">
      <Text color="subtle">Share a link and everyone adds their own items to one cart.</Text>
      <section className="flex flex-col gap-2">
        <Heading level={3} size="base" weight="semibold" id={payId}>
          Who pays
        </Heading>
        <Radio.Group
          aria-labelledby={payId}
          value={split}
          onValueChange={(next) => setSplit(next as Split)}
        >
          <Radio
            value="items"
            label="Split by person"
            description="Everyone pays for what they order"
            inContainer
          />
          <Radio
            value="host"
            label="I’ll pay"
            description="You cover the whole order"
            inContainer
          />
        </Radio.Group>
      </section>
      <section className="flex flex-col gap-2">
        <Heading level={3} size="base" weight="semibold" id={closeId}>
          Orders close in
        </Heading>
        <SegmentedControl
          aria-labelledby={closeId}
          layout="fill"
          value={minutes}
          onValueChange={(next) => setMinutes(String(next))}
        >
          {CLOSES_IN.map((m) => (
            <SegmentedControl.Item key={m} value={String(m)}>
              {m === 60 ? '1 hour' : `${m} min`}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
      </section>
      <Button
        size="large"
        onClick={() => {
          startGroup(split, Number(minutes))
          onCreated()
        }}
      >
        Create group order
      </Button>
    </div>
  )
}

/** Where they are, in the words of the invite. */
function InviteBadge({ person }: { person: Person }) {
  return person.status === 'choosing' ? (
    <Badge color="green">Joined</Badge>
  ) : (
    <StatusBadge person={person} />
  )
}

/** Invite people (`40006614:4675`). */
function Invite({ people, onClose }: { people: Person[]; onClose: () => void }) {
  const { group, lines, endGroup, restore } = useOrder()
  const toast = useToast()
  const [copied, setCopied] = useState<string>()
  const listId = useId()
  // Create, which had the focus, is gone.
  const copyButton = useRef<HTMLButtonElement>(null)
  useEffect(() => copyButton.current?.focus(), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(GROUP_LINK)
      return true
    } catch {
      return false
    }
  }
  // Said on the button: a toast would cover the ones below it.
  const copyHere = async () => setCopied((await copy()) ? 'Copied' : 'Couldn’t copy')
  // There is no share sheet to open, so it copies too, and says what to do with it.
  const share = async () => {
    const done = await copy()
    onClose()
    toast.add(
      done
        ? { title: 'Link copied', description: 'Paste it in a message to invite people.' }
        : { title: 'Couldn’t copy the link' },
    )
  }
  const end = () => {
    onClose()
    endGroup()
    toast.add({
      title: 'Group order ended',
      description: 'Your own items are still in the cart.',
      action: { label: 'Undo', onClick: () => restore(lines, group) },
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <div className="min-w-0 flex-1">
          <Input size="large" readOnly aria-label="Link to this order" value={GROUP_LINK} />
        </div>
        <Button ref={copyButton} size="large" appearance="secondary" onClick={copyHere}>
          {copied ?? 'Copy'}
          <span className="sr-only"> the link</span>
        </Button>
        <span role="status" className="sr-only">
          {copied}
        </span>
      </div>
      <section className="flex flex-col gap-3">
        <Heading level={3} size="base" weight="semibold" id={listId}>
          In this order
        </Heading>
        <ul aria-labelledby={listId} className="flex flex-col gap-3">
          {people.map((person) => (
            <li key={person.id}>
              <PersonRow
                person={person}
                detail={
                  person.id === HOST
                    ? 'Host'
                    : person.status === 'choosing'
                      ? 'Adding items'
                      : progressOf(person)
                }
              >
                <InviteBadge person={person} />
              </PersonRow>
            </li>
          ))}
        </ul>
      </section>
      <div className="flex flex-col gap-2">
        <Button size="large" onClick={share}>
          Share link
        </Button>
        <Button size="large" appearance="ghost" onClick={end}>
          End group order
        </Button>
      </div>
    </div>
  )
}

/** Split the bill (`40006614:5348`), over Checkout. */
export function SplitSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { people, group, totals, setSplit, requestPayments } = useOrder()
  const toast = useToast()
  const [howId, eachId] = [useId(), useId()]
  if (!group) return null

  const { split } = group
  const shares = sharesOf(people, totals, split)
  const even = sharesOf(people, totals, 'even').at(-1)?.pays ?? 0
  const waiting = people.filter((p) => p.status && p.status !== 'done')
  const asked = shares.filter((s) => s.person.id !== HOST).map((s) => s.person.short)

  const submit = () => {
    onOpenChange(false)
    if (split === 'host') return
    requestPayments()
    toast.add({ title: 'Payments requested', description: `From ${listNames(asked)}.` })
  }

  return (
    <Sheet title="Split the bill" open={open} onOpenChange={onOpenChange}>
      <div className="flex flex-col gap-4">
        <span id={howId} className="sr-only">
          How to split it
        </span>
        <Radio.Group
          aria-labelledby={howId}
          value={split}
          onValueChange={(next) => setSplit(next as Split)}
        >
          <Radio
            value="items"
            label="By what each person ordered"
            description="Fees, tax and tip are shared equally"
            inContainer
          />
          <Radio
            value="even"
            label="Split evenly"
            description={`${money(even)} each`}
            inContainer
          />
          <Radio
            value="host"
            label="I’ll pay for everyone"
            description={money(totals.total)}
            inContainer
          />
        </Radio.Group>
        <section className="flex flex-col gap-3">
          <Heading level={3} size="base" weight="semibold" id={eachId}>
            Each person pays
          </Heading>
          <ul aria-labelledby={eachId} className="flex flex-col gap-3">
            {shares.map(({ person, pays }) => (
              <li key={person.id}>
                <PersonRow person={person}>
                  <Text weight="semibold">{money(pays)}</Text>
                </PersonRow>
              </li>
            ))}
          </ul>
          {split === 'host' ? null : (
            <Text size="sm" color="subtle">
              Includes each person’s share of {money(extrasOf(totals))} in fees, tax and tip.
              {totals.credit ? ` Your ${money(totals.credit)} credit comes off yours.` : ''}
            </Text>
          )}
          {waiting.length > 0 ? (
            <Text size="sm" color="subtle">
              {groupNews(waiting)}
            </Text>
          ) : null}
        </section>
        <Button size="large" onClick={submit}>
          {split === 'host' ? 'Pay for everyone' : 'Request payments'}
        </Button>
      </div>
    </Sheet>
  )
}
