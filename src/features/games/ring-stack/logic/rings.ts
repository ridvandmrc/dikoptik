import { createRandom, shuffle } from '../../../../utils/random'
import { BOARD_WIDTH, HOME, MISS_LINE, getPegAt, type Point } from './board'
import { RING_COLORS, type RingColor } from './colors'

export const RING_TOTAL = 50

// Drawing units per second. Every placed ring makes the next ones fall a little faster.
const START_SPEED = 55
const SPEED_STEP = 0.8
// Rings start at different places across the top, away from the edges.
const EDGE = 60

export interface RingState {
  seed: number
  queue: readonly RingColor[]
  placed: number
  mistakes: number
  phase: 'ready' | 'running' | 'paused'
  // Where the current ring is.
  position: Point
  // The latest thing that happened, numbered so that feedback runs once for each.
  event: { kind: 'placed' | 'wrong' | 'missed'; seq: number } | null
}

export type RingAction =
  | { type: 'toggleRunning' }
  | { type: 'tick'; seconds: number }
  | { type: 'release'; point: Point }
  | { type: 'drop'; peg: RingColor }
  | { type: 'restart'; seed: number }

// Where ring number `index` appears. A missed or refused ring comes back from a new place.
function spawn(seed: number, index: number): Point {
  return { x: EDGE + createRandom(seed + index)() * (BOARD_WIDTH - EDGE * 2), y: HOME.y }
}

export function createRings(seed: number): RingState {
  const colors = Array.from({ length: RING_TOTAL }, (_, index) => RING_COLORS[index % RING_COLORS.length])
  return {
    seed,
    queue: shuffle(colors, createRandom(seed)),
    placed: 0,
    mistakes: 0,
    phase: 'ready',
    position: spawn(seed, 0),
    event: null,
  }
}

function fail(state: RingState, kind: 'wrong' | 'missed'): RingState {
  const mistakes = state.mistakes + 1
  const seq = (state.event?.seq ?? 0) + 1
  return { ...state, mistakes, position: spawn(state.seed, state.placed + mistakes), event: { kind, seq } }
}

// A ring only goes onto the peg of its own color.
function drop(state: RingState, peg: RingColor): RingState {
  if (state.placed >= state.queue.length) return state
  if (state.queue[state.placed] !== peg) return fail(state, 'wrong')
  const placed = state.placed + 1
  const seq = (state.event?.seq ?? 0) + 1
  return { ...state, placed, position: spawn(state.seed, placed + state.mistakes), event: { kind: 'placed', seq } }
}

export function ringsReducer(state: RingState, action: RingAction): RingState {
  switch (action.type) {
    case 'restart':
      return { ...createRings(action.seed), phase: 'running' }
    case 'toggleRunning':
      return { ...state, phase: state.phase === 'running' ? 'paused' : 'running' }
    case 'drop':
      return drop(state, action.peg)
    case 'release': {
      // Let go above the pegs: the ring keeps falling from there.
      const peg = getPegAt(action.point)
      return peg ? drop(state, peg) : { ...state, position: action.point }
    }
    case 'tick': {
      if (state.phase !== 'running' || state.placed >= state.queue.length) return state
      const y = state.position.y + (START_SPEED + state.placed * SPEED_STEP) * action.seconds
      return y > MISS_LINE ? fail(state, 'missed') : { ...state, position: { ...state.position, y } }
    }
  }
}
