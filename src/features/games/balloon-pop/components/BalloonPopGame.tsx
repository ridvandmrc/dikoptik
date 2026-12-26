import { useMemo, useRef, useState } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import { useGlassesStore } from '../../../../store/glassesStore'
import { useSettingsStore } from '../../../../store/settingsStore'
import { getEyeColors } from '../../../../utils/levels'
import { readGamePalette } from '../engine/palette'
import type { BalloonView } from '../engine/types'
import { useBalloonEngine } from '../hooks/useBalloonEngine'
import { useBalloonSession } from '../hooks/useBalloonSession'
import { getNextTarget } from '../logic/balloonRules'
import { getLayoutSeed } from '../logic/round'
import { createBalloonLooks } from '../utils/looks'
import { BalloonA11yList } from './BalloonA11yList'
import { GameHud } from '../../components/GameHud'
import { GameResult } from '../../components/GameResult'
import styles from './BalloonPopGame.module.scss'

// Loaded lazily (default export), so the game engine is not part of the main bundle.
export default function BalloonPopGame() {
  const { t } = useTranslation()
  const { rules, pulse, focusRequest, press, playAgain } = useBalloonSession()
  const [highlightId, setHighlightId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const filterPair = useGlassesStore((state) => state.filterPair)
  const redLens = useGlassesStore((state) => state.redLens)
  const eyes = useGlassesStore((state) => state.eyes)
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)
  const palette = useMemo(readGamePalette, [])

  const eyeColors = useMemo(() => getEyeColors(filterPair, redLens), [filterPair, redLens])
  const looks = useMemo(() => createBalloonLooks(palette, eyeColors, eyes), [palette, eyeColors, eyes])
  const next = getNextTarget(rules)

  const view = useMemo<BalloonView>(
    () => ({
      layoutKey: `round-${rules.round}`,
      layoutSeed: getLayoutSeed(rules.round),
      balloons: rules.balloons,
      poppedIds: rules.poppedIds,
      highlightId,
      pulse,
      looks,
      reduceMotion,
    }),
    [rules, highlightId, pulse, looks, reduceMotion],
  )

  useBalloonEngine(containerRef, view, (id) => press(id, 'pointer'))

  return (
    <div className={styles.game}>
      <GameHud
        goal={next ? t('balloonPop.hud.next', { value: next.value ?? 0 }) : null}
        status={t('balloonPop.hud.mistakes', { count: rules.mistakes })}
      />
      <div ref={containerRef} className={styles.canvasHost} />
      {next && (
        <BalloonA11yList
          balloons={rules.balloons}
          poppedIds={rules.poppedIds}
          targetColor="red"
          focusRequest={focusRequest}
          onPress={(id) => press(id, 'keyboard')}
          onHighlight={setHighlightId}
        />
      )}
      {!next && (
        <GameResult
          title={t('balloonPop.complete.title')}
          message={t('balloonPop.hud.mistakes', { count: rules.mistakes })}
          actionLabel={t('balloonPop.complete.replay')}
          onAction={playAgain}
        />
      )}
    </div>
  )
}
