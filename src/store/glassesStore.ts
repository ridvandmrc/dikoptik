import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { persistStorage, STORAGE_KEYS } from '../services/storage'
import {
  AUTO_ADJUST_INTERVALS,
  BAR_WIDTHS,
  DEFAULT_GLASSES_SETTINGS,
  EYE_SIDES,
  FILTER_PAIRS,
  LEVELS,
  type AutoAdjustSettings,
  type EyeSettings,
  type EyeSide,
  type GlassesSettings,
  type Level,
  type ReadingBarsSettings,
} from '../types/glasses'
import { isOneOf, isOneOfNumbers, isRecord } from '../utils/guards'
import { otherEye, toLevel } from '../utils/levels'

interface GlassesState extends GlassesSettings {
  update: (patch: Partial<GlassesSettings>) => void
  setEye: (side: EyeSide, patch: Partial<EyeSettings>) => void
  setBars: (patch: Partial<ReadingBarsSettings>) => void
  setAutoAdjust: (patch: Partial<AutoAdjustSettings>) => void
  // Raises the stronger eye's contrast by one step. Returns the new level, or null when the eyes are already balanced.
  raiseStrongerEyeContrast: () => Level | null
  reset: () => void
}

const defaults = DEFAULT_GLASSES_SETTINGS

function sanitizeEye(value: unknown, fallback: EyeSettings): EyeSettings {
  if (!isRecord(value)) return fallback
  return {
    brightness: isOneOfNumbers(LEVELS, value.brightness) ? value.brightness : fallback.brightness,
    contrast: isOneOfNumbers(LEVELS, value.contrast) ? value.contrast : fallback.contrast,
  }
}

function sanitizeBars(value: unknown, fallback: ReadingBarsSettings): ReadingBarsSettings {
  if (!isRecord(value)) return fallback
  return {
    enabled: typeof value.enabled === 'boolean' ? value.enabled : fallback.enabled,
    width: isOneOfNumbers(BAR_WIDTHS, value.width) ? value.width : fallback.width,
    opacity: isOneOfNumbers(LEVELS, value.opacity) ? value.opacity : fallback.opacity,
  }
}

function sanitizeAutoAdjust(value: unknown, fallback: AutoAdjustSettings): AutoAdjustSettings {
  if (!isRecord(value)) return fallback
  return {
    enabled: typeof value.enabled === 'boolean' ? value.enabled : fallback.enabled,
    strongerEye: isOneOf(EYE_SIDES, value.strongerEye) ? value.strongerEye : fallback.strongerEye,
    intervalMinutes: isOneOfNumbers(AUTO_ADJUST_INTERVALS, value.intervalMinutes)
      ? value.intervalMinutes
      : fallback.intervalMinutes,
  }
}

// Persisted settings are untrusted input: every field falls back to its default when it is not valid.
export function sanitizeGlasses(persisted: unknown): GlassesSettings {
  if (!isRecord(persisted)) return defaults
  const eyes = isRecord(persisted.eyes) ? persisted.eyes : {}
  return {
    filterPair: isOneOf(FILTER_PAIRS, persisted.filterPair) ? persisted.filterPair : defaults.filterPair,
    redLens: isOneOf(EYE_SIDES, persisted.redLens) ? persisted.redLens : defaults.redLens,
    calibrated: typeof persisted.calibrated === 'boolean' ? persisted.calibrated : defaults.calibrated,
    eyes: {
      left: sanitizeEye(eyes.left, defaults.eyes.left),
      right: sanitizeEye(eyes.right, defaults.eyes.right),
    },
    bars: sanitizeBars(persisted.bars, defaults.bars),
    autoAdjust: sanitizeAutoAdjust(persisted.autoAdjust, defaults.autoAdjust),
  }
}

export const useGlassesStore = create<GlassesState>()(
  persist(
    (set, get) => ({
      ...defaults,
      update: (patch) => set(patch),
      setEye: (side, patch) => set((state) => ({ eyes: { ...state.eyes, [side]: { ...state.eyes[side], ...patch } } })),
      setBars: (patch) => set((state) => ({ bars: { ...state.bars, ...patch } })),
      setAutoAdjust: (patch) => set((state) => ({ autoAdjust: { ...state.autoAdjust, ...patch } })),
      raiseStrongerEyeContrast: () => {
        const { eyes, autoAdjust } = get()
        const stronger = autoAdjust.strongerEye
        const current = eyes[stronger].contrast
        if (current >= eyes[otherEye(stronger)].contrast) return null
        const next = toLevel(current + 1)
        set({ eyes: { ...eyes, [stronger]: { ...eyes[stronger], contrast: next } } })
        return next
      },
      reset: () => set(defaults),
    }),
    {
      name: STORAGE_KEYS.glasses,
      storage: createJSONStorage(() => persistStorage),
      partialize: ({
        update: _update,
        setEye: _setEye,
        setBars: _setBars,
        setAutoAdjust: _setAutoAdjust,
        raiseStrongerEyeContrast: _raise,
        reset: _reset,
        ...settings
      }) => settings,
      merge: (persisted, current) => ({ ...current, ...sanitizeGlasses(persisted) }),
    },
  ),
)
