import { LOCALES } from '../i18n/locales'
import type { Settings } from '../types/settings'

// Reflects preferences on <html> as data attributes. The design tokens react to them,
// so no component needs to know about themes, text size or motion preferences.
export function applyPreferences(settings: Settings): void {
  const root = document.documentElement
  root.lang = settings.language
  root.dir = LOCALES[settings.language].dir
  root.dataset.theme = settings.theme
  root.dataset.contrast = settings.highContrast ? 'high' : 'normal'
  root.dataset.fontSize = settings.fontSize
  root.dataset.lineSpacing = settings.lineSpacing
  root.dataset.fontFamily = settings.fontFamily
  root.dataset.reduceMotion = String(settings.reduceMotion)
}
