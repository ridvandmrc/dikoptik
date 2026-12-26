import { createRandom, shuffle } from '../../../../utils/random'

export const LANE_COUNT = 5
export const LANE_WIDTH = 70
export const CAR_WIDTH = 46
export const ROAD_HEIGHT = 500
export const CAR_HEIGHT = 80
export const PLAYER_Y = ROAD_HEIGHT - CAR_HEIGHT - 16

const START_SPEED = 130
const MAX_SPEED = 420
const ACCELERATION = 5
// Road distance between two waves of traffic. It leaves enough room to change lanes.
const SPAWN_GAP = 210
// Lanes the player's car crosses per second while it changes lanes.
const STEER_SPEED = 9
// After the first waves, some waves bring two cars. At least three lanes always stay free.
const EASY_WAVES = 3
const PAIR_CHANCE = 0.6

export type TrafficColor = 'red' | 'yellow'

export interface Obstacle {
  id: number
  wave: number
  color: TrafficColor
  lane: number
  y: number
}

export interface RaceState {
  phase: 'ready' | 'running' | 'paused' | 'crashed'
  seed: number
  // The lane the player steers to, and where the car is on its way there.
  lane: number
  position: number
  obstacles: readonly Obstacle[]
  speed: number
  distance: number
  spawned: number
  passed: number
}

export type RaceAction =
  | { type: 'start'; seed: number }
  | { type: 'tick'; seconds: number }
  | { type: 'steer'; direction: -1 | 1 }
  | { type: 'togglePause' }

export function createRace(seed: number): RaceState {
  return { phase: 'ready', seed, lane: 2, position: 2, obstacles: [], speed: START_SPEED, distance: 0, spawned: 0, passed: 0 }
}

const hits = (obstacle: Obstacle, position: number): boolean =>
  Math.abs(obstacle.lane - position) * LANE_WIDTH < CAR_WIDTH &&
  obstacle.y + CAR_HEIGHT > PLAYER_Y &&
  obstacle.y < PLAYER_Y + CAR_HEIGHT

function createWave(seed: number, wave: number): Obstacle[] {
  const random = createRandom(seed + wave)
  const count = wave >= EASY_WAVES && random() < PAIR_CHANCE ? 2 : 1
  const lanes = shuffle(
    Array.from({ length: LANE_COUNT }, (_, lane) => lane),
    random,
  )
  return lanes.slice(0, count).map((lane, index) => ({
    id: wave * LANE_COUNT + index,
    wave,
    lane,
    color: random() < 0.5 ? 'red' : 'yellow',
    y: -CAR_HEIGHT,
  }))
}

function tick(state: RaceState, seconds: number): RaceState {
  const step = state.speed * seconds
  const distance = state.distance + step
  const moved = state.obstacles.map((obstacle) => ({ ...obstacle, y: obstacle.y + step }))
  const obstacles = moved.filter((obstacle) => obstacle.y < ROAD_HEIGHT)
  const passed = state.passed + moved.length - obstacles.length
  const maxShift = STEER_SPEED * seconds
  const position = state.position + Math.max(-maxShift, Math.min(maxShift, state.lane - state.position))
  let { spawned } = state

  if (distance >= spawned * SPAWN_GAP) {
    obstacles.push(...createWave(state.seed, spawned))
    spawned += 1
  }

  return {
    ...state,
    position,
    obstacles,
    distance,
    spawned,
    passed,
    speed: Math.min(MAX_SPEED, state.speed + ACCELERATION * seconds),
    phase: obstacles.some((obstacle) => hits(obstacle, position)) ? 'crashed' : 'running',
  }
}

export function raceReducer(state: RaceState, action: RaceAction): RaceState {
  switch (action.type) {
    case 'start':
      return { ...createRace(action.seed), phase: 'running' }
    case 'tick':
      return state.phase === 'running' ? tick(state, action.seconds) : state
    case 'togglePause':
      if (state.phase === 'running') return { ...state, phase: 'paused' }
      return state.phase === 'paused' ? { ...state, phase: 'running' } : state
    case 'steer': {
      if (state.phase !== 'running') return state
      return { ...state, lane: Math.min(LANE_COUNT - 1, Math.max(0, state.lane + action.direction)) }
    }
  }
}
