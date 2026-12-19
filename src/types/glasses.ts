export const FILTER_PAIRS = ['red-blue', 'red-green'] as const
export const EYE_SIDES = ['left', 'right'] as const
export const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const
export const BAR_WIDTHS = [1, 2, 3, 4, 5] as const
// Minutes of play between automatic contrast steps.
export const AUTO_ADJUST_INTERVALS = [1, 2, 5, 10] as const

export type FilterPair = (typeof FILTER_PAIRS)[number]
export type EyeSide = (typeof EYE_SIDES)[number]
// Intensity level from 1 (weakest) to 10 (full). Levels map to design tokens, so no raw numbers reach the styles.
export type Level = (typeof LEVELS)[number]
export type BarWidth = (typeof BAR_WIDTHS)[number]
export type AutoAdjustInterval = (typeof AUTO_ADJUST_INTERVALS)[number]
export type LensColor = 'red' | 'blue' | 'green'

export const MAX_LEVEL: Level = 10

export interface EyeSettings {
  brightness: Level
  contrast: Level
}

export interface ReadingBarsSettings {
  enabled: boolean
  width: BarWidth
  opacity: Level
}

export interface AutoAdjustSettings {
  enabled: boolean
  // The eye with the better vision. Its contrast is raised step by step toward the other eye's contrast.
  strongerEye: EyeSide
  intervalMinutes: AutoAdjustInterval
}

export interface GlassesSettings {
  // The two lens colors of the player's glasses. One lens is always red.
  filterPair: FilterPair
  // The eye that wears the red lens. Players who wear the glasses the other way around pick the other eye.
  redLens: EyeSide
  calibrated: boolean
  eyes: Record<EyeSide, EyeSettings>
  bars: ReadingBarsSettings
  autoAdjust: AutoAdjustSettings
}

export const DEFAULT_GLASSES_SETTINGS: GlassesSettings = {
  filterPair: 'red-blue',
  redLens: 'left',
  calibrated: false,
  eyes: {
    left: { brightness: MAX_LEVEL, contrast: MAX_LEVEL },
    right: { brightness: MAX_LEVEL, contrast: MAX_LEVEL },
  },
  bars: { enabled: true, width: 3, opacity: 4 },
  autoAdjust: { enabled: false, strongerEye: 'right', intervalMinutes: 5 },
}
