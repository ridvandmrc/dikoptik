import { CAR_HEIGHT, CAR_WIDTH } from '../logic/race'

// A car seen from above, painted with the current text color.
export function CarShape() {
  return (
    <>
      {[10, CAR_HEIGHT - 26].map((y) => (
        <g key={y} fill="var(--game-black)">
          <rect x="-5" y={y} width="9" height="18" rx="4" />
          <rect x={CAR_WIDTH - 4} y={y} width="9" height="18" rx="4" />
        </g>
      ))}
      <rect width={CAR_WIDTH} height={CAR_HEIGHT} rx="15" fill="currentColor" stroke="var(--game-black)" strokeWidth="2" />
      <path d="M9 22 Q23 14 37 22 L34 34 H12 Z" fill="var(--game-black)" />
      <rect x="11" y="52" width="24" height="12" rx="4" fill="var(--game-black)" />
      <rect x="7" y="3" width="9" height="5" rx="2" fill="var(--game-white)" />
      <rect x="30" y="3" width="9" height="5" rx="2" fill="var(--game-white)" />
    </>
  )
}
