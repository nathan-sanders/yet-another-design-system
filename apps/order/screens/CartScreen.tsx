import { ChevronRight, Plus, ShoppingBasket, UserPlus, X } from 'lucide-react'
import { useState } from 'react'
import { Link as RouterLink } from 'react-router'

import {
  Banner,
  Button,
  Field,
  Heading,
  Input,
  NumberInput,
  Switch,
  Text,
  useToast,
} from 'yet-another-design-system'

import { Footer } from '../components/Footer'
import { ItemTile } from '../components/ItemCard'
import { Photo } from '../components/Photo'
import { Scroller } from '../components/Scroller'
import { GREEN_BASKET } from '../data/groceries'
import { itemById, suggested } from '../data/menu'
import { useTitle } from '../shell/hooks'
import { collects, useOrder } from '../state/context'
import {
  countLabel,
  FREE_DELIVERY_AT,
  linePrice,
  lineSummary,
  money,
  PASS_MINIMUM,
  type CartLine,
} from '../state/pricing'
import { Message } from './Message'
import { DeliveryControl } from './StoreScreen'

/** Cart (`40006473:2364`) and Cart / Empty (`40006607:3439`). */
export function CartScreen() {
  useTitle('Cart')
  const order = useOrder()
  const { lines, count, store, totals, utensils, setUtensils } = order
  const { subtotal, deliveryFee } = totals
  const storePath = `/store/${store.id}`

  return (
    <>
      <main className="flex flex-1 flex-col gap-5 px-4 pt-2 pb-6">
        <div className="flex items-center justify-between">
          <Button
            appearance="ghost"
            size="large"
            startIcon={X}
            aria-label={`Close the cart and go back to ${store.name}`}
            render={<RouterLink to={storePath} />}
          />
          <DeliveryControl store={store} />
          <Button
            appearance="ghost"
            size="large"
            startIcon={UserPlus}
            aria-label="Start a group order"
            render={<RouterLink to="/soon/group-order" />}
          />
        </div>

        {count === 0 ? (
          <Message
            icon={ShoppingBasket}
            title="Your cart is empty"
            body="Add something from a store nearby and it will show up here."
          >
            <Button size="large" render={<RouterLink to="/home" />}>
              Browse stores
            </Button>
          </Message>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <div>
                <Heading level={1} size="xl" weight="bold">
                  <span className="sr-only">Cart from </span>
                  {store.name}
                </Heading>
                <Text size="sm" color="subtle">
                  {countLabel(count)} ·{' '}
                  {store.pickup && collects(order, store)
                    ? `Ready in ${store.pickup.ready} min`
                    : `Arrives in ${store.minutes}–${store.minutes + 10} min`}
                </Text>
              </div>
              <Button
                appearance="secondary"
                startIcon={ChevronRight}
                aria-label={`Go to ${store.name}`}
                render={<RouterLink to={storePath} />}
              />
            </div>

            <ul aria-label="Items" className="flex flex-col">
              {lines.map((line, index) => (
                <Line key={line.id} line={line} index={index} />
              ))}
            </ul>

            <Button
              appearance="secondary"
              startIcon={Plus}
              className="self-end"
              render={<RouterLink to={storePath} />}
            >
              Add more items
            </Button>

            {store.hasMenu ? (
              <section className="flex flex-col gap-5">
                <Heading level={2} size="lg" weight="bold">
                  Complement your cart
                </Heading>
                <Scroller label="Complement your cart">
                  {suggested.map((item) => (
                    <ItemTile key={item.id} item={item} />
                  ))}
                </Scroller>
              </section>
            ) : null}

            {/* Nobody needs a fork for a bag of celery. */}
            {store.id === GREEN_BASKET ? null : (
              <Switch
                label="Include utensils and napkins"
                checked={utensils}
                onCheckedChange={setUtensils}
              />
            )}

            {deliveryFee > 0 ? (
              <Banner
                type="info"
                title={`Add ${money((order.pass ? PASS_MINIMUM : FREE_DELIVERY_AT) - subtotal)} more for a $0 delivery fee`}
              />
            ) : null}

            <PromoCode />
          </>
        )}
      </main>

      {count > 0 ? (
        <Footer className="flex-col">
          <div className="flex justify-between text-lg font-semibold">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          <Button size="large" render={<RouterLink to="/checkout" />}>
            Continue
          </Button>
        </Footer>
      ) : null}
    </>
  )
}

function Line({ line, index }: { line: CartLine; index: number }) {
  const { setQuantity, add } = useOrder()
  const toast = useToast()
  const item = itemById(line.itemId)!

  const change = (quantity: number | null) => {
    if (quantity === null) return
    setQuantity(line.id, quantity)
    if (quantity === 0) {
      toast.add({
        title: 'Removed from cart',
        description: item.name,
        action: { label: 'Undo', onClick: () => add(line, index) },
      })
    }
  }

  return (
    <li className="flex items-center gap-3 border-t border-surface-border py-4 first:border-t-0 first:pt-0 last:pb-0">
      <Photo src={item.photo} className="size-16 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col">
        <Text weight="bold">{item.name}</Text>
        <Text size="sm" color="subtle">
          {lineSummary(line)}
        </Text>
        <Text size="sm">{money(linePrice(line))}</Text>
      </div>
      <NumberInput
        aria-label={`Quantity of ${item.name}`}
        min={0}
        max={20}
        value={line.quantity}
        onValueChange={change}
        className="w-26 shrink-0"
      />
    </li>
  )
}

/** Checked when you press Enter or leave the field. The demo has no code that works. */
function PromoCode() {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string>()
  const check = () => {
    const entered = code.trim().toUpperCase()
    if (!entered) setError(undefined)
    else if (entered === 'PLATES10') setError('That code expired on Oct 31')
    else setError('We don’t recognize that code')
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        check()
      }}
    >
      <Field label="Promo code" invalid={error !== undefined} error={error}>
        <Input
          value={code}
          autoCapitalize="characters"
          autoComplete="off"
          onValueChange={(next) => {
            setCode(next)
            setError(undefined)
          }}
          onBlur={check}
        />
      </Field>
    </form>
  )
}
