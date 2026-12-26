import { useCallback, useEffect, useReducer } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import { playMistakeSound } from '../../../../services/audio'
import { useAnnouncerStore } from '../../../../store/announcerStore'
import { createRace, raceReducer } from '../logic/race'

// Longest step taken in one frame, so a hidden tab does not make the traffic jump into the player.
const MAX_FRAME_SECONDS = 0.05

const STEERING_KEYS: Readonly<Partial<Record<string, -1 | 1>>> = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 }

export function useCarRace() {
  const { t, language } = useTranslation()
  const announce = useAnnouncerStore((state) => state.announce)
  const [race, dispatch] = useReducer(raceReducer, 0, createRace)

  const start = useCallback(() => dispatch({ type: 'start', seed: Date.now() }), [])
  const steer = useCallback((direction: -1 | 1) => dispatch({ type: 'steer', direction }), [])
  const togglePause = useCallback(() => dispatch({ type: 'togglePause' }), [])
  const running = race.phase === 'running'

  useEffect(() => {
    if (!running) return undefined
    let previous = performance.now()
    let frame = requestAnimationFrame(function loop(now) {
      dispatch({ type: 'tick', seconds: Math.min(MAX_FRAME_SECONDS, (now - previous) / 1000) })
      previous = now
      frame = requestAnimationFrame(loop)
    })
    const handleKey = (event: KeyboardEvent) => {
      const direction = STEERING_KEYS[event.key]
      if (!direction) return
      event.preventDefault()
      steer(direction)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', handleKey)
    }
  }, [running, steer])

  // Spoken feedback: which lanes the new cars are in, and the crash.
  const newLanes = race.obstacles
    .filter((obstacle) => obstacle.wave === race.spawned - 1)
    .map((obstacle) => obstacle.lane + 1)
    .join()

  useEffect(() => {
    if (!newLanes) return
    const lanes = new Intl.ListFormat(language).format(newLanes.split(','))
    announce(t('carDodge.announce.car', { lanes }))
  }, [race.spawned, newLanes, language, announce, t])

  useEffect(() => {
    if (race.phase !== 'crashed') return
    playMistakeSound()
    announce(t('carDodge.announce.crash', { count: race.passed }))
  }, [race.phase, race.passed, announce, t])

  return { race, start, steer, togglePause }
}
