import type { BalloonLooks, EyeLook } from '../engine/types'
import type { GamePalette } from '../engine/palette'
import { MAX_LEVEL, type EyeSettings, type EyeSide, type LensColor } from '../../../../types/glasses'

// Colors for the balloons that are not red. Far apart in hue, so every balloon can be told apart at a glance.
const DISTRACTOR_COLORS: readonly Exclude<keyof GamePalette, 'fontFamily'>[] = [
  'blue',
  'yellow',
  'green',
  'purple',
  'orange',
  'cyan',
]

const RED_MASK = 0xff0000
const GREEN_MASK = 0x00ff00
const BLUE_MASK = 0x0000ff

// Brightness dims every color channel by the same amount.
function dim(color: number, factor: number): number {
  const red = Math.round(((color & RED_MASK) >> 16) * factor)
  const green = Math.round(((color & GREEN_MASK) >> 8) * factor)
  const blue = Math.round((color & BLUE_MASK) * factor)
  return (red << 16) | (green << 8) | blue
}

function getEyeLook(color: number, eye: EyeSettings): EyeLook {
  return { color: dim(color, eye.brightness / MAX_LEVEL), alpha: eye.contrast / MAX_LEVEL }
}

// Red balloons are what the eye behind the red lens sees. Distractors use the other eye's settings,
// so each eye keeps its own brightness and contrast.
export function createBalloonLooks(
  palette: GamePalette,
  eyeColors: Record<EyeSide, LensColor>,
  eyes: Record<EyeSide, EyeSettings>,
): BalloonLooks {
  const redSide: EyeSide = eyeColors.left === 'red' ? 'left' : 'right'
  const otherSide: EyeSide = redSide === 'left' ? 'right' : 'left'
  return {
    target: getEyeLook(palette.red, eyes[redSide]),
    distractors: DISTRACTOR_COLORS.map((name) => getEyeLook(palette[name], eyes[otherSide])),
    text: palette.white,
    textOutline: palette.black,
    highlight: palette.ink,
    stage: palette.stage,
    fontFamily: palette.fontFamily,
  }
}
