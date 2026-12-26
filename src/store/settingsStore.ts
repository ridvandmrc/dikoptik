import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { persistStorage, STORAGE_KEYS } from '../services/storage'
import {
  FONT_FAMILIES,
  FONT_SIZES,
  LANGUAGES,
  LINE_SPACINGS,
  THEMES,
  type Settings,
} from '../types/settings'
import { BAR_WIDTHS, LEVELS, type ReadingBarsSettings } from '../types/glasses'
import { getDefaultSettings } from '../utils/environment'
import { isOneOf, isOneOfNumbers, isRecord } from '../utils/guards'

interface SettingsState extends Settings {
  update: (patch: Partial<Settings>) => void
  reset: () => void
}

function sanitizeReadingBars(value: unknown, fallback: ReadingBarsSettings): ReadingBarsSettings {
  if (!isRecord(value)) return fallback
  return {
    enabled: typeof value.enabled === 'boolean' ? value.enabled : fallback.enabled,
    width: isOneOfNumbers(BAR_WIDTHS, value.width) ? value.width : fallback.width,
    opacity: isOneOfNumbers(LEVELS, value.opacity) ? value.opacity : fallback.opacity,
  }
}

// Persisted settings are untrusted input: keep only values that are valid.
export function sanitizeSettings(persisted: unknown): Partial<Settings> {
  if (!isRecord(persisted)) return {}
  const clean: Partial<Settings> = {}
  if (isOneOf(LANGUAGES, persisted.language)) clean.language = persisted.language
  if (isOneOf(THEMES, persisted.theme)) clean.theme = persisted.theme
  if (isOneOf(FONT_SIZES, persisted.fontSize)) clean.fontSize = persisted.fontSize
  if (isOneOf(LINE_SPACINGS, persisted.lineSpacing)) clean.lineSpacing = persisted.lineSpacing
  if (isOneOf(FONT_FAMILIES, persisted.fontFamily)) clean.fontFamily = persisted.fontFamily
  if (typeof persisted.highContrast === 'boolean') clean.highContrast = persisted.highContrast
  if (typeof persisted.reduceMotion === 'boolean') clean.reduceMotion = persisted.reduceMotion
  if (isRecord(persisted.readingBars)) {
    clean.readingBars = sanitizeReadingBars(persisted.readingBars, getDefaultSettings().readingBars)
  }
  return clean
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...getDefaultSettings(),
      update: (patch) => set(patch),
      reset: () => set(getDefaultSettings()),
    }),
    {
      name: STORAGE_KEYS.settings,
      storage: createJSONStorage(() => persistStorage),
      partialize: ({ update: _update, reset: _reset, ...settings }) => settings,
      merge: (persisted, current) => ({ ...current, ...sanitizeSettings(persisted) }),
    },
  ),
)
