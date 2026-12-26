import { BASE_Y, PEG_TOP, RING_STEP } from '../logic/board'
import { LandingRing } from './LandingRing'

interface PegProps {
  x: number
  count: number
}

function Rod({ bottom }: { bottom: number }) {
  return <rect x="-9" y={PEG_TOP} width="18" height={bottom - PEG_TOP} rx="9" fill="currentColor" />
}

// A peg with its rings. The rod is drawn again above every ring's middle, so the rings look threaded on it.
export function Peg({ x, count }: PegProps) {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cy={BASE_Y + 12} rx="60" ry="16" fill="currentColor" stroke="var(--game-black)" strokeWidth="2" />
      <Rod bottom={BASE_Y + 12} />
      {Array.from({ length: count }, (_, index) => {
        const y = BASE_Y - index * RING_STEP
        return (
          // Only a ring that was just added mounts, so only that one falls into place.
          <g key={index}>
            <LandingRing y={y} />
            <Rod bottom={y} />
          </g>
        )
      })}
    </g>
  )
}
