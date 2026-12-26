import { Pause, Play } from 'lucide-react'
import { Button } from '../../../../components/common/Button'
import { Icon } from '../../../../components/common/Icon'
import { useTranslation } from '../../../../hooks/useTranslation'
import { GameHud } from '../../components/GameHud'
import { GameResult } from '../../components/GameResult'
import { useRingGame } from '../hooks/useRingGame'
import { RING_COLORS } from '../logic/colors'
import { RING_TOTAL } from '../logic/rings'
import { COLOR_KEYS } from '../utils/labels'
import { RingBoard } from './RingBoard'
import styles from './RingStackGame.module.scss'

export default function RingStackGame() {
  const { t } = useTranslation()
  const { rings, current, drag, dispatch } = useRingGame()
  const placed = rings.queue.slice(0, rings.placed)
  const running = rings.phase === 'running'

  return (
    <div className={styles.game}>
      <GameHud
        goal={t('ringStack.hud.left', { count: RING_TOTAL - rings.placed })}
        status={t('games.hud.mistakes', { count: rings.mistakes })}
      />
      <p className={styles.next}>{current && t('ringStack.current', { color: t(COLOR_KEYS[current]) })}</p>
      <div className={styles.boardHost}>
        <RingBoard
          current={current}
          placed={placed}
          mistakes={rings.mistakes}
          position={rings.position}
          drag={drag}
        />
      </div>
      <div className={styles.controls}>
        <Button variant={running ? 'secondary' : 'primary'} onClick={() => dispatch({ type: 'toggleRunning' })}>
          <Icon icon={running ? Pause : Play} size="sm" />
          {t(running ? 'games.pause' : rings.phase === 'paused' ? 'games.resume' : 'games.start')}
        </Button>
      </div>
      <div className={styles.pegs}>
        {RING_COLORS.map((peg) => (
          <Button
            key={peg}
            variant="secondary"
            aria-label={t('ringStack.peg', {
              color: t(COLOR_KEYS[peg]),
              count: placed.filter((color) => color === peg).length,
            })}
            aria-disabled={!current}
            onClick={() => dispatch({ type: 'drop', peg })}
          >
            {t(COLOR_KEYS[peg])}
          </Button>
        ))}
      </div>
      {!current && (
        <GameResult
          delayed
          title={t('ringStack.complete.title')}
          message={t('games.hud.mistakes', { count: rings.mistakes })}
          actionLabel={t('games.playAgain')}
          onAction={() => dispatch({ type: 'restart', seed: Date.now() })}
        />
      )}
    </div>
  )
}
