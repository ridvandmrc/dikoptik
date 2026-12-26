import { useEffect, useReducer } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import { playMistakeSound, playPopSound } from '../../../../services/audio'
import { useAnnouncerStore } from '../../../../store/announcerStore'
import { createRings, ringsReducer } from '../logic/rings'
import { COLOR_KEYS } from '../utils/labels'
import { useRingDrag } from './useRingDrag'

// Longest step taken in one frame, so a hidden tab does not make the ring jump to the ground.
const MAX_FRAME_SECONDS = 0.05

export function useRingGame() {
  const { t } = useTranslation()
  const announce = useAnnouncerStore((state) => state.announce)
  const [rings, dispatch] = useReducer(ringsReducer, 0, () => createRings(Date.now()))
  const drag = useRingDrag((point) => dispatch({ type: 'release', point }))
  const current = rings.queue.at(rings.placed)
  // The ring waits while the player holds it.
  const falling = rings.phase === 'running' && !drag.point && Boolean(current)

  useEffect(() => {
    if (!falling) return undefined
    let previous = performance.now()
    let frame = requestAnimationFrame(function loop(now) {
      dispatch({ type: 'tick', seconds: Math.min(MAX_FRAME_SECONDS, (now - previous) / 1000) })
      previous = now
      frame = requestAnimationFrame(loop)
    })
    return () => cancelAnimationFrame(frame)
  }, [falling])

  const eventKind = rings.event?.kind
  const eventSeq = rings.event?.seq

  useEffect(() => {
    if (!eventKind) return
    if (eventKind !== 'placed') {
      playMistakeSound()
      announce(t(eventKind === 'wrong' ? 'ringStack.feedback.wrong' : 'ringStack.feedback.missed'))
      return
    }
    playPopSound()
    announce(
      current
        ? t('ringStack.feedback.correct', { color: t(COLOR_KEYS[current]) })
        : t('ringStack.complete.title'),
    )
  }, [eventKind, eventSeq, current, announce, t])

  return { rings, current, drag, dispatch }
}
