import { createBalloons } from './round'
import type { BalloonSpec } from './types'

export interface RulesState {
  // Playing again raises the round, which gives a new arrangement.
  round: number
  balloons: readonly BalloonSpec[]
  poppedIds: readonly string[]
  mistakes: number
}

export type PopOutcome = 'correct' | 'wrong-order' | 'distractor' | 'round-complete' | 'ignored'

export function startRound(round: number): RulesState {
  return { round, balloons: createBalloons(round), poppedIds: [], mistakes: 0 }
}

// The next red balloon to pop: the smallest number that is still on the screen. Null when the round is done.
export function getNextTarget(state: RulesState): BalloonSpec | null {
  const remaining = state.balloons.filter(
    (balloon) => balloon.kind === 'target' && !state.poppedIds.includes(balloon.id),
  )
  return remaining[0] ?? null
}

export function popBalloon(state: RulesState, id: string): { state: RulesState; outcome: PopOutcome } {
  const balloon = state.balloons.find((candidate) => candidate.id === id)
  const next = getNextTarget(state)
  if (!balloon || next === null || state.poppedIds.includes(id)) return { state, outcome: 'ignored' }

  if (balloon.kind === 'distractor') {
    return { state: { ...state, mistakes: state.mistakes + 1 }, outcome: 'distractor' }
  }
  if (balloon.id !== next.id) {
    return { state: { ...state, mistakes: state.mistakes + 1 }, outcome: 'wrong-order' }
  }

  const advanced = { ...state, poppedIds: [...state.poppedIds, id] }
  return { state: advanced, outcome: getNextTarget(advanced) === null ? 'round-complete' : 'correct' }
}
