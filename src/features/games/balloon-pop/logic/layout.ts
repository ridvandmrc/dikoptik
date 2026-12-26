import { createRandom, shuffle } from '../../../../utils/random'

export interface BalloonSlot {
  x: number
  y: number
  radius: number
}

interface LayoutInput {
  count: number
  width: number
  height: number
  seed: number
}

// The balloon artwork is an ellipse with a knot, so its box is wider and taller than the ellipse itself.
// These factors are the box size measured in radii. The layout uses them so balloons never overlap.
const BOX_WIDTH_IN_RADII = 2.14
const BOX_HEIGHT_IN_RADII = 2.5
// The ellipse center sits above the middle of the box because the knot hangs below it.
const CENTER_OFFSET_IN_RADII = 0.17
// Small balloons: the player sees the whole play area at once.
const MAX_RADIUS_RATIO = 0.115
const NEAR_BEST_RADIUS = 0.9
const JITTER = 0.8
// Free space around the play area, so the focus ring and the pop animation are never cut off at the edges.
const EDGE_PADDING_RATIO = 0.04

// Picks the grid with the biggest balloons. Among grids that are almost as good, the one with the fewest
// empty cells wins, so the play area has as few gaps as possible.
function pickGrid(count: number, width: number, height: number) {
  const options = Array.from({ length: count }, (_, index) => {
    const columns = index + 1
    const rows = Math.ceil(count / columns)
    const radius = Math.min(width / columns / BOX_WIDTH_IN_RADII, height / rows / BOX_HEIGHT_IN_RADII)
    return { columns, rows, radius, empty: columns * rows - count }
  })
  const biggest = Math.max(...options.map((option) => option.radius))
  return options
    .filter((option) => option.radius >= biggest * NEAR_BEST_RADIUS)
    .reduce((best, option) => (option.empty < best.empty ? option : best))
}

// Places balloons on a jittered grid that fits the current play area. The result only depends on the inputs,
// so the same round looks the same on the same screen, and it is recomputed whenever the screen is resized.
export function layoutBalloons({ count, width, height, seed }: LayoutInput): BalloonSlot[] {
  if (count === 0 || width <= 0 || height <= 0) return []
  const random = createRandom(seed)
  const padding = Math.min(width, height) * EDGE_PADDING_RATIO
  const areaWidth = width - 2 * padding
  const areaHeight = height - 2 * padding
  const { columns, rows, radius: fitRadius } = pickGrid(count, areaWidth, areaHeight)
  const radius = Math.min(fitRadius, Math.min(width, height) * MAX_RADIUS_RATIO)
  const cellWidth = areaWidth / columns
  const cellHeight = areaHeight / rows
  const marginX = Math.max(0, (cellWidth - BOX_WIDTH_IN_RADII * radius) / 2)
  const marginY = Math.max(0, (cellHeight - BOX_HEIGHT_IN_RADII * radius) / 2)

  const cells = shuffle(
    Array.from({ length: columns * rows }, (_, index) => index),
    random,
  ).slice(0, count)

  return cells.map((cell) => {
    const column = cell % columns
    const row = Math.floor(cell / columns)
    const jitterX = (random() * 2 - 1) * marginX * JITTER
    const jitterY = (random() * 2 - 1) * marginY * JITTER
    return {
      x: padding + (column + 0.5) * cellWidth + jitterX,
      y: padding + (row + 0.5) * cellHeight - CENTER_OFFSET_IN_RADII * radius + jitterY,
      radius,
    }
  })
}
