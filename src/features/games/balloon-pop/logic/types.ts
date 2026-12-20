// Red balloons carry a number and must be popped in ascending order. Balloons of the other lens color are distractors.
export type BalloonKind = 'target' | 'distractor'

export interface BalloonSpec {
  id: string
  kind: BalloonKind
  // Only target balloons have a number.
  value: number | null
  // Picks the shade of a distractor balloon, so the balloons of the other color are not all the same.
  variant: number
}
