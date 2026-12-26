import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { Button } from '../../../../components/common/Button'
import { Icon } from '../../../../components/common/Icon'
import { useTranslation } from '../../../../hooks/useTranslation'
import { GameHud } from '../../components/GameHud'
import { GameResult } from '../../components/GameResult'
import { useCarRace } from '../hooks/useCarRace'
import { Road } from './Road'
import styles from './CarDodgeGame.module.scss'

export default function CarDodgeGame() {
  const { t } = useTranslation()
  const { race, start, steer, togglePause } = useCarRace()
  const started = race.phase === 'running' || race.phase === 'paused'

  return (
    <div className={styles.game}>
      <GameHud goal={null} status={t('carDodge.hud.passed', { count: race.passed })} />
      <div className={styles.roadHost}>
        <Road race={race} />
      </div>
      <div className={styles.controls}>
        {started ? (
          <Button variant="secondary" onClick={togglePause}>
            <Icon icon={race.phase === 'paused' ? Play : Pause} size="sm" />
            {t(race.phase === 'paused' ? 'games.resume' : 'games.pause')}
          </Button>
        ) : (
          <Button onClick={start}>
            <Icon icon={Play} size="sm" />
            {t('games.start')}
          </Button>
        )}
        <div className={styles.arrows}>
          <Button variant="secondary" aria-label={t('carDodge.controls.left')} onClick={() => steer(-1)}>
            <Icon icon={ArrowLeft} size="lg" />
          </Button>
          <Button variant="secondary" aria-label={t('carDodge.controls.right')} onClick={() => steer(1)}>
            <Icon icon={ArrowRight} size="lg" />
          </Button>
        </div>
      </div>
      {race.phase === 'crashed' && (
        <GameResult
          delayed
          title={t('carDodge.result.title')}
          message={t('carDodge.hud.passed', { count: race.passed })}
          actionLabel={t('games.playAgain')}
          onAction={start}
        />
      )}
    </div>
  )
}
