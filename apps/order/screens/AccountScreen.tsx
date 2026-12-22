import {
  CreditCard,
  FileText,
  Heart,
  LogOut,
  MapPin,
  MessageCircle,
  Receipt,
  Settings,
} from 'lucide-react'
import { Link as RouterLink, useSearchParams } from 'react-router'

import {
  Avatar,
  Badge,
  Button,
  Card,
  Heading,
  SegmentedControl,
  Switch,
  Text,
} from 'yet-another-design-system'

import { focusRing } from '../../../src/lib/focus'
import nathan from '../assets/people/nathan.png'
import { DetailRow } from '../components/DetailRow'
import { addressIcon, placeName } from '../data/addresses'
import { Scroller } from '../components/Scroller'
import { TopBar } from '../components/TopBar'
import { useAppearance, type Appearance } from '../shell/appearance'
import { useNotBuilt, useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'

/** Account (`40006547:1862`), and with `?member` its Yet Pass member (`40006617:6603`). */
export function AccountScreen() {
  useTitle('Account')
  const member = useSearchParams()[0].has('member')
  const notBuilt = useNotBuilt()
  const { alerts, setAlerts, addresses, deliverTo } = useOrder()
  const [appearance, setAppearance] = useAppearance()

  return (
    <main className="flex flex-col gap-6 px-4 pt-2 pb-6">
      <div className="flex items-center justify-between">
        <TopBar title="Account" to="/home" back="Back to Home" />
        <Button
          appearance="ghost"
          size="large"
          startIcon={Settings}
          aria-label="Settings"
          onClick={() => notBuilt('Settings')}
        />
      </div>

      <div className="flex items-center gap-4">
        <Avatar size="x-large" src={nathan} alt="" />
        <div className="min-w-0 flex-1">
          <Heading level={2} size="xl" weight="bold">
            Nathan Sanders
          </Heading>
          <Text size="sm" color="subtle">
            Member since 2024
          </Text>
        </div>
        <Button
          appearance="secondary"
          aria-label="Edit your profile"
          onClick={() => notBuilt('Editing your profile')}
        >
          Edit
        </Button>
      </div>

      <Scroller label="Shortcuts" gap="gap-2">
        <li>
          <Button appearance="secondary" startIcon={Receipt} render={<RouterLink to="/orders" />}>
            Orders
          </Button>
        </li>
        <li>
          <Button
            appearance="secondary"
            startIcon={Heart}
            render={<RouterLink to="/home?saved=1" />}
          >
            Saved stores
          </Button>
        </li>
        <li>
          <Button
            appearance="secondary"
            startIcon={MapPin}
            render={<RouterLink to="/addresses" state={{ back: '/account' }} />}
          >
            Addresses
          </Button>
        </li>
        <li>
          <Button
            appearance="secondary"
            startIcon={CreditCard}
            onClick={() => notBuilt('Payment methods')}
          >
            Payment
          </Button>
        </li>
      </Scroller>

      <Card emphasis="accent" className="flex-row items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <Heading level={2} size="lg" weight="semibold" color="inherit">
            {member ? 'Yet Pass member' : 'Yet Pass'}
          </Heading>
          <Text size="sm" color="inherit">
            {member ? 'You’ve saved $86.40 since June.' : '$0 delivery fees on orders over $12.'}
          </Text>
        </div>
        <Button
          appearance="secondary"
          className="shrink-0"
          render={<RouterLink to={member ? '/soon/savings' : '/soon/yet-pass'} />}
        >
          {member ? 'View savings' : 'Try it free'}
        </Button>
      </Card>

      <section aria-labelledby="addresses" className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <Heading level={2} size="lg" weight="bold" id="addresses">
            Saved addresses
          </Heading>
          <RouterLink
            to="/addresses?add="
            state={{ back: '/account' }}
            aria-label="Add an address"
            className={['rounded-sm font-semibold text-(--order-offer)', ...focusRing].join(' ')}
          >
            Add
          </RouterLink>
        </div>
        <ul className="flex flex-col">
          {addresses.map((a) => (
            <DetailRow
              key={a.id}
              icon={addressIcon(a)}
              title={a.label ?? a.street}
              detail={a.label ? placeName(a) : a.city.split(',')[0]}
              value={a.id === deliverTo.id ? <Badge>Default</Badge> : undefined}
              to={a.id === deliverTo.id ? undefined : `/addresses?edit=${a.id}`}
              back="/account"
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="alerts" className="flex flex-col items-start gap-4">
        <Heading level={2} size="lg" weight="bold" id="alerts">
          Notifications
        </Heading>
        <Switch
          label="Order updates"
          description="Push and text"
          checked={alerts.orders}
          onCheckedChange={(orders) => setAlerts({ ...alerts, orders })}
        />
        <Switch
          label="Deals and promos"
          description="Push only"
          checked={alerts.deals}
          onCheckedChange={(deals) => setAlerts({ ...alerts, deals })}
        />
      </section>

      <section className="flex flex-col gap-2">
        <Heading level={2} size="lg" weight="bold" id="appearance">
          Appearance
        </Heading>
        <SegmentedControl
          aria-labelledby="appearance"
          layout="fill"
          value={appearance}
          onValueChange={(next) => setAppearance(next as Appearance)}
        >
          <SegmentedControl.Item value="light">Light</SegmentedControl.Item>
          <SegmentedControl.Item value="dark">Dark</SegmentedControl.Item>
          <SegmentedControl.Item value="system">System</SegmentedControl.Item>
        </SegmentedControl>
      </section>

      <ul aria-label="More" className="-my-2 flex flex-col">
        <DetailRow
          icon={CreditCard}
          title="Payment methods"
          detail="Apple Pay, Visa ending in 4417"
          onClick={() => notBuilt('Payment methods')}
        />
        <DetailRow icon={MessageCircle} title="Get help" to="/help" />
        <DetailRow
          icon={FileText}
          title="Terms and privacy"
          onClick={() => notBuilt('Terms and privacy')}
        />
      </ul>

      <Button
        appearance="ghost"
        startIcon={LogOut}
        className="self-start"
        render={<RouterLink to="/soon/welcome" />}
      >
        Sign out
      </Button>
    </main>
  )
}
