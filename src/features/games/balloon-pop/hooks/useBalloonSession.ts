import { useCallback, useState } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import { playMistakeSound, playPopSound } from '../../../../services/audio'
import { useAnnouncerStore } from '../../../../store/announcerStore'
import { useSettingsStore } from '../../../../store/settingsStore'
import { getNextTarget, popBalloon, startRound, type RulesState } from '../logic/balloonRules'

export type PressSource = 'pointer' | 'keyboard'

interface Session {
  rules: RulesState
  // Latest balloon that should shake, and the balloon that should receive keyboard focus.
  pulse: { id: string; seq: number } | null
  focusRequest: { id: string; seq: number } | null
}

// The game flow: applies pops to the rules and gives feedback (announcement, sound, shake, focus).
export function useBalloonSession() {
  const { t } = useTranslation()
  const announce = useAnnouncerStore((state) => state.announce)
  const soundEffects = useSettingsStore((state) => state.soundEffects)
  const masterVolume = useSettingsStore((state) => state.masterVolume)
  const [session, setSession] = useState<Session>({ rules: startRound(0), pulse: null, focusRequest: null })

  const press = useCallback(
    (id: string, source: PressSource) => {
      const { state, outcome } = popBalloon(session.rules, id)
      if (outcome === 'ignored') return
      const next = getNextTarget(state)
      const seq = (session.pulse?.seq ?? 0) + 1
      const focusRequest = source === 'keyboard' && next ? { id: next.id, seq } : session.focusRequest

      if (outcome === 'wrong-order' || outcome === 'distractor') {
        if (soundEffects) playMistakeSound(masterVolume)
        announce(
          outcome === 'wrong-order'
            ? t('balloonPop.feedback.wrongOrder', { value: next?.value ?? 0 })
            : t('balloonPop.feedback.distractor'),
        )
        setSession({ rules: state, pulse: { id, seq }, focusRequest })
        return
      }

      if (soundEffects) playPopSound(masterVolume)
      announce(
        outcome === 'round-complete'
          ? t('balloonPop.feedback.complete', { count: state.mistakes })
          : t('balloonPop.feedback.correct', { next: next?.value ?? 0 }),
      )
      setSession({ rules: state, pulse: session.pulse, focusRequest })
    },
    [session, soundEffects, masterVolume, announce, t],
  )

  const playAgain = useCallback(() => {
    setSession({ rules: startRound(session.rules.round + 1), pulse: null, focusRequest: null })
  }, [session.rules.round])

  return { ...session, press, playAgain }
}
