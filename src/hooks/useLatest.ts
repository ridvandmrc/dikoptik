import { useEffect, useRef } from 'react'

// Keeps the newest value in a ref, so long-lived callbacks (such as a game engine's) never call a stale function.
export function useLatest<Value>(value: Value) {
  const ref = useRef(value)
  useEffect(() => {
    ref.current = value
  }, [value])
  return ref
}
