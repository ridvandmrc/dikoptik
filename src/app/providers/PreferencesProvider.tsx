import { useEffect, type ReactNode } from 'react'
import { Announcer } from '../../components/accessibility/Announcer'
import { ReadingBars } from '../../components/accessibility/ReadingBars'
import { useSettingsStore } from '../../store/settingsStore'
import { applyPreferences } from '../../utils/applyPreferences'

interface PreferencesProviderProps {
  children: ReactNode
}

export function PreferencesProvider({ children }: PreferencesProviderProps) {
  const language = useSettingsStore((state) => state.language)
  const theme = useSettingsStore((state) => state.theme)
  const highContrast = useSettingsStore((state) => state.highContrast)
  const fontSize = useSettingsStore((state) => state.fontSize)
  const lineSpacing = useSettingsStore((state) => state.lineSpacing)
  const fontFamily = useSettingsStore((state) => state.fontFamily)
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)

  useEffect(() => {
    applyPreferences(useSettingsStore.getState())
  }, [language, theme, highContrast, fontSize, lineSpacing, fontFamily, reduceMotion])

  return (
    <>
      {children}
      <ReadingBars />
      <Announcer />
    </>
  )
}
