/** Money is whole cents everywhere, so a total never drifts by a rounding. */
export type Cents = number

export interface Store {
  id: string
  name: string
  photo: string
  rating: number
  /** As the file writes it: "1,200+". */
  reviews: string
  /** What it serves, for the line under its name on the Store screen. */
  tags: string[]
  /** More of it, which only Search has the room to say. */
  alsoServes?: string[]
  miles: number
  minutes: number
  deliveryFee: Cents
  /**
   * For a store that hands orders over the counter: minutes on foot, minutes to
   * make, and the middle of its pin on Pickup's map.
   */
  pickup?: { walk: number; ready: number; at: [x: number, y: number] }
  /** Which of Home's categories it is in. */
  categories?: string[]
  /** What most of it costs: under $10, or $10 to $15. */
  price: 'low' | 'mid'
  /** The label on its photo in All stores. */
  badge?: string
  /** Amber for one that is running out of time. */
  badgeColor?: 'amber'
  offer?: string
  /** Has a menu like Protein Plates'. Green Basket Market has aisles; the others say they have neither. */
  hasMenu?: boolean
}

export interface Nutrition {
  calories: number
  protein: number
  carbs: number
}

export interface Option extends Partial<Nutrition> {
  id: string
  label: string
  /** Under the label. Added to by the price, when there is one. */
  detail: string
  price?: Cents
}

export interface OptionGroup {
  id: string
  label: string
  /** One answer is a radio list and required; more is checkboxes and optional. */
  max: number
  options: Option[]
  /** What the item comes with. */
  defaults: string[]
}

export type MenuSection = 'plates' | 'bowls' | 'sides' | 'drinks'

export type Aisle = 'produce' | 'dairy' | 'bakery' | 'pantry' | 'frozen'

export interface MenuItem {
  id: string
  name: string
  photo: string
  price: Cents
  /** Absent on what has no page of its own: everything but Protein Plates' menu. */
  section?: MenuSection
  /** Whose it is. Absent on Protein Plates' own menu. */
  storeId?: string
  featured?: boolean
  /** Where Green Basket Market keeps it. */
  aisle?: Aisle
  /** What the price buys, for groceries: "each", "/ bunch". */
  unit?: string
  sale?: boolean
  /** Only ever a shopper's pick for something else, so no aisle shows it. */
  unlisted?: boolean
  description: string
  /** Share of thumbs up, and how many voted. */
  liked?: { percent: number; votes: number }
  /** The whole dish as it comes, with its default options. */
  nutrition?: Nutrition
  groups?: OptionGroup[]
  /** Whether the Portion slider shows. */
  portions?: boolean
}
