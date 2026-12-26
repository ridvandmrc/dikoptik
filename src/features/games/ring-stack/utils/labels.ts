import type { TranslationKey } from '../../../../i18n/translate'
import type { RingColor } from '../logic/colors'

export const COLOR_KEYS: Readonly<Record<RingColor, TranslationKey>> = {
  red: 'games.color.red',
  blue: 'games.color.blue',
  yellow: 'games.color.yellow',
}
