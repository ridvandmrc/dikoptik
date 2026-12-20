import { useEffect, useRef, type RefObject } from 'react'
import { useLatest } from '../../../../hooks/useLatest'
import { createBalloonEngine } from '../engine/createBalloonEngine'
import type { BalloonEngine, BalloonView } from '../engine/types'

// Owns the Phaser game for as long as the component is on screen and keeps it in sync with the latest view.
export function useBalloonEngine(
  containerRef: RefObject<HTMLElement | null>,
  view: BalloonView,
  onPress: (id: string) => void,
): void {
  const engineRef = useRef<BalloonEngine | null>(null)
  const latestView = useLatest(view)
  const latestPress = useLatest(onPress)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined
    const engine = createBalloonEngine(container, latestView.current.looks.stage, (id) => latestPress.current(id))
    engine.update(latestView.current)
    engineRef.current = engine
    return () => {
      engine.destroy()
      engineRef.current = null
    }
  }, [containerRef, latestView, latestPress])

  useEffect(() => {
    engineRef.current?.update(view)
  }, [view])
}
