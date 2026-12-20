import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

// native: the browser's full screen. immersive: a CSS fallback that fills the window, for browsers
// (such as Safari on iPhone) that cannot put an element in full screen.
export type FullscreenMode = 'off' | 'native' | 'immersive'

interface FullscreenControl<Target extends HTMLElement> {
  ref: RefObject<Target | null>
  mode: FullscreenMode
  isActive: boolean
  toggle: () => void
}

export function useFullscreen<Target extends HTMLElement>(): FullscreenControl<Target> {
  const ref = useRef<Target>(null)
  const [mode, setMode] = useState<FullscreenMode>('off')

  const toggle = useCallback(() => {
    const target = ref.current
    if (!target) return
    if (mode === 'native') {
      void document.exitFullscreen()
      return
    }
    if (mode === 'immersive') {
      setMode('off')
      return
    }
    if (!document.fullscreenEnabled) {
      setMode('immersive')
      return
    }
    target.requestFullscreen().catch((error: unknown) => {
      console.warn('Full screen was not allowed. Using the window-filling mode instead.', error)
      setMode('immersive')
    })
  }, [mode])

  useEffect(() => {
    const handleChange = () => {
      if (document.fullscreenElement && document.fullscreenElement === ref.current) setMode('native')
      else setMode((current) => (current === 'native' ? 'off' : current))
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMode((current) => (current === 'immersive' ? 'off' : current))
    }
    document.addEventListener('fullscreenchange', handleChange)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('fullscreenchange', handleChange)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  return { ref, mode, isActive: mode !== 'off', toggle }
}
