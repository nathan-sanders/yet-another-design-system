import { Bell, MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'

import { Button, Field, Heading, Input, OTPInput, Text, useToast } from 'yet-another-design-system'

import { AddressForm } from '../components/AddressForm'
import { DietChoices } from '../components/DietChoices'
import { BackTo, OnboardingFooter, OnboardingStep } from '../components/OnboardingStep'
import { Problem } from '../components/Problem'
import { Sheet } from '../components/Sheet'
import { Pin, StreetMap } from '../components/StreetMap'
import { dropOffs, findAddress, HERE, sameText, type Address } from '../data/addresses'
import { CODE, readPhone } from '../data/phone'
import { photos } from '../data/photos'
import { useSheetParam, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { useNow } from '../state/useNow'
import { Message } from './Message'

/** Welcome (`40006626:6533`), where Sign out leads too. */
export function WelcomeScreen() {
  useTitle('Welcome')
  return (
    <>
      <main className="flex flex-col">
        {/* 420 of the frame's 874, and less on a shorter phone. */}
        <img src={photos.saladBowls} alt="" className="h-[48dvh] max-h-105 w-full object-cover" />
        <div className="flex flex-col gap-1 px-4 py-6">
          <Heading level={1} size="3xl" weight="bold">
            Food and groceries, at your door
          </Heading>
          <Text color="subtle">
            Order from restaurants and stores near you, and follow every step until it arrives.
          </Text>
        </div>
      </main>
      <OnboardingFooter>
        <Button size="large" render={<Link to="/welcome/phone" />}>
          Get started
        </Button>
        <Button size="large" appearance="ghost" render={<Link to="/welcome/phone?account=1" />}>
          I already have an account
        </Button>
      </OnboardingFooter>
    </>
  )
}

/**
 * Phone number (`40006626:6642`). `?account` is somebody who has one: the same
 * two steps sign them in, and they skip the rest.
 */
export function PhoneScreen() {
  const { phone, setPhone } = useOrder()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [text, setText] = useState(phone)
  const [wrong, setWrong] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  return (
    <OnboardingStep
      title="What’s your number?"
      body="We’ll text you a code to sign in. No password to remember."
      back="/welcome"
      onSubmit={() => {
        const read = readPhone(text)
        setWrong(!read)
        if (!read) return input.current?.focus()
        setPhone(read)
        void navigate(`/welcome/code${params.has('account') ? '?account=1' : ''}`)
      }}
      footer={
        <>
          <Button size="large" type="submit">
            Send code
          </Button>
          <Text size="sm" color="subtle" className="text-center">
            By continuing you agree to the Terms and Privacy Policy.
          </Text>
        </>
      }
    >
      <Field
        label="Mobile number"
        error={wrong ? 'Enter a 10-digit number, like (312) 555-0142.' : undefined}
      >
        <Input
          ref={input}
          size="large"
          type="tel"
          autoComplete="tel"
          value={text}
          onValueChange={(next) => {
            setText(next)
            setWrong(false)
          }}
        />
      </Field>
    </OnboardingStep>
  )
}

const RESEND_MS = 30_000
/** As long as a text takes, and it stays long enough to be typed over. */
const TEXT_MS = 1200
const TEXT_STAYS_MS = 20_000

/** Verify code (`40006626:6755`). The text it waits for arrives as a message in the app. */
export function CodeScreen() {
  const { phone } = useOrder()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { add, close } = useToast()
  const [code, setCode] = useState('')
  const [wrong, setWrong] = useState(false)
  const [sentAt, setSentAt] = useState(() => Date.now())
  const now = useNow(true)
  const wait = Math.ceil((sentAt + RESEND_MS - Math.max(now, sentAt)) / 1000)

  useEffect(() => {
    let toast: string | undefined
    const timer = setTimeout(() => {
      toast = add({
        title: `${CODE} is your Yet Order code`,
        description: 'This demo sends no real text.',
        timeout: TEXT_STAYS_MS,
        action: {
          label: 'Fill in',
          onClick: () => {
            setCode(CODE)
            setWrong(false)
          },
        },
      })
    }, TEXT_MS)
    return () => {
      clearTimeout(timer)
      if (toast) close(toast)
    }
  }, [sentAt, add, close])

  return (
    <OnboardingStep
      title="Enter the 6-digit code"
      body={`Sent to ${phone}.`}
      back={`/welcome/phone${params.has('account') ? '?account=1' : ''}`}
      onSubmit={() => {
        if (code !== CODE) return setWrong(true)
        // A used code is no place to come back to.
        void navigate(params.has('account') ? '/home' : '/welcome/location', { replace: true })
      }}
      footer={
        <Button size="large" type="submit" disabled={code.length < CODE.length}>
          Verify
        </Button>
      }
    >
      <div className="flex flex-col gap-2">
        <OTPInput
          length={CODE.length}
          size="large"
          aria-label="6-digit code"
          invalid={wrong}
          // A filled box keeps its own border over the red one (FINDINGS 102).
          className="*:data-filled:aria-invalid:border-feedback-danger-highlight"
          value={code}
          onValueChange={(next) => {
            setCode(next)
            setWrong(false)
          }}
        />
        {wrong ? (
          <Problem id="code-problem">That isn’t the code we sent. Check it and try again.</Problem>
        ) : null}
      </div>
      {wait > 0 ? (
        <Text size="sm" color="subtle">
          Resend code in 0:{String(wait).padStart(2, '0')}
        </Text>
      ) : (
        <Button
          size="small"
          appearance="secondary"
          className="self-start"
          onClick={() => {
            setCode('')
            setWrong(false)
            setSentAt(Date.now())
          }}
        >
          Resend code
        </Button>
      )}
    </OnboardingStep>
  )
}

/** Location (`40006626:6866`). `?sheet=address` is Enter an address. */
export function LocationScreen() {
  const { addresses, saveAddress, setDeliverTo } = useOrder()
  const navigate = useNavigate()
  const [sheet, setSheet] = useSheetParam<'address'>('sheet')

  const deliverTo = (address: Address) => {
    if (!addresses.some((a) => a.id === address.id)) saveAddress(address)
    setDeliverTo(address.id)
    void navigate('/welcome/preferences')
  }

  const here = () => {
    const found = findAddress(HERE)
    if (found.kind !== 'here') return
    deliverTo(
      addresses.find((a) => sameText(a.street, found.street)) ?? {
        id: Date.now().toString(36),
        street: found.street,
        city: found.city,
        dropOff: dropOffs[0]!,
      },
    )
  }

  return (
    <OnboardingStep
      title="Where should we deliver?"
      body="Share your location to see what’s open nearby. You can change it anytime."
      back="/welcome/phone"
      footer={
        <>
          <Button size="large" onClick={here}>
            Use my location
          </Button>
          <Button
            size="large"
            appearance="secondary"
            aria-haspopup="dialog"
            onClick={() => setSheet('address')}
          >
            Enter an address
          </Button>
        </>
      }
    >
      <StreetMap plan="location" className="h-55 shrink-0 rounded-container-inner">
        <Pin icon={MapPin} x={167} y={92} />
      </StreetMap>
      <Sheet
        title="Your address"
        open={sheet === 'address'}
        onOpenChange={(open) => setSheet(open ? 'address' : null)}
      >
        <AddressForm saved={addresses} onSave={deliverTo} onKnown={deliverTo} />
      </Sheet>
    </OnboardingStep>
  )
}

/** Preferences (`40006626:6997`). Yak reads them, and Account changes them. */
export function PreferencesScreen() {
  const { diets, setDiets } = useOrder()
  const [chosen, setChosen] = useState(diets)
  return (
    <OnboardingStep
      title="Any dietary preferences?"
      body="Yak uses this to suggest things you can order. You can change it in Account."
      back="/welcome/location"
      footer={
        <>
          <Button
            size="large"
            onClick={() => setDiets(chosen)}
            render={<Link to="/welcome/notifications" />}
          >
            Continue
          </Button>
          <Button size="large" appearance="ghost" render={<Link to="/welcome/notifications" />}>
            Skip
          </Button>
        </>
      }
    >
      <DietChoices value={chosen} onChange={setChosen} />
    </OnboardingStep>
  )
}

/** Notifications (`40006626:7189`). It answers Account's switch and never asks the browser. */
export function AskNotificationsScreen() {
  useTitle('Know when your order moves')
  const { alerts, setAlerts } = useOrder()
  const done = (orders: boolean) => ({
    onClick: () => setAlerts({ ...alerts, orders }),
    render: <Link to="/home" replace />,
  })
  return (
    <>
      <main className="flex flex-1 flex-col pt-2 pb-6">
        <div className="px-4">
          <BackTo to="/welcome/preferences" />
        </div>
        <Message
          icon={Bell}
          title="Know when your order moves"
          body="We’ll tell you when it’s picked up and when it arrives. Deals stay off unless you turn them on."
        >
          <Button size="large" {...done(true)}>
            Turn on notifications
          </Button>
        </Message>
      </main>
      <OnboardingFooter>
        <Button size="large" appearance="ghost" {...done(false)}>
          Not now
        </Button>
      </OnboardingFooter>
    </>
  )
}
