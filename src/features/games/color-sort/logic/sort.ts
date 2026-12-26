import { createRandom, shuffle } from '../../../../utils/random'

export const FRUIT_COLORS = ['red', 'blue', 'yellow'] as const
export type FruitColor = (typeof FRUIT_COLORS)[number]

// Fruits of each color, by level.
const PER_COLOR = [5, 7, 9] as const
export const LEVEL_COUNT = PER_COLOR.length

export const BOARD_WIDTH = 400
export const BOARD_HEIGHT = 450
export const BASKET_X = 345
export const BASKET_HEIGHT = BOARD_HEIGHT / FRUIT_COLORS.length
// A fruit released to the right of this line goes into the basket beside it.
const BASKET_LINE = 280
const PILE = { x: 45, y: 55, width: 185, height: 340 }

export interface Fruit {
  id: number
  color: FruitColor
  x: number
  y: number
  tilt: number
}

export interface SortState {
  seed: number
  level: number
  // Fruits still in the pile, the one on top last.
  pile: readonly Fruit[]
  sorted: readonly FruitColor[]
  mistakes: number
}

// The fruits overlap on purpose: telling them apart is the exercise.
export function createSort(seed: number, level: number): SortState {
  const random = createRandom(seed + level)
  const count = PER_COLOR[level] * FRUIT_COLORS.length
  const colors = shuffle(
    Array.from({ length: count }, (_, index) => FRUIT_COLORS[index % FRUIT_COLORS.length]),
    random,
  )
  const pile = colors.map((color, id) => ({
    id,
    color,
    x: PILE.x + random() * PILE.width,
    y: PILE.y + random() * PILE.height,
    tilt: Math.round(random() * 60 - 30),
  }))
  return { seed, level, pile, sorted: [], mistakes: 0 }
}

export function getBasketAt(point: { x: number; y: number }): FruitColor | null {
  if (point.x < BASKET_LINE) return null
  return FRUIT_COLORS[Math.floor(point.y / BASKET_HEIGHT)] ?? null
}

export function sortFruit(state: SortState, id: number, basket: FruitColor): SortState {
  const fruit = state.pile.find((candidate) => candidate.id === id)
  if (!fruit) return state
  if (fruit.color !== basket) return { ...state, mistakes: state.mistakes + 1 }
  return { ...state, pile: state.pile.filter((other) => other.id !== id), sorted: [...state.sorted, basket] }
}
