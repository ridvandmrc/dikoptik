import type { TranslationKey } from '../../../i18n/translate'
import type { EyeSide, FilterPair, LensColor } from '../../../types/glasses'

export const EYE_LABEL_KEYS: Record<EyeSide, TranslationKey> = {
  left: 'glasses.eye.left',
  right: 'glasses.eye.right',
}

export const COLOR_LABEL_KEYS: Record<LensColor, TranslationKey> = {
  red: 'glasses.color.red',
  blue: 'glasses.color.blue',
  green: 'glasses.color.green',
}

export const PAIR_LABEL_KEYS: Record<FilterPair, TranslationKey> = {
  'red-blue': 'glasses.pair.redBlue',
  'red-green': 'glasses.pair.redGreen',
}

// The left-eye shape is always a circle and the right-eye shape a square, so the eyes never differ by color alone.
export type StimulusShape = 'circle' | 'square'

export const EYE_SHAPES: Record<EyeSide, StimulusShape> = {
  left: 'circle',
  right: 'square',
}

export const SHAPE_LABEL_KEYS: Record<StimulusShape, TranslationKey> = {
  circle: 'glasses.shape.circle',
  square: 'glasses.shape.square',
}
