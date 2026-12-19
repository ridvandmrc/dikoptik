import type { Language, Settings, ThemeMode } from '../types/settings'

function matches(query: string): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(query).matches
}

function detectLanguage(): Language {
  return window.navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

function detectTheme(): ThemeMode {
  return matches('(prefers-color-scheme: dark)') ? 'dark' : 'light'
}

// Defaults follow the user's operating system preferences until they choose otherwise.
export function getDefaultSettings(): Settings {
  return {
    language: detectLanguage(),
    theme: detectTheme(),
    highContrast: matches('(prefers-contrast: more)'),
    fontSize: 'default',
    lineSpacing: 'normal',
    fontFamily: 'system',
    reduceMotion: matches('(prefers-reduced-motion: reduce)'),
    spokenGuidance: false,
    masterVolume: 80,
    soundEffects: true,
  }
}
