import { createRandom, shuffle } from '../../../../utils/random'

export const HUNT_COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'cyan'] as const
export type HuntColor = (typeof HUNT_COLORS)[number]

export const HUNT_ROUNDS = 10
const CELL_COUNT = 30
// Traps: other objects in the wanted color, and the wanted object in other colors. Both have to match.
const SAME_COLOR_COUNT = 5
const SAME_SHAPE_COUNT = 3
const TILT_COUNT = 3

export interface HuntCell {
  objectIndex: number
  color: HuntColor
  tilt: number
}

export interface HuntRound {
  cells: readonly HuntCell[]
  targetIndex: number
  targetColor: HuntColor
}

// Every round of one game asks for a different object, in a color picked at random.
export function createHuntRound(options: { seed: number; round: number; objectCount: number }): HuntRound {
  const { seed, round, objectCount } = options
  const indexes = Array.from({ length: objectCount }, (_, index) => index)
  const targetIndex = shuffle(indexes, createRandom(seed))[round]
  const random = createRandom(seed + round + 1)
  const pickColor = (colors: readonly HuntColor[]) => colors[Math.floor(random() * colors.length)]
  const targetColor = pickColor(HUNT_COLORS)
  const otherColors = HUNT_COLORS.filter((color) => color !== targetColor)
  const others = shuffle(
    indexes.filter((index) => index !== targetIndex),
    random,
  ).slice(0, CELL_COUNT - 1 - SAME_SHAPE_COUNT)

  const picks: { objectIndex: number; color: HuntColor }[] = [
    { objectIndex: targetIndex, color: targetColor },
    ...Array.from({ length: SAME_SHAPE_COUNT }, () => ({ objectIndex: targetIndex, color: pickColor(otherColors) })),
    ...others.map((objectIndex, position) => ({
      objectIndex,
      color: position < SAME_COLOR_COUNT ? targetColor : pickColor(otherColors),
    })),
  ]
  const cells = shuffle(picks, random).map((pick) => ({ ...pick, tilt: Math.floor(random() * TILT_COUNT) }))
  return { cells, targetIndex, targetColor }
}
