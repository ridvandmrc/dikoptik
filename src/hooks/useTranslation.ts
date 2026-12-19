import { useMemo } from 'react'
import { LOCALES } from '../i18n/locales'
import { translate, type TranslationKey, type TranslationParams } from '../i18n/translate'
import { useSettingsStore } from '../store/settingsStore'
import { formatDate, formatDaysAgo, formatNumber } from '../utils/format'

export function useTranslation() {
  const language = useSettingsStore((state) => state.language)

  return useMemo(() => {
    const { intlLocale } = LOCALES[language]
    return {
      language,
      intlLocale,
      t: (key: TranslationKey, params?: TranslationParams) => translate(language, key, params),
      formatDate: (isoDate: string) => formatDate(intlLocale, isoDate),
      formatNumber: (value: number) => formatNumber(intlLocale, value),
      formatDaysAgo: (daysAgo: number) => formatDaysAgo(intlLocale, daysAgo),
    }
  }, [language])
}
