import { useMemo, useRef, useState } from 'react'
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
import { BalloonHud } from './BalloonHud'
import { RoundComplete } from './RoundComplete'
import styles from './BalloonPopGame.module.scss'

// Loaded lazily (default export), so the game engine is not part of the main bundle.
export default function BalloonPopGame() {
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
      <BalloonHud nextValue={next?.value ?? null} mistakes={rules.mistakes} />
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
        <RoundComplete mistakes={rules.mistakes} onReplay={playAgain} />
      )}
    </div>
  )
}
