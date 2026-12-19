import type { Language } from '../types/settings'
import en from './locales/en.json'
import tr from './locales/tr.json'
import { LOCALES } from './locales'

type Dictionary = Record<keyof typeof en, string>
type PluralSuffix = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other'
type StripPlural<Key> = Key extends `${infer Base}.${PluralSuffix}` ? Base : Key

export type TranslationKey = StripPlural<keyof typeof en>
export type TranslationParams = Record<string, string | number>

// The Dictionary type makes the compiler reject a locale that is missing any key.
const dictionaries: Record<Language, Dictionary> = { en, tr }

function lookup(language: Language, key: string): string | undefined {
  const own: Partial<Record<string, string>> = dictionaries[language]
  const fallback: Partial<Record<string, string>> = dictionaries.en
  return own[key] ?? fallback[key]
}

function pickPlural(language: Language, key: string, count: number): string | undefined {
  const rule = new Intl.PluralRules(LOCALES[language].intlLocale).select(count)
  return lookup(language, `${key}.${rule}`) ?? lookup(language, `${key}.other`)
}

function interpolate(template: string, params: TranslationParams): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => String(params[name] ?? placeholder))
}

export function translate(language: Language, key: TranslationKey, params?: TranslationParams): string {
  const count = params?.count
  const template =
    (typeof count === 'number' ? pickPlural(language, key, count) : undefined) ?? lookup(language, key)
  if (template === undefined) return key
  return params ? interpolate(template, params) : template
}
