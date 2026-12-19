import { useEffect } from 'react'
import { useTranslation } from '../../../hooks/useTranslation'
import { useAnnouncerStore } from '../../../store/announcerStore'
import { useGlassesStore } from '../../../store/glassesStore'
import { MAX_LEVEL } from '../../../types/glasses'

const MS_PER_MINUTE = 60_000

// While a game screen is open, raises the stronger eye's contrast one step every few minutes
// (when the player turned this on) and tells screen reader users about each step.
export function useAutoAdjust(): void {
  const { t } = useTranslation()
  const { enabled, intervalMinutes } = useGlassesStore((state) => state.autoAdjust)
  const raiseContrast = useGlassesStore((state) => state.raiseStrongerEyeContrast)
  const announce = useAnnouncerStore((state) => state.announce)

  useEffect(() => {
    if (!enabled) return undefined
    const timer = window.setInterval(() => {
      const level = raiseContrast()
      if (level !== null) announce(t('glasses.auto.stepped', { level, max: MAX_LEVEL }))
    }, intervalMinutes * MS_PER_MINUTE)
    return () => window.clearInterval(timer)
  }, [enabled, intervalMinutes, raiseContrast, announce, t])
}
