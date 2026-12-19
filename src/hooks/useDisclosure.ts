import { useCallback, useEffect, useRef, useState } from 'react'

// Shared behaviour for disclosure widgets (user menu, mobile navigation):
// Escape closes and returns focus to the trigger; clicking or tabbing outside closes.
export function useDisclosure<Container extends HTMLElement, Trigger extends HTMLElement>() {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<Container>(null)
  const triggerRef = useRef<Trigger>(null)

  const toggle = useCallback(() => setIsOpen((open) => !open), [])
  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return undefined

    const closeWhenOutside = (event: Event) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('pointerdown', closeWhenOutside)
    document.addEventListener('focusin', closeWhenOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeWhenOutside)
      document.removeEventListener('focusin', closeWhenOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return { isOpen, toggle, close, containerRef, triggerRef }
}
