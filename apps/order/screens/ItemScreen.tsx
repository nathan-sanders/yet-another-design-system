import { X } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import {
  Link as RouterLink,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router'

import {
  Badge,
  Banner,
  Button,
  Checkbox,
  Field,
  Heading,
  NumberInput,
  Radio,
  Slider,
  Text,
  TextArea,
} from 'yet-another-design-system'

import { Facts } from '../components/Facts'
import { Footer } from '../components/Footer'
import { Liked } from '../components/ItemCard'
import { Photo } from '../components/Photo'
import { itemById } from '../data/menu'
import { OPENS_AT } from '../data/schedule'
import { PROTEIN_PLATES } from '../data/stores'
import type { MenuItem, Option, OptionGroup } from '../data/types'
import { useTitle } from '../shell/hooks'
import { useOrder } from '../state/context'
import { defaultChoices, money, nutritionOf, PORTION, unitPrice } from '../state/pricing'
import { useAddToCart } from '../state/useAddToCart'
import { NotFound } from './NotFound'

const storePath = `/store/${PROTEIN_PLATES.id}`

/** Item (`40006473:2002`). */
export function ItemScreen() {
  const item = itemById(useParams().itemId)
  // What only a past order holds has no page of its own.
  return item?.section ? <ItemPage key={item.id} item={item} /> : <NotFound />
}

function ItemPage({ item }: { item: MenuItem }) {
  useTitle(item.name)
  const navigate = useNavigate()
  const { key } = useLocation()
  const addToCart = useAddToCart()
  const [choices, setChoices] = useState(() => defaultChoices(item))
  const [portion, setPortion] = useState(PORTION.regular)
  const [instructions, setInstructions] = useState('')
  const [quantity, setQuantity] = useState(1)
  const nutrition = nutritionOf(item, choices, portion)

  // Item / Sold out (`40006608:3706`). Remembered, so the menu says so too.
  const { soldOut, sellOut } = useOrder()
  const out = soldOut.includes(item.id)
  const nowOut = useSearchParams()[0].has('soldout')
  useEffect(() => {
    if (nowOut && !out) sellOut(item.id)
  }, [nowOut, out, sellOut, item.id])

  const submit = () => {
    const line = {
      quantity,
      choices,
      portion: item.portions ? portion : undefined,
      instructions: instructions.trim() || undefined,
    }
    addToCart(item, line, () => {
      // Back where they were in the menu or the cart; a link straight here has no "back".
      if (key === 'default') navigate(storePath, { replace: true })
      else navigate(-1)
    })
  }

  return (
    <>
      <main className="flex flex-col">
        <div className="relative">
          <Photo src={item.photo} className="h-58 rounded-none" />
          <Button
            appearance="overlay"
            size="large"
            startIcon={X}
            aria-label={`Back to ${PROTEIN_PLATES.name}`}
            render={<RouterLink to={storePath} />}
            className="absolute top-4 left-4"
          />
        </div>
        <div className="flex flex-col gap-6 px-4 pt-4 pb-6">
          <div className="flex flex-col">
            {out ? (
              <Badge color="red" className="mb-1 self-start">
                Sold out
              </Badge>
            ) : null}
            <Heading level={1} size="2xl" weight="bold">
              {item.name}
            </Heading>
            <Text className="flex items-center gap-1.5">
              {[money(item.price), nutrition && `${nutrition.calories} cal`]
                .filter(Boolean)
                .join(' · ')}
              {item.liked ? <Liked liked={item.liked} /> : null}
            </Text>
            <Text color="subtle">{item.description}</Text>
          </div>

          {out ? (
            <Banner type="warning" title="Sold out for today">
              {PROTEIN_PLATES.name} restocks this at {OPENS_AT} tomorrow.
            </Banner>
          ) : null}

          {item.groups?.map((group) => (
            <Choices
              key={group.id}
              group={group}
              picked={choices[group.id]!}
              onChange={(picked) => setChoices((now) => ({ ...now, [group.id]: picked }))}
            />
          ))}

          {item.portions ? (
            <Slider
              label="Portion"
              description={`Regular is ${PORTION.regular} oz`}
              min={PORTION.min}
              max={PORTION.max}
              minLabel={`${PORTION.min} oz`}
              maxLabel={`${PORTION.max} oz`}
              numberInput={false}
              value={portion}
              onValueChange={(next) => setPortion(Array.isArray(next) ? next[0]! : next)}
            />
          ) : null}

          <Field
            label="Special instructions"
            description="The store will do its best to follow these."
          >
            <TextArea
              rows={3}
              placeholder="Allergies, sauce on the side…"
              value={instructions}
              onValueChange={setInstructions}
            />
          </Field>

          {nutrition ? (
            <Facts
              large
              facts={[
                { label: 'Protein', value: `${nutrition.protein}g` },
                { label: 'Calories', value: `${nutrition.calories}` },
                { label: 'Carbs', value: `${nutrition.carbs}g` },
              ]}
            />
          ) : null}
        </div>
      </main>

      <Footer>
        <NumberInput
          size="large"
          aria-label="Quantity"
          min={1}
          max={20}
          value={quantity}
          disabled={out}
          onValueChange={(next) => setQuantity(next ?? 1)}
          className="w-30 shrink-0"
        />
        <Button size="large" className="flex-1" disabled={out} onClick={submit}>
          {out ? 'Sold out' : `Add to cart · ${money(unitPrice(item, choices) * quantity)}`}
        </Button>
      </Footer>
    </>
  )
}

/** "38g protein · included", "34g protein · +$3.00", "Included", "+$1.50". */
function detailOf(option: Option) {
  if (option.detail.endsWith('cal')) return option.detail
  const price = option.price ? `+${money(option.price)}` : option.detail ? 'included' : 'Included'
  return [option.detail, price].filter(Boolean).join(' · ')
}

function Choices({
  group,
  picked,
  onChange,
}: {
  group: OptionGroup
  picked: string[]
  onChange: (picked: string[]) => void
}) {
  const id = useId()
  const single = group.max === 1
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div>
          <Heading level={2} size="lg" weight="bold" id={id}>
            {group.label}
          </Heading>
          <Text size="sm" color="subtle">
            {single ? 'Select 1' : `Select up to ${group.max}`}
          </Text>
        </div>
        <Badge>{single ? 'Required' : 'Optional'}</Badge>
      </div>
      {single ? (
        <Radio.Group
          aria-labelledby={id}
          value={picked[0]}
          onValueChange={(next) => onChange([next])}
        >
          {group.options.map((o) => (
            <Radio key={o.id} value={o.id} label={o.label} description={detailOf(o)} inContainer />
          ))}
        </Radio.Group>
      ) : (
        <Checkbox.Group aria-labelledby={id} value={picked} onValueChange={onChange}>
          {group.options.map((o) => (
            <Checkbox
              key={o.id}
              name={o.id}
              value={o.id}
              label={o.label}
              description={detailOf(o)}
              inContainer
              // At the limit, the rest wait until one is let go.
              disabled={picked.length >= group.max && !picked.includes(o.id)}
            />
          ))}
        </Checkbox.Group>
      )}
    </section>
  )
}
