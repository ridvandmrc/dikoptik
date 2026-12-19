import type { Language } from '../types/settings'

export interface LocaleInfo {
  // Languages are shown in their own name so they can always be recognised.
  nativeName: string
  intlLocale: string
  dir: 'ltr' | 'rtl'
}

// Adding a language: add its code to LANGUAGES, a locale JSON file, and one entry here and in translate.ts.
export const LOCALES: Record<Language, LocaleInfo> = {
  en: { nativeName: 'English', intlLocale: 'en-US', dir: 'ltr' },
  tr: { nativeName: 'Türkçe', intlLocale: 'tr-TR', dir: 'ltr' },
}
