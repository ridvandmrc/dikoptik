import { useRef, useState } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import { playMistakeSound, playPopSound } from '../../../../services/audio'
import { useAnnouncerStore } from '../../../../store/announcerStore'
import { GameHud } from '../../components/GameHud'
import { GameResult } from '../../components/GameResult'
import { useBoardDrag } from '../../hooks/useBoardDrag'
import { createPipes, getNextSlot, getSlotAt, LEVEL_COUNT, placePipe, type Shape } from '../logic/pipes'
import { PipeBoard } from './PipeBoard'
import { PipeTray } from './PipeTray'
import styles from './PipeLineGame.module.scss'

export default function PipeLineGame() {
  const { t } = useTranslation()
  const announce = useAnnouncerStore((state) => state.announce)
  const boardRef = useRef<SVGSVGElement>(null)
  const [pipes, setPipes] = useState(() => createPipes(Date.now(), 0))
  const [flowed, setFlowed] = useState(false)
  const next = getNextSlot(pipes)
  const isLastLevel = pipes.level === LEVEL_COUNT - 1

  const place = (index: number, shape: Shape) => {
    const result = placePipe(pipes, index, shape)
    if (result === pipes) return
    setPipes(result)
    if (result.filled.length === pipes.filled.length) {
      playMistakeSound()
      announce(t('pipeLine.feedback.wrong'))
      return
    }
    playPopSound()
    const left = result.slots.length - result.filled.length
    announce(left > 0 ? t('pipeLine.hud.left', { count: left }) : t('pipeLine.complete'))
  }

  const drag = useBoardDrag<Shape>(boardRef, (shape, point) => {
    const index = getSlotAt(pipes, point)
    if (index !== null) place(index, shape)
  })

  const handleContinue = () => {
    setPipes(createPipes(Date.now(), isLastLevel ? 0 : pipes.level + 1))
    setFlowed(false)
  }

  return (
    <div className={styles.game}>
      <GameHud
        goal={t('pipeLine.hud.left', { count: pipes.slots.length - pipes.filled.length })}
        status={t('games.hud.mistakes', { count: pipes.mistakes })}
      />
      <p className={styles.info}>{t('games.hud.level', { level: pipes.level + 1, total: LEVEL_COUNT })}</p>
      <div className={styles.boardHost}>
        <PipeBoard boardRef={boardRef} pipes={pipes} drag={drag.drag} onFlowEnd={() => setFlowed(true)} />
      </div>
      <PipeTray pipes={pipes} drag={drag} onPick={(shape) => next !== null && place(next, shape)} />
      {flowed && (
        <GameResult
          title={t('pipeLine.complete')}
          message={t('games.hud.mistakes', { count: pipes.mistakes })}
          actionLabel={t(isLastLevel ? 'games.playAgain' : 'games.nextLevel')}
          onAction={handleContinue}
        />
      )}
    </div>
  )
}
