// A length of pipe along a path: dark edge, colored body and a shine.
export function Pipe({ d }: { d: string }) {
  return (
    <g fill="none">
      <path d={d} stroke="var(--game-black)" strokeWidth="30" />
      <path d={d} stroke="currentColor" strokeWidth="24" />
      <path d={d} stroke="var(--game-white)" strokeWidth="5" opacity="0.45" />
    </g>
  )
}
