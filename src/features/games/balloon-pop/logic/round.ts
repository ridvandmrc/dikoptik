import type { BalloonSpec } from './types'
import { createRandom, shuffle } from '../../../../utils/random'

// The play area is filled with many small balloons, so the player sees everything at once.
const TARGET_COUNT = 16
const DISTRACTOR_COUNT = 56
const NUMBER_CEILING = 30

export function getLayoutSeed(round: number): number {
  return round + 1
}

// Target balloons come first in ascending order, so keyboard and screen reader users meet them in play order.
export function createBalloons(round: number): BalloonSpec[] {
  const random = createRandom(getLayoutSeed(round))
  const numbers = Array.from({ length: NUMBER_CEILING }, (_, index) => index + 1)
  const values = shuffle(numbers, random)
    .slice(0, TARGET_COUNT)
    .sort((first, second) => first - second)

  const targets = values.map<BalloonSpec>((value) => ({ id: `target-${value}`, kind: 'target', value, variant: 0 }))
  const distractors = Array.from({ length: DISTRACTOR_COUNT }, (_, index) => ({
    id: `distractor-${index + 1}`,
    kind: 'distractor' as const,
    value: null,
    variant: index,
  }))
  return [...targets, ...distractors]
}
