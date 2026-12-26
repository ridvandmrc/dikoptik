import type { FruitColor } from '../logic/sort'

// Each color has its own fruit, so the sorting never depends on color alone.
// Drawn around the origin, painted with the current text color.
export function FruitShape({ color }: { color: FruitColor }) {
  const outline = { fill: 'currentColor', stroke: 'var(--game-black)', strokeWidth: 3 }

  if (color === 'yellow') {
    return (
      <>
        <path d="M-30-14 Q-22 26 30 14 Q36 8 28 4 Q-6 10-20-20 Q-28-24-30-14 Z" {...outline} />
        <path d="M-22-8 Q-10 14 16 14" fill="none" stroke="var(--game-white)" strokeWidth="3" opacity="0.6" />
      </>
    )
  }

  return (
    <>
      {color === 'red' ? (
        <path d="M0-16 C16-30 36-14 27 8 C20 28 8 30 0 23 C-8 30-20 28-27 8 C-36-14-16-30 0-16 Z" {...outline} />
      ) : (
        <>
          <circle cx="-12" cy="6" r="15" {...outline} />
          <circle cx="13" cy="4" r="15" {...outline} />
          <circle cx="0" cy="-12" r="15" {...outline} />
        </>
      )}
      <path d="M0-18 Q2-28 10-30" fill="none" stroke="var(--game-white)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="-9" cy="-9" r="4" fill="var(--game-white)" opacity="0.6" />
    </>
  )
}
