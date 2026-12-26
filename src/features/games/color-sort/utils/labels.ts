import type { TranslationKey } from '../../../../i18n/translate'
import type { FruitColor } from '../logic/sort'

export const COLOR_KEYS: Readonly<Record<FruitColor, TranslationKey>> = {
  red: 'games.color.red',
  blue: 'games.color.blue',
  yellow: 'games.color.yellow',
}

export const FRUIT_KEYS: Readonly<Record<FruitColor, TranslationKey>> = {
  red: 'colorSort.fruit.red',
  blue: 'colorSort.fruit.blue',
  yellow: 'colorSort.fruit.yellow',
}
