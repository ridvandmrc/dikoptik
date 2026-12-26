import { useEffect, useRef } from 'react'
import { useSettingsStore } from '../../../../store/settingsStore'
import { PEG_TOP } from '../logic/board'
import { Ring } from './Ring'

const FALL_MS = 550

// A ring on a peg. When it arrives it slides down the whole rod and bounces on the pile.
export function LandingRing({ y }: { y: number }) {
  const ref = useRef<SVGGElement>(null)
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)

  useEffect(() => {
    if (reduceMotion) return undefined
    const fall = ref.current?.animate(
      [
        { transform: `translateY(${PEG_TOP - y - 40}px)`, easing: 'ease-in' },
        { transform: 'translateY(0)', offset: 0.75, easing: 'ease-out' },
        { transform: 'translateY(-10px)', offset: 0.87, easing: 'ease-in' },
        { transform: 'translateY(0)' },
      ],
      { duration: FALL_MS },
    )
    return () => fall?.cancel()
  }, [y, reduceMotion])

  return (
    <g ref={ref}>
      <g transform={`translate(0 ${y})`}>
        <Ring />
      </g>
    </g>
  )
}
