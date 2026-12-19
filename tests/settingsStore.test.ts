import { describe, expect, it } from 'vitest'
import { sanitizeSettings, useSettingsStore } from '../src/store/settingsStore'
import { applyPreferences } from '../src/utils/applyPreferences'

describe('sanitizeSettings', () => {
  it('drops unknown and invalid values', () => {
    expect(sanitizeSettings({ theme: 'neon', fontSize: 'large', masterVolume: 500, highContrast: 'yes' })).toEqual({
      fontSize: 'large',
    })
  })

  it('ignores non-object input', () => {
    expect(sanitizeSettings('garbage')).toEqual({})
  })
})

describe('applyPreferences', () => {
  it('reflects the settings on the root element', () => {
    applyPreferences({ ...useSettingsStore.getState(), theme: 'dark', highContrast: true, fontSize: 'largest', language: 'tr' })
    const root = document.documentElement
    expect(root.dataset.theme).toBe('dark')
    expect(root.dataset.contrast).toBe('high')
    expect(root.dataset.fontSize).toBe('largest')
    expect(root.lang).toBe('tr')
  })
})
