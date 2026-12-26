import type { ReadingBarsSettings } from './glasses'

export const LANGUAGES = ['en', 'tr'] as const
export const THEMES = ['light', 'dark', 'red-green'] as const
export const FONT_SIZES = ['default', 'large', 'larger', 'largest'] as const
export const LINE_SPACINGS = ['normal', 'relaxed', 'loose'] as const
export const FONT_FAMILIES = ['system', 'readable', 'serif'] as const

export type Language = (typeof LANGUAGES)[number]
export type ThemeMode = (typeof THEMES)[number]
export type FontSize = (typeof FONT_SIZES)[number]
export type LineSpacing = (typeof LINE_SPACINGS)[number]
export type FontFamily = (typeof FONT_FAMILIES)[number]

export interface Settings {
  language: Language
  theme: ThemeMode
  highContrast: boolean
  fontSize: FontSize
  lineSpacing: LineSpacing
  fontFamily: FontFamily
  reduceMotion: boolean
  readingBars: ReadingBarsSettings
}
