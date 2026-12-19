import { describe, expect, it } from 'vitest'
import en from '../src/i18n/locales/en.json'
import tr from '../src/i18n/locales/tr.json'
import { translate } from '../src/i18n/translate'

describe('locales', () => {
  it('define exactly the same keys in every language', () => {
    expect(Object.keys(tr).sort()).toEqual(Object.keys(en).sort())
  })

  it('keep the same placeholders in every language', () => {
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort()
    for (const [key, value] of Object.entries(en)) {
      expect(placeholders(tr[key as keyof typeof tr]), key).toEqual(placeholders(value))
    }
  })
})

describe('translate', () => {
  it('interpolates parameters', () => {
    expect(translate('en', 'dashboard.title', { name: 'Ada' })).toBe('Welcome, Ada')
    expect(translate('tr', 'dashboard.title', { name: 'Ada' })).toBe('Hoş geldiniz, Ada')
  })

  it('chooses the plural form from the count', () => {
    expect(translate('en', 'games.count', { count: 1 })).toBe('1 game listed.')
    expect(translate('en', 'games.count', { count: 4 })).toBe('4 games listed.')
  })
})
