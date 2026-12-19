import {
  AUTO_ADJUST_INTERVALS,
  BAR_WIDTHS,
  EYE_SIDES,
  LEVELS,
  type AutoAdjustInterval,
  type BarWidth,
  type EyeSide,
  type Level,
  type LensColor,
  type FilterPair,
} from '../types/glasses'

// Slider and radio inputs give back plain numbers or strings. These helpers turn them into the exact
// union types without type assertions: the first option that is at least the value, or the last option.
function snapUp<Option extends number>(options: readonly Option[], value: number): Option {
  return options.find((option) => option >= value) ?? options[options.length - 1]
}

export const toLevel = (value: number): Level => snapUp(LEVELS, value)
export const toBarWidth = (value: number): BarWidth => snapUp(BAR_WIDTHS, value)
export const toInterval = (value: number): AutoAdjustInterval => snapUp(AUTO_ADJUST_INTERVALS, value)

export function otherEye(side: EyeSide): EyeSide {
  return EYE_SIDES.find((eye) => eye !== side) ?? side
}

// The color each eye sees: the red lens covers one eye and the other lens color covers the second.
export function getEyeColors(pair: FilterPair, redLens: EyeSide): Record<EyeSide, LensColor> {
  const other: LensColor = pair === 'red-blue' ? 'blue' : 'green'
  return redLens === 'left' ? { left: 'red', right: other } : { left: other, right: 'red' }
}
