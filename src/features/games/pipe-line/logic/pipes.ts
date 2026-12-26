import { createRandom } from '../../../../utils/random'

export const SHAPES = ['horizontal', 'vertical', 'leftTop', 'leftBottom', 'rightTop', 'rightBottom'] as const
export type Shape = (typeof SHAPES)[number]
export type Side = 'left' | 'right' | 'top' | 'bottom'

export const CELL = 70
// Room beside the grid for the water source and the tank.
export const MARGIN = 45

const LEVELS = [
  { columns: 5, rows: 4 },
  { columns: 6, rows: 5 },
  { columns: 7, rows: 6 },
] as const
export const LEVEL_COUNT = LEVELS.length

const SHAPE_SIDES: Readonly<Record<Shape, readonly [Side, Side]>> = {
  horizontal: ['left', 'right'],
  vertical: ['top', 'bottom'],
  leftTop: ['left', 'top'],
  leftBottom: ['left', 'bottom'],
  rightTop: ['right', 'top'],
  rightBottom: ['right', 'bottom'],
}

const SIDE_POINTS: Readonly<Record<Side, readonly [number, number]>> = {
  left: [0, CELL / 2],
  right: [CELL, CELL / 2],
  top: [CELL / 2, 0],
  bottom: [CELL / 2, CELL],
}

export interface Slot {
  column: number
  row: number
  shape: Shape
  // The side the water enters and the side it leaves by.
  from: Side
  to: Side
}

export interface PipeState {
  seed: number
  level: number
  columns: number
  rows: number
  // The pipeline from the source to the tank, in the order the water runs.
  slots: readonly Slot[]
  filled: readonly number[]
  mistakes: number
}

function getShape(from: Side, to: Side): Shape {
  const shape = SHAPES.find((candidate) => SHAPE_SIDES[candidate].includes(from) && SHAPE_SIDES[candidate].includes(to))
  if (!shape) throw new Error(`No pipe joins ${from} and ${to}.`)
  return shape
}

// A winding route: in every column the water runs up or down to another row, then on to the right.
export function createPipes(seed: number, level: number): PipeState {
  const { columns, rows } = LEVELS[level]
  const random = createRandom(seed + level)
  const slots: Slot[] = []
  let row = Math.floor(random() * rows)

  for (let column = 0; column < columns; column += 1) {
    // Any row but the current one, so that every column bends.
    const target = (row + 1 + Math.floor(random() * (rows - 1))) % rows
    const step = Math.sign(target - row)
    let from: Side = 'left'
    for (;;) {
      const to: Side = row === target ? 'right' : step > 0 ? 'bottom' : 'top'
      slots.push({ column, row, from, to, shape: getShape(from, to) })
      if (row === target) break
      row += step
      from = step > 0 ? 'top' : 'bottom'
    }
  }
  return { seed, level, columns, rows, slots, filled: [], mistakes: 0 }
}

// The part of a path that runs from one side of a cell to another, curving through the middle.
export function getSegment({ from, to }: { from: Side; to: Side }, x: number, y: number): string {
  const [startX, startY] = SIDE_POINTS[from]
  const [endX, endY] = SIDE_POINTS[to]
  return `M${x + startX} ${y + startY} Q${x + CELL / 2} ${y + CELL / 2} ${x + endX} ${y + endY}`
}

export function getShapePath(shape: Shape): string {
  const [from, to] = SHAPE_SIDES[shape]
  return getSegment({ from, to }, 0, 0)
}

export const getSlotOrigin = (slot: Slot): { x: number; y: number } => ({
  x: MARGIN + slot.column * CELL,
  y: slot.row * CELL,
})

// The whole route as one path, so water can be drawn running along it.
export function getRoutePath(slots: readonly Slot[]): string {
  return slots
    .map((slot, index) => {
      const { x, y } = getSlotOrigin(slot)
      const segment = getSegment(slot, x, y)
      return index === 0 ? segment : segment.slice(segment.indexOf('Q'))
    })
    .join(' ')
}

export function getSlotAt(state: PipeState, point: { x: number; y: number }): number | null {
  const column = Math.floor((point.x - MARGIN) / CELL)
  const row = Math.floor(point.y / CELL)
  const index = state.slots.findIndex((slot) => slot.column === column && slot.row === row)
  return index < 0 ? null : index
}

export function getNextSlot(state: PipeState): number | null {
  const index = state.slots.findIndex((_, slot) => !state.filled.includes(slot))
  return index < 0 ? null : index
}

export function getRemaining(state: PipeState, shape: Shape): number {
  return state.slots.filter((slot, index) => slot.shape === shape && !state.filled.includes(index)).length
}

export function placePipe(state: PipeState, index: number, shape: Shape): PipeState {
  if (state.filled.includes(index)) return state
  if (state.slots[index].shape !== shape) return { ...state, mistakes: state.mistakes + 1 }
  return { ...state, filled: [...state.filled, index] }
}
