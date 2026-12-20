import type { BalloonSpec } from '../logic/types'

// How one group of balloons is drawn for one eye: color multiplier (brightness) and opacity (contrast).
export interface EyeLook {
  color: number
  alpha: number
}

export interface BalloonLooks {
  target: EyeLook
  // Shades for the balloons of the other color. A balloon takes `distractors[variant % length]`.
  distractors: readonly EyeLook[]
  text: number
  textOutline: number
  highlight: number
  // The background of the play area, from the theme.
  stage: number
  fontFamily: string
}

// Asks the scene to shake one balloon (feedback for a wrong pop). A new `seq` is a new request.
export interface Pulse {
  id: string
  seq: number
}

// Everything the scene needs to draw. React owns the game state and sends a new view whenever it changes.
export interface BalloonView {
  layoutKey: string
  layoutSeed: number
  balloons: readonly BalloonSpec[]
  poppedIds: readonly string[]
  highlightId: string | null
  pulse: Pulse | null
  looks: BalloonLooks
  reduceMotion: boolean
}

export interface BalloonEngine {
  update: (view: BalloonView) => void
  destroy: () => void
}
