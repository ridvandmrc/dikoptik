// A thick ring seen slightly from above, painted with the current text color.
export function Ring() {
  return (
    <>
      <ellipse rx="42" ry="13" fill="none" stroke="var(--game-black)" strokeWidth="19" />
      <ellipse rx="42" ry="13" fill="none" stroke="currentColor" strokeWidth="16" />
      <path d="M-38 3 Q0 22 38 3" fill="none" stroke="var(--game-white)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    </>
  )
}
