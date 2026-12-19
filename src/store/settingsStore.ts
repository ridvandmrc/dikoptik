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
import { getDefaultSettings } from '../utils/environment'
import { isOneOf, isRecord } from '../utils/guards'

interface SettingsState extends Settings {
  update: (patch: Partial<Settings>) => void
  reset: () => void
}

const MIN_VOLUME = 0
const MAX_VOLUME = 100

function isVolume(value: unknown): value is number {
  return typeof value === 'number' && value >= MIN_VOLUME && value <= MAX_VOLUME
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
  if (typeof persisted.spokenGuidance === 'boolean') clean.spokenGuidance = persisted.spokenGuidance
  if (typeof persisted.soundEffects === 'boolean') clean.soundEffects = persisted.soundEffects
  if (isVolume(persisted.masterVolume)) clean.masterVolume = persisted.masterVolume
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
