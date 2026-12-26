import { RING_COLORS, type RingColor } from './colors'

// Board geometry, in drawing units.
export const BOARD_WIDTH = 390
export const BOARD_HEIGHT = 450
export const COLUMN_WIDTH = BOARD_WIDTH / RING_COLORS.length
export const HOME = { x: BOARD_WIDTH / 2, y: 30 }
export const PEG_TOP = 150
export const BASE_Y = 420
export const RING_STEP = 14
// A ring released below this line goes to the peg of that column.
const DROP_LINE = 125
// A ring that falls below this line without being placed is missed.
export const MISS_LINE = BOARD_HEIGHT - 20

export interface Point {
  x: number
  y: number
}

export const getPegX = (index: number): number => COLUMN_WIDTH * index + COLUMN_WIDTH / 2

export function getPegAt({ x, y }: Point): RingColor | null {
  if (y < DROP_LINE) return null
  return RING_COLORS[Math.floor(x / COLUMN_WIDTH)] ?? null
}
