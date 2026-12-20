import type { LucideIcon } from 'lucide-react'
import type { TranslationKey } from '../../../i18n/translate'

// A new accessibility category is added to this union and to the categories data file.
export type CategoryId = 'visual' | 'hearing' | 'dyslexia'

export type CategoryStatus = 'available' | 'coming-soon'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type GameStatus = 'available' | 'coming-soon'

export type ThumbnailTone = 'primary' | 'secondary'

export interface Category {
  id: CategoryId
  icon: LucideIcon
  titleKey: TranslationKey
  descriptionKey: TranslationKey
  status: CategoryStatus
}

// Games hold structured data only. All text lives in the locale files and is referenced by key.
// The thumbnail is an icon for now; it can become an image path without changing the components that use it.
export interface Game {
  id: string
  categoryId: CategoryId
  titleKey: TranslationKey
  summaryKey: TranslationKey
  // How to play. Shown above the game screen when the game is playable.
  instructionsKey?: TranslationKey
  thumbnailIcon: LucideIcon
  thumbnailTone: ThumbnailTone
  difficulty: Difficulty
  status: GameStatus
}
